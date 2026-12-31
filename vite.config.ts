import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { localGalleryStoragePlugin } from './vite-plugin-local-storage';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), localGalleryStoragePlugin()],
  server: {
    port: 5173,
    strictPort: false,
  },
});
