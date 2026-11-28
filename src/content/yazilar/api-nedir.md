---
title: 'API Nedir, Neden Var?'
description: 'İki program birbirine "menü" üzerinden nasıl konuşur? API kavramını en basit haliyle, bir restoran benzetmesi ve küçük bir örnekle anlatıyorum.'
date: 2026-09-30
category: teknoloji
tags: [api, web, yazılım]
---

API, "Application Programming Interface" (Uygulama Programlama Arayüzü) ifadesinin kısaltmasıdır. İki farklı yazılım bileşeninin, birbirinin iç işleyişini bilmeden, önceden tanımlanmış kurallar çerçevesinde veri alışverişi yapmasını sağlayan bir arayüzdür.

## Menü Benzetmesi

Bir restorana gittiğini düşün. Mutfağa girip yemeği kendin yapmazsın; aşçının hangi tencereyi kullandığını da bilmen gerekmez. Önüne bir **menü** gelir: neleri isteyebileceğin ve nasıl isteyeceğin orada yazar. Siparişini garsona verirsin, garson mutfağa iletir ve tabağını geri getirir.

Yazılımda menü **API**'dir. Hangi isteklerin yapılabileceğini, hangi bilgilerin gönderilmesi gerektiğini ve karşılığında ne döneceğini tanımlar. Mutfak ise sunucudaki kodun kendisidir; dışarıdan görünmez.

## Temel Mantık

Bir API, sunduğu işlevleri belirli "uç noktalar" (endpoint) üzerinden dışarıya açar. İstemci taraf (örneğin bir mobil uygulama), bu uç noktalara istek gönderir; sunucu taraf ise bu isteği işleyip bir yanıt döner. Bu süreçte istemcinin, sunucunun arka planda nasıl çalıştığını bilmesine gerek yoktur — sadece hangi isteği hangi formatta göndermesi gerektiğini bilmesi yeterlidir.

Örneğin bir hava durumu servisinin API'si şöyle bir uç nokta sunabilir:

```text
GET https://api.ornek-hava.com/v1/hava?sehir=istanbul
```

Sunucu da yanıtı genellikle **JSON** biçiminde döner:

```json
{
  "sehir": "İstanbul",
  "sicaklik": 14,
  "durum": "parçalı bulutlu"
}
```

Mobil uygulama bu veriyi alıp ekranda güzel bir kart olarak gösterir. Uygulama, sıcaklığın hangi uydudan ya da hangi veritabanından geldiğini bilmez; bilmesine de gerek yoktur.

> **İpucu:** Web'deki API'lerin çoğu, [tarayıcının bir sayfayı açarken kullandığı](/yazilar/http-istek-yanit/) HTTP protokolü üzerinden çalışır. GET, POST gibi metodlar ve 200, 404 gibi durum kodları burada da aynen geçerlidir.

## Neden Önemlidir?

Modern yazılım sistemlerinin büyük bir kısmı, birbirinden bağımsız geliştirilen servislerin API'ler aracılığıyla iletişim kurmasına dayanır. Bu yaklaşım, sistemleri modüler hale getirir: bir servis güncellendiğinde, API sözleşmesi (contract) değişmediği sürece, bu servisi kullanan diğer uygulamalar etkilenmez.

Günlük hayatta da her yerdeler: bir alışveriş sitesinde kartla ödeme yaptığında site bankanın API'siyle konuşur, bir uygulamaya "Google ile giriş yap" dediğinde kimlik doğrulama bir API üzerinden yürür, bir haritayı bir web sitesine gömdüğünde de harita servisinin API'si çalışır.

## Kısaca

- API, iki yazılımın birbirinin iç detayını bilmeden konuşmasını sağlayan bir **sözleşmedir**.
- İşlevler **uç noktalar** (endpoint) üzerinden sunulur; istemci istek atar, sunucu yanıt döner.
- Web API'leri genellikle HTTP üzerinden çalışır ve veriyi çoğunlukla **JSON** biçiminde taşır.
- Sözleşme sabit kaldığı sürece arka taraf değişse bile onu kullanan uygulamalar bozulmaz.
