import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import { readFileSync } from 'fs';

const pkg = JSON.parse(
  readFileSync(resolve(__dirname, 'package.json'), 'utf-8')
) as { version: string };

// Builds the embeddable widget: a self-contained UMD script for <script>
// tags and CDNs, plus an ES module for bundlers. React is bundled in both.
export default defineConfig({
  plugins: [react()],
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
    __TICKETDESK_CHATBOT_VERSION__: JSON.stringify(pkg.version),
  },
  build: {
    lib: {
      entry: resolve(__dirname, 'src/widget-entry.tsx'),
      name: 'TicketdeskChatbot',
      fileName: (format) =>
        format === 'umd' ? 'ticketdesk-chatbot.min.js' : 'ticketdesk-chatbot.js',
      formats: ['umd', 'es'],
    },
    rollupOptions: {
      external: [],
      output: {
        globals: {},
        banner: `/*! ticketdesk-chatbot v${pkg.version} | MIT | https://github.com/ticketdesk-ai/ticketdesk-chatbot */`,
      },
    },
    target: 'es2020',
    cssCodeSplit: false,
    sourcemap: false,
    minify: 'esbuild',
  },
  esbuild: {
    legalComments: 'none',
  },
});
