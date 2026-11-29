---
title: "Git'e Giriş: Commit, Push ve Branch Mantığı"
description: "Sürüm kontrolü mantığını, Git ile GitHub arasındaki farkı ve add, commit, push, branch adımlarını yeni başlayanlar için sade bir dille anlatan rehber."
date: 2026-11-29
category: teknoloji
tags: ["git", "github", "sürüm-kontrolü"]
draft: false
---

Bilgisayarda bir proje ya da ödev üzerinde çalışırken dosya isimlerinin kontrolden çıktığı duruma denk gelmiş olabilirsiniz. Başta masum bir şekilde `proje_final.html` olarak kaydedilen dosya, birkaç küçük düzeltmeden sonra `proje_final_son.html` olur. Ardından teslim saatine yakın bir renk değişir, bir başlık eklenir ve klasörde `proje_final_son_v3.html` gibi dosyalar birikmeye başlar.

Bu yöntemin sorunu sadece klasörü kalabalıklaştırması değildir. Bir süre sonra hangi dosyada neyi değiştirdiğinizi hatırlamak zorlaşır, iki sürüm arasındaki farkı görmek oldukça güçleşir ve bir önceki çalışan hâle dönmek istediğinizde doğru kopyayı aramak zorunda kalırsınız. Takım çalışması eklendiğinde ise dosyaları sıkıştırıp mesajlaşma uygulamalarından göndermek işleri daha da karıştırır. İşte sürüm kontrol sistemleri tam olarak bu karmaşayı ortadan kaldırmak için vardır.

## Sürüm kontrolü nedir?

Sürüm kontrolü, bir projedeki dosyaların zaman içinde geçirdiği değişiklikleri düzenli biçimde kaydetmenizi, istediğiniz noktaya geri dönmenizi ve değişiklik geçmişini takip etmenizi sağlayan sistemdir. Dosyaları elle kopyalayıp yeniden adlandırmak yerine, her kayıt noktasını Git sizin için düzenli ve yer kaplamayacak biçimde saklar. Böylece projenin hem bugünkü hâlini hem de günler ya da aylar önceki durumunu tek bir klasör içinde güvenle saklayabilirsiniz.

Bunu video oyunlarındaki kayıt noktası (save point) mantığına benzetebilirsiniz. Zorlu bir bölüme girmeden önce oyunu kaydedersiniz; işler ters giderse baştan başlamak yerine en son aldığınız kayıt noktasına dönersiniz. Üstelik sürüm kontrolünde yalnızca son kayıt değil, geçmişte aldığınız tüm kayıt noktaları elinizin altındadır. İki kayıt noktası arasında hangi satırların eklendiğini veya silindiğini satır satır karşılaştırabilirsiniz.

Bu noktada sık karıştırılan iki kavramı netleştirmek gerekir: Git ve GitHub aynı şey değildir. **Git**, bilgisayarınıza kurduğunuz ve dosyalarınızdaki değişiklikleri takip eden sürüm kontrol aracıdır. İnternet bağlantınız olmasa bile yerel bilgisayarınızda çalışmaya devam eder. **GitHub** ise Git ile yönettiğiniz depoları (repository) internette barındırmanızı sağlayan bir servistir. Projelerinizi yedeklemek, başka geliştiricilerle paylaşmak veya birlikte çalışmak için Git depolarınızı GitHub'a yüklersiniz. Benzer işi yapan başka platformlar da vardır; ancak Git'in kendisi hepsinin temelindeki araçtır.

## Üç adım: add, commit, push

Git'i kullanmaya başlarken değişikliklerin bilgisayarınızdan GitHub'a uzanan dört duraklı bir akıştan geçtiğini bilmek işleri çok kolaylaştırır:

1. **Çalışma klasörü (working directory):** Bilgisayarınızda dosyaları açıp düzenlediğiniz normal proje klasörüdür.
2. **Hazırlık alanı (staging area):** Bir sonraki kayıt noktasına nelerin dahil edileceğini seçtiğiniz ara bekleme alanıdır.
3. **Yerel depo (local repository):** Kayıt noktalarının (commit'lerin) bilgisayarınızda kalıcı olarak saklandığı yerdir.
4. **Uzak depo (remote repository):** Yerel deponuzun internetteki kopyasıdır; örneğin GitHub üzerindeki deponuzdur.

Bu akışı günlük kullanımda üç temel komutla yönetirsiniz: `add`, `commit` ve `push`. Çalışma klasöründe bir HTML dosyasını düzenlediğinizi düşünelim. Önce ne durumda olduğunuzu görmek, ardından değişikliği hazırlık alanına almak, yerel depoya kaydetmek ve son olarak GitHub'a göndermek için şu adımları izlersiniz:

```bash
git status
git add index.html
git commit -m "Ana sayfaya hakkımda bölümü ekle"
git push
```

Burada önemli bir ayrım vardır: `git commit` komutu tamamen **yereldir**. Yani commit yaptığınızda değişiklik yalnızca kendi bilgisayarınızdaki yerel depoya yazılır; siz `git push` komutunu çalıştırana kadar GitHub'a gitmez. Bu sayede internet bağlantınız yokken bile küçük adımlarla birden fazla commit alabilir, hazır olduğunuzda hepsini tek seferde uzak depoya gönderebilirsiniz.

> **İpucu:** Bir commit oluşturmadan önce `git status` çalıştırmayı alışkanlık hâline getirmek faydalıdır. Böylece hangi dosyaların değiştiğini, hangilerinin hazırlık alanına eklendiğini ve istemeden dışarıda bıraktığınız ya da fazladan eklediğiniz bir dosya olup olmadığını önceden görebilirsiniz.

İyi bir commit mesajı yazmak da geçmişi okunaklı tutmanın önemli bir parçasıdır. "güncelleme", "düzeltme" veya "son hâl" gibi belirsiz ifadeler yerine, o kayıtta ne yaptığınızı kısa ve net biçimde anlatan mesajlar tercih etmek gerekir. Örneğin `"Ana sayfaya hakkımda bölümü ekle"` gibi doğrudan eylemi anlatan açık bir cümle, haftalar sonra geçmişe baktığınızda o kaydın amacını saniyeler içinde anlamanızı sağlar.

### git log ile geçmişe bakmak

Aldığınız kayıt noktalarını görmek istediğinizde `git log` komutu devreye girer. Her kaydı tek satırda özet olarak görmek için `git log --oneline` kullandığınızda karşınıza buna benzer bir geçmiş çıkar:

```text
dfd5919 Yazı tipini siteye göm, Dependabot ekle, PR'larda derleme testi
841e083 GitHub Actions ile otomatik yayın; Search Console ve GoatCounter hazırlığı
8185196 Astro'ya geçiş: yeni tasarım, Markdown yazılar ve blog özellikleri
488c326 İlk statik HTML sürümü
```

Yukarıdaki çıktı, şu an okuduğunuz bu blogun gerçek geçmişinden alınmıştır ve en yeni kayıt en üstte yer alır. Gördüğünüz gibi bu site başlangıçta düz statik bir HTML sürümü olarak yola çıkıp sonrasında Astro'ya taşınmış, ardından otomatik yayın ve derleme kontrolleriyle gelişmeye devam etmiştir.

Her satırın başındaki `488c326` gibi kısa harf ve rakam dizileri ise **commit kimliği (hash)** olarak adlandırılır. Git, oluşturduğunuz her kayda benzersiz ve uzun bir kimlik üretir; `--oneline` görünümünde bu kimliğin genellikle yalnızca ilk yedi karakterini gösterir. İleride belirli bir sürüme dönmek ya da iki nokta arasındaki farkı incelemek istediğinizde bu kısa kimlikleri kullanabilirsiniz.

## Branch: güvenle deneme yapmak

Bir proje büyüdükçe yeni bir özellik eklemek veya tasarımı baştan sona değiştirmek isteyebilirsiniz. Ancak doğrudan çalışan sürümün üzerinde değişiklik yaparken işler yarıda kalırsa siteniz ya da uygulamanız bozuk durumda bekleyebilir. Git'in **branch (dal)** özelliği tam bu noktada devreye girer.

Branch'i ana hikâyeden ayrılan paralel bir yol gibi düşünebilirsiniz. Projeyi ilk oluşturduğunuzda varsayılan ana dal genelde `main` adını taşır (eski projelerde `master` görebilirsiniz). Yeni bir deneme yapacağınız zaman `main` dalına dokunmadan yeni bir dal açar, değişikliklerinizi o paralel yolda test edersiniz. İşiniz bittiğinde ve düzenlemelerin düzgün çalıştığından emin olduğunuzda bu dalı tekrar `main` ile birleştirirsiniz.

```bash
git switch -c yeni-tasarim
git add style.css
git commit -m "Kart bileşeni renklerini güncelle"
git switch main
git merge yeni-tasarim
```

Yukarıdaki komutlar önce `yeni-tasarim` adında yeni bir dal oluşturup oraya geçer, ardından değişikliğinizi bu dalda kaydeder, sonra tekrar `main` dalına dönüp yaptığınız işi ana dala dahil eder. Birçok kaynakta aynı işi yapan `git checkout -b yeni-tasarim` komutuna da rastlayabilirsiniz; o da hâlâ çalışır, `git switch` sadece daha yeni ve amacı daha net olan karşılığıdır.

## Push edince site kendiliğinden yayınlanıyor

Git ve GitHub'ı sadece dosya saklamak için değil, yayın sürecini otomatikleştirmek için de kullanabilirsiniz. Örneğin bu blogda `main` dalına yapılan her `push` işleminden sonra **GitHub Actions** otomatik olarak devreye girer. Arka planda projeyi derleyip statik site dosyalarını üretir ve sonucu doğrudan **GitHub Pages** üzerine yayınlar.

Yani yerel bilgisayarınızda yazıyı tamamlayıp `git push` dedikten sonra sunucuya tek tek dosya yüklemeniz gerekmez. GitHub güncel kodu alır, derleme adımını çalıştırır ve kısa süre içinde ziyaretçilerin tarayıcısından erişebileceği yeni sürümü yayına alır. Ziyaretçinin tarayıcısının bu sayfalara nasıl ulaştığını merak ediyorsanız [HTTP istek ve yanıt süreci](/yazilar/http-istek-yanit/) yazısına da göz atabilirsiniz.

## Kısaca

- Sürüm kontrolü, dosya isimlerini çoğaltmadan projenizin geçmişini düzenli biçimde saklamanızı sağlar.
- Git bilgisayarınızda çalışan sürüm kontrol aracıdır; GitHub ise Git depolarını internette barındıran bir servistir.
- `git add` değişiklikleri hazırlık alanına alır, `git commit` yerel depoya kayıt düşer, `git push` ise bu kayıtları uzak depoya gönderir.
- `git log --oneline` ile projenin geçmişini ve her kayda ait commit kimliklerini (hash) görebilirsiniz.
- Branch kullanarak ana dalı (`main`) bozmadan yeni fikirleri güvenle deneyebilir, hazır olduğunuzda birleştirebilirsiniz.
