import express from 'express';
import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import { createServer as createViteServer } from 'vite';
import { attachSocketHandlers } from './socketHandlers.js';

const PORT = Number(process.env.PORT || 3000);

async function startDevServer() {
  const app = express();
  const httpServer = http.createServer(app);

  const io = new SocketIOServer(httpServer, {
    cors: { origin: true, credentials: true },
  });

  const manager = attachSocketHandlers(io);

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      game: 'Chnu Ana?',
      activeRooms: manager.rooms.size,
    });
  });

  const vite = await createViteServer({
    server: {
      middlewareMode: true,
      allowedHosts: true,
      hmr: { server: httpServer },
    },
    appType: 'spa',
  });

  app.use(vite.middlewares);

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`🇲🇦 Chnu Ana? Dev Server listening on http://0.0.0.0:${PORT}`);
  });
}

startDevServer();
