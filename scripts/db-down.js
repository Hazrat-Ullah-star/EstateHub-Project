/**
 * Stops embedded PostgreSQL started by db-up.js.
 */
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const PID_FILE = path.join(__dirname, '..', '.embedded-pg.pid');

if (!fs.existsSync(PID_FILE)) {
  console.log('No embedded PostgreSQL process found.');
  process.exit(0);
}

try {
  const { pid } = JSON.parse(fs.readFileSync(PID_FILE, 'utf8'));
  execSync(`taskkill /PID ${pid} /T /F`, { stdio: 'ignore' });
  console.log(`Stopped embedded PostgreSQL (PID ${pid}).`);
} catch {
  console.log('Embedded PostgreSQL process was not running.');
}

fs.unlinkSync(PID_FILE);
