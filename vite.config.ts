import { defineConfig, loadEnv } from 'vite';
import type { ViteDevServer } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { createTtsHandler } from './server/ttsHandler.mjs';

export default defineConfig(({ mode }) => {
  const runtimeEnv = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env ?? {};
  const env = { ...runtimeEnv, ...loadEnv(mode, '.', '') };
  const ttsHandler = createTtsHandler({ env });
  const ttsPlugin = {
    name: 'sunosahi-tts-api',
    configureServer(server: ViteDevServer) {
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
  };

  return {
    plugins: [react(), tailwindcss(), ttsPlugin],
    server: {
      port: 3000,
      host: true,
    },
    preview: {
      port: 3000,
      host: true,
    },
  };
});
