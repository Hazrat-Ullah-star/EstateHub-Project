import http from 'http';
import app from './app';
import { initSocket } from './socket';

if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET environment variable is required');
}

const PORT = Number(process.env.PORT) || 5000;

const server = http.createServer(app);
initSocket(server);

server.on('error', (error: NodeJS.ErrnoException) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Stop the other process and try again.`);
    console.error(`Windows: netstat -ano | findstr :${PORT}  then  taskkill /PID <pid> /F`);
  } else {
    console.error('Server error:', error);
  }
  process.exit(1);
});

server.listen(PORT, () => {
  console.log(`===================================================`);
  console.log(`🚀 EstateHub Server running on http://localhost:${PORT}`);
  console.log(`🔌 WebSockets listening for events`);
  console.log(`===================================================`);
});
