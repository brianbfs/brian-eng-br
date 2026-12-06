// @ts-check
import { defineConfig } from 'astro/config';

const rawBase = process.env.BASE_PATH || '/';
const base = rawBase === '/' ? '/' : `/${rawBase.replace(/^\/|\/$/g, '')}/`;
const noindex = String(process.env.SITE_NOINDEX || 'false');
const showFuturePosts = String(process.env.SHOW_FUTURE_POSTS || '');

export default defineConfig({
  site: 'https://www.brian.eng.br',
  base,
  outDir: 'preview',
  trailingSlash: 'always',
  compressHTML: true,
  build: {
    format: 'directory',
  },
  vite: {
    define: {
      'import.meta.env.SITE_NOINDEX': JSON.stringify(noindex),
      'import.meta.env.SHOW_FUTURE_POSTS': JSON.stringify(showFuturePosts),
    },
  },
});
