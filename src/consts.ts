export const SITE = {
  title: 'Rozerin Deveci',
  tagline: 'Teknoloji & İngilizce',
  description:
    'Bilgisayar mühendisliği öğrencisi Rozerin Deveci\'nin blogu: teknoloji kavramları ve İngilizce öğrenme notları, sade bir dille.',
  author: 'Rozerin Deveci',
  locale: 'tr_TR',
  github: 'https://github.com/rozerincode',
  linkedin: 'https://www.linkedin.com/in/rozerin-deveci',
  /** Google Search Console > HTML etiketi doğrulamasındaki content="..." değeri */
  googleVerification: 'SsAluNGSxSIzWoR0Pgb0ryb5OKwPBd4cCD4sibj5qIE',
  /** GoatCounter kod adı (ör. "rozerin" → rozerin.goatcounter.com). Boşsa sayaç yüklenmez. */
  goatcounter: 'rozerincode',
};

export const NAV = [
  { href: '/', label: 'Ana Sayfa' },
  { href: '/yazilar/', label: 'Yazılar' },
  { href: '/projeler/', label: 'Projeler' },
  { href: '/hakkimda/', label: 'Hakkımda' },
  { href: '/ozgecmis/', label: 'Özgeçmiş' },
];

export const CATEGORIES = {
  teknoloji: {
    label: 'Teknoloji',
    title: 'Teknoloji Kavramları',
    description: 'Yazılım ve bilgisayar dünyasındaki kavramlar, en sade halleriyle.',
  },
  ingilizce: {
    label: 'İngilizce',
    title: 'İngilizce Öğrenme',
    description: 'Gramer farkları, kalıplar ve öğrenirken tuttuğum notlar.',
  },
} as const;

export type CategoryKey = keyof typeof CATEGORIES;
