'use strict';

const { migrate } = require('../lib/migrate.cjs');
const { closePool } = require('../lib/db.cjs');

migrate().then(() => {
  console.log('Schema Nexus pronto.');
}).then(closePool).catch(async error => {
  console.error('[nexus-migrate]', error && error.code ? error.code : 'migration_failed', error && error.message);
  await closePool();
  process.exitCode = 1;
});
