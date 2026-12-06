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
- Gövdede `#` (H1) yok; `##` ve `###` kullan. En az 3 `##` varsa içindekiler kutusu otomatik çıkar (960px altında gizli).
- Ton: samimi, sade ama teknik olarak doğru. Bir benzetme, somut örnek, gerekirse dil etiketli kod bloğu, bir `>` ipucu kutusu ve sonda `## Kısaca` (3–5 madde).
- Emoji yok. Siteler arası iç linkler `/yazilar/<slug>/` biçiminde.
- Yeni kategori eklemek için hem `content.config.ts` içindeki `z.enum` hem `consts.ts` içindeki `CATEGORIES` güncellenmeli.

## Tasarım kuralları

- Pembe palet **korunacak** (kullanıcı kararı, 2026-12-03'te yeniden teyit edildi). 2026-12-03'te iki yeniden tasarım denendi (beyaz + mavi/mor ızgara-ışıma; sıcak beyaz + liste düzeni), ikisi de "çok kötü" bulundu ve geri alındı. **Kullanıcı açıkça istemedikçe tasarıma, renge, düzene dokunma**; istenirse önce yerelde (`npm run build` + `npx astro preview`) göster, onay gelmeden push etme. Renkler sadece `global.css` içindeki CSS değişkenlerinden okunur. Sabit renk kodu yazma.
  - Açık tema: `--bg #f7c6d3`, `--ink #6b1436`, `--ink-soft #8a2e52` (kontrast için koyulaştırıldı, açmayın), `--accent #d6336c`
  - Koyu tema: `:root[data-theme='dark']` (mürdüm tonları). Tema `localStorage.theme` içinde saklanıyor.
- `--accent` pembe zemin üzerinde küçük metin için yetersiz kontrast veriyor. Sadece vurgu, çizgi ve beyaz kart içinde kullan.
- Yazı tipi Poppins, **siteyle birlikte sunuluyor** (`@fontsource/poppins`, latin + latin-ext, 400/500/600/700). Google Fonts'a geri dönme (gizlilik). 4 dosya preload ediliyor, ölçüleri eşitlenmiş `'Poppins Fallback'` sayesinde CLS 0. Yeni bir yazı tipi ağırlığı eklenirse `BaseHead.astro` içine hem latin hem latin-ext import'unu ekle.
- Sitede **yazı sayısı gösterilmez** (kullanıcı kararı, 2026-12-06): yazılar sayfası, ana sayfa terminal kutusu (`ls konular/` gösterir) ve etiket sayfalarından kaldırıldı. Geri ekleme.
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
- `git push` için kullanıcının açık onayı ("gönder") gerekir; Claude Code izin denetimi onaysız push'u engelliyor. Değişiklikleri önce yerelde commit et, kullanıcı localhost'ta bakıp "gönder" deyince push et.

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

_Son güncelleme: 2026-12-06 (oturum kapanışı; Actions yeşil, açık PR yok, çalışma alanı temiz. Bugün: proje analizi, SEO/erişilebilirlik iyileştirmeleri, yazılara özel paylaşım görselleri, yazı sayıları kaldırıldı)_

### "Kaldığımız yerden devam edelim" denince

1. `git pull` → `git status` temiz mi bak; `gh run list --limit 3` ve `gh pr list` ile yayın ve Dependabot durumunu kontrol et.
2. Açık Dependabot PR'ı varsa: test yeşilse kullanıcıya birleştirmeyi öner, kırmızıysa nedenini teşhis et.
3. Kullanıcıya aşağıdaki **Bekleyen** listesini kısaca hatırlat ve nereden başlamak istediğini sor. Varsayılan öneri: Issues'tan sıradaki yazı (#3 Arduino). Tasarım konusunu kullanıcı açmadıkça açma.
4. Yeni yazıda düzen: agy taslak yazar (orkestra modu) → Claude doğruluk kontrolü → kullanıcı kendi deneyimini ekler → `Closes #N` ile commit.

**Tamamlandı**
- Statik HTML'den Astro'ya geçiş; yeni tasarım, koyu tema, mobil uyum
- 6 yazı: api-nedir, onbellek-cache, http-istek-yanit, used-to-would, make-do-farki, git-giris (kişisel kısım yok, kullanıcı isterse ekler)
- Hakkımda ve Projeler sayfaları; kategori, etiket, RSS, sitemap, robots, 404, SEO/OG/JSON-LD
- GitHub Actions ile otomatik yayın
- Arka plan: sadece sayfa üstünde ince nokta deseni (`--dot`) + yumuşak ışıma (`--glow-a/b`), aşağı doğru kaybolur. Teknoloji hissi terminal ve mono detaylardan gelir. Devre çizgisi/kod parçası/kalın ızgara denendi, kullanıcı "profesyonel değil" dedi: geri getirme
- 2026-12-03 düzeltmeleri (tasarım aynı): ana sayfada "Son yazılar"daki yazılar kategori bölümlerinde tekrar edilmiyor; başlıktaki "Öğrendiklerimi" vurgu şeridi kaldırıldı, başlık `text-wrap: balance`; footer'a LinkedIn eklendi, "Astro ile yapıldı" kaldırıldı; yazı açıklamalarında hitap "sen"; link alt çizgileri tek global stil (`global.css` içindeki `a`: 1px, soluk, offset 0.25em); Hakkımda'da İlgi alanları kutusu Özgeçmiş başlık stiline getirildi ve sayfa başlığıyla aynı hizadan başlıyor, İletişim'deki boşluk hatası düzeltildi
- Özgeçmiş sayfası `/ozgecmis/` (menüde), "PDF olarak kaydet" = window.print, baskı CSS'i tek A4 sayfa ve her zaman açık tema. Hakkımda CV'deki gerçek bilgilerle güncellendi, LinkedIn eklendi (`SITE.linkedin`)
- Fotoğraf Hakkımda başlığında ve Özgeçmiş başlığında. Özgeçmiş'te eğitim: Siirt Üniversitesi + Viranşehir Fen Lisesi (Şanlıurfa; mezuniyet yılı bilinmiyor)
- Hakkımda'da profil fotoğrafı: `src/assets/rozerin.jpg` (kare kırpım, EXIF'siz), `astro:assets` ile WebP 2–8 kB. Ham fotoğraflar `.gitignore`'da
- Uydurma kişisel anı cümleleri temizlendi (5 cümle; http, used-to-would, make-do). Yeni yazılarda kişisel anı uydurulmaz, kullanıcı kendisi ekler
- GoatCounter: kod adı `rozerincode`, panel rozerincode.goatcounter.com, canlıda sayım doğrulandı
- Google Search Console: sahiplik doğrulandı (`SITE.googleVerification`), `sitemap-index.xml` gönderildi
- Yazı tipi siteye gömüldü, Lighthouse 99–100, Dependabot + PR derleme testi
- 2026-12-06 analiz sonrası (görünüm değişmedi): her yazıya otomatik paylaşım görseli `src/pages/og/[slug].png.ts` (satori + sharp, `/og/<slug>.png`; renkler global.css açık temayla elle eşit tutulur); JSON-LD'ye image/publisher; tek yazılık etiket sayfaları `noindex`, etiket sayfaları sitemap'te yok; sitemap'te yazılar için `lastmod` (`astro.config.mjs` frontmatter'dan okur); kategoriyle çakışan `ingilizce` etiketi kaldırıldı (kategori adını etiket olarak kullanma); mobil menü Escape/dışarı tıklama ile kapanır, tema düğmesinde `aria-pressed`, `theme-color` seçili temayı izler
- Yazı planı: GitHub Issues #2–#9, `yazı fikri` etiketi (6 teknoloji, 2 İngilizce). Yazı yayınlanınca ilgili issue commit mesajında `Closes #N` ile kapatılır.

**Bekleyen**
- [ ] Yazılara kullanıcının kendi deneyim cümleleri (analizdeki en önemli madde; kullanıcı yazar, Claude uydurmaz)
- [ ] Duyuru: LinkedIn metni / GitHub profil README'si (kullanıcı isterse). Yayından sonra LinkedIn Post Inspector ile önizleme yenilenebilir
- [ ] Lise mezuniyet yılı (kullanıcı verirse `src/data/cv.ts`)
- [ ] Issues'taki 7 yazı fikri (#2–#4, #6–#9)
- [ ] (İsteğe bağlı) Hakkımda'da mobilde İlgi alanları kutusu sayfanın en altında; kullanıcı isterse başlığın altına alınabilir

**Sonraya bırakılanlar (15+ yazıdan sonra)**
- Site içi arama (Pagefind), yorumlar (giscus), kendi alan adı
