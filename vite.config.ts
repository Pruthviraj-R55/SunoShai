import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { createTtsHandler } from './server/ttsHandler.mjs';

const ttsHandler = createTtsHandler();

export default defineConfig({
  plugins: [react(), tailwindcss()],
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      try {
        if (!(await ttsHandler(req, res))) next();
      } catch {
        if (!res.headersSent) {
          res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ error: 'tts_server_error' }));
        }
      }
    });
  },
  server: {
    port: 3000,
    host: true,
  },
  preview: {
    port: 3000,
    host: true,
  },
});
