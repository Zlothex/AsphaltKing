# Asphalt King

Qulvaris Studios. Emektar ile Türkiye'yi şehir şehir keşfetme oyunu. Tarayıcıda, telefon ve bilgisayarda çalışır.

## Dosyalar

- `index.html` ve `js/`: oyunun tamamı. GitHub Pages'te açılınca telefona eklenebilir, internet yokken çalışır, yeni sürümü kendisi indirir.
- `sw.js`, `manifest.webmanifest`, `icon-*.png`: çevrimdışı oynama ve ana ekran simgesi.
- `src/`: okunabilir kaynaklar (oyun, 3D modeller, araba modeli, sesler, stil, intro).

## Tuşlar

Ok tuşları veya WASD sürüş, H korna, U dörtlü, L far, V kamera, X el freni, F in/bin, G keşfet.

## Kaynaklar

- Sesler: hepsi gerçek kayıt ve CC0. Liste: [SESLER.md](SESLER.md).
- 3D: three.js (MIT). Sıkıştırma: fflate (MIT).
- İl verileri: turkiye-api, Ubeyde Emir Özdemir (MIT).
- Türkiye il haritası çizimi: turkey-map-react, Erdi Gökçe (MIT).
- Yazı tipi: Barlow Condensed (OFL). Simgeler: Material Design Icons (Apache 2.0).
- Keşif kartlarındaki fotoğraflar Openverse üzerinden, sahibi ve lisansıyla birlikte gösterilir.

## Son sürümde

- Yol yardım sahnesi: çekici öne yanaşır, halatla arabayı sağa çeker; usta arızaya göre konuşur, orada tamir eder. Sözler yazıyla görünür, "Geç" ile atlanır
- İki şeritli trafik: araçlar öndekine göre hız ve aralık ayarlar, fren yapınca stop yanar, yavaşı sollayıp sağa döner; dolmuş ve otobüs durakta durur
- Şehirde kaldırım, park etmiş araçlar, çöp kutuları, konteynerler, banklar ve duraklar; yoğunluk sokaktan sokağa değişir
- Kare hızı göstergesi (ayarlardan kapanır). Uzun süre düşükse sırayla yansıma çözünürlüğü, gölge ve yağmur damlası azalır, rahatlayınca geri gelir
- Tuğla, pas ve boya çizikleri: renk, pürüzlülük ve normal haritaları gerçek ölçülerle (tuğla 19x5 cm)
- Kent dokusu: 6 mimaride 24 bina, 3-12 kat, 16 cephe rengi; cam, balkon, perde ve direkler InstancedMesh ile çoğaltılır, her kopyanın yeri, boyu ve rengi ayrıdır
- Her kasabanın kendi bina dizisi var; aynı bina son 11 parselde tekrar etmez, merkez yüksek, kenar alçaktır
- Gece her pencere ayrı yanar; 4 çeşit sokak lambası, her kasabada biri
- Görünen süspansiyon: gövde ve tekerler ayrı çizilir; frende dalar, gazda çöker, virajda yatar, tepede havalanır
- El freniyle kontrollü drift (klavyede Boşluk, fren S); kamera hıza göre yumuşak izler
- Çarpışma kutuları çizilen araçla aynı boy ve en; yandan sürtme ayrı hesaplanır; ağırlık merkezi araca göre
- Sade sürüş ekranı: hız, vites, devir, yakıt; gerisi "..." düğmesinde
- Güneşin yönüne göre gölgeler, kendini ayarlayan çözünürlük, üst üste binen tabelalar ayrıldı
- Araba yolda sağlam duruyor: gövde esneyip sallanmaz, süspansiyon daha sıkı
- Otostopçu yazısız ve tabelasız: yol kenarında bekler, yanında durunca yürüyüp biner, ineceği yerde durunca iner
- Yolda zaten görünen şeyleri anlatan bildirimler kaldırıldı
- Yeni sürüm ilk açıldığında güncelleme ekranı (sayaç gösteri amaçlıdır, gerçek indirme birkaç MB)
- Gerçek araç fiziği: her tekerde ayrı yay ve amortisör, Pacejka tipi lastik, motor torku, vites, diferansiyel, ağırlık aktarımı, hava direnci ve yere basma, saniyede 480 adım
- Ezilen kaporta: gövde 108 kütle ve elastoplastik yaylardan oluşur, darbenin enerjisi kadar ezilir; tampon, far, ayna ve kapı zorlanınca kopar, tamirde düzelir
- Ayarlar > Sürüş hissi: Yardımlı, Dengeli, Gerçekçi (direksiyon desteği yok)
- Başlangıç şehrini haritadan seç: tur oradan plaka sırasıyla ilerler, 81'den sonra 01'e döner
- Beton refüjün arkasında karşı yön: araçlar yalnız görüntü, çarpışma yok
- Yerleşim düzeni: apartman, yaya ve cami kasabada; köy ve kır ayrı; tabelalar üst üste binmez
- Yol tek yön ve tek şerit: karşıdan araç gelmez, trafik sağda gider, araçlar yolun yönüne bakar
- Yolda canlı olaylar: sürü geçişi, jandarma kontrolü, yolda kalmış sürücü, plaka avı
- Yedi bölgenin kendi yolu: viraj, tepe, bitki, tarla, ufuk ve hava bölgeye göre değişir
- Ünlü geçitler: 14 gerçek köprü, tünel ve viyadük (Çanakkale 1915, Osmangazi, Zigana, Ovit, Bolu Dağı ve diğerleri)
- 81 il turu: 01 Adana'dan başlar, plaka sırasıyla 81 Düzce'ye gider. Her ilde plaka dersi ve yerin bilgisi
- Kavşaklarda gerçek 90 derece dönüş: yavaşla, direksiyonu çevir
- Şehirler yanından geçince keşfedilir. Tamir, yıkama, mola ve kamp yolda anında olur
- Yol yardım yolda gelir: usta iner, kınar, tamir eder, gider
- Yol üstünde çay bahçesi ve lokantalar: mola ver, yörenin yemeğini tat
- Fotoğraf defteri: her şehirde vizörü ortala, yıldız topla
- Gece kampı: hava kararınca sağa çek, çadır kur, ateş yak, uyu
- Yol arkadaşı: Elif, Kemal Dede ya da Zeynep geçilen yerleri anlatır
- Yöresel ticaret ve keşfettikçe boyanan Türkiye haritası
- Uçan paralar, nitro, kupon ve haftalık görevler kaldırıldı; öğretici 3 adım
- Kontak anahtarı (klavyede K, basılı tut), eski araba bazen zor çalışır
- Dik tutulan telefonda oyun kendiliğinden yatay çizilir; menüde "Telefona ekle" kısayolu
- Başta sürücü seçimi, garajdan değiştirilebilir
- Telefonlar (Tıngır 110'dan Zirve Pro'ya) ve garajdan alınan Tosbağa
- Başlık yazı tipi: Oleo Script (SIL Open Font License)
- Yerli Canavar: yalnızca son seviyede (50) garajdan alınır
- Yeni 3D modeller: Blender'da yapılan Sedan 84 (trafik, taksi, polis), ağaçlar, evler, apartmanlar. Kaynaklar `models/` klasöründe
