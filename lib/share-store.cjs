'use strict';

const { randomBytes } = require('node:crypto');
const { getPool } = require('./db.cjs');
const { normalizeSnapshot } = require('./share-snapshot.cjs');

const CODE_PATTERN = /^[A-Za-z0-9_-]{16}$/;

async function purgeExpiredShares() {
  const [result] = await getPool().execute(
    'DELETE FROM profile_shares WHERE expires_at <= UTC_TIMESTAMP()'
  );
  return result.affectedRows;
}

async function createShare(input) {
  const snapshot = normalizeSnapshot(input);
  const json = JSON.stringify(snapshot);
  const pool = getPool();
  await purgeExpiredShares();

  for (let attempt = 0; attempt < 3; attempt++) {
    const code = randomBytes(12).toString('base64url');
    try {
      await pool.execute(
        'INSERT INTO profile_shares (share_code, snapshot, expires_at) VALUES (?, ?, DATE_ADD(UTC_TIMESTAMP(), INTERVAL 90 DAY))',
        [code, json]
      );
      const [rows] = await pool.execute(
        'SELECT expires_at FROM profile_shares WHERE share_code = ?', [code]
      );
      const expiresAt = rows[0].expires_at instanceof Date
        ? rows[0].expires_at.toISOString()
        : new Date(`${rows[0].expires_at}Z`).toISOString();
      return { code, expiresAt };
    } catch (error) {
      if (error && error.code === 'ER_DUP_ENTRY') continue;
      throw error;
    }
  }
  throw new Error('Não foi possível gerar um código único.');
}

async function getShare(code) {
  if (!CODE_PATTERN.test(code)) return null;
  await purgeExpiredShares();
  const [rows] = await getPool().execute(
    'SELECT snapshot, expires_at FROM profile_shares WHERE share_code = ? AND expires_at > UTC_TIMESTAMP()',
    [code]
  );
  if (!rows.length) return null;
  const raw = rows[0].snapshot;
  const snapshot = typeof raw === 'string' ? JSON.parse(raw) : raw;
  const expiresAt = rows[0].expires_at instanceof Date
    ? rows[0].expires_at.toISOString()
    : new Date(`${rows[0].expires_at}Z`).toISOString();
  return { snapshot, expiresAt };
}

module.exports = { CODE_PATTERN, createShare, getShare, purgeExpiredShares };
