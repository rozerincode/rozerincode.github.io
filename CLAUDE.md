# CLAUDE.md — Rozerin Deveci Blog

Bu dosya, yeni bir oturumda projeye kaldığımız yerden devam edebilmek için yazıldı. Önce bunu oku, sonra **Durum ve sıradaki işler** bölümüne bak.

## Proje özeti

- **Ne:** Rozerin Deveci'nin kişisel blogu. Konular: teknoloji kavramları ve İngilizce öğrenme notları. Okur kitlesi yeni başlayanlar.
- **Canlı adres:** https://rozerincode.github.io
- **Repo:** https://github.com/rozerincode/rozerincode.github.io (public, ana dal: `main`)
- **Teknoloji:** Astro 7 (statik çıktı), TypeScript, saf CSS. UI framework ve Tailwind yok.
- **Dil:** Site içeriği, commit mesajları ve kullanıcıyla iletişim **Türkçe**.

## Komutlar

```bash
npm install        # bağımlılıklar
npm run dev        # http://localhost:4321
npm run check      # astro check (tip kontrolü) — 0 hata olmalı
npm run build      # dist/ üretir — 26+ sayfa, hatasız
npm run preview    # build'i yerelde sunar
```

Elle deploy komutu **yok**. Yayın tamamen GitHub Actions ile yapılıyor (aşağıya bak).

## Yayın (deploy)

- `main`'e yapılan her push → `.github/workflows/deploy.yml` → `npm ci` → `astro check` → `build` → GitHub Pages.
- PR'larda aynı workflow sadece derleme testi yapar, yayın yapmaz.
- Dependabot (`.github/dependabot.yml`): npm haftalık (pazartesi), Actions aylık. PR testi geçerse birleştirilebilir. Kırılırsa nedeni araştır: büyük sürüm uyumsuzluğunda `ignore` kuralı ekle ve PR'ı açıklamalı kapat.
  - Aktif ignore: `typescript` semver-major (`@astrojs/check` 0.9.x sadece ^5 || ^6 destekliyor). Destek gelince kaldır.
- Pages ayarı: `build_type = workflow`. Eski `gh-pages` dalı 2026-11-29'da silindi; repoda sadece `main` var.
- Push'tan sonra doğrulama: `gh run watch <id> --exit-status`, ardından canlı adresi `curl` ile kontrol et.
- gh CLI token kapsamları: `repo`, `workflow`, `gist`, `read:org`.

## Klasör yapısı

```text
src/
  content/yazilar/*.md    # Blog yazıları (dosya adı = URL: /yazilar/<dosya-adi>/)
  content.config.ts       # Yazı şeması (zod)
  consts.ts               # SITE bilgileri, NAV menüsü, CATEGORIES, doğrulama/sayaç anahtarları
  utils.ts                # getPosts, readingTime, slugify (Türkçe karakter dönüşümlü), formatDate, getAllTags
  data/projeler.ts        # Projeler sayfasının verisi
  data/cv.ts              # Özgeçmiş verisi (/ozgecmis/ sayfası; telefon/e-posta yok)
  components/             # BaseHead (SEO/OG/tema betiği), Header, Footer, PostCard
  layouts/                # BaseLayout, PostLayout (içindekiler, etiketler, önceki/sonraki, JSON-LD)
  pages/                  # index, yazilar/, yazilar/[...slug], kategori/[kategori], etiketler/, hakkimda,
                          # projeler, ozgecmis (yazdır → tek sayfa PDF), 404, rss.xml.ts, robots.txt.ts
  styles/global.css       # Tema değişkenleri + .prose (Markdown) stilleri
public/                   # favicon.svg, og-default.png (1200x630), .nojekyll
```

## Yeni yazı ekleme

`src/content/yazilar/<kebab-case-ascii>.md`:

```yaml
---
title: 'Başlık'
description: 'Tek cümle, en fazla 160 karakter (şema sınırı 200).'
date: 2026-12-01
category: teknoloji   # veya: ingilizce (başka değer şemadan geçmez)
tags: [küçük-harf, türkçe]   # 2–4 etiket; slug'a otomatik çevrilir
draft: false          # true ise üretimde yayınlanmaz
# updated: 2026-12-10 # isteğe bağlı
---
```

Yazım kuralları:
- Gövdede `#` (H1) yok; `##` ve `###` kullan. 3'ten fazla `##` varsa içindekiler kutusu otomatik çıkar.
- Ton: samimi, sade ama teknik olarak doğru. Bir benzetme, somut örnek, gerekirse dil etiketli kod bloğu, bir `>` ipucu kutusu ve sonda `## Kısaca` (3–5 madde).
- Emoji yok. Siteler arası iç linkler `/yazilar/<slug>/` biçiminde.
- Yeni kategori eklemek için hem `content.config.ts` içindeki `z.enum` hem `consts.ts` içindeki `CATEGORIES` güncellenmeli.

## Tasarım kuralları

- Palet (kullanıcı kararı, 2026-12-03): **açık beyaz zemin + mavi/mor vurgu**. Pembe zemin kullanıcı isteğiyle kaldırıldı, geri getirme. Renkler sadece `global.css` içindeki CSS değişkenlerinden okunur. Sabit renk kodu yazma.
  - Açık tema: `--bg #fafafa`, `--ink #18181b`, `--ink-soft #52525b`, `--accent #4f46e5` (indigo), `--accent-2 #7c3aed` (mor), `--accent-3 #0ea5e9` (cyan)
  - Koyu tema: `:root[data-theme='dark']` (gece mavisi/siyah, `--accent #818cf8`). Tema `localStorage.theme` içinde saklanıyor.
  - `--accent` beyaz zeminde metin için yeterli kontrast veriyor (link, küçük etiket olabilir).
- Arka plan: sayfa üstünde ince ızgara (`--grid-line`, 44px) + mavi/mor/cyan ışıma (`--glow-a/b/c`), aşağı doğru kaybolur. Başlıktaki "Öğrendiklerimi" accent→accent-2 gradyan metin. Devre çizgisi/kod parçası/kalın ızgara reddedildi; pembe nokta deseni de beğenilmedi.
- Yazı tipi Poppins, **siteyle birlikte sunuluyor** (`@fontsource/poppins`, latin + latin-ext, 400/500/600/700). Google Fonts'a geri dönme (gizlilik). 4 dosya preload ediliyor, ölçüleri eşitlenmiş `'Poppins Fallback'` sayesinde CLS 0. Yeni bir yazı tipi ağırlığı eklenirse `BaseHead.astro` içine hem latin hem latin-ext import'unu ekle.
- Kalite çıtası: Lighthouse'ta her kategori ≥ 95 (şu an 99–100). Büyük görsel ya da yerleşim değişikliğinden sonra ölç: `CHROME_PATH=... npx lighthouse@12 <url> --preset=desktop`.
- Yerleşim: `.container` (1080px), yazılar `--prose` (68ch).
- Mobil kırılımlar: 720px (menü hamburgere döner), 640px, 960px (içindekiler gizlenir).
- Görsel değişikliklerden sonra masaüstünde (1366px), mobilde (390px, iframe yöntemi) ve koyu temada ekran görüntüsüyle kontrol et. Headless Chrome 500px'in altını düzgün çizemiyor; mobil için 390px genişliğinde iframe kullan.

## Gizlilik ve git kuralları

- Commit kimliği **repo-yerel**: `Rozerin` / GitHub noreply adresi. Global git ayarına dokunma.
- Kullanıcının **telefonu ve e-posta adresi** sitede, commit'lerde ve bu dosyada **yer almaz** (kullanıcı kararı; iletişim LinkedIn + GitHub).
- Okul adı **sadece** `/ozgecmis/` sayfasında görünür (kullanıcı onayı, 2026-11-29); blogun geri kalanına ve commit'lere yazılmaz.
- Kullanıcının kendi CV dosyası `rozerindeveciCV.html` proje kökünde durur ama `.gitignore`'da (telefon içerir). Asla commit etme; CV güncellemeleri `src/data/cv.ts` üzerinden yapılır.
- `PlaySmart` reposu private: Projeler sayfasında linksiz anılıyor. Kod linki eklenmez.
- Commit mesajları Türkçe, sonunda `Co-Authored-By` satırı bulunur.
- Uzak dal silme gibi geri alınamaz işlemler için kullanıcıdan onay al.

## Çalışma düzeni (orkestra modu)

- Global kural: Claude patron, `agy` çırak. Yazı taslağı, README ve benzeri hacimli ama basit işler agy'ye verilir. Mimari, hata ayıklama, git ve son kontrol Claude'da kalır.
- agy headless bilinen sorun: Prompt'un başına **"HİÇBİR ARAÇ, KOMUT VEYA DOSYA İŞLEMİ KULLANMA, cevabı doğrudan metin olarak yaz"** yazılmazsa boş döner. Görev metnini dosyaya yaz, bash'ten `agy -p "..." --mode plan` ile çalıştır. Paralel işler için `&` + `wait` kullan.
- agy'nin yazdığı her içerik teknik doğruluk açısından kontrol edilir. Aşırı genellemeler yumuşatılır.

## Tamamlandı sayılması için

1. `npm run check` → 0 hata, 0 uyarı
2. `npm run build` → hatasız
3. Görsel kontrol (görsel değişiklik varsa)
4. Push → Actions başarılı → canlı adres 200 dönüyor

## Durum ve sıradaki işler

_Son güncelleme: 2026-11-29 (oturum kapanışı; Actions yeşil, açık PR yok, çalışma alanı temiz. Bugün: GoatCounter, Git yazısı, Özgeçmiş + PDF, fotoğraf, sade arka plan, gh-pages silindi, uydurma cümleler temizlendi)_

### "Kaldığımız yerden devam edelim" denince

1. `git pull` → `git status` temiz mi bak; `gh run list --limit 3` ve `gh pr list` ile yayın ve Dependabot durumunu kontrol et.
2. Açık Dependabot PR'ı varsa: test yeşilse kullanıcıya birleştirmeyi öner, kırmızıysa nedenini teşhis et.
3. Kullanıcıya aşağıdaki **Bekleyen** listesini kısaca hatırlat ve nereden başlamak istediğini sor. Varsayılan öneri: önce son arka planı beğenip beğenmediğini sor (ince ayar gerekebilir), sonra Issues'tan sıradaki yazı.
4. Yeni yazıda düzen: agy taslak yazar (orkestra modu) → Claude doğruluk kontrolü → kullanıcı kendi deneyimini ekler → `Closes #N` ile commit.

**Tamamlandı**
- Statik HTML'den Astro'ya geçiş; yeni tasarım, koyu tema, mobil uyum
- 6 yazı: api-nedir, onbellek-cache, http-istek-yanit, used-to-would, make-do-farki, git-giris (kişisel kısım yok, kullanıcı isterse ekler)
- Hakkımda ve Projeler sayfaları; kategori, etiket, RSS, sitemap, robots, 404, SEO/OG/JSON-LD
- GitHub Actions ile otomatik yayın
- Tasarım yenilendi (2026-12-03): pembe → beyaz + mavi/mor, ızgara + ışıma arka plan; ana sayfada tekrar eden kategori kartları yerine "Konular" kutuları, son 6 yazı
- Özgeçmiş sayfası `/ozgecmis/` (menüde), "PDF olarak kaydet" = window.print, baskı CSS'i tek A4 sayfa ve her zaman açık tema. Hakkımda CV'deki gerçek bilgilerle güncellendi, LinkedIn eklendi (`SITE.linkedin`)
- Fotoğraf Hakkımda başlığında ve Özgeçmiş başlığında. Özgeçmiş'te eğitim: Siirt Üniversitesi + Viranşehir Fen Lisesi (Şanlıurfa; mezuniyet yılı bilinmiyor)
- Hakkımda'da profil fotoğrafı: `src/assets/rozerin.jpg` (kare kırpım, EXIF'siz), `astro:assets` ile WebP 2–8 kB. Ham fotoğraflar `.gitignore`'da
- Uydurma kişisel anı cümleleri temizlendi (5 cümle; http, used-to-would, make-do). Yeni yazılarda kişisel anı uydurulmaz, kullanıcı kendisi ekler
- GoatCounter: kod adı `rozerincode`, panel rozerincode.goatcounter.com, canlıda sayım doğrulandı
- Google Search Console: sahiplik doğrulandı (`SITE.googleVerification`), `sitemap-index.xml` gönderildi
- Yazı tipi siteye gömüldü, Lighthouse 99–100, Dependabot + PR derleme testi
- Yazı planı: GitHub Issues #2–#9, `yazı fikri` etiketi (6 teknoloji, 2 İngilizce). Yazı yayınlanınca ilgili issue commit mesajında `Closes #N` ile kapatılır.

**Bekleyen**
- [ ] Lise mezuniyet yılı (kullanıcı verirse `src/data/cv.ts`)
- [ ] Issues'taki 7 yazı fikri (#2–#4, #6–#9)
- [ ] Kullanıcı yeni beyaz + mavi/mor tasarımı canlıda görüp onaylayacak
- [ ] `public/og-default.png` (paylaşım görseli) hâlâ pembe; yeni palete göre yeniden üretilmeli

**Sonraya bırakılanlar (15+ yazıdan sonra)**
- Site içi arama (Pagefind), yorumlar (giscus), kendi alan adı
