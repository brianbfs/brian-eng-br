// @ts-check
import { defineConfig } from 'astro/config';

const rawBase = process.env.BASE_PATH || '/';
const base = rawBase === '/' ? '/' : `/${rawBase.replace(/^\/|\/$/g, '')}/`;
const noindex = String(process.env.SITE_NOINDEX || 'false');

export default defineConfig({
  site: 'https://www.brian.eng.br',
  base,
  outDir: 'preview',
  trailingSlash: 'never',
  compressHTML: true,
  build: {
    format: 'directory',
  },
  vite: {
    define: {
      'import.meta.env.SITE_NOINDEX': JSON.stringify(noindex),
    },
  },
});
