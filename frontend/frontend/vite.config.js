import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,       // 👈 Ensure dev server runs on 5174
    strictPort: true, // 👈 Prevent Vite from falling back to another port
    hmr: false
  }
});
