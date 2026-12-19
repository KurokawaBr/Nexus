'use strict';

const { getPool, closePool } = require('../lib/db.cjs');

async function main() {
  const taskUid = process.argv[2];
  if (!taskUid || taskUid.length > 255 || !/^[A-Za-z0-9_-]+$/.test(taskUid)) {
    throw new Error('Informe o taskUid retornado pelo agendador.');
  }
  await getPool().execute(
    'INSERT INTO share_cleanup_authorizations (task_uid) VALUES (?) ON DUPLICATE KEY UPDATE task_uid = VALUES(task_uid)',
    [taskUid]
  );
  console.log('Identidade do job de limpeza autorizada.');
}

main().then(closePool).catch(async error => {
  console.error(error.message || 'Falha ao autorizar o job de limpeza.');
  await closePool();
  process.exitCode = 1;
});
