import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import visitApiHandler from './api/visit.js';

function localVisitApiPlugin() {
  return {
    name: 'local-visit-api-middleware',
    configureServer(server) {
      server.middlewares.use('/api/visit', (req, res) => {
        visitApiHandler(req, res);
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api/visit', (req, res) => {
        visitApiHandler(req, res);
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localVisitApiPlugin()],
  build: {
    sourcemap: false,
  },
});
