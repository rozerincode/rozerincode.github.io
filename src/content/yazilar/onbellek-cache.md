---
title: "Önbellek (Cache) Mantığı"
description: "Önbellek mantığının ne olduğunu, tarayıcıdan CPU'ya ve Python koduna kadar günlük hayattan örneklerle temel düzeyde keşfediyoruz."
date: 2026-10-14
category: teknoloji
tags: [önbellek, performans, yazılım]
---

Bilgisayar mühendisliği derslerinde ve yazılım projelerinde karşımıza en sık çıkan kavramlardan biri önbellek, yani İngilizce adıyla cache. Başta karmaşık bir sistem terimi gibi görünse de arkasındaki fikir aslında oldukça insani: Aynı işi tekrar tekrar yapmak yerine, bulduğun sonucu elinin altında tutmak.

Bunu çalışma masası ve kitaplık benzetmesiyle düşünebiliriz. Diyelim ki bir ödev hazırlıyorsun ve kalın bir başvuru kitabındaki formüllere sık sık bakman gerekiyor. Kitaplık ise evin diğer odasında. Her seferinde kalkıp odaya yürümek, kitabı bulup sayfayı açmak dakikalar alır. Bunun yerine o kitabı ya da sadece ihtiyacın olan sayfayı bir kâğıda not alıp çalışma masanın köşesine koyarsan, bir sonraki bakışında saniyeler içinde ulaşırsın. Elbette masan küçük olduğu için evdeki tüm kitapları oraya yığamazsın; yalnızca en sık kullandıklarını masada tutarsın. İşte yazılımda ve donanımda önbellek tam olarak bu çalışma masasıdır.

## Temel Kavramlar: Cache Hit ve Cache Miss

Bir program herhangi bir veriye ihtiyaç duyduğunda, eğer sistemde önbellek varsa ilk olarak oraya bakar. Burada iki durumla karşılaşırız:

- **Cache Hit (Önbellek İsabeti):** Aranan veri önbellekte bulunur. Program yavaş olan asıl kaynağa gitmeden veriyi hemen alır ve zaman kazanır.
- **Cache Miss (Önbellek Iskalaması):** Aranan veri önbellekte yoktur. Bu durumda program asıl kaynağa (örneğin diske, veritabanına veya ağ üzerinden bir sunucuya) gider, veriyi getirir ya da hesaplar. Genellikle bir sonraki istekte hızlı yanıt verebilmek için bu verinin bir kopyasını önbelleğe de yazar.

> **İpucu:** Hızlı bellekler maliyetli ve küçük kapasitelidir. Önbellek ancak aynı veriye birden fazla kez erişildiğinde anlamlı bir hız artışı sağlar; her veri yalnızca bir kez okunuyorsa önbellek kullanmak ekstra yük bile getirebilir.

## Önbelleği Nerelerde Görürüz?

Önbellek tek bir teknoloji değildir; donanımdan web tarayıcılarına kadar birçok katmanda kullanılan bir tasarım yaklaşımıdır.

### CPU Önbelleği

İşlemci (CPU), verileri çok hızlı işler; ancak verilerin tutulduğu ana bellek (RAM), işlemcinin hızına kıyasla oldukça yavaştır. İşlemci her veri gerektiğinde RAM'den yanıt bekleseydi zamanının büyük kısmını boşta geçirirdi. Bunu önlemek için işlemci çekirdeklerinin hemen içinde veya çok yakınında L1, L2 ve L3 olarak adlandırılan çok hızlı ama küçük bellek katmanları bulunur. Sık kullanılan komutlar ve veriler burada tutulur.

### Tarayıcı Önbelleği

Bir web sitesini ilk kez açtığında tarayıcın sayfadaki HTML kodunu, stil dosyalarını (CSS), JavaScript kodlarını ve site logosu gibi görselleri internetten indirir. Aynı sitede başka bir sayfaya geçtiğinde veya sayfayı yenilediğinde, sitenin logosunu tekrar internetten indirmek mantıksız olur. Tarayıcı önbelleği bu değişmeyen dosyaları senin cihazında saklar. Böylece sonraki ziyaretlerinde sayfalar çok daha hızlı açılır ve internet kullanımından tasarruf edersin.

### Uygulama İçi Önbellek ve Memoization

Önbellek mantığını kendi yazdığımız küçük programlarda da uygulayabiliriz. Bir fonksiyon aynı girdiyle çağrıldığında hep aynı sonucu üretiyorsa ve hesaplaması maliyetliyse, daha önce hesapladığımız sonuçları bellekte bir veri yapısında saklayabiliriz. Bu tekniğe **memoization** (not alma) denir.

Örneğin klasik özyinelemeli (recursive) Fibonacci hesaplamasında aynı alt problemler defalarca hesaplanır. Python'da basit bir sözlük (`dict`) kullanarak bunu hızlandırabiliriz:

```python
onbellek = {}

def fibonacci(n):
    if n in onbellek:
        return onbellek[n]  # Cache hit
    if n <= 1:
        return n
    sonuc = fibonacci(n - 1) + fibonacci(n - 2)
    onbellek[n] = sonuc     # Sonucu kenara koy
    return sonuc
```

Bu küçük ekleme sayesinde `fibonacci(35)` gibi bir çağrıda aynı değerler tekrar tekrar hesaplanmaz, sözlükten doğrudan okunur.

## Önbelleği Geçersiz Kılma (Invalidation) ve TTL

Önbellek kullanmak performansı ciddi biçimde artırır ama yeni bir problem doğurur: Ya asıl kaynak değişirse? Bir e-ticaret sitesinde ürünün fiyatı güncellendiğinde, önbellekte hâlâ eski fiyat duruyorsa kullanıcı yanlış bilgi görür. Önbellekteki eskimiş veriyi silmeye veya güncellemeyle yenilemeye **önbelleği geçersiz kılma (cache invalidation)** denir.

Veri değiştiğinde önbelleği anında temizlemek her zaman kolay değildir; özellikle büyük sistemlerde bunu takip etmek zorlaşır. Bu yüzden sık kullanılan pratik bir yöntem **TTL (Time To Live - Yaşam Süresi)** kullanmaktır. Önbelleğe koyulan her veriye bir son kullanma süresi verilir, örneğin 60 saniye. Bu süre dolduğunda veri geçersiz sayılır; bir sonraki istekte cache miss yaşanır ve asıl kaynaktan güncel veri çekilip önbellek tazelenir.

Burada küçük bir denge kurmak gerekir: TTL çok kısa tutulursa önbellekten yeterince faydalanamayız; çok uzun tutulursa kullanıcılar eski veriyi daha uzun süre görebilir. Örneğin bir haber sitesinin ana sayfası için birkaç dakikalık TTL sorun yaratmazken, banka hesabı bakiyesi gibi anlık doğruluğun kritik olduğu verilerde eski veri göstermek kabul edilemez.

## Kısaca

- Önbellek, sık kullanılan veya üretmesi maliyetli verileri daha hızlı erişilebilen bir yerde geçici olarak saklama yöntemidir.
- Veri önbellekte bulunursa **cache hit**, bulunamazsa **cache miss** gerçekleşir.
- CPU'nun L1/L2/L3 belleklerinden web tarayıcılarına ve Python'daki memoization örneklerine kadar pek çok alanda kullanılır.
- Asıl veri değiştiğinde eski bilginin sunulmaması için önbelleği geçersiz kılma (invalidation) ve süre sınırı koyan TTL mekanizmaları kullanılır.
