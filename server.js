'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { createHmac, timingSafeEqual } = require('node:crypto');
const { getPool } = require('./lib/db.cjs');
const { CODE_PATTERN, createShare, getShare, purgeExpiredShares } = require('./lib/share-store.cjs');
const { ALIAS_PATTERN, saveAlias, getAlias } = require('./lib/alias-store.cjs');

const ROOT = __dirname;
const MAX_BODY_BYTES = 300_000;
const MIME = {
  '.css': 'text/css; charset=utf-8', '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
};

function json(res, status, body) {
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store, max-age=0',
    'x-content-type-options': 'nosniff',
  });
  res.end(JSON.stringify(body));
}

// Limite simples por IP para a criação de links (evita abuso do endpoint público).
const hits = new Map();
function rateLimited(req) {
  const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter(t => now - t < 3_600_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [key, list] of hits) if (!list.some(t => now - t < 3_600_000)) hits.delete(key);
  return recent.length > 40;
}

function sendFile(res, filename) {
  if (!fs.existsSync(filename) || !fs.statSync(filename).isFile()) {
    json(res, 404, { error: 'not_found' });
    return;
  }
  res.writeHead(200, {
    'content-type': MIME[path.extname(filename).toLowerCase()] || 'application/octet-stream',
    'cache-control': 'no-cache',
    'x-content-type-options': 'nosniff',
  });
  fs.createReadStream(filename).pipe(res);
}

async function readJson(req) {
  const contentType = String(req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
  if (contentType !== 'application/json') {
    const error = new Error('Content-Type must be application/json.');
    error.statusCode = 415;
    throw error;
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) {
      const error = new Error('Request body too large.');
      error.statusCode = 413;
      throw error;
    }
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    const error = new Error('Invalid JSON.');
    error.statusCode = 400;
    throw error;
  }
}

function verifyHeartbeatJwt(token) {
  const secret = process.env.MANUS_JWT_SECRET;
  if (!token || !secret || !process.env.MANUS_PROJECT_ID) return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  try {
    const header = JSON.parse(Buffer.from(parts[0], 'base64url').toString('utf8'));
    const claims = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
    if (!header || header.alg !== 'HS256' || !claims || typeof claims.exp !== 'number' || claims.exp <= Date.now() / 1000) return null;
    if (claims.nbf && claims.nbf > Date.now() / 1000) return null;
    if (claims.appId !== process.env.MANUS_PROJECT_ID || typeof claims.openId !== 'string' || !claims.openId.startsWith('cron_')) return null;
    const expected = createHmac('sha256', secret).update(`${parts[0]}.${parts[1]}`).digest();
    const actual = Buffer.from(parts[2], 'base64url');
    if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return null;
    return claims;
  } catch {
    return null;
  }
}

function sessionCookie(req) {
  const cookieHeader = String(req.headers.cookie || '');
  for (const part of cookieHeader.split(';')) {
    const index = part.indexOf('=');
    if (index < 0 || part.slice(0, index).trim() !== 'app_session_id') continue;
    try { return decodeURIComponent(part.slice(index + 1).trim()); }
    catch { return null; }
  }
  return null;
}

async function resolveScheduledTaskUid(token) {
  const base = String(process.env.MANUS_OAUTH_API_URL || '').replace(/\/+$/, '');
  if (!base) throw new Error('Scheduled identity service unavailable.');
  const response = await fetch(`${base}/webdev.v1.WebDevAuthPublicService/GetUserInfoWithJwt`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ jwt_token: token, project_id: process.env.MANUS_PROJECT_ID }),
    signal: AbortSignal.timeout(8_000),
  });
  if (!response.ok) throw new Error('Scheduled identity verification failed.');
  const identity = await response.json();
  if (!identity || identity.projectId !== process.env.MANUS_PROJECT_ID || typeof identity.taskUid !== 'string') {
    throw new Error('Scheduled identity is invalid.');
  }
  return identity.taskUid;
}

async function cleanupAuthorizedSchedule(req) {
  const token = sessionCookie(req);
  if (!verifyHeartbeatJwt(token)) return false;
  const taskUid = await resolveScheduledTaskUid(token);
  const [rows] = await getPool().execute(
    'SELECT 1 AS allowed FROM share_cleanup_authorizations WHERE task_uid = ? LIMIT 1', [taskUid]
  );
  if (!rows.length) return false;
  return purgeExpiredShares();
}

async function handle(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const pathname = url.pathname;
  const method = req.method || 'GET';

  if ((method === 'GET' || method === 'HEAD') && pathname === '/api/health') {
    try {
      await getPool().query('SELECT 1');
      json(res, 200, { ok: true });
    } catch {
      json(res, 503, { ok: false });
    }
    return;
  }

  if (method === 'POST' && pathname === '/api/shares') {
    if (process.env.NODE_ENV !== 'production' && process.env.MANUS_WEBDEV_TEST_ACTIVE !== '1') {
      json(res, 503, { error: 'short_links_unavailable_in_preview' });
      return;
    }
    try {
      const input = await readJson(req);
      const result = await createShare(input);
      json(res, 201, result);
    } catch (error) {
      const status = Number.isInteger(error.statusCode) ? error.statusCode : error instanceof TypeError || error instanceof RangeError ? 400 : 500;
      json(res, status, { error: status === 400 ? 'invalid_snapshot' : status === 413 ? 'request_too_large' : status === 415 ? 'unsupported_media_type' : status === 500 ? 'service_unavailable' : 'request_failed' });
    }
    return;
  }

  if (method === 'POST' && pathname === '/api/aliases') {
    if (rateLimited(req)) {
      json(res, 429, { error: 'too_many_requests' });
      return;
    }
    try {
      const input = await readJson(req);
      const result = await saveAlias({ snapshot: input.snapshot, alias: input.alias, owner: input.owner });
      json(res, result.updated ? 200 : 201, result);
    } catch (error) {
      const status = Number.isInteger(error.statusCode) ? error.statusCode : error instanceof TypeError || error instanceof RangeError ? 400 : 500;
      json(res, status, { error: status === 400 ? 'invalid_snapshot' : status === 413 ? 'request_too_large' : status === 415 ? 'unsupported_media_type' : 'service_unavailable' });
    }
    return;
  }

  const aliasMatch = pathname.match(/^\/api\/aliases\/([A-Za-z0-9-]{2,36})$/);
  if (method === 'GET' && aliasMatch) {
    if (!ALIAS_PATTERN.test(aliasMatch[1])) {
      json(res, 404, { error: 'share_not_found_or_expired' });
      return;
    }
    try {
      const result = await getAlias(aliasMatch[1]);
      if (!result) json(res, 404, { error: 'share_not_found_or_expired' });
      else json(res, 200, result);
    } catch {
      json(res, 503, { error: 'service_unavailable' });
    }
    return;
  }

  const shareMatch = pathname.match(/^\/api\/shares\/([A-Za-z0-9_-]+)$/);
  if (method === 'GET' && shareMatch) {
    if (!CODE_PATTERN.test(shareMatch[1])) {
      json(res, 404, { error: 'share_not_found_or_expired' });
      return;
    }
    try {
      const result = await getShare(shareMatch[1]);
      if (!result) json(res, 404, { error: 'share_not_found_or_expired' });
      else json(res, 200, result);
    } catch {
      json(res, 503, { error: 'service_unavailable' });
    }
    return;
  }

  if (method === 'POST' && pathname === '/api/scheduled/expire-shares') {
    try {
      const deleted = await cleanupAuthorizedSchedule(req);
      if (deleted === false) json(res, 403, { error: 'scheduled_call_not_authorized' });
      else json(res, 200, { ok: true, deleted });
    } catch {
      json(res, 503, { error: 'scheduled_cleanup_failed' });
    }
    return;
  }

  if (pathname === '/api' || pathname.startsWith('/api/')) {
    json(res, 404, { error: 'not_found' });
    return;
  }

  if (method !== 'GET' && method !== 'HEAD') {
    json(res, 405, { error: 'method_not_allowed' });
    return;
  }
  if (pathname === '/' || pathname === '/index.html' || pathname.startsWith('/s/')) {
    sendFile(res, path.join(ROOT, 'index.html'));
    return;
  }
  if (['/app.js', '/quiz-data.js', '/styles.css', '/manus-routes.json'].includes(pathname)) {
    sendFile(res, path.join(ROOT, pathname.slice(1)));
    return;
  }
  if (pathname.startsWith('/assets/')) {
    const name = pathname.slice('/assets/'.length);
    if (!/^[A-Za-z0-9_.-]+$/.test(name)) {
      json(res, 404, { error: 'not_found' });
      return;
    }
    sendFile(res, path.join(ROOT, 'assets', name));
    return;
  }
  json(res, 404, { error: 'not_found' });
}

function createServer() {
  return http.createServer((req, res) => {
    handle(req, res).catch(error => {
      console.error('[nexus-server]', error && error.code ? error.code : 'request_error');
      if (!res.headersSent) json(res, 500, { error: 'internal_error' });
      else res.destroy();
    });
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  createServer().listen(port, '0.0.0.0', () => console.log(`Nexus server listening on ${port}`));
}

module.exports = { createServer, handle, verifyHeartbeatJwt };
