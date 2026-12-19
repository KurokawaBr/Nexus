'use strict';

const fs = require('node:fs/promises');
const path = require('node:path');
const { getPool } = require('./db.cjs');

// Aplica todas as migrações em ordem. Todas usam CREATE TABLE IF NOT EXISTS, então podem rodar a cada deploy.
async function migrate() {
  const dir = path.join(__dirname, '..', 'migrations');
  const files = (await fs.readdir(dir)).filter(name => name.endsWith('.sql')).sort();
  const connection = await getPool().getConnection();
  try {
    for (const file of files) {
      const sql = await fs.readFile(path.join(dir, file), 'utf8');
      const statements = sql.split(';').map(value => value.trim()).filter(Boolean);
      for (const statement of statements) await connection.query(statement);
    }
  } finally {
    connection.release();
  }
}

module.exports = { migrate };
