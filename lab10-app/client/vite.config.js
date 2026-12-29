import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The frontend runs on http://localhost:3000 while coding, and /api calls
// are passed to the backend on http://localhost:5000.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    strictPort: true,
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
});
