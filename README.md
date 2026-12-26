# Mini oyunlar

Telefonda, tek ekranda, yanındakiyle oynanan dört küçük oyun. Uygulama indirmek ya da hesap açmak gerekmiyor. Dosyayı tarayıcıda açmak yetiyor.

![Oyunların açılış ekranları](gorsel/oyunlar.png)

| Oyun | Ne yapıyorsun | Kaç kişi |
|---|---|---|
| [Ay Yolu](ay-yolu.html) | Nişan alıp nilüferden nilüfere zıplıyorsun | 1 ile 4 |
| [Aybağı](aybagi.html) | Işığı düşürmeden karşı tarafa pas veriyorsun, 12 bölüm | 2 ya da evcil hayvanla 1 |
| [Bir Pati Kala](bir-pati-kala.html) | Ters yönlere giden iki kediyi buluşturuyorsun, 14 bölüm | 1 ya da 2 |
| [Nilüfer Yuva](nilufer-yuva.html) | Bir yavruyu birlikte büyütüyorsun | 1 ya da 2 |

## Nasıl çalıştırılır

Depoyu indirip `index.html` dosyasını tarayıcıda aç. Kurulum yok.

## Nasıl yapıldı

- Her oyun tek bir HTML dosyası. Çizimler SVG, hareketler sade JavaScript. Hazır oyun motoru ya da kütüphane yok.
- Oyunlar internete bir şey göndermiyor. İlerleme yalnız oynayanın tarayıcısında saklanıyor.
- Aybağı'nın kodu `aybagi-kaynak` klasöründe parça parça duruyor. Oyun kuralları `engine.js`, ekranlar `ui.js` ve `play.js`, çizimler `art.js` ve `world.js` içinde.

Kod ve çizimler yapay zekâ desteğiyle hazırlandı.

## Durum

Bilgisayarda, telefon boyutundaki pencerede denendi. Gerçek telefonlarda kapsamlı test yapılmadı.
