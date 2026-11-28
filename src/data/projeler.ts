export interface Proje {
  ad: string;
  aciklama: string;
  teknolojiler: string[];
  durum: 'Tamamlandı' | 'Devam ediyor';
  link?: string;
}

export const PROJELER: Proje[] = [
  {
    ad: 'Endüstriyel Yapay Zeka Yolculuğu',
    aciklama:
      'Yazılımı fiziksel sistemler ve yapay zeka ile birleştirme sürecimi kaydettiğim depo. Gömülü sistemler, PLC/otomasyon notları ve görüntü işleme çalışmalarını burada topluyorum.',
    teknolojiler: ['Arduino', 'Tinkercad', 'PLC', 'Python'],
    durum: 'Devam ediyor',
    link: 'https://github.com/rozerincode/Industrial-AI-Journey',
  },
  {
    ad: 'PlaySmart',
    aciklama: 'Flutter ile geliştirdiğim, içinde 5 farklı mini oyun bulunan mobil uygulama. Bir ders projesi olarak başladı.',
    teknolojiler: ['Flutter', 'Dart', 'Mobil'],
    durum: 'Devam ediyor',
  },
  {
    ad: 'Kullanıcı Bilgileri Formu',
    aciklama: 'C# ve Windows Forms ile hazırladığım, kullanıcıdan bilgi alıp işleyen masaüstü form uygulaması.',
    teknolojiler: ['C#', 'WinForms', '.NET'],
    durum: 'Tamamlandı',
    link: 'https://github.com/rozerincode/Kullanici_Bilgileri_Formu',
  },
  {
    ad: 'Bu blog',
    aciklama:
      'Şu an okuduğun site. Saf HTML/CSS ile başladı, sonra Astro ile yeniden yazıldı: Markdown yazılar, etiketler, RSS, koyu tema ve mobil uyum.',
    teknolojiler: ['Astro', 'TypeScript', 'CSS'],
    durum: 'Devam ediyor',
    link: 'https://github.com/rozerincode/rozerincode.github.io',
  },
];
