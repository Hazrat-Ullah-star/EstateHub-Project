/**
 * Waits for PostgreSQL to accept connections before running db:push / db:seed.
 * Usage: node scripts/wait-for-db.js
 */
const net = require('net');

const HOST = process.env.DB_HOST || 'localhost';
const PORT = Number(process.env.DB_PORT || 5432);
const MAX_ATTEMPTS = 30;
const DELAY_MS = 2000;

function tryConnect() {
  return new Promise((resolve) => {
    const socket = net.createConnection({ host: HOST, port: PORT }, () => {
      socket.end();
      resolve(true);
    });
    socket.on('error', () => {
      socket.destroy();
      resolve(false);
    });
    socket.setTimeout(3000, () => {
      socket.destroy();
      resolve(false);
    });
  });
}

async function main() {
  console.log(`Waiting for PostgreSQL at ${HOST}:${PORT}...`);

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const ready = await tryConnect();
    if (ready) {
      console.log('PostgreSQL is ready.');
      process.exit(0);
    }
    console.log(`  Attempt ${attempt}/${MAX_ATTEMPTS} — not ready yet, retrying in ${DELAY_MS / 1000}s...`);
    await new Promise((r) => setTimeout(r, DELAY_MS));
  }

  console.error('\nCould not connect to PostgreSQL.');
  console.error('Make sure Docker Desktop is running, then run:');
  console.error('  docker compose up -d postgres');
  process.exit(1);
}

main();
