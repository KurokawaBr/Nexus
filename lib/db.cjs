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

  // MySQL 9 usa caching_sha2_password; sem TLS o mysql2 exige allowPublicKeyRetrieval (ok na rede privada da Railway).
  const allowPublicKeyRetrieval = url.searchParams.get('allowPublicKeyRetrieval') === 'true' || (!ssl && /\.railway\.internal$/.test(url.hostname));

  pool = mysql.createPool({
    host: url.hostname,
    port: Number(url.port || 3306),
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: decodeURIComponent(url.pathname.replace(/^\//, '')),
    ssl,
    allowPublicKeyRetrieval,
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
