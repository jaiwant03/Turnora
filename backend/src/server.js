import http from 'http';
import { createApp } from './app.js';
import { connectDB, disconnectDB } from './config/db.js';
import { env } from './config/env.js';
import { initQueueSocket } from './sockets/queueSocket.js';

async function startServer() {
  await connectDB();

  const app = createApp();
  const httpServer = http.createServer(app);
  initQueueSocket(httpServer);

  httpServer.listen(env.PORT, () => {
    console.log(`TURNORA backend listening on http://localhost:${env.PORT} (${env.NODE_ENV})`);
  });

  const shutdown = async (signal) => {
    console.log(`\nReceived ${signal}. Shutting down gracefully...`);
    httpServer.close(async () => {
      await disconnectDB();
      process.exit(0);
    });
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

startServer().catch((err) => {
  console.error('Failed to start TURNORA backend:', err);
  process.exit(1);
});
