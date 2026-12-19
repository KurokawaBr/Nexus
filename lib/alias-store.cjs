'use strict';

const { createHash, randomBytes } = require('node:crypto');
const { getPool } = require('./db.cjs');
const { normalizeSnapshot } = require('./share-snapshot.cjs');

const ALIAS_PATTERN = /^[A-Za-z0-9-]{2,36}$/;
const OWNER_PATTERN = /^[A-Za-z0-9_-]{20,80}$/;
const TTL_DAYS = 90;

// "Douglas B." -> "Douglas-B"
function aliasFromName(name) {
  const base = String(name || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 28).replace(/-+$/, '');
  return base.length >= 2 ? base : 'Explorador';
}

function hashOwner(owner) {
  return createHash('sha256').update(owner).digest('hex');
}

function randomSuffix() {
  const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
  const bytes = randomBytes(4);
  return Array.from(bytes, b => chars[b % chars.length]).join('');
}

function isoDate(value) {
  return value instanceof Date ? value.toISOString() : new Date(`${value}Z`).toISOString();
}

async function purgeExpiredAliases() {
  const [result] = await getPool().execute('DELETE FROM profile_aliases WHERE expires_at <= UTC_TIMESTAMP()');
  return result.affectedRows;
}

// Cria o alias a partir do nome. Quem prova ser o dono (segredo gerado no navegador) atualiza o mesmo alias;
// qualquer outra pessoa recebe um alias com sufixo, então ninguém sobrescreve o perfil de outro.
async function saveAlias({ snapshot: input, alias, owner }) {
  if (typeof owner !== 'string' || !OWNER_PATTERN.test(owner)) throw new TypeError('Identificação do dono inválida.');
  const snapshot = normalizeSnapshot(input);
  const json = JSON.stringify(snapshot);
  const ownerHash = hashOwner(owner);
  const pool = getPool();
  await purgeExpiredAliases();

  const base = aliasFromName(snapshot.profile.name);
  const candidates = [];
  if (typeof alias === 'string' && ALIAS_PATTERN.test(alias)) candidates.push(alias);
  if (!candidates.some(c => c.toLowerCase() === base.toLowerCase())) candidates.push(base);

  for (const candidate of candidates) {
    const [rows] = await pool.execute('SELECT alias, owner_hash FROM profile_aliases WHERE alias = ?', [candidate]);
    if (rows.length && rows[0].owner_hash === ownerHash) {
      await pool.execute(
        'UPDATE profile_aliases SET snapshot = ?, expires_at = DATE_ADD(UTC_TIMESTAMP(), INTERVAL ? DAY) WHERE alias = ?',
        [json, TTL_DAYS, rows[0].alias]
      );
      return { alias: rows[0].alias, updated: true };
    }
  }

  for (let attempt = 0; attempt < 6; attempt++) {
    const candidate = attempt === 0 ? base : `${base.slice(0, 31)}-${randomSuffix()}`;
    try {
      await pool.execute(
        'INSERT INTO profile_aliases (alias, owner_hash, snapshot, expires_at) VALUES (?, ?, ?, DATE_ADD(UTC_TIMESTAMP(), INTERVAL ? DAY))',
        [candidate, ownerHash, json, TTL_DAYS]
      );
      return { alias: candidate, updated: false };
    } catch (error) {
      if (error && error.code === 'ER_DUP_ENTRY') continue;
      throw error;
    }
  }
  throw new Error('Não foi possível reservar um nome para o link.');
}

// A leitura renova a validade (expiração deslizante de 90 dias).
async function getAlias(alias) {
  if (!ALIAS_PATTERN.test(alias)) return null;
  const pool = getPool();
  await purgeExpiredAliases();
  const [rows] = await pool.execute(
    'SELECT alias, snapshot, expires_at FROM profile_aliases WHERE alias = ? AND expires_at > UTC_TIMESTAMP()', [alias]
  );
  if (!rows.length) return null;
  const raw = rows[0].snapshot;
  const snapshot = typeof raw === 'string' ? JSON.parse(raw) : raw;
  await pool.execute(
    'UPDATE profile_aliases SET expires_at = DATE_ADD(UTC_TIMESTAMP(), INTERVAL ? DAY) WHERE alias = ?', [TTL_DAYS, rows[0].alias]
  );
  return { snapshot, alias: rows[0].alias, expiresAt: isoDate(rows[0].expires_at) };
}

module.exports = { ALIAS_PATTERN, OWNER_PATTERN, aliasFromName, saveAlias, getAlias, purgeExpiredAliases };
