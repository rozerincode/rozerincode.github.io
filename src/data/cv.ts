// Özgeçmiş verisi. Telefon ve e-posta bilerek YOK (gizlilik kararı).
// Okul adı yalnızca CV sayfasında görünür.

export interface CvKayit {
  baslik: string;
  kurum?: string;
  tarih?: string;
  etiket?: string;
  aciklama?: string;
  maddeler?: string[];
  link?: string;
}

export const CV = {
  ad: 'Rozerin Deveci',
  unvan: 'Bilgisayar Mühendisliği Öğrencisi',
  ozet:
    'Bilgisayar mühendisliği üçüncü sınıf öğrencisiyim. Yapay zeka ve makine öğrenmesine, özellikle derin öğrenme, açıklanabilir yapay zeka ve sağlık teknolojilerine odaklanıyorum. TÜBİTAK destekli bir araştırma projesi yürütüyor, gönüllü yapay zeka eğitmenliği yapıyorum.',

  arastirma: [
    {
      baslik:
        'Grad-CAM Destekli Açıklanabilir Derin Öğrenme ile Alzheimer Hastalığı ile İlişkili Beyin MRI Görüntülerinin Sınıflandırılması',
      kurum: 'TÜBİTAK 2209-A Üniversite Öğrencileri Araştırma Projeleri',
      etiket: 'Proje yürütücüsü',
      tarih: 'Devam ediyor',
      aciklama: 'Veri sızıntısına duyarlı, karşılaştırmalı bir değerlendirme çalışması.',
    },
  ] satisfies CvKayit[],

  deneyim: [
    {
      baslik: 'Sistem ve Ağ Yönetimi Stajyeri',
      kurum: 'Mayasoft',
      tarih: 'Temmuz 2026 – Ağustos 2026',
      maddeler: [
        'Windows Server, Active Directory ve Linux sistem yönetimi',
        'Sanallaştırma teknolojileri ve ağ güvenliği',
        'DevOps araçları ve Microsoft Azure üzerinde uygulamalı çalışma',
      ],
    },
  ] satisfies CvKayit[],

  yarismalar: [
    {
      baslik: 'Sağlıkta Yapay Zeka Yarışması',
      kurum: 'TEKNOFEST 2026',
      aciklama:
        'Genetik varyantların patojenik mi yoksa benign mi olduğunu tahmin eden bir makine öğrenmesi modeli geliştirdik.',
    },
  ] satisfies CvKayit[],

  projeler: [
    {
      baslik: 'Kişisel blog ve portfolyo',
      kurum: 'Astro, TypeScript, CSS',
      aciklama:
        'Bu site. Markdown tabanlı yazılar, koyu tema, RSS ve GitHub Actions ile otomatik yayın; Lighthouse skorları 99–100.',
      link: 'https://github.com/rozerincode/rozerincode.github.io',
    },
    {
      baslik: 'PlaySmart',
      kurum: 'Flutter, Dart',
      aciklama: 'İçinde 5 farklı mini oyun bulunan mobil uygulama.',
    },
  ] satisfies CvKayit[],

  egitim: [
    { okul: 'Siirt Üniversitesi', bolum: 'Bilgisayar Mühendisliği (Lisans)', tarih: '2024 – Devam ediyor' },
    { okul: 'Viranşehir Fen Lisesi', bolum: 'Şanlıurfa', tarih: 'Mezun' },
  ],

  beceriler: [
    { grup: 'Programlama dilleri', liste: ['Python', 'C', 'C#', 'Dart', 'HTML & CSS'] },
    { grup: 'Yapay zeka', liste: ['Makine öğrenmesi', 'Derin öğrenme', 'Açıklanabilir YZ (Grad-CAM)'] },
    { grup: 'Bilgisayar bilimi', liste: ['Veri yapıları', 'Algoritmalar', 'Veri tabanı'] },
    {
      grup: 'Araçlar',
      liste: ['Git', 'Linux', 'Flutter', 'Microsoft Azure', 'Google Colab', 'Kaggle', 'VS Code', 'Visual Studio'],
    },
  ],

  diller: [
    { dil: 'İngilizce', seviye: 'B1 (orta)' },
  ],

  topluluklar: [
    { ad: 'Siirt Üniversitesi TEKNOFEST Kulübü', rol: 'Sekreter' },
    { ad: 'Gençlik ve Spor Bakanlığı (GSB)', rol: 'Gönüllü yapay zeka eğitmeni' },
    { ad: 'Türk Kızılay', rol: 'Gönüllü' },
  ],
};
