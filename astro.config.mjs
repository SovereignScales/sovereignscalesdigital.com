import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://sovereignscalesdigital.com',
  integrations: [icon()],
  adapter: vercel(),
  vite: {
    plugins: [tailwindcss()],
  },
});
