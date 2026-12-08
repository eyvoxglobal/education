import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Automatically uses relative base './' so deployments work seamlessly on
// GitHub Pages project URLs (https://user.github.io/repo/) and custom domains.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          firebase: ['firebase/app', 'firebase/auth', 'firebase/firestore']
        }
      }
    }
  }
});
