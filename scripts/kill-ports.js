/**
 * Frees dev ports (5000 API, 5173/5174 Vite) on Windows by killing owning PIDs.
 * Usage: node scripts/kill-ports.js
 */
const { execSync } = require('child_process');

const PORTS = [5000, 5173, 5174];

function getPidsOnPort(port) {
  try {
    const output = execSync(`netstat -ano | findstr :${port}`, { encoding: 'utf8' });
    const pids = new Set();
    for (const line of output.split('\n')) {
      const trimmed = line.trim();
      if (!trimmed.includes('LISTENING')) continue;
      const parts = trimmed.split(/\s+/);
      const pid = parts[parts.length - 1];
      if (pid && pid !== '0') pids.add(pid);
    }
    return [...pids];
  } catch {
    return [];
  }
}

function killPid(pid) {
  try {
    execSync(`taskkill /PID ${pid} /F`, { stdio: 'ignore' });
    console.log(`  Stopped process PID ${pid}`);
    return true;
  } catch {
    return false;
  }
}

console.log('Freeing dev ports...');
let killed = 0;

for (const port of PORTS) {
  const pids = getPidsOnPort(port);
  if (pids.length === 0) {
    console.log(`  Port ${port}: free`);
    continue;
  }
  console.log(`  Port ${port}: in use by PID(s) ${pids.join(', ')}`);
  for (const pid of pids) {
    if (killPid(pid)) killed++;
  }
}

console.log(killed > 0 ? `Done — stopped ${killed} process(es).` : 'All ports are free.');
