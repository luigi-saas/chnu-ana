import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // Firebase SDK is a lazy-loaded chunk (~250 kB) only fetched when a
    // database URL is configured; keep the warning threshold realistic.
    chunkSizeWarningLimit: 900,
  },
  server: {
    host: '0.0.0.0',
    allowedHosts: true,
    cors: true,
  },
});
