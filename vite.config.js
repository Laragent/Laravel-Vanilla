import { defineConfig,loadEnv } from 'vite';
import laravel from 'laravel-vite-plugin';
import tailwindcss from '@tailwindcss/vite';

 // `VITE_` prefix.
  const env = loadEnv( process.cwd(), '')

export default defineConfig({
    server: {
    origin: env.VITE_APP_ENV=='local' ? env.VITE_APP_URL.replace(/-(8000)(?=\.)/, '-5173') : env.VITE_APP_URL
  },
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.js'],
            refresh: true,
        }),
        tailwindcss(),
    ],
});
