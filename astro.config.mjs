// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';

// TODO: troque pela URL final quando fizer o deploy (Vercel / Cloudflare Pages)
export default defineConfig({
  site: 'https://rique.dev',
  integrations: [icon()],
  vite: {
    plugins: [tailwindcss()],
  },
});
