import { defineConfig } from 'vite';
import mkcert from 'vite-plugin-mkcert';

export default defineConfig({
  plugins: [mkcert()],
  server: {
    https: true,
    host: true,
    port: 5173
  },
  build: {
    target: 'es2022',
    sourcemap: false
  }
});