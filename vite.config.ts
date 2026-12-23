import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  // Solo en desarrollo: en `build` la clave quedaría incrustada en el JavaScript público.
  const apiKey = command === 'serve' ? env.GEMINI_API_KEY ?? '' : '';
  return {
    base: './',
    plugins: [react()],
    define: { 'process.env.API_KEY': JSON.stringify(apiKey) },
  };
});
