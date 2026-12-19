'use strict';

const fs = require('node:fs/promises');
const path = require('node:path');
const { getPool } = require('./db.cjs');

async function migrate() {
  const sql = await fs.readFile(path.join(__dirname, '..', 'migrations', '001_profile_shares.sql'), 'utf8');
  const statements = sql.split(';').map(value => value.trim()).filter(Boolean);
  const connection = await getPool().getConnection();
  try {
    for (const statement of statements) await connection.query(statement);
  } finally {
    connection.release();
  }
}

module.exports = { migrate };
