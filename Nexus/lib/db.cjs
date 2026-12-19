'use strict';

const mysql = require('mysql2/promise');
let pool = null;

function getPool() {
  if (pool) return pool;
  if (!process.env.DATABASE_URL) throw new Error('Banco de dados indisponível.');

  const url = new URL(process.env.DATABASE_URL);
  const sslValue = url.searchParams.get('ssl');
  let ssl;
  if (sslValue && sslValue !== 'false') {
    if (sslValue === 'true') ssl = {};
    else {
      try { ssl = JSON.parse(sslValue); }
      catch { throw new Error('Configuração TLS do banco inválida.'); }
    }
  }

  pool = mysql.createPool({
    host: url.hostname,
    port: Number(url.port || 3306),
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: decodeURIComponent(url.pathname.replace(/^\//, '')),
    ssl,
    timezone: 'Z',
    waitForConnections: true,
    connectionLimit: 5,
    maxIdle: 2,
    idleTimeout: 240_000,
    queueLimit: 0,
  });
  return pool;
}

async function closePool() {
  if (!pool) return;
  const current = pool;
  pool = null;
  await current.end();
}

module.exports = { getPool, closePool };
