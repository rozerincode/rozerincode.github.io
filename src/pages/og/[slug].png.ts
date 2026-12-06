// Her yazı için paylaşım görseli (1200x630 PNG) derleme sırasında üretilir.
// LinkedIn, WhatsApp vb. linki paylaşınca bu görsel görünür.
import fs from 'node:fs';
import path from 'node:path';
import type { APIContext } from 'astro';
import satori from 'satori';
import sharp from 'sharp';
import { CATEGORIES, SITE } from '../../consts';
import { getPosts, type Post } from '../../utils';

// Görsel CSS değişkenlerini okuyamaz: değerler global.css'teki açık temayla aynı tutulmalı.
const COLORS = { bg: '#f7c6d3', ink: '#6b1436', inkSoft: '#8a2e52', accent: '#d6336c' };

const fontDir = path.join(process.cwd(), 'node_modules/@fontsource/poppins/files');
const font = (subset: string, weight: 400 | 700) => ({
  name: subset === 'latin' ? 'Poppins' : 'Poppins Ext',
  weight,
  style: 'normal' as const,
  data: fs.readFileSync(path.join(fontDir, `poppins-${subset}-${weight}-normal.woff`)),
});
// latin + latin-ext: Türkçe harflerin bir kısmı (ğ, ş, İ) latin-ext dosyasında.
// Aynı adı taşırlarsa satori birini yok sayıyor; bu yüzden ayrı adlarla yüklenip sırayla denenir.
const fonts = [font('latin', 400), font('latin', 700), font('latin-ext', 400), font('latin-ext', 700)];

export async function getStaticPaths() {
  const posts = await getPosts();
  return posts.map((post) => ({ params: { slug: post.id }, props: { post } }));
}

const el = (type: string, style: Record<string, unknown>, children?: unknown) => ({
  type,
  props: { style, children },
});

export async function GET({ props }: APIContext) {
  const { post } = props as { post: Post };
  const { title, category } = post.data;
  const titleSize = title.length > 60 ? 60 : title.length > 36 ? 70 : 80;

  const tree = el(
    'div',
    {
      // padding genişliğe eklendiği için kutu kenarlardan konumlandırılır
      position: 'absolute',
      top: 72,
      bottom: 72,
      left: 80,
      right: 80,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      color: COLORS.ink,
    },
    [
      el('div', { display: 'flex', alignItems: 'center', gap: 20 }, [
        el(
          'div',
          {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 64,
            height: 64,
            borderRadius: 18,
            backgroundColor: COLORS.ink,
            color: COLORS.bg,
            fontSize: 34,
            fontWeight: 700,
          },
          'R',
        ),
        el('div', { fontSize: 32, fontWeight: 700 }, SITE.title),
      ]),
      el('div', { display: 'flex', flexDirection: 'column', gap: 24, width: '100%' }, [
        el(
          'div',
          { fontSize: 28, fontWeight: 700, color: COLORS.inkSoft, letterSpacing: 3 },
          // CSS uppercase Türkçe bilmez (i → I); İ için tr kuralıyla çevrilir
          CATEGORIES[category].label.toLocaleUpperCase('tr-TR'),
        ),
        el('div', { display: 'flex', width: '100%', fontSize: titleSize, fontWeight: 700, lineHeight: 1.15 }, title),
      ]),
      el('div', { display: 'flex', width: 120, height: 8, flexShrink: 0, borderRadius: 4, backgroundColor: COLORS.accent }, ''),
    ],
  );

  const page = el(
    'div',
    { display: 'flex', width: 1200, height: 630, backgroundColor: COLORS.bg, fontFamily: 'Poppins, "Poppins Ext"' },
    [tree],
  );

  const svg = await satori(page as Parameters<typeof satori>[0], { width: 1200, height: 630, fonts });
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
}
