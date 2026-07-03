/**
 * Runs embedded PostgreSQL in the foreground (spawned by db-up.js).
 */
const EmbeddedPostgres = require('embedded-postgres').default;
const path = require('path');
const fs = require('fs');

const ROOT = path.join(__dirname, '..');
const DATA_DIR = path.join(ROOT, '.pgdata');
const PID_FILE = path.join(ROOT, '.embedded-pg.pid');

async function main() {
  const pg = new EmbeddedPostgres({
    databaseDir: DATA_DIR,
    user: 'estateuser',
    password: 'estatepassword',
    port: 5432,
    persistent: true,
  });

  await pg.initialise();
  await pg.start();

  try {
    await pg.createDatabase('estatehub');
  } catch {
    // database may already exist
  }

  console.log('Embedded PostgreSQL ready at postgresql://estateuser:estatepassword@localhost:5432/estatehub');

  const shutdown = async () => {
    try {
      await pg.stop();
    } catch {
      // ignore
    }
    if (fs.existsSync(PID_FILE)) fs.unlinkSync(PID_FILE);
    process.exit(0);
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);

  // Keep process alive
  setInterval(() => {}, 60_000);
}

main().catch((err) => {
  console.error('Failed to start embedded PostgreSQL:', err);
  if (fs.existsSync(PID_FILE)) fs.unlinkSync(PID_FILE);
  process.exit(1);
});
