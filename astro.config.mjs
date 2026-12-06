// @ts-check
import fs from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const SITE_URL = 'https://rozerincode.github.io';

// Site haritasındaki <lastmod> için yazıların tarihleri (updated varsa o, yoksa date)
const postDir = new URL('./src/content/yazilar/', import.meta.url);
const lastmod = new Map(
  fs
    .readdirSync(postDir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const src = fs.readFileSync(new URL(f, postDir), 'utf8');
      const pick = (/** @type {string} */ key) => src.match(new RegExp(`^${key}:\\s*['"]?(\\d{4}-\\d{2}-\\d{2})`, 'm'))?.[1];
      return [`${SITE_URL}/yazilar/${f.replace(/\.md$/, '')}/`, pick('updated') ?? pick('date')];
    }),
);

export default defineConfig({
  site: SITE_URL,
  integrations: [
    sitemap({
      // Tek tek etiket sayfaları haritaya girmez (çoğu tek yazılık, ince içerik); /etiketler/ listesi kalır
      filter: (page) => !/\/etiketler\/[^/]+\/$/.test(page),
      serialize(item) {
        const date = lastmod.get(item.url);
        return date ? { ...item, lastmod: new Date(date).toISOString() } : item;
      },
    }),
  ],
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' }, wrap: true },
  },
});
