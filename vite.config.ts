import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync } from 'fs';

const pkg = JSON.parse(readFileSync('./package.json', 'utf-8')) as {
  version: string;
};

// Demo page for local development (`npm run dev`). The widget itself is
// built by vite.widget.config.ts.
export default defineConfig({
  plugins: [react()],
  define: {
    __TICKETDESK_CHATBOT_VERSION__: JSON.stringify(pkg.version),
  },
  // Not 5173: in the Ticketdesk monorepo that's the dashboard's port.
  server: {
    port: 5180,
  },
  build: {
    outDir: 'demo-dist',
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
