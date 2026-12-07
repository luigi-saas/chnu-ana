import express from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { Server as SocketIOServer } from 'socket.io';
import { attachSocketHandlers } from './socketHandlers.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);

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

const distPath = path.resolve(__dirname, '../dist');
app.use(express.static(distPath));

app.get('*', (_req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

httpServer.listen(PORT, '0.0.0.0', () => {
  console.log(`🇲🇦 Chnu Ana? Production Server listening on http://0.0.0.0:${PORT}`);
});
