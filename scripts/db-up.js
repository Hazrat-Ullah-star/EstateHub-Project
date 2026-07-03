/**
 * Starts PostgreSQL for local development.
 * Tries Docker first; falls back to embedded-postgres if Docker is unavailable.
 */
const { execSync, spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const PID_FILE = path.join(ROOT, '.embedded-pg.pid');
const DATA_DIR = path.join(ROOT, '.pgdata');

function isDockerAvailable() {
  try {
    execSync('docker info', { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

function isPortOpen(port = 5432) {
  try {
    const output = execSync(`netstat -ano | findstr :${port}`, { encoding: 'utf8' });
    return output.includes('LISTENING');
  } catch {
    return false;
  }
}

function startDockerPostgres() {
  console.log('Starting PostgreSQL via Docker...');
  execSync('docker compose up -d postgres', { cwd: ROOT, stdio: 'inherit' });
  console.log('Docker PostgreSQL container started.');
}

function isProcessAlive(pid) {
  try {
    execSync(`tasklist /FI "PID eq ${pid}"`, { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

function clearStalePidFile() {
  if (!fs.existsSync(PID_FILE)) return;
  try {
    const { pid } = JSON.parse(fs.readFileSync(PID_FILE, 'utf8'));
    if (!isProcessAlive(pid)) {
      fs.unlinkSync(PID_FILE);
    }
  } catch {
    fs.unlinkSync(PID_FILE);
  }
}

function startEmbeddedPostgres() {
  console.log('Docker unavailable — starting embedded PostgreSQL...');
  console.log('(Install/start Docker Desktop for the recommended setup.)\n');

  clearStalePidFile();

  if (fs.existsSync(PID_FILE)) {
    console.log('Embedded PostgreSQL is already running.');
    return;
  }

  if (isPortOpen(5432)) {
    console.log('Port 5432 is already in use — assuming PostgreSQL is running.');
    return;
  }

  const scriptPath = path.join(__dirname, 'start-embedded-pg.js');
  const logPath = path.join(ROOT, '.embedded-pg.log');
  const logFd = fs.openSync(logPath, 'a');

  const child = spawn(process.execPath, [scriptPath], {
    detached: true,
    stdio: ['ignore', logFd, logFd],
    cwd: ROOT,
    env: process.env,
  });

  child.unref();
  fs.writeFileSync(PID_FILE, JSON.stringify({ pid: child.pid, mode: 'embedded' }));
  console.log(`Embedded PostgreSQL starting (PID ${child.pid}). Logs: .embedded-pg.log`);
}

async function main() {
  clearStalePidFile();

  if (isPortOpen(5432)) {
    console.log('PostgreSQL already listening on port 5432.');
    return;
  }

  if (isDockerAvailable()) {
    try {
      startDockerPostgres();
      return;
    } catch (err) {
      console.warn('Docker start failed, falling back to embedded PostgreSQL...');
    }
  }

  startEmbeddedPostgres();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
