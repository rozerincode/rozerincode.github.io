# Rozerin Deveci — Kişisel Blog

Astro 7 ile geliştirilmiş; teknoloji kavramları ve İngilizce öğrenme notlarının paylaşıldığı statik kişisel blog.

Canlı site: [https://rozerincode.github.io](https://rozerincode.github.io)

## Özellikler

- Content Collections tabanlı Markdown yazılar
- Kategori ve etiket sayfaları
- RSS beslemesi (`/rss.xml`) ve sitemap desteği
- Açık ve koyu tema desteği
- Mobil uyumlu (responsive) tasarım
- SEO ve Open Graph meta etiketleri
- Otomatik okuma süresi hesaplama
- Yazı içi içindekiler (Table of Contents)
- Yazılar arası önceki ve sonraki yazı bağlantıları

## Komutlar

Projeyi yerel ortamda çalıştırmak ve yayınlamak için aşağıdaki komutları kullanabilirsiniz:

| Komut | Açıklama |
| :--- | :--- |
| `npm install` | Proje bağımlılıklarını yükler. |
| `npm run dev` | Geliştirme sunucusunu `http://localhost:4321` adresinde başlatır. |
| `npm run build` | Siteyi üretim için derler. |
| `npm run preview` | Derlenen siteyi yerel ortamda önizler. |
| `npm run check` | TypeScript ve Astro tip kontrolünü çalıştırır. |

## Klasör Yapısı

```text
├── public/                 # Favicon ve Open Graph (og) görseli gibi statik dosyalar
└── src/
    ├── components/         # Tekrar kullanılabilir arayüz bileşenleri
    ├── content/
    │   └── yazilar/        # Markdown formatındaki blog yazıları
    ├── data/
    │   └── projeler.ts     # Projeler sayfası verisi
    ├── layouts/            # Sayfa şablonları
    ├── pages/              # Site sayfaları ve yönlendirmeler
    ├── styles/
    │   └── global.css      # Tema renkleri (CSS değişkenleri) ve genel stiller
    └── consts.ts           # Site adı, menü öğeleri ve kategoriler
```

## Yeni Yazı Ekleme

Yeni bir blog yazısı eklemek için `src/content/yazilar/` dizini altında `dosya-adi.md` şeklinde bir dosya oluşturun. Oluşturulan yazının adresi otomatik olarak `/yazilar/dosya-adi/` olacaktır.

Yazı dosyasının en üstünde aşağıdaki frontmatter yapısını kullanabilirsiniz:

```yaml
---
title: "Yazı Başlığı"
description: "Yazının kısa açıklaması."
date: 2026-12-01
category: teknoloji # veya ingilizce
tags: [ornek, etiket]
draft: false # true ise yayınlanmaz
---
```

## Yayınlama

`main` dalına yapılan her push, GitHub Actions (`.github/workflows/deploy.yml`) ile otomatik olarak derlenip GitHub Pages'e yayınlanır. Yazıları doğrudan GitHub web arayüzünden düzenleyip kaydetmek de yeterlidir. İlerlemeyi reponun **Actions** sekmesinden takip edebilirsiniz.

## Ziyaretçi Sayacı ve Search Console

`src/consts.ts` içindeki `googleVerification` (Google Search Console HTML etiketi değeri) ve `goatcounter` (GoatCounter kod adı) alanları doldurulduğunda ilgili etiketler otomatik olarak sayfalara eklenir.

## Kalite

Lighthouse (Kasım 2026, mobil ve masaüstü; ana sayfa, yazı ve Hakkımda sayfaları):

| Performans | Erişilebilirlik | En iyi uygulamalar | SEO |
| :---: | :---: | :---: | :---: |
| 99–100 | 100 | 100 | 100 |

- Yazı tipi (Poppins) siteyle birlikte sunulur; üçüncü taraf istek ve çerez yoktur.
- Bağımlılıklar Dependabot ile haftalık güncellenir; her PR otomatik olarak derlenip tip kontrolünden geçer.
