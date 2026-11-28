---
title: "Tarayıcıya Adres Yazınca Ne Olur?"
description: "Tarayıcıya bir web adresi yazdığınızda DNS sorgusundan HTTP istek-yanıt döngüsüne ve HTTPS güvenliğine kadar arka planda neler olduğunu keşfedin."
date: 2026-11-10
category: teknoloji
tags: ["internet", "tarayıcı", "http", "dns"]
---

Tarayıcının adres çubuğuna bir site adı yazıp Enter tuşuna bastığımızda sayfa genellikle bir saniyeden kısa sürede önümüze gelir. Bir bilgisayar mühendisliği öğrencisi olarak web geliştirme derslerine ilk başladığımda, bu hızın arkasında tek bir sihirli adım olduğunu sanırdım. Oysa o kısacık anda bilgisayarımız ile dünyanın öbür ucundaki bir sunucu arasında oldukça düzenli bir iletişim trafiği yaşanır. Gelin, bu süreci karmaşık terimlere boğulmadan adım adım inceleyelim.

## Adresi Bulmak: DNS Ne İşe Yarar?

İnternete bağlı her cihazın ve sunucunun, tıpkı ev adresleri gibi sayısal bir kimliği vardır. Buna IP adresi denir. Örneğin biz tarayıcıya akılda kalıcı olduğu için `ornekblog.com` yazarız; ancak bilgisayarlar birbirini bu isimle değil, `203.0.113.10` gibi IP adresleriyle bulur.

İşte tam burada DNS (Alan Adı Sistemi) devreye girer. DNS'i dev bir telefon rehberi gibi düşünebilirsiniz. Tarayıcı önce kendi önbelleğine ve işletim sistemine bu adresin IP karşılığını daha önce kaydedip kaydetmediğini sorar. Bulamazsa internet servis sağlayıcısının veya ayarlı olan DNS sunucusunun kapısını çalar ve doğru IP adresini öğrenir.

## Günlük Hayattan Bir Örnek: Restoran Siparişi

Doğru adresi bulduktan sonra tarayıcımız (istemci), sunucu ile bir ağ bağlantısı kurar ve HTTP (HyperText Transfer Protocol) adı verilen ortak bir dil üzerinden konuşmaya başlar. HTTP'nin çalışma mantığını bir restoranda yemek siparişi vermeye benzetebiliriz:

- **Siz (İstemci/Tarayıcı):** Ne istediğini bilen ve siparişi veren kişisiniz.
- **Mutfak (Sunucu):** Siparişi hazırlayıp size geri gönderen taraftır.
- **Sipariş Fişi (HTTP İsteği):** "Masama bir mercimek çorbası istiyorum" dediğiniz yazılı taleptir.
- **Garsonun Getirdiği Tabak (HTTP Yanıtı):** Mutfağın size döndürdüğü sonuçtur; bazen sıcak bir çorba, bazen de "bugün çorba kalmadı" mesajıdır.

Bu alışverişe istek ve yanıt döngüsü (request-response cycle) denir. Web üzerindeki neredeyse tüm etkileşimler bu basit "sor ve cevap al" düzeniyle işler.

## Ham Bir HTTP İsteği ve Yanıtı Neye Benzer?

HTTP aslında insanların da okuyabileceği düz metinlerden oluşan bir protokoldür. Tarayıcı arka planda sunucuya aşağıdakine benzer bir metin gönderir:

```http
GET /hakkimda HTTP/1.1
Host: ornekblog.com
User-Agent: Mozilla/5.0
Accept: text/html
```

Sunucu bu isteği alır, `/hakkimda` sayfasını bulur ve tarayıcıya şu şekilde bir yanıt döner:

```http
HTTP/1.1 200 OK
Content-Type: text/html; charset=UTF-8
Content-Length: 56

<!DOCTYPE html><html><body><p>Merhaba!</p></body></html>
```

Tarayıcı bu yanıtın içindeki HTML kodunu okur, ekrana çizer ve biz de sayfayı görmüş oluruz.

### Başlıklar (Headers) Ne Anlatır?

Yukarıdaki örneklerde ilk satırların hemen altında `Host`, `User-Agent` veya `Content-Type` gibi anahtar-değer çiftleri gördünüz. Bunlara HTTP başlıkları (headers) denir. Başlıklar, mesajın kendisinden ziyade mesaj hakkında ek bilgi taşır. Örneğin `Accept: text/html` ile tarayıcı "ben HTML formatında yanıt bekliyorum" der; sunucu da `Content-Type` başlığıyla gönderdiği verinin türünü ve karakter setini bildirir.

## Metodlar: GET ile POST Farkı

İsteklerin ilk satırındaki kelime, sunucudan tam olarak ne yapmasını istediğimizi belirtir. En sık karşılaşacağınız iki metod şunlardır:

- **GET:** Sunucudan veri almak için kullanılır. Bir blog yazısını okumak, arama çubuğunda bir kelime aratmak veya bir görseli yüklemek hep GET isteğidir. Sunucudaki veriyi değiştirmesi beklenmez.
- **POST:** Sunucuya yeni veri göndermek için kullanılır. Örneğin bir üyelik formunu doldurup "Gönder" dediğinizde veya bir yazının altına yorum bıraktığınızda bilgiler isteğin gövde (body) kısmında sunucuya iletilir.

> **İpucu:** Tarayıcınızda F12 tuşuna basıp geliştirici araçlarından Ağ (Network) sekmesini açarsanız, gezdiğiniz her sitede giden GET/POST isteklerini, başlıkları ve dönen yanıtları canlı olarak inceleyebilirsiniz.

## Sunucunun Cevabı: Durum Kodları

Sunucu her yanıtın en başına, işlemin sonucunu özetleyen üç haneli bir durum kodu koyar. En yaygın dört tanesini bilmek başlangıç için fazlasıyla yeterlidir:

- **200 (OK):** Her şey yolunda. İstediğin sayfa veya veri başarıyla bulundu ve gönderiliyor.
- **301 (Moved Permanently):** Aradığın sayfa kalıcı olarak başka bir adrese taşındı. Tarayıcı yanıtın başlığındaki yeni adrese otomatik olarak yönlenir.
- **404 (Not Found):** Sunucu çalışıyor ama istediğin adreste bir şey yok. Genellikle yanlış yazılmış bir URL'de karşımıza çıkar.
- **500 (Internal Server Error):** İstek doğru görünüyor ama sunucu tarafında beklenmeyen bir hata oluştu; yani mutfakta işler karıştı.

## HTTPS'in Farkı Nedir?

Standart HTTP bağlantısında gidip gelen tüm veriler açık metin halindedir. Yani ortak bir kafe Wi-Fi ağına bağlıysanız, aynı ağdaki kötü niyetli biri gönderdiğiniz form bilgilerini veya şifreleri okuyabilir.

HTTPS ise HTTP'nin üzerine TLS (eski adıyla SSL) adı verilen bir şifreleme katmanı ekler. Bunu sipariş fişinizi yalnızca sizin ve mutfağın açabildiği kilitli bir kutuya koymak gibi düşünebilirsiniz. HTTPS sayesinde veriler yolda şifrelenir, başkası tarafından değiştirilemez ve dijital sertifikalar aracılığıyla gerçekten doğru sunucuyla konuştuğunuzdan emin olursunuz.

## Kısaca

- Tarayıcıya bir adres yazdığınızda ilk olarak DNS yardımıyla bu alan adının gerçek IP adresi bulunur.
- Tarayıcı sunucuya HTTP kurallarına uygun bir istek gönderir; en temel metodlar veri çekmek için GET, veri göndermek için POST'tur.
- İstek ve yanıtlardaki başlıklar (headers) ek bilgileri, 200, 301, 404 ve 500 gibi durum kodları ise işlemin sonucunu özetler.
- HTTPS, aynı iletişim döngüsünü TLS ile şifreleyerek verileri dinlenmeye ve müdahaleye karşı korur.
