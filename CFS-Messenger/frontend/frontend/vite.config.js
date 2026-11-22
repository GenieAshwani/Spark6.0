import { defineConfig, loadEnv } from 'vite';

// The UI runs independently. Only API and WebSocket traffic goes to Spring Boot.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const backendUrl = env.BACKEND_URL || 'http://127.0.0.1:8080';
  const proxy = {
    '/api': { target: backendUrl, changeOrigin: true },
    '/ws': { target: backendUrl, changeOrigin: true, ws: true },
  };
  return {
    server: { host: 'localhost', port: 3000, strictPort: true, proxy },
    preview: { host: 'localhost', port: 3000, strictPort: true, proxy },
  };
});
