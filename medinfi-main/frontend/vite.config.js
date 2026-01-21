import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,       // Set dev server port to 3000
    host: 'localhost' // Explicitly set host for local access
  },
  build: {
    outDir: 'dist',   // Output folder for production build
    sourcemap: true   // Generate source maps for easier debugging
  }
});
