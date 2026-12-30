(function () {
  const $ = (s) => document.querySelector(s),
    G = $("#tg-g"),
    cv = $("#tg-c");
  let cx = cv.getContext("2d");
  let LANG = "tr";
  try {
    LANG = localStorage.getItem("tirlang") || ((navigator.language || "tr").slice(0, 2) === "tr" ? "tr" : "en");
  } catch (e) {}
  const EX = {
    Tır: "Truck",
    az: "light",
    "çok az": "very light",
    orta: "medium",
    yoğun: "heavy",
    limitsiz: "unlimited",
    Seç: "Select",
    Seçili: "Selected",
    Taksi: "Taxi",
    Pikap: "Pickup",
    Ambulans: "Ambulance",
    GAZ: "GAS",
    FREN: "BRAKE",
    Kadın: "Female",
    Erkek: "Male",
    Menü: "Menu",
    "Tam ekran": "Fullscreen",
    Ses: "Sound",
    Radyo: "Radio",
    "💡 Açık": "💡 On",
    "💡 Kapalı": "💡 Off",
    "Geç ⏭": "Skip ⏭",
    "⛽ Yol yardımı çağır (−300 ₺)": "⛽ Call roadside help (−300 ₺)",
    "👍 Otostop çek": "👍 Thumb a ride",
    "⛽ Benzin çal": "⛽ Steal fuel",
    "🚗 Başka araca bin": "🚗 Switch vehicle",
    "Özel renk:": "Custom color:",
    "Araç rengi:": "Vehicle color:",
  };
  const RX = [
    [/Toplam (\d+) km sür/g, "Drive $1 km total"],
    [/(\d+) teslimat tamamla/g, "Complete $1 deliveries"],
    [/(\d+) otostopçu al/g, "Pick up $1 hitchhikers"],
    [/Yolda (\d+) ₺ para topla/g, "Collect $1 ₺ on the road"],
    [/(\d+) HGS geçişi yap/g, "Make $1 toll passes"],
    [/(\d+) km yol\b/g, "$1 km driven"],
    [/^(\d+) teslimat$/g, "$1 deliveries"],
    [/ARANIYORSUN (\d+) sn/g, "WANTED $1 s"],
    [/10\.000 ₺ biriktir/g, "Save 10,000 ₺"],
  ];
  const PR = [
    ["Şuşa", "Shusha"],
    ["Bakü", "Baku"],
    ["Şeki", "Sheki"],
    ["Şamahı", "Shamakhi"],
    ["Nahçıvan", "Nakhchivan"],
    ["Gazimağusa", "Famagusta"],
    ["Lefkoşa", "Nicosia"],
    ["Güzelyurt", "Morphou"],
    ["Sumgayıt", "Sumqayit"],
    ["İstanbul", "Istanbul"],
    ["İzmir", "Izmir"],
    ["Toplam yol", "Total distance"],
    [" 🖥 128 BIT grafik (Full HD + ışık efektleri, güçlü telefon)", " 🖥 Full HD graphics (sharp image, powerful phone)"],
    ["TÜRKİYE · 81 İL", "TURKEY · 81 PROVINCES"],
    ["Bir il seç", "Pick a province"],
    ["GİT ▶", "GO ▶"],
    ["En yüksek hız", "Top speed"],
    ["Teslimat", "Deliveries"],
    ["Polisten kaçış", "Police escapes"],
    ["Radar cezası", "Speeding fines"],
    ["📊 Rekorlar (bu cihazda)", "📊 Records (this device)"],
    ["🏆 Başarımlar", "🏆 Achievements"],
    ["🏆 Başarım: ", "🏆 Achievement: "],
    ["🎯 Görevler ve başarımlar", "🎯 Missions & achievements"],
    ["🎯 Görevler", "🎯 Missions"],
    ["🎯 Görev tamam: ", "🎯 Mission complete: "],
    ["🏪 Garaj ve mağaza", "🏪 Garage & shop"],
    [" yükseltmeleri", " upgrades"],
    ["Motor (hız +%8)", "Engine (speed +8%)"],
    ["Depo (+%15)", "Tank (+15%)"],
    ["Verim (−%7 yakıt)", "Efficiency (−7% fuel)"],
    [" · Sv ", " · Lv "],
    [" satın alındı", " purchased"],
    [" seçildi", " selected"],
    [" aracına geçtin", " — vehicle switched"],
    [" ile devam, yakıt ", " — continuing, fuel "],
    [" L benzin çaldın", " L of fuel stolen"],
    ["Yakıt alınıyor… ", "Refueling… "],
    ["Yakında araç yok, yol yardımı çağır", "No vehicle nearby, call roadside help"],
    ["Yakında araç yok", "No vehicle nearby"],
    ["Yol yardımı geldi: +30 L", "Roadside help arrived: +30 L"],
    ["⛽ Yakıt bitti! Telefondan yol yardımı çağır", "⛽ Out of fuel! Call roadside help on the phone"],
    ["⛽ Yakıt azalıyor! Benzin tabelalarını izle", "⛽ Fuel running low! Watch for fuel signs"],
    ["😴 Yoruldın! İstasyonda mola ver", "😴 You are tired! Take a break at a station"],
    ["😴 Uyuyakaldın!", "😴 You fell asleep!"],
    ["☕ Dinlendin, yorgunluk sıfırlandı", "☕ Rested, fatigue reset"],
    ["☕ Mola ver (25 ₺)", "☕ Take a break (25 ₺)"],
    ["🚻 Tuvaletin geldi! İstasyondaki WC ya da yol kenarı", "🚻 You need the toilet! Use a station WC or the roadside"],
    ["Tuvalet için istasyondaki WC ya da yol kenarına git", "Go to a station WC or the roadside"],
    ["😬 Tuvaleti kaçırdın! −100 ₺", "😬 Too late for the toilet! −100 ₺"],
    ["🚻 Rahatladın (−10 ₺)", "🚻 Relieved (−10 ₺)"],
    ["🚻 Tuvalet (10 ₺)", "🚻 Toilet (10 ₺)"],
    ["🌳 Rahatladın", "🌳 Relieved"],
    ["🌳 Doğaya git", "🌳 Go to nature"],
    ["🛞 Lastik patladı! Tamire git", "🛞 Flat tyre! Go for repair"],
    [" · lastik patlak", " · flat tyre"],
    ["🔧 Araç onarıldı", "🔧 Vehicle repaired"],
    ["🔧 Tamir (", "🔧 Repair ("],
    ["🔧 hasar ", "🔧 damage "],
    ["💥 Çarpma!", "💥 Crash!"],
    ["💥 Arkadan çarptılar!", "💥 Rear-ended!"],
    ["💥 Kaya! Kontrolü kaybettin", "💥 Rock! You lost control"],
    ["🚑 Araç çarptı, kenara savruldun (−100 ₺)", "🚑 A car hit you and threw you aside (−100 ₺)"],
    ["🚶 Araçtan indin", "🚶 You got out of the vehicle"],
    ["🚪 Araçtan in", "🚪 Get out"],
    ["🚪 Bin: ", "🚪 Enter: "],
    ["🚶 Yayasın: park halindeki araca yaklaş, “Bin” düğmesine bas", "🚶 On foot: walk up to a parked vehicle and press “Enter”"],
    ["👍 Otostop: araç yavaşlıyor…", "👍 Hitchhiking: a car is slowing down…"],
    ["🧍 Yolcu indi: +", "🧍 Passenger got off: +"],
    [" yolcu bindi · ", " passenger boarded · "],
    [" km sonra inecek", " km until drop-off"],
    ["🥷 Yolcu seni soydu! −", "🥷 The passenger robbed you! −"],
    [" (zamanında x1.5)", " (on time x1.5)"],
    ["Seyahat sürüyor…", "Trip in progress…"],
    [" takip etti +100 ₺", " followed +100 ₺"],
    [" hediye: +", " gift: +"],
    ["📡 Canlı yayın bağlandı", "📡 Live stream connected"],
    ["Canlı yayına bağlanılamadı", "Could not connect to live stream"],
    ["🚨 Polis peşinde! Kaç!", "🚨 Police chase! Run!"],
    ["🚓 Polisi atlattın!", "🚓 You lost the police!"],
    ["🚔 Yakalandın! −500 ₺ ceza", "🚔 Busted! −500 ₺ fine"],
    ["📸 Radar! ", "📸 Speed camera! "],
    ["📸 Radar 500 m", "📸 Speed camera 500 m"],
    ["🛣 HGS geçişi −", "🛣 Toll passage −"],
    ["🛣 HGS 1 km", "🛣 Toll 1 km"],
    ["⛽ Benzin 1 km", "⛽ Fuel 1 km"],
    ["⛽ Benzin 200 m", "⛽ Fuel 200 m"],
    ["🚢 İskele 2 km", "🚢 Pier 2 km"],
    ["🚢 Deniz! Vapura binmelisin", "🚢 Sea ahead! You must take the ferry"],
    ["🚢 Vapura bin (", "🚢 Board ferry ("],
    ["🛂 Sınır kapısı 2 km", "🛂 Border gate 2 km"],
    ["🛂 Kontrolden geç (", "🛂 Pass inspection ("],
    ["🛂 Pasaport ve gümrük kontrolü…", "🛂 Passport and customs check…"],
    ["🛂 Sınır kapısı: kontrol için dur", "🛂 Border gate: stop for inspection"],
    ["🛂 Kontrol tamam, iyi yolculuklar", "🛂 All clear, have a safe trip"],
    ["Sınır kapısı kontrolü", "Border gate check"],
    ["Önce yavaşla (fren)", "Slow down first (brake)"],
    [" vapuru", " ferry"],
    [" İskelesi", " Pier"],
    ["Limanı", "Port"],
    [" km kaldı", " km left"],
    [" km ilerlendi", " km traveled"],
    [" ₺ gerekli", " ₺ required"],
    ["Para yetersiz!", "Not enough money!"],
    ["Para yetersiz: ", "Not enough money: "],
    ["Para yetersiz", "Not enough money"],
    ["💡 Karanlık bastı: farları aç", "💡 It is dark: turn on the headlights"],
    ["💡 Farlar açık", "💡 Headlights on"],
    ["💡 Farlar kapalı", "💡 Headlights off"],
    ["📻 Radyo kapalı", "📻 Radio off"],
    ["📻 Kendi radyom", "📻 My radio"],
    ["🚗 Araç içi kamera (FPS)", "🚗 In-car camera (FPS)"],
    ["🎥 Dışarıdan kamera", "🎥 Outside camera"],
    ["🚗 Araç içi", "🚗 In-car"],
    ["🎥 Dışarıdan", "🎥 Outside"],
    ["🗑 İlerlemeyi sıfırla", "🗑 Reset progress"],
    ["⚠ Emin misin? Tekrar bas", "⚠ Are you sure? Press again"],
    ["Molada dinlen", "Rest at a break"],
    ["Polisten kaçtın", "Escaped the police"],
    ["Polisten kaç", "Escape the police"],
    ["İlk teslimat", "First delivery"],
    ["150 km/h hıza ulaş", "Reach 150 km/h"],
    ["Emektar'a 3 parça tak", "Fit 3 parts to Emektar"],
    ["Vapurla denizi geç", "Cross the sea by ferry"],
    [" tamamlandı · ", " completed · "],
    [" teslim edildi! +", " delivered! +"],
    [" teslim edildi", " delivered"],
    ["Tır", "Truck"],
    ["Kadın yolcu bindi", "Female passenger boarded"],
    ["Erkek yolcu bindi", "Male passenger boarded"],
    ["Spor araba", "Sports car"],
    ["Polis arabası", "Police car"],
    ["Çöp kamyonu", "Garbage truck"],
    ["Otobüs", "Bus"],
    ["Dolmuş", "Minibus"],
    ["BENZİN", "FUEL"],
    ["İSKELE", "PIER"],
    ["TAMİRCİ", "REPAIR"],
    ["EMLAK", "REAL ESTATE"],
    ["LOKANTA", "DINER"],
    ["OTEL", "HOTEL"],
    ["🌅 Yeni bir yolculuğa hazır mısın?", "🌅 Ready for a new journey?"],
    ["🏁 Toplam yol: ", "🏁 Total distance: "],
    ["▶ Sürüşe başla", "▶ Start driving"],
    ["▶ Yola devam et", "▶ Continue the road"],
    ["🎯 Görevler ve başarımlar", "🎯 Missions & achievements"],
    ["⚙ Ayarlar", "⚙ Settings"],
    ["📲 Ana ekrana ekle", "📲 Add to home screen"],
    ["← Geri", "← Back"],
    ["↩ Siteye dön", "↩ Back to site"],
    ["🚛 Oyunu aç", "🚛 Open game"],
    ["Yol bitmez; yeter ki sen durma.", "The road never ends — just don’t stop."],
    ["Her kilometrede yeni bir hikâye seni bekliyor.", "A new story waits for you at every kilometre."],
    ["Gece çökerken farlar yanar, yol sana yoldaş olur.", "When night falls the headlights glow and the road keeps you company."],
    ["Bir şehirden ötekine… bir hayalden diğerine.", "From one city to another… from one dream to the next."],
    ["⚙ Ayarlar", "⚙ Settings"],
    ["💾 İlerlemen, araçların ve ayarların bu cihazda otomatik kaydedilir.", "💾 Your progress, vehicles and settings are saved automatically on this device."],
    ["Hız sınırı:", "Speed limit:"],
    ["Trafik yoğunluğu:", "Traffic density:"],
    ["Otomatik gaz (sen sadece direksiyon ve fren)", "Auto throttle (you only steer and brake)"],
    ["Direksiyon sağda (araç içi kamera)", "Right-hand drive (in-car camera)"],
    ["Eğim ile direksiyon (telefonu çevir)", "Tilt steering (rotate the phone)"],
    ["Eğimi ters çevir", "Invert tilt"],
    [
      "Direksiyonu parmağınla çevir, sağdaki pedallar gaz ve fren. Klavye: ok tuşları, boşluk fren. Benzin için sağdaki gri istasyon alanında yavaşla.",
      "Turn the wheel with your finger; the pedals on the right are gas and brake. Keyboard: arrow keys, space = brake. Slow down in the gray station area on the right to refuel.",
    ],
    [
      "🚪 F: arabadan in, yürü, geri bin.",
      "👍 Get out and thumb a ride: a car from behind will stop and you can drive it. 🚪 F: exit / enter vehicle.",
    ],
    [
      "🎥 Kamera (V): dışarıdan / araç içi (FPS). 💡 Farlar (L). 📢 korna (H), 🎺 havalı korna (J).",
      "🎥 Camera (V): outside / in-car (FPS). 💡 Headlights (L). 📢 horn (H), 🎺 air horn (J).",
    ],
    [
      "🚢 Rotada iskele çıkarsa yavaşla ve vapura bin. 🗺 Harita düğmesiyle 81 ilden gideceğin ili seç.",
      "🚢 If a pier appears, slow down and board the ferry. 🗺 Use the map button to pick any of the 81 provinces.",
    ],
    [
      "💰 Para topla, 🧍 otostopçu al, 🚻 tuvalet ihtiyacını gider. ⛽ Benzin çalarsan polis peşine düşer: kaç!",
      "💰 Collect money, 🧍 pick up hitchhikers, 🚻 take care of toilet needs. ⛽ If you steal fuel the police will chase you: run!",
    ],
    ["Ezan ses dosyası bağlantısı (mp3, isteğe bağlı)", "Adhan audio link (mp3, optional)"],
    ["Kendi radyo bağlantın (mp3/stream, isteğe bağlı)", "Your own radio link (mp3/stream, optional)"],
    ["Canlı yayın köprüsü (ws://localhost:8080, isteğe bağlı)", "Live stream bridge (ws://localhost:8080, optional)"],
    ["Safari’de Paylaş (⬆) → “Ana Ekrana Ekle”.", "In Safari tap Share (⬆) → “Add to Home Screen”."],
    ["Chrome’da ⋮ menü → “Ana ekrana ekle” / “Uygulamayı yükle”.", "In Chrome open the ⋮ menu → “Add to Home screen” / “Install app”."],
  ];
  PR.push(
    ["⚠ Karşıdan araç geliyor!", "⚠ Oncoming car!"],
    ["💥 Kafa kafaya çarpışma! (−300 ₺)", "💥 Head-on collision! (−300 ₺)"],
    ["🏎 Solladın +", "🏎 Overtake +"],
    [" (karşı şeritten!)", " (from the oncoming lane!)"],
    ["🕳 Çukur! Araç sarsıldı", "🕳 Pothole! The vehicle shook"],
    ["🛢 Yağ lekesi! Kayıyorsun", "🛢 Oil slick! You are skidding"],
    ["🌅 Yolun yarısı geride!", "🌅 Halfway there!"],
    ["🏁 10 km kaldı: ", "🏁 10 km left: "],
    ["🎁 Günlük ödül: +", "🎁 Daily reward: +"],
    [" (seri: ", " (streak: "],
    [" gün)", " days)"],
    [" şehir", " cities"],
    ["🔥 NİTRO ", "🔥 NITRO "],
    [" sn", " s"],
    [" nitro verdi!", " gave nitro!"],
    ["🥇 İzleyici sıralaması", "🥇 Viewer ranking"],
    ["Solladığın araç", "Vehicles overtaken"],
    ["Gezdiğin şehir", "Cities visited"],
    ["📺 Yayın modu (dokunmatik kontroller gizlenir, büyük yazı)", "📺 Stream mode (hides touch controls, larger text)"],
    ["🧪 Yayın denemesi:", "🧪 Stream test:"],
    ["🎁 Hediye", "🎁 Gift"],
    ["💬 Yorum", "💬 Comment"],
    ["❤ Beğeni", "❤ Like"],
    ["🚗 Bin", "🚗 Get in"],
    ["🚪 İn", "🚪 Get out"],
    ["Yolculuk başladı, iyi yolculuklar!", "The journey has begun — safe travels!"],
    ["Güzel bir yola çıktın.", "You are on a beautiful road."],
    ["Yolun yarısına yaklaşıyorsun.", "You are nearing the halfway point."],
    ["Yarıyı geçtin, devam et!", "Past halfway — keep going!"],
    ["Az kaldı, ", "Almost there, "],
    [" görünmeye başladı.", " is coming into view."],
    ["Son kilometreler, ", "Final kilometres, "],
    [" seni bekliyor.", " is waiting for you."],
    [" sa ", " h "],
    [" dk", " min"],
  );

  PR.push(
    ["🔩 Tampon al", "🔩 Pick up bumper"],
    ["🔩 Sol far al", "🔩 Pick up left headlight"],
    ["🔩 Sağ far al", "🔩 Pick up right headlight"],
    ["🔩 Ayna al", "🔩 Pick up mirror"],
    ["🔩 Kapı al", "🔩 Pick up door"],
    ["Tampon", "Bumper"],
    ["Sol far", "Left headlight"],
    ["Sağ far", "Right headlight"],
    ["Ayna", "Mirror"],
    ["Kapı", "Door"],
    [" koptu! Yola düştü", " fell off! It is on the road"],
    [" çantaya alındı", " added to your bag"],
    ["Çantadan tak", "Fit from bag"],
    ["Yeni parça 90 ₺", "New part 90 ₺"],
    [" eksik", " missing"],
    ["🎒 Çanta: ", "🎒 Bag: "],
    ["🔧 Tamirhane ve market", "🔧 Repair shop & market"],
    ["🛒 Market", "🛒 Market"],
    ["🔧 Tamirhane", "🔧 Repair shop"],
    ["Gövde hasarı %", "Body damage %"],
    ["Onar ", "Repair "],
    ["Sağlam", "Intact"],
    ["🛞 Patlak lastik", "🛞 Flat tire"],
    ["Değiştir 60 ₺", "Replace 60 ₺"],
    ["✅ Araç sapasağlam", "✅ Vehicle in perfect shape"],
    ["🔧 Gövde onarıldı", "🔧 Body repaired"],
    ["🛞 Lastik değişti", "🛞 Tire replaced"],
    ["🔩 Parça takıldı", "🔩 Part fitted"],
    ["☕ Çay", "☕ Tea"],
    ["🥪 Tost", "🥪 Toastie"],
    ["🥤 Enerji içeceği", "🥤 Energy drink"],
    ["💧 Su", "💧 Water"],
    ["Çay içtin", "You drank tea"],
    ["Tost yedin", "You ate a toastie"],
    ["Enerjin yükseldi", "Energy boosted"],
    ["Su içtin", "You drank water"],
    ["🔧 Tamirhane ve market", "🔧 Repair shop & market"],
    ["🔑 Motoru çalıştır", "🔑 Start engine"],
    ["🌧 Oto", "🌧 Auto"],
    ["🌧 Açık", "🌧 On"],
    ["🌧 Kapalı", "🌧 Off"],
    ["🚧 Koni devrildi", "🚧 Cone knocked over"],
    ["💥 Hayvana çarptın! (−150 ₺)", "💥 You hit an animal! (−150 ₺)"],
    ["💥 Polis çarptı!", "💥 The police rammed you!"],
    ["💥 Barikata çarptın!", "💥 You crashed into the roadblock!"],
    ["🚧 Polis barikat kurdu!", "🚧 Police set up a roadblock!"],
    ["⭐ Arama seviyesi ", "⭐ Wanted level "],
    ["🚔 Yakalandın! −", "🚔 Busted! −"],
    [" ₺ ceza", " ₺ fine"],
    ["🚨 Polis peşinde! Kaç!", "🚨 Police are after you! Run!"],
    ["← Geri", "← Back"],
    ["🏪 Garaj", "🏪 Garage"],
    ["🎯 Görevler", "🎯 Missions"],
  );

  PR.push(
    ["🎨 Boya deseni:", "🎨 Paint pattern:"],
    ["Düz", "Plain"],
    ["Yarış şeritleri", "Racing stripes"],
    ["İki renkli", "Two-tone"],
    ["Damalı bant", "Checkered band"],
    ["Alev", "Flames"],
    ["Plaka (örn 34 KAF 61)", "Plate (e.g. 34 KAF 61)"],
    ["🎚 Zorluk:", "🎚 Difficulty:"],
    ["Kolay", "Easy"],
    ["Normal", "Normal"],
    ["Zor", "Hard"],
    ["🗺 Harita", "🗺 Map"],
    ["📏 Kalan: ", "📏 Left: "],
    ["⛽ İstasyon: ", "⛽ Station: "],
    ["🚦 Kavşak: ", "🚦 Junction: "],
    ["🚓 Kontrol: ", "🚓 Checkpoint: "],
    ["🚨 Aranıyorsun: ", "🚨 Wanted: "],
    ["yeşil", "green"],
    ["sarı", "yellow"],
    ["kırmızı", "red"],
    ["🚦 Kırmızı ışık ihlali! −", "🚦 Red light violation! −"],
    ["🚓 Kontrol noktasından hızla geçtin! −", "🚓 You sped through the checkpoint! −"],
    ["🚓 Araç muayene dışı! −", "🚓 Vehicle failed inspection! −"],
    ["🚓 Kontrol: her şey yolunda, iyi yolculuklar", "🚓 Checkpoint: all clear, safe travels"],
    ["🚓 Polis kontrol", "🚓 Police check"],
    ["🚦 Kavşak", "🚦 Junction"],
    ["📦 Ticaret · ", "📦 Trade · "],
    ["Bu araç yük taşıyamaz", "This vehicle cannot carry cargo"],
    ["🔗 Römork takılı", "🔗 Trailer attached"],
    ["🔗 Römork", "🔗 Trailer"],
    ["Tak 400 ₺", "Attach 400 ₺"],
    ["Çıkar", "Detach"],
    ["Sadece tır", "Trucks only"],
    ["Kapasite ", "Capacity "],
    [" birim", " units"],
    [" · yükte: ", " · loaded: "],
    ["Burada satış fiyatı ", "Sell price here "],
    [" ₺/birim (durum %", " ₺/unit (condition %"],
    ["Sat ", "Sell "],
    ["Yükle", "Load"],
    [" (kırılgan)", " (fragile)"],
    ["🌾 Un", "🌾 Flour"],
    ["🍊 Narenciye", "🍊 Citrus"],
    ["🧵 Tekstil", "🧵 Textiles"],
    ["🏺 Seramik", "🏺 Ceramics"],
    ["📺 Elektronik", "📺 Electronics"],
    ["🔗 Römork takıldı", "🔗 Trailer attached"],
    [" yüklendi", " loaded"],
    ["💰 Satış ", "💰 Sale "],
    [" kâr)", " profit)"],
    ["💼 Meslek dalı", "💼 Career"],
    ["🚛 Tır şoförü", "🚛 Truck driver"],
    ["🚕 Taksi", "🚕 Taxi"],
    ["🚌 Otobüs seferi", "🚌 Bus service"],
    ["🚑 Ambulans", "🚑 Ambulance"],
    [" · Seviye ", " · Level "],
    ["satış", "sales"],
    ["yolcu", "passengers"],
    ["durak", "stops"],
    ["sn acil sürüş", "s emergency driving"],
    ["💼 Meslek: ", "💼 Career: "],
    ["💼 Meslek görevi tamam! +", "💼 Career task done! +"],
    ["📅 Haftalık meydan okuma", "📅 Weekly challenge"],
    ["Bu hafta 300 km yol yap", "Drive 300 km this week"],
    ["Bu hafta 60 araç solla", "Overtake 60 vehicles this week"],
    ["Bu hafta 10 ticaret satışı yap", "Make 10 trade sales this week"],
    ["Bu haftaki puanın", "Your score this week"],
    ["Geçmiş haftalar", "Past weeks"],
    ["🏅 Haftalık görev: +", "🏅 Weekly task: +"],
    ["🔗 Römork", "🔗 Trailer"],
    ["📦 ", "📦 "],
    ["🚽💦 Kendini tutamadın! Araç içi pislendi, tamirhanede temizlet", "🚽💦 You could not hold it! The interior is soiled — get it cleaned at the repair shop"],
    ["🤢 Araç kirli, yolcu binmez", "🤢 The vehicle is dirty — passengers will not get in"],
    ["🤢 Araç içi kirli", "🤢 Interior is dirty"],
    ["🧽 Temizle 120 ₺", "🧽 Clean 120 ₺"],
    ["🧽 Araç içi temizlendi", "🧽 Interior cleaned"],
    ["🤢 Araç kirli", "🤢 Dirty vehicle"],
  );
  PR.push(
    ["🎮 Kontroller", "🎮 Controls"],
    ["‹ › Direksiyon: sol / sağ tuşlar", "‹ › Steering: left / right buttons"],
    ["GAZ / FREN pedalları (önce gaza basıp motoru çalıştır)", "GAS / BRAKE pedals (press gas first to start the engine)"],
    ["🚪 İn / Bin düğmesi: arabadan in, yürü, geri bin", "🚪 Get out / in button: leave the car, hitchhike, take another vehicle"],
    ["Üst çubuk: 💡 far, 🚦 hız sınırı, 🎥 kamera, 🗺 harita", "Top bar: 💡 lights, 🚦 speed limit, 🎥 camera, 🗺 map"],
    [
      "Klavye: ← → / A D yön · ↑ W gaz · ↓ Space fren · H korna · L far · F in/bin · V kamera · K motor · M harita",
      "Keyboard: ← → / A D steer · ↑ W gas · ↓ Space brake · H horn · L lights · F get in/out · V camera · K engine · M map",
    ],
    ["Anladım", "Got it"],
    ["❓ Kontroller", "❓ Controls"],
    ["🏁 ", "🏁 "],
    [" dk", " min"],
    ["düz", "straight"],
    [" sa ", " h "],
  );
  PR.push(["💥 Çarpma! Araç hurda oldu", "💥 Crash! The car is a wreck"], ["💥 Enkaza çarptın!", "💥 You hit the wreck!"]);

  PR.push(
    ["↩ Geri vites için önce dur", "↩ Stop first to shift into reverse"],
    ["Toprak yol", "Dirt road"],
    ["Taşlı yol", "Gravel road"],
    ["Kumlu yol", "Sand road"],
    ["Parke yol", "Cobblestone road"],
    ["Karlı yol", "Snowy road"],
    [" başladı", " begins"],
    ["🛣 Asfalt yol başladı", "🛣 Paved road begins"],
    ["R · GERİ · km/h", "R · REVERSE · km/h"],
  );
  PR.push(
    ["🟢 ucuz", "🟢 cheap"],
    ["🔴 pahalı", "🔴 pricey"],
    ["↗ en çok veren: ", "↗ best buyer: "],
    ["💡 En çok veren: ", "💡 Best buyers: "],
    ["📈 Kâr: ", "📈 Profit: "],
    ["🏠 Ana hub", "🏠 Home hub"],
    [" 🏠 +25%", " 🏠 +25%"],
  );

  PR.push(
    [
      "Üstte hız · iç kamerada navigasyon ve aynalar · 💡 far · 🚦 hız sınırı · 🎥 kamera · 🗺 harita",
      "Top: speed · in-cockpit navigation and mirrors · 💡 lights · 🚦 speed limit · 🎥 camera · 🗺 map",
    ],
    ["⏻ motor · R geri vites · 🚪 in/bin", "⏻ engine · R reverse · 🚪 exit/enter"],
  );

  PR.push(
    ["🌍 Gerçek hava durumu ve saat (internetten)", "🌍 Live weather and local time (online)"],
    ["Hava açık", "Clear sky"],
    ["Parçalı bulutlu", "Partly cloudy"],
    ["Sisli", "Foggy"],
    ["Çiseleyen yağmur", "Drizzle"],
    ["Dondurucu yağmur", "Freezing rain"],
    ["Yağmurlu", "Rainy"],
    ["Sağanak yağış", "Heavy showers"],
    ["Karla karışık sağanak", "Snow showers"],
    ["Karlı", "Snowy"],
    ["Gök gürültülü fırtına", "Thunderstorm"],
  );
  PR.push(["Telefonu yatay çevir", "Rotate your phone to landscape"], ["Asphalt King yalnızca yatay modda oynanır.", "Asphalt King can only be played in landscape."]);
  PR.push(
    ["arkandan geliyor – yol ver!", "is coming from behind – make way!"],
    ["Polis", "Police"],
    ["Ambulans", "Ambulance"],
    ["İtfaiye", "Fire truck"],
    ["Yol ver! Şerit değiştir", "Make way! Change lanes"],
    ["Acil durum aracına çarptın!", "You hit an emergency vehicle!"],
    ["Siren açık", "Siren on"],
    ["Siren kapalı", "Siren off"],
  );
  PR.push(
    ["İLK ARABANI SEÇ", "CHOOSE YOUR FIRST CAR"],
    ["Bedava! Diğer araçları sonra garajdan satın alabilirsin.", "It is free! You can buy other vehicles later in the garage."],
    ["SEÇ VE BAŞLA ▶", "PICK & START ▶"],
    ["hediye! Diğer araçlar garajda satılık", "is a gift! Other vehicles are for sale in the garage"],
  );
  PR.push(
    ["KAVŞAK", "JUNCTION"],
    ["DEVAM", "CONTINUE"],
    ["ŞEHİR SEÇ", "CHOOSE CITY"],
    ["KAPAT", "CLOSE"],
    ["Kavşak yaklaşıyor", "Junction ahead"],
    ["Düz devam", "Going straight"],
    ["Yeni hedef:", "New destination:"],
  );
  PR.sort((a, b) => b[0].length - a[0].length);

  const TC = new Map(),
    STE = new Set();
  function T(s) {
    if (LANG !== "en" || !s) return s;
    let r = TC.get(s);
    if (r !== undefined) return r;
    r = EX[s];
    if (r === undefined) {
      r = s;
      for (const q of RX) r = r.replace(q[0], q[1]);
      for (const q of PR) if (r.indexOf(q[0]) >= 0) r = r.split(q[0]).join(q[1]);
    }
    if (TC.size > 3000) TC.clear();
    TC.set(s, r);
    return r;
  }
  function stx(el, s) {
    s = String(s);
    if (el._o === s) return;
    el._o = s;
    STE.add(el);
    el.textContent = T(s);
  }
  function trv(src) {
    const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(src);
    return m[1] + T(m[2]) + m[3];
  }
  function trTree(root) {
    const w = document.createTreeWalker(root, 4);
    let n;
    while ((n = w.nextNode())) {
      const p = n.parentNode;
      if (!p || p._o !== undefined) continue;
      if (n.__o === undefined) n.__o = n.nodeValue;
      const v = trv(n.__o);
      if (n.nodeValue !== v) n.nodeValue = v;
    }
    root.querySelectorAll("[title],[placeholder]").forEach((e) => {
      if (e.title) {
        if (e._t0 === undefined) e._t0 = e.title;
        e.title = T(e._t0);
      }
      if (e.placeholder) {
        if (e._p0 === undefined) e._p0 = e.placeholder;
        e.placeholder = T(e._p0);
      }
    });
  }
  const _ft = cx.fillText.bind(cx),
    _mt = cx.measureText.bind(cx);
  cx.fillText = function (t, x, y, w) {
    t = T(String(t));
    return w === undefined ? _ft(t, x, y) : _ft(t, x, y, w);
  };
  cx.measureText = function (t) {
    return _mt(T(String(t)));
  };
  function setLang(l) {
    LANG = l;
    try {
      localStorage.setItem("tirlang", l);
    } catch (e) {}
    TC.clear();
    document.documentElement.lang = l;
    trTree(G);
    STE.forEach((e) => {
      if (e._o !== undefined) e.textContent = T(e._o);
    });
    $("#tg-lgT").classList.toggle("on", l === "tr");
    $("#tg-lgE").classList.toggle("on", l === "en");
    $("#tg-lgT2").classList.toggle("on", l === "tr");
    $("#tg-lgE2").classList.toggle("on", l === "en");
    if (G.dataset.s === "gar") gpRender();
  }

  const SL = 200,
    RW = 2000,
    CH = 1000,
    CD = 0.84,
    CB = CH * CD,
    MS = 12000,
    STN = 1500,
    UPK = 8000,
    ZS = 1300;
  let D = 140;
  let akNear = () => false,
    akAlbum = null,
    akCount = () => "",
    akNick = () => "",
    akQuest = () => "";
  /* ===== şehir şehir Türkiye: [şehir, sahne, ayar, keşif, düğme, bilgi, hediye, fotoğraf araması] ===== */
  const DSC = {
    Adana: ["stall", { c: 0xc62828, f: 0x7a3b1e, k: "doner" }, "Adana kebabı", "Kebabın tadına bak", "Adana kebabı zırh denen büyük bıçakla kıyılan etten yapılır. Şehrin simgesi Taşköprü, Roma döneminden kalmadır.", "bir paket şalgam", "Adana kebab"],
    Adıyaman: ["heads", {}, "Nemrut Dağı heykelleri", "Heykelleri gör", "Kommagene Kralı I. Antiochos'un yaptırdığı dev heykeller 2.000 metreyi aşan zirvededir ve UNESCO Dünya Mirası'dır.", "", "Mount Nemrut statues"],
    Afyonkarahisar: ["stall", { c: 0x6a1b9a, f: 0xf3ead6, k: "tray", t: 0xd9a45a }, "Afyon kaymağı ve lokumu", "Kaymaklı lokum al", "Afyon kaymağı manda sütünden yapılır. Türkiye'nin en önemli mermer ve termal merkezlerinden biri de burasıdır.", "bir kutu lokum", "Turkish delight"],
    Ağrı: ["mountain", { snow: 1 }, "Ağrı Dağı", "Dağı seyret", "5.137 metreyle Türkiye'nin en yüksek dağıdır. Doğubayazıt'taki İshak Paşa Sarayı da bu ildedir.", "", "Mount Ararat"],
    Amasya: ["orchard", { c: 0xd9333a }, "Misket elması", "Elma topla", "Amasya'nın misket elması küçük, kokulu ve kırmızı yanaklıdır. Yeşilırmak kıyısındaki yalı evleri de ünlüdür.", "bir kasa elma", "Amasya Turkey"],
    Ankara: ["ruins", { w: 1 }, "Anıtkabir", "Anıtkabir'i ziyaret et", "Mustafa Kemal Atatürk'ün anıt mezarıdır. Ankara 13 Ekim 1923'te başkent oldu.", "", "Anıtkabir"],
    Antalya: ["fall", {}, "Düden Şelalesi", "Şelaleyi gör", "Düden Çayı'nın bir kolu Antalya'da falezlerden doğrudan Akdeniz'e dökülür.", "", "Düden waterfall Antalya"],
    Artvin: ["lake", {}, "Borçka Karagöl", "Göl kenarında mola ver", "Karagöl bir heyelanla oluşmuş, ormanlarla çevrili bir set gölüdür.", "", "Karagöl Artvin"],
    Aydın: ["orchard", { c: 0x6a3f7a, l: 0x5f8f3f }, "Aydın inciri", "İncir topla", "Türkiye dünyanın en büyük kuru incir üreticisidir ve bu üretimin kalbi Aydın'dır.", "bir kasa incir", "fig tree fruit"],
    Balıkesir: ["stall", { c: 0xe0a030, f: 0xe8b84a, k: "tray", t: 0xffffff }, "Höşmerim", "Höşmerim ye", "Höşmerim taze tuzsuz peynirden yapılan bir tatlıdır. Balıkesir hem Ege'ye hem Marmara'ya kıyısı olan ildir.", "bir kutu höşmerim", "Balıkesir Turkey"],
    Bilecik: ["mosque", { one: 1 }, "Şeyh Edebali Türbesi", "Türbeyi ziyaret et", "Osmanlı Devleti'nin kurulduğu topraklar burasıdır. Söğüt ilçesi beyliğin ilk merkeziydi.", "", "Bilecik Söğüt"],
    Bingöl: ["lake", { isl: 1 }, "Yüzen adalar", "Yüzen adaları gör", "Solhan'daki gölde üstü bitkiyle kaplı küçük adalar rüzgârla yer değiştirir.", "", "Bingöl Turkey"],
    Bitlis: ["tombs", {}, "Ahlat Selçuklu Mezarlığı", "Mezar taşlarını incele", "Ahlat'taki dev mezar taşları Orta Çağ'dan kalma işlemeleriyle ünlüdür.", "", "Ahlat Seljuk cemetery"],
    Bolu: ["lake", {}, "Abant Gölü", "Gölün kıyısında yürü", "Abant yaklaşık 1.300 metre yükseklikte bir göldür. Bolu, Mengenli aşçılarıyla da tanınır.", "", "Abant lake"],
    Burdur: ["lake", { salt: 1 }, "Salda Gölü", "Beyaz kumsala bas", "Salda'nın beyaz kıyısı hidromanyezit mineralinden oluşur. Bu yapı Mars'taki Jezero krateriyle karşılaştırılmıştır.", "", "Lake Salda"],
    Bursa: ["stall", { c: 0x2e7d32, f: 0x8a4a22, k: "doner" }, "İskender kebap", "İskender ye", "İskender kebap 19. yüzyılda Bursa'da doğdu. Bursa, Osmanlı'nın ilk büyük başkentidir ve Uludağ'ın eteğindedir.", "bir kutu kestane şekeri", "Iskender kebab"],
    Çanakkale: ["horse", {}, "Truva Atı", "Truva Atı'na çık", "Truva antik kenti UNESCO Dünya Mirası'dır. Çanakkale Boğazı Ege ile Marmara'yı birleştirir.", "", "Trojan horse Çanakkale"],
    Çankırı: ["cave", { c: 0xf4f6f8 }, "Tuz Mağarası", "Mağaraya gir", "Çankırı'daki kaya tuzu yatağının Hititlerden beri kullanıldığı kabul edilir.", "bir parça kaya tuzu", "salt cave"],
    Çorum: ["market", { c: 0xc67a1c, f: 0xe0b060 }, "Çorum leblebisi", "Leblebi al", "Leblebisiyle ünlü Çorum'da Hititlerin başkenti Hattuşa da bulunur.", "bir torba leblebi", "Hattusa"],
    Denizli: ["rooster", {}, "Denizli horozu", "Horozu dinle", "Denizli horozu uzun ve kesintisiz ötüşüyle tanınan yerli bir ırktır.", "bir havlu takımı", "Denizli rooster"],
    Diyarbakır: ["castle", {}, "Diyarbakır Surları", "Surlara çık", "Siyah bazalttan surlar yaklaşık 5,8 kilometre uzunluğundadır ve UNESCO Dünya Mirası'dır.", "", "Diyarbakır walls"],
    Edirne: ["mosque", { c: 0x6b7a86 }, "Selimiye Camii", "Selimiye'yi gez", "Mimar Sinan'ın 'ustalık eserim' dediği yapıdır ve 1575'te tamamlandı.", "", "Selimiye Mosque Edirne"],
    Elazığ: ["castle", {}, "Harput Kalesi", "Kaleyi gez", "Harput Kalesi Urartulardan kalmadır. Yapımında harca süt katıldığı söylendiği için Süt Kalesi de denir.", "", "Harput castle"],
    Erzincan: ["fall", {}, "Girlevik Şelalesi", "Şelaleyi gör", "Girlevik üç kademe hâlinde dökülür ve kışın yer yer donar.", "bir tekerlek tulum peyniri", "waterfall Erzincan"],
    Erzurum: ["stall", { c: 0xb71c1c, f: 0x7a3a1a, k: "doner" }, "Cağ kebabı", "Cağ kebabı ye", "Cağ kebabı yatay şişte odun ateşinde pişer. Erzurum, Palandöken kayak merkeziyle de ünlüdür.", "bir oltu taşı tespih", "Cağ kebabı"],
    Eskişehir: ["pots", { c: 0xe9e4d8 }, "Lületaşı", "Lületaşı ustasını izle", "Beyaz altın da denen lületaşı dünyada en çok Eskişehir'de çıkarılır.", "bir lületaşı", "meerschaum pipe"],
    Gaziantep: ["stall", { c: 0x1f6e8c, f: 0xd89a35, k: "tray" }, "Antep baklavası", "Baklava ye", "Antep baklavası Avrupa Birliği'nde tescil edilen ilk Türk ürünüdür (2013).", "bir tepsi baklava", "baklava pistachio"],
    Giresun: ["orchard", { c: 0xb07a3c, l: 0x5a8a3a }, "Giresun fındığı", "Fındık topla", "Türkiye dünya fındığının yarısından fazlasını üretir. Giresun fındığı en kalitelilerinden sayılır.", "bir çuval fındık", "hazelnut orchard"],
    Gümüşhane: ["cave", {}, "Karaca Mağarası", "Mağaraya gir", "Karaca, Torul ilçesindeki renkli sarkıt ve dikitleriyle tanınır.", "bir kutu pestil köme", "Karaca cave"],
    Hakkari: ["mountain", { snow: 1 }, "Cilo Dağları", "Buzulları gör", "Cilo'daki Uludoruk 4.135 metredir ve Türkiye'nin ikinci en yüksek zirvesidir.", "", "Cilo mountains"],
    Hatay: ["stall", { c: 0xe65100, f: 0xe07a28, k: "tray" }, "Künefe", "Künefe ye", "Künefe tel kadayıf ve tuzsuz peynirle yapılır. Antakya'nın mutfağı UNESCO gastronomi listesindedir.", "bir tepsi künefe", "künefe"],
    Isparta: ["garden", { c: 0xe85a8a, c2: 0xf7b3c8 }, "Gül bahçesi", "Gül topla", "Isparta gülleri mayıs ve haziranda sabah erken toplanır. Yaklaşık 4 ton çiçekten 1 kilo gül yağı çıkar.", "bir şişe gül suyu", "Rosa damascena field"],
    Mersin: ["castle", {}, "Kızkalesi", "Kaleyi seyret", "Kızkalesi kıyıdan yaklaşık 600 metre açıkta, denizin ortasında durur. Mersin tantunisiyle de meşhurdur.", "bir paket cezerye", "Kızkalesi"],
    İstanbul: ["tower", {}, "Galata Kulesi", "Kuleye çık", "Galata Kulesi'ni Cenevizliler 1348'de yaptırdı. İstanbul iki kıtaya yayılan bir şehirdir.", "bir simit", "Galata Tower"],
    İzmir: ["tower", { k: "clock" }, "İzmir Saat Kulesi", "Saat Kulesi'ni gör", "Konak Meydanı'ndaki kule 1901'de yapıldı. Kordon'da gün batımı şehrin en güzel saatidir.", "bir paket boyoz", "Izmir clock tower"],
    Kars: ["ruins", {}, "Ani Harabeleri", "Ani'yi gez", "Ani, İpek Yolu üzerinde 'bin bir kilise şehri' diye anılırdı. Kars gravyer peyniriyle de ünlüdür.", "bir kalıp gravyer", "Ani ruins"],
    Kastamonu: ["market", { c: 0x558b2f, f: 0xf1ead8 }, "Taşköprü sarımsağı", "Sarımsak al", "Taşköprü sarımsağı Avrupa Birliği'nde tescillidir. Kastamonu Ilgaz Dağları'nın eteğindedir.", "bir örgü sarımsak", "Kastamonu"],
    Kayseri: ["mountain", { snow: 1 }, "Erciyes Dağı", "Erciyes'i seyret", "3.917 metrelik Erciyes sönmüş bir yanardağdır. Kayseri mantısı ve pastırmasıyla bilinir.", "bir paket pastırma", "Mount Erciyes"],
    Kırklareli: ["cave", {}, "Dupnisa Mağarası", "Mağaraya gir", "Dupnisa, Trakya'nın turizme açık en büyük mağarasıdır ve içinden dere geçer.", "", "Kırklareli"],
    Kırşehir: ["gate", {}, "Cacabey Medresesi", "Medreseyi gez", "1272'de yapılan medresenin gökbilim eğitimi verilen bir yer olduğu kabul edilir. Kırşehir Neşet Ertaş'ın memleketidir.", "", "Kırşehir"],
    Kocaeli: ["market", { c: 0x5d4037, f: 0xf5e9cf }, "Pişmaniye", "Pişmaniye al", "Pişmaniye un, tereyağı ve şekerin tel tel çekilmesiyle yapılır.", "bir kutu pişmaniye", "pişmaniye"],
    Konya: ["mosque", { turq: 1, one: 1 }, "Mevlana Müzesi", "Müzeyi ziyaret et", "Turkuaz renkli Yeşil Kubbe, Mevlana Celaleddin Rumi'nin türbesinin üstündedir. Konya yüzölçümüyle en büyük ildir.", "bir kutu mevlana şekeri", "Mevlana Museum Konya"],
    Kütahya: ["pots", { c: 0x2a5fae }, "Kütahya çinisi", "Çini atölyesine gir", "Kütahya yüzyıllardır çini merkezidir ve UNESCO Yaratıcı Şehirler Ağı'ndadır.", "bir çini tabak", "Kütahya tiles"],
    Malatya: ["orchard", { c: 0xf0932b }, "Malatya kayısısı", "Kayısı topla", "Dünyadaki kuru kayısının büyük bölümü Malatya'dan gelir.", "bir kasa kayısı", "apricot tree"],
    Manisa: ["market", { c: 0x8e24aa, f: 0xb5542c }, "Mesir macunu", "Mesir macunu al", "Mesir Macunu Şenliği UNESCO somut olmayan kültür mirasıdır. Macun Sultan Camii'nden halka saçılır.", "bir avuç mesir macunu", "Mesir festival Manisa"],
    Kahramanmaraş: ["stall", { c: 0xd81b60, f: 0xf7e3b8, k: "cup" }, "Maraş dondurması", "Dondurma ye", "Maraş dondurması salep ve keçi sütüyle dövülerek yapılır, bıçakla kesilecek kadar serttir.", "bir paket tarhana", "Turkish ice cream"],
    Mardin: ["house", {}, "Mardin taş evleri", "Taş sokaklarda yürü", "Mardin'in sarı kalker taşından evleri Mezopotamya Ovası'na bakar. Telkâri gümüş işi de buranın sanatıdır.", "bir telkâri kolye", "Mardin Turkey"],
    Muğla: ["ruins", {}, "Kaunos kaya mezarları", "Kaya mezarlarını gör", "Dalyan'daki mezarlar MÖ 4. yüzyılda kayaya oyulmuştur. Muğla Türkiye'nin en uzun kıyısına sahiptir.", "bir kavanoz çam balı", "Dalyan rock tombs"],
    Muş: ["garden", { c: 0xd8232a, c2: 0xe8483f, t: 1 }, "Muş lalesi", "Lale tarlasını gör", "Muş Ovası baharda kırmızı yabani lalelerle kaplanır.", "", "wild red tulips field"],
    Nevşehir: ["chimneys", {}, "Peri bacaları", "Balonları izle", "Peri bacaları volkanik tüfün aşınmasıyla oluşur. Göreme Millî Parkı UNESCO Dünya Mirası'dır.", "bir testi", "Cappadocia fairy chimneys"],
    Niğde: ["orchard", { c: 0xc62828 }, "Niğde elması", "Elma topla", "Niğde Türkiye'nin önde gelen elma ve patates üreticilerindendir.", "bir kasa elma", "apple orchard"],
    Ordu: ["mountain", {}, "Boztepe", "Manzarayı seyret", "Boztepe'ye sahilden teleferikle çıkılır. Ordu Türkiye'de en çok fındık yetiştirilen ildir.", "bir çuval fındık", "Ordu Boztepe"],
    Rize: ["rows", { c: 0x4f8f35 }, "Çay bahçesi", "Çay topla", "Türkiye'nin çayının büyük bölümü Rize'de yetişir. Çay yılda birkaç kez, sürgün sürgün toplanır.", "bir paket çay", "Rize tea plantation"],
    Sakarya: ["stall", { c: 0x00695c, f: 0x7a4326, k: "tray", t: 0xc62828 }, "Islama köfte", "Islama köfte ye", "Islama köfte kemik suyuna batırılıp kızartılan ekmekle yenir.", "bir kutu kabak tatlısı", "Sakarya river"],
    Samsun: ["ship", {}, "Bandırma Vapuru", "Vapuru gez", "Atatürk 19 Mayıs 1919'da Bandırma Vapuru ile Samsun'a çıktı ve Millî Mücadele başladı.", "", "Bandırma ship Samsun"],
    Siirt: ["stall", { c: 0x4e342e, f: 0x8f4a22, k: "doner" }, "Büryan", "Büryan ye", "Büryan kuyuda asılarak saatlerce pişen kuzu etidir. Siirt fıstığı da iri taneli olmasıyla bilinir.", "bir torba fıstık", "Siirt"],
    Sinop: ["castle", {}, "Sinop Kalesi", "Surlarda yürü", "Sinop Türkiye'nin en kuzey noktasının, İnceburun'un bulunduğu ildir. Filozof Diyojen burada doğdu.", "bir model gemi", "Sinop fortress"],
    Sivas: ["gate", {}, "Divriği Ulu Camii", "Taç kapıyı incele", "1228'de başlanan yapının taş işçiliği eşsizdir. 1985'te UNESCO Dünya Mirası oldu.", "bir kangal tasması", "Divriği Great Mosque"],
    Tekirdağ: ["stall", { c: 0xef6c00, f: 0x6e3a20, k: "tray", t: 0xd84315 }, "Tekirdağ köftesi", "Köfte ye", "Tekirdağ köftesi parmak biçimindedir ve acı sosla yenir. Çevresi bağlarla kaplıdır.", "bir kutu Hayrabolu tatlısı", "Tekirdağ"],
    Tokat: ["cave", {}, "Ballıca Mağarası", "Mağaraya gir", "Ballıca'da soğana benzeyen nadir sarkıtlar bulunur.", "bir yazma", "Ballıca cave"],
    Trabzon: ["castle", {}, "Sümela Manastırı", "Manastıra çık", "Sümela, Altındere Vadisi'nde dik bir kayalığa, vadiden yaklaşık 300 metre yükseğe kuruludur.", "bir teker Vakfıkebir ekmeği", "Sumela Monastery"],
    Tunceli: ["fall", {}, "Munzur Vadisi", "Munzur'un suyunu iç", "Munzur Vadisi Türkiye'nin en büyük millî parklarındandır ve pek çok endemik bitkiye ev sahipliği yapar.", "", "Munzur valley"],
    Şanlıurfa: ["tpillars", {}, "Göbeklitepe", "Dikilitaşları gör", "Göbeklitepe yaklaşık 11.500 yıl öncesine uzanır ve bilinen en eski anıtsal yapılardandır.", "bir paket isot", "Göbekli Tepe"],
    Uşak: ["fall", {}, "Ulubey Kanyonu", "Kanyona bak", "Ulubey dünyanın en uzun kanyon sistemlerinden biridir. Karun Hazinesi de Uşak'ta sergilenir.", "bir Uşak halısı", "Ulubey canyon"],
    Van: ["cat", {}, "Van kedisi", "Kediyi sev", "Van kedilerinin bir gözü mavi, diğeri kehribar olabilir ve suyu severler. Van Gölü Türkiye'nin en büyük gölüdür.", "bir kalıp otlu peynir", "Van cat"],
    Yozgat: ["lake", {}, "Çamlık Millî Parkı", "Çamlıkta mola ver", "Yozgat Çamlığı 1958'de ilan edilen Türkiye'nin ilk millî parkıdır.", "bir kavanoz testi kebabı", "Yozgat pine forest"],
    Zonguldak: ["cave", {}, "Gökgöl Mağarası", "Mağaraya gir", "Zonguldak Türkiye'nin taş kömürü merkezidir. Kömürü Uzun Mehmet'in 1829'da bulduğu anlatılır.", "bir madenci feneri", "Zonguldak"],
    Aksaray: ["chimneys", {}, "Ihlara Vadisi", "Vadiye in", "Melendiz Çayı'nın oyduğu 14 kilometrelik vadide kayaya oyulmuş kiliseler vardır.", "", "Ihlara valley"],
    Bayburt: ["castle", {}, "Bayburt Kalesi", "Kaleye çık", "Bayburt Kalesi Çoruh Nehri'ne bakar. Bayburt nüfusu en az olan ildir.", "", "Bayburt castle"],
    Karaman: ["house", {}, "Taşkale tahıl ambarları", "Ambarları gör", "Taşkale'de kayaya oyulmuş yüzlerce ambarda tahıl yıllarca bozulmadan saklanır.", "bir çuval bulgur", "Karaman Turkey"],
    Kırıkkale: ["bridge", {}, "Çeşnigir Köprüsü", "Köprüden geç", "Selçuklu döneminden kalan köprü Kızılırmak üzerindedir. Kızılırmak Türkiye'nin en uzun ırmağıdır.", "", "Kızılırmak bridge"],
    Batman: ["bridge", {}, "Hasankeyf", "Hasankeyf'i gör", "Dicle kıyısındaki 12 bin yıllık yerleşimin eski bölümü 2020'de Ilısu Barajı'nın suları altında kaldı.", "", "Hasankeyf"],
    Şırnak: ["mountain", {}, "Cudi Dağı", "Dağı seyret", "Pek çok anlatıda Nuh'un gemisinin Cudi Dağı'na oturduğu söylenir. Cizre de bu ildedir.", "", "Cudi mountain"],
    Bartın: ["bridge", {}, "Amasra", "Kemere Köprüsü'nden geç", "Amasra iki koyu ve Roma döneminden kalan köprüsüyle ünlü bir liman kasabasıdır.", "bir tahta kaşık", "Amasra"],
    Ardahan: ["lake", { snow: 1 }, "Çıldır Gölü", "Atlı kızağa bin", "Çıldır Gölü kışın donar ve üzerinde atlı kızakla gezilir.", "bir kavanoz bal", "Çıldır lake"],
    Iğdır: ["orchard", { c: 0xf5a623 }, "Iğdır kayısısı", "Kayısı topla", "Iğdır üç ülkeyle, Ermenistan, Nahçıvan (Azerbaycan) ve İran ile sınırı olan tek ildir.", "bir kasa kayısı", "Iğdır Ararat"],
    Yalova: ["pool", {}, "Termal kaplıcaları", "Kaplıcaya gir", "Yalova'nın sıcak suları Roma döneminden beri kullanılır. Yüzölçümü en küçük il Yalova'dır.", "bir buket kesme çiçek", "Yalova Termal"],
    Karabük: ["house", {}, "Safranbolu evleri", "Konakları gez", "Safranbolu'nun Osmanlı evleri 1994'te UNESCO Dünya Mirası oldu. Adı safran bitkisinden gelir.", "bir kutu safranlı lokum", "Safranbolu houses"],
    Kilis: ["stall", { c: 0xad1457, f: 0x8a3f22, k: "tray", t: 0x2e7d32 }, "Kilis tava", "Kilis tava ye", "Kilis tava bakır tepside fırında pişen kıyma yemeğidir. Zeytin ağaçları şehri çevreler.", "bir teneke zeytinyağı", "Kilis"],
    Osmaniye: ["market", { c: 0x827717, f: 0xc79a5b }, "Osmaniye yer fıstığı", "Yer fıstığı al", "Osmaniye yer fıstığının Türkiye'deki merkezidir. Karatepe-Aslantaş Geç Hitit kalesi de buradadır.", "bir torba yer fıstığı", "Karatepe Aslantaş"],
    Düzce: ["fall", {}, "Güzeldere Şelalesi", "Şelaleyi gör", "Güzeldere yaklaşık 130 metreden dökülür. Düzce 1999'da il oldu ve plaka sırasında sonuncudur.", "", "Güzeldere waterfall"],
    Alanya: ["castle", {}, "Kızılkule", "Kuleye çık", "Sekizgen Kızılkule 1226'da Selçuklu Sultanı Alaeddin Keykubad için yapıldı.", "bir hevenk muz", "Alanya Red Tower"],
    Ayvalık: ["orchard", { c: 0x4c5a2a, l: 0x7d8f5a }, "Zeytinlik", "Zeytin topla", "Ayvalık zeytinyağıyla ünlüdür ve çevresinde yirmiden fazla ada vardır.", "bir şişe zeytinyağı", "olive grove"],
    Çeşme: ["beach", {}, "Alaçatı kıyıları", "Denize gir", "Alaçatı sürekli esen rüzgârı sayesinde dünyanın sayılı sörf merkezlerindendir.", "bir kutu sakızlı kurabiye", "Alaçatı"],
    Fethiye: ["beach", {}, "Ölüdeniz", "Ölüdeniz'e in", "Ölüdeniz lagünü dalgasız olduğu için bu adı alır. Babadağ'dan yamaç paraşütü yapılır.", "", "Ölüdeniz"],
    Kahta: ["bridge", {}, "Cendere Köprüsü", "Köprüden geç", "Roma lejyonunun yaklaşık 1.800 yıl önce yaptığı köprü hâlâ ayaktadır.", "", "Cendere Bridge"],
    Kaş: ["beach", {}, "Kaputaş Plajı", "Merdivenlerden in", "Kaputaş iki kayalık arasında küçük, turkuaz bir koydur.", "", "Kaputaş beach"],
    Kuşadası: ["castle", {}, "Güvercinada", "Adaya yürü", "Güvercinada karaya bir mendirekle bağlıdır. Efes Antik Kenti de yakındadır.", "", "Kuşadası Güvercinada"],
    Marmaris: ["castle", {}, "Marmaris Kalesi", "Kaleyi gez", "Kaleyi 1522'deki Rodos seferi sırasında Kanuni Sultan Süleyman onarttı.", "bir kavanoz çam balı", "Marmaris castle"],
    Pamukkale: ["terraces", {}, "Travertenler", "Travertenlerde yürü", "Beyaz teraslar kalsiyumlu sıcak suyun çökelmesiyle oluştu. Hierapolis ile birlikte UNESCO Dünya Mirası'dır.", "", "Pamukkale travertine"],
    Sapanca: ["lake", {}, "Sapanca Gölü", "Göl kenarında çay iç", "Sapanca Gölü çevredeki şehirlerin içme suyunu sağlar.", "", "Sapanca lake"],
    Şile: ["tower", { k: "light" }, "Şile Feneri", "Fenere çık", "1859'da yapılan Şile Feneri Türkiye'nin en büyük fenerlerindendir.", "bir Şile bezi", "Şile lighthouse"],
    Ürgüp: ["chimneys", { n: 3 }, "Üç Güzeller", "Üç Güzeller'i gör", "Yan yana duran üç peri bacası Kapadokya'nın simgelerindendir.", "bir halı dokuma", "Ürgüp Three Beauties"],
    Lefkoşa: ["gate", {}, "Büyük Han", "Hanı gez", "Büyük Han 1572'de yapıldı ve Kıbrıs'taki en önemli Osmanlı yapılarındandır.", "bir kalıp hellim", "Büyük Han Nicosia"],
    Girne: ["castle", {}, "Girne Kalesi", "Kaleyi gez", "Kaledeki müzede MÖ 4. yüzyıldan kalma bir batık gemi sergilenir.", "bir kalıp hellim", "Kyrenia castle"],
    Gazimağusa: ["castle", {}, "Othello Kalesi", "Kaleye çık", "Kalenin adı Shakespeare'in Othello oyunundan gelir.", "", "Othello Castle Famagusta"],
    Güzelyurt: ["orchard", { c: 0xf28a1c }, "Portakal bahçesi", "Portakal topla", "Güzelyurt narenciye bahçeleriyle ünlüdür ve her yıl Portakal Festivali yapılır.", "bir kasa portakal", "orange orchard"],
    İskele: ["castle", {}, "Kantara Kalesi", "Kaleye çık", "Kantara Beşparmak Dağları'ndaki üç kaleden en doğudakidir.", "", "Kantara castle"],
    Lefke: ["ruins", {}, "Soli Harabeleri", "Mozaikleri gör", "Soli bazilikasındaki kuğu mozaiği adanın en ünlü mozaiklerindendir.", "bir torba hurma", "Soli Cyprus mosaic"],
  };
  const DRG = [
    ["Marmara", [34, 39, 59, 22, 17, 10, 16, 11, 41, 54, 77]],
    ["Ege", [35, 45, 9, 20, 48, 64, 43, 3]],
    ["Akdeniz", [7, 33, 1, 31, 80, 46, 32, 15]],
    ["Karadeniz", [61, 53, 28, 52, 55, 57, 37, 74, 67, 78, 81, 14, 19, 5, 60, 29, 69, 8]],
    ["İç Anadolu", [6, 42, 38, 40, 51, 50, 68, 66, 70, 71, 26, 58, 18]],
    ["Doğu Anadolu", [25, 24, 23, 44, 62, 12, 49, 13, 65, 30, 4, 76, 36, 75]],
    ["Güneydoğu Anadolu", [21, 63, 47, 56, 72, 73, 27, 2, 79]],
  ];
  const CT = [
    ["İstanbul", 41.01, 28.98, "TR", 34],
    ["Adana", 37.0, 35.32, "TR", 1],
    ["Adıyaman", 37.76, 38.28, "TR", 2],
    ["Afyonkarahisar", 38.76, 30.54, "TR", 3],
    ["Ağrı", 39.72, 43.05, "TR", 4],
    ["Amasya", 40.65, 35.83, "TR", 5],
    ["Ankara", 39.93, 32.86, "TR", 6],
    ["Antalya", 36.9, 30.69, "TR", 7],
    ["Artvin", 41.18, 41.82, "TR", 8],
    ["Aydın", 37.85, 27.84, "TR", 9],
    ["Balıkesir", 39.65, 27.89, "TR", 10],
    ["Bilecik", 40.14, 29.98, "TR", 11],
    ["Bingöl", 38.88, 40.5, "TR", 12],
    ["Bitlis", 38.4, 42.11, "TR", 13],
    ["Bolu", 40.74, 31.61, "TR", 14],
    ["Burdur", 37.72, 30.29, "TR", 15],
    ["Bursa", 40.19, 29.06, "TR", 16],
    ["Çanakkale", 40.15, 26.41, "TR", 17],
    ["Çankırı", 40.6, 33.62, "TR", 18],
    ["Çorum", 40.55, 34.95, "TR", 19],
    ["Denizli", 37.78, 29.09, "TR", 20],
    ["Diyarbakır", 37.91, 40.24, "TR", 21],
    ["Edirne", 41.68, 26.56, "TR", 22],
    ["Elazığ", 38.67, 39.22, "TR", 23],
    ["Erzincan", 39.75, 39.49, "TR", 24],
    ["Erzurum", 39.9, 41.27, "TR", 25],
    ["Eskişehir", 39.77, 30.52, "TR", 26],
    ["Gaziantep", 37.07, 37.38, "TR", 27],
    ["Giresun", 40.91, 38.39, "TR", 28],
    ["Gümüşhane", 40.46, 39.48, "TR", 29],
    ["Hakkari", 37.58, 43.74, "TR", 30],
    ["Hatay", 36.2, 36.16, "TR", 31],
    ["Isparta", 37.76, 30.55, "TR", 32],
    ["Mersin", 36.8, 34.64, "TR", 33],
    ["İzmir", 38.42, 27.14, "TR", 35],
    ["Kars", 40.6, 43.1, "TR", 36],
    ["Kastamonu", 41.38, 33.78, "TR", 37],
    ["Kayseri", 38.72, 35.49, "TR", 38],
    ["Kırklareli", 41.74, 27.22, "TR", 39],
    ["Kırşehir", 39.15, 34.16, "TR", 40],
    ["Kocaeli", 40.77, 29.92, "TR", 41],
    ["Konya", 37.87, 32.48, "TR", 42],
    ["Kütahya", 39.42, 29.98, "TR", 43],
    ["Malatya", 38.35, 38.31, "TR", 44],
    ["Manisa", 38.61, 27.43, "TR", 45],
    ["Kahramanmaraş", 37.58, 36.94, "TR", 46],
    ["Mardin", 37.31, 40.74, "TR", 47],
    ["Muğla", 37.22, 28.36, "TR", 48],
    ["Muş", 38.74, 41.49, "TR", 49],
    ["Nevşehir", 38.62, 34.71, "TR", 50],
    ["Niğde", 37.97, 34.68, "TR", 51],
    ["Ordu", 40.98, 37.88, "TR", 52],
    ["Rize", 41.02, 40.52, "TR", 53],
    ["Sakarya", 40.76, 30.4, "TR", 54],
    ["Samsun", 41.29, 36.33, "TR", 55],
    ["Siirt", 37.93, 41.94, "TR", 56],
    ["Sinop", 42.03, 35.15, "TR", 57],
    ["Sivas", 39.75, 37.02, "TR", 58],
    ["Tekirdağ", 40.98, 27.51, "TR", 59],
    ["Tokat", 40.31, 36.55, "TR", 60],
    ["Trabzon", 41.0, 39.72, "TR", 61],
    ["Tunceli", 39.11, 39.55, "TR", 62],
    ["Şanlıurfa", 37.16, 38.79, "TR", 63],
    ["Uşak", 38.68, 29.41, "TR", 64],
    ["Van", 38.49, 43.38, "TR", 65],
    ["Yozgat", 39.82, 34.81, "TR", 66],
    ["Zonguldak", 41.46, 31.8, "TR", 67],
    ["Aksaray", 38.37, 34.03, "TR", 68],
    ["Bayburt", 40.26, 40.23, "TR", 69],
    ["Karaman", 37.18, 33.22, "TR", 70],
    ["Kırıkkale", 39.85, 33.51, "TR", 71],
    ["Batman", 37.88, 41.13, "TR", 72],
    ["Şırnak", 37.52, 42.46, "TR", 73],
    ["Bartın", 41.64, 32.34, "TR", 74],
    ["Ardahan", 41.11, 42.7, "TR", 75],
    ["Iğdır", 39.92, 44.05, "TR", 76],
    ["Yalova", 40.65, 29.27, "TR", 77],
    ["Karabük", 41.2, 32.62, "TR", 78],
    ["Kilis", 36.72, 37.12, "TR", 79],
    ["Osmaniye", 37.07, 36.25, "TR", 80],
    ["Düzce", 40.84, 31.16, "TR", 81],
  ];
  const ALI = { Antakya: "Hatay", Bodrum: "Muğla", "Antalya ": "Antalya" };

  const ALL = CT.map((c) => c[0]);
  const VT = {
    canavar: { ms: 1.42, tank: 60, cons: 0.95, name: "Yerli Canavar", cls: 3 },
    tosba: { ms: 1.12, tank: 40, cons: 0.55, name: "Tosbağa", cls: 3 },
    emektar: { ms: 1.08, tank: 45, cons: 0.62, name: "Emektar", cls: 3 },
    sedan: { ms: 1.2, tank: 55, cons: 0.32, name: "Sedan", cls: 3 },
    hatch: { ms: 1.2, tank: 45, cons: 0.28, name: "Hatchback", cls: 3 },
    taxi: { ms: 1.2, tank: 55, cons: 0.34, name: "Taksi", cls: 3 },
    police: { ms: 1.3, tank: 60, cons: 0.4, name: "Polis arabası", cls: 3 },
    sport: { ms: 1.35, tank: 50, cons: 0.45, name: "Spor araba", cls: 3 },
    pickup: { ms: 1.15, tank: 70, cons: 0.5, name: "Pikap", cls: 2 },
    van: { ms: 1.1, tank: 80, cons: 0.55, name: "Van", cls: 2 },
    minibus: { ms: 1.05, tank: 70, cons: 0.6, name: "Dolmuş", cls: 2 },
    ambulance: { ms: 1.2, tank: 80, cons: 0.55, name: "Ambulans", cls: 2 },
    bus: { ms: 0.95, tank: 200, cons: 1.1, name: "Otobüs", cls: 1 },
    garbage: { ms: 0.85, tank: 140, cons: 1, name: "Çöp kamyonu", cls: 1 },
    truck: { ms: 1, tank: 150, cons: 1, name: "Tır", cls: 1 },
    tanker: { ms: 0.95, tank: 160, cons: 1.05, name: "Tanker", cls: 1 },
  };
  const TW = ["sedan", "sedan", "sedan", "sedan", "hatch", "hatch", "hatch", "taxi", "sport", "pickup", "pickup", "van", "truck", "truck", "tanker", "minibus"];
  const SPC = { taxi: "#f5c518", police: "#eceff1", ambulance: "#f5f5f5", minibus: "#f5f5f5", garbage: "#2e7d32", tanker: "#b0bec5", bus: "#c62828" };
  const FARE = { 1: [1200, 500], 2: [700, 300], 3: [450, 200] },
    PAYK = { 1: 5, 2: 2.5, 3: 1.2 };
  const CK = { G: "#1b2a38", K: "#111", W: "#f5f5f5", Y: "#f5c518", X: "#e53935", U: "#1e88e5", P: "#1565c0", O: "#fb8c00", b: "rgba(0,0,0,.28)" };
  const VS = {
    canavar: [0.5, 0.45, [["B", -0.5, 0.6, 1, 0.42], ["B", -0.4, 0.9, 0.8, 0.36, 0.06], ["G", -0.34, 0.86, 0.68, 0.26, 0.05]]],
    tosba: [0.58, 0.5, [["B", -0.5, 0.6, 1, 0.42], ["B", -0.4, 1, 0.8, 0.42, 0.06], ["G", -0.34, 0.95, 0.68, 0.3, 0.05]]],
    emektar: [0.58, 0.5, [["B", -0.5, 0.6, 1, 0.42], ["B", -0.4, 1, 0.8, 0.42, 0.06], ["G", -0.34, 0.95, 0.68, 0.3, 0.05]]],
    sedan: [
      0.58,
      0.5,
      [
        ["B", -0.5, 0.6, 1, 0.42],
        ["B", -0.4, 1, 0.8, 0.42, 0.1],
        ["G", -0.34, 0.95, 0.68, 0.3, 0.08],
        ["b", -0.5, 0.3, 1, 0.06],
      ],
    ],
    hatch: [
      0.56,
      0.5,
      [
        ["B", -0.5, 0.62, 1, 0.45],
        ["B", -0.45, 1, 0.9, 0.4, 0.07],
        ["G", -0.38, 0.96, 0.76, 0.34, 0.06],
      ],
    ],
    taxi: [
      0.58,
      0.5,
      [
        ["B", -0.5, 0.6, 1, 0.42],
        ["B", -0.4, 1, 0.8, 0.42, 0.1],
        ["G", -0.34, 0.95, 0.68, 0.3, 0.08],
        ["K", -0.5, 0.5, 1, 0.03],
        ["Y", -0.1, 1.12, 0.2, 0.12],
      ],
    ],
    police: [
      0.58,
      0.5,
      [
        ["B", -0.5, 0.6, 1, 0.42],
        ["B", -0.4, 1, 0.8, 0.42, 0.1],
        ["G", -0.34, 0.95, 0.68, 0.3, 0.08],
        ["P", -0.5, 0.5, 1, 0.1],
      ],
    ],
    sport: [
      0.45,
      0.4,
      [
        ["B", -0.5, 0.5, 1, 0.34],
        ["B", -0.38, 0.84, 0.76, 0.3, 0.14],
        ["G", -0.32, 0.8, 0.64, 0.22, 0.12],
        ["K", -0.5, 0.58, 1, 0.06],
        ["K", -0.45, 0.62, 0.06, 0.14],
        ["K", 0.39, 0.62, 0.06, 0.14],
      ],
    ],
    pickup: [
      0.8,
      0.42,
      [
        ["B", -0.45, 0.95, 0.9, 0.45, 0.05],
        ["G", -0.36, 0.9, 0.72, 0.28, 0.05],
        ["B", -0.5, 0.5, 1, 0.33],
        ["b", -0.5, 0.5, 1, 0.04],
      ],
    ],
    van: [
      0.85,
      0.38,
      [
        ["B", -0.5, 0.95, 1, 0.78],
        ["G", -0.4, 0.85, 0.3, 0.18],
        ["G", 0.1, 0.85, 0.3, 0.18],
        ["b", -0.5, 0.3, 1, 0.1],
        ["b", -0.01, 0.9, 0.02, 0.6],
      ],
    ],
    minibus: [
      0.9,
      0.38,
      [
        ["B", -0.5, 0.95, 1, 0.78],
        ["G", -0.42, 0.88, 0.84, 0.25],
        ["Y", -0.5, 0.45, 1, 0.06],
        ["b", -0.5, 0.3, 1, 0.1],
      ],
    ],
    ambulance: [
      0.95,
      0.38,
      [
        ["B", -0.5, 0.95, 1, 0.78],
        ["G", -0.4, 0.85, 0.3, 0.16],
        ["G", 0.1, 0.85, 0.3, 0.16],
        ["X", -0.5, 0.6, 1, 0.08],
        ["b", -0.01, 0.9, 0.02, 0.6],
      ],
    ],
    bus: [
      1.1,
      0.36,
      [
        ["B", -0.5, 1, 1, 0.82],
        ["G", -0.42, 0.9, 0.84, 0.32],
        ["K", -0.3, 0.99, 0.6, 0.06],
        ["O", -0.28, 0.97, 0.56, 0.03],
        ["Y", -0.5, 0.42, 1, 0.04],
        ["b", -0.5, 0.3, 1, 0.08],
      ],
    ],
    garbage: [
      1,
      0.34,
      [
        ["B", -0.5, 0.8, 1, 0.55],
        ["b", -0.46, 0.95, 0.92, 0.2],
        ["K", -0.5, 0.25, 1, 0.06],
        ["O", -0.5, 0.55, 1, 0.04],
      ],
    ],
    truck: [1.05, 0.38, []],
    tanker: [1.05, 0.36, []],
  };
  const PAL = ["#cfd8dc", "#e53935", "#1e88e5", "#fdd835", "#43a047", "#fb8c00", "#eceff1", "#607d8b", "#8d6e63"];
  const SWC = ["#e53935", "#1e88e5", "#43a047", "#fdd835", "#fb8c00", "#8e24aa", "#eceff1", "#212121", "#00acc1", "#d81b60"];
  const mix = (a, b, t) => "rgb(" + a.map((v, k) => Math.round(v + (b[k] - v) * t)).join(",") + ")";
  const lerp = (a, b, t) => a + (b - a) * t,
    mod = (a, n) => ((a % n) + n) % n,
    pick = (a) => a[(Math.random() * a.length) | 0];
  let TANK = 150,
    W = 1,
    H = 1,
    seed = Math.random() * 100,
    pos = 1000,
    speed = 0,
    px = 0,
    fuel = TANK,
    money = 0,
    shake = 0,
    skyOff = 0,
    msg = null,
    color = "#e53935",
    keys = {},
    cars = [],
    route = null,
    st = 0,
    play = false,
    muted = false,
    fuelling = false,
    tt = 0;
  try {
    const s = JSON.parse(localStorage.getItem("tir") || "{}");
    color = s.c || color;
    money = s.m || 0;
  } catch (e) {}
  function save() {
    if (noSave) return;
    if (curOwn && own[vt]) {
      own[vt].dm = dmg;
      own[vt].lost = lost.slice();
      own[vt].cg = cargo;
      own[vt].tr = TRL;
      own[vt].sl = soil;
    }
    try {
      localStorage.setItem(
        "tir2",
        JSON.stringify({
          m: Math.round(money),
          c: color,
          S: ST,
          own,
          ach,
          miss,
          dmg,
          fatigue,
          hr,
          vt,
          vcol,
          fuel,
          rt: { from: route.from, to: route.to, pf: Math.max(0, (pos - route.start) / route.len), el: route.el },
          st: { lim, dens, auto, camMode, rhd, tInv, lights: lightsOn, muted, rm: $("#tg-rm").value, live: $("#tg-lv2").value },
        }),
      );
    } catch (e) {}
  }
  function loadAll() {
    let d = null;
    try {
      d = JSON.parse(localStorage.getItem("tir2") || "null");
    } catch (e) {}
    if (!d) return;
    money = d.m || money;
    color = d.c || color;
    Object.assign(ST, d.S || {});
    if (d.own && Object.keys(d.own).length) own = d.own;
    ach = d.ach || [];
    miss = d.miss || [];
    dmg = d.dmg || 0;
    fatigue = d.fatigue || 0;
    if (d.hr != null) hr = d.hr;
    if (d.vt && own[d.vt]) {
      vt = d.vt;
      vcol = d.vcol || own[vt].c;
    } else {
      vt = own.emektar ? "emektar" : Object.keys(own)[0];
      vcol = own[vt].c || color;
    }
    curOwn = true;
    if (own[vt] && own[vt].dm != null) {
      dmg = own[vt].dm;
      lost = (own[vt].lost || []).slice();
      cargo = own[vt].cg || null;
      TRL = !!own[vt].tr;
      soil = !!own[vt].sl;
    }
    TANK = vtank(vt);
    fuel = Math.min(TANK, d.fuel != null ? d.fuel : TANK);
    const q = d.st || {};
    if (q.lim) setLim(q.lim);
    if (q.dens != null) {
      dens = q.dens;
      $("#tg-td").value = Math.round(dens * 100);
      stx($("#tg-tdl"), dens < 0.2 ? "çok az" : dens < 0.5 ? "az" : dens < 0.8 ? "orta" : "yoğun");
    }
    if (q.auto != null) {
      auto = q.auto;
      $("#tg-ag").checked = auto;
    }
    if (q.camMode != null) {
      camMode = q.camMode;
      stx($("#tg-cm"), camMode ? "🚗 Araç içi" : "🎥 Dışarıdan");
    }
    if (q.rhd != null) {
      rhd = q.rhd;
      $("#tg-rh").checked = rhd;
    }
    if (q.tInv != null) {
      tInv = q.tInv;
      $("#tg-ti").checked = tInv;
    }
    if (q.lights != null) {
      lightsOn = q.lights;
      stx($("#tg-lt"), lightsOn ? "💡 Açık" : "💡 Kapalı");
    }
    if (q.muted) {
      muted = true;
      stx($("#tg-sb"), "🔇");
    }
    if (q.rm) $("#tg-rm").value = q.rm;
    if (q.live) {
      $("#tg-lv2").value = q.live;
      connectLive();
    }
    if (d.rt) {
      newRoute(d.rt.from, d.rt.to);
      const pf = Math.max(0, Math.min(0.95, d.rt.pf || 0));
      route.start = pos - pf * route.len;
      if (route.fer) {
        route.fer.z = Math.round((route.start + route.len * route.fer.f) / SL) * SL;
        if (pf > route.fer.f) route.fer.done = true;
      }
      if (route.bd) {
        route.bd.z = Math.round((route.start + route.len * 0.5) / SL) * SL;
        if (pf > 0.5) route.bd.done = true;
      }
      route.el = d.rt.el || 0;
    }
    drawSw();
  }
  /* ana ekran meta + ikon + manifest */
  (function () {
    if (window.AK_PWA) return;
    const m = (n, c) => {
      const e = document.createElement("meta");
      e.name = n;
      e.content = c;
      document.head.appendChild(e);
    };
    m("apple-mobile-web-app-capable", "yes");
    m("mobile-web-app-capable", "yes");
    m("apple-mobile-web-app-title", "Asphalt King");
    m("apple-mobile-web-app-status-bar-style", "black-translucent");
    m("theme-color", "#0b1d2e");
    const S = 512,
      c = document.createElement("canvas");
    c.width = c.height = S;
    const x = c.getContext("2d");
    {
      let g = x.createLinearGradient(0, 0, 0, S * 0.66);
      g.addColorStop(0, "#150d3a");
      g.addColorStop(0.5, "#6a2a7a");
      g.addColorStop(0.85, "#ff6f3c");
      g.addColorStop(1, "#ffb347");
      x.fillStyle = g;
      x.fillRect(0, 0, S, S);
      x.fillStyle = "rgba(255,255,255,.85)";
      for (let k = 0; k < 26; k++) {
        const a = Math.sin(k * 91.7) * 43758.5,
          b = Math.sin(k * 37.3) * 24634.6,
          px = (a - Math.floor(a)) * S,
          py = (b - Math.floor(b)) * S * 0.42;
        x.beginPath();
        x.arc(px, py, 1 + (k % 3) * 0.7, 0, 6.3);
        x.fill();
      }
      const hz = S * 0.63;
      let rg = x.createRadialGradient(S / 2, hz, S * 0.05, S / 2, hz, S * 0.5);
      rg.addColorStop(0, "rgba(255,214,102,.9)");
      rg.addColorStop(1, "rgba(255,140,60,0)");
      x.fillStyle = rg;
      x.fillRect(0, 0, S, S);
      x.fillStyle = "#ffe082";
      x.beginPath();
      x.arc(S / 2, hz, S * 0.2, Math.PI, 0);
      x.fill();
      x.fillStyle = "#1b1230";
      x.beginPath();
      x.moveTo(0, hz);
      for (let i = 0; i <= 8; i++) x.lineTo((S * i) / 8, hz - S * (0.035 + 0.03 * Math.abs(Math.sin(i * 2.3))));
      x.lineTo(S, hz);
      x.fill();
      g = x.createLinearGradient(0, hz, 0, S);
      g.addColorStop(0, "#2a2438");
      g.addColorStop(1, "#0c0a14");
      x.fillStyle = g;
      x.fillRect(0, hz, S, S - hz);
      const rd = (t, w) => [S / 2 - w * t, S / 2 + w * t];
      x.fillStyle = "#3a3548";
      x.beginPath();
      x.moveTo(S * 0.47, hz);
      x.lineTo(S * 0.53, hz);
      x.lineTo(S * 1.04, S);
      x.lineTo(S * -0.04, S);
      x.fill();
      for (let k = 0; k < 9; k++) {
        const t0 = Math.pow(k / 9, 1.8),
          t1 = Math.pow((k + 0.5) / 9, 1.8),
          y0 = hz + (S - hz) * t0,
          y1 = hz + (S - hz) * t1,
          w0 = S * 0.006 + S * 0.02 * t0 * 1.2,
          w1 = S * 0.006 + S * 0.02 * t1 * 1.2;
        x.fillStyle = k % 2 ? "#fff" : "#e53935";
        for (const sd of [-1, 1]) {
          const ex0 = S / 2 + sd * (S * 0.03 + S * 0.5 * t0),
            ex1 = S / 2 + sd * (S * 0.03 + S * 0.5 * t1);
          x.beginPath();
          x.moveTo(ex0 - w0, y0);
          x.lineTo(ex0 + w0, y0);
          x.lineTo(ex1 + w1, y1);
          x.lineTo(ex1 - w1, y1);
          x.fill();
        }
      }
      for (let k = 0; k < 8; k++) {
        const t0 = Math.pow(k / 8, 1.9),
          t1 = Math.pow((k + 0.45) / 8, 1.9),
          y0 = hz + (S - hz) * t0,
          y1 = hz + (S - hz) * t1,
          w0 = S * 0.004 + S * 0.014 * t0,
          w1 = S * 0.004 + S * 0.014 * t1;
        x.fillStyle = "#ffd54f";
        x.beginPath();
        x.moveTo(S / 2 - w0, y0);
        x.lineTo(S / 2 + w0, y0);
        x.lineTo(S / 2 + w1, y1);
        x.lineTo(S / 2 - w1, y1);
        x.fill();
      }
    }
    {
      const rr = (X, Y, w, h, r) => {
        x.beginPath();
        x.moveTo(X + r, Y);
        x.arcTo(X + w, Y, X + w, Y + h, r);
        x.arcTo(X + w, Y + h, X, Y + h, r);
        x.arcTo(X, Y + h, X, Y, r);
        x.arcTo(X, Y, X + w, Y, r);
        x.closePath();
      };
      x.fillStyle = "rgba(0,0,0,.45)";
      x.beginPath();
      x.ellipse(S / 2, S * 0.935, S * 0.28, S * 0.035, 0, 0, 6.3);
      x.fill();
      x.fillStyle = "#101014";
      rr(S * 0.2, S * 0.8, S * 0.1, S * 0.15, 10);
      x.fill();
      rr(S * 0.7, S * 0.8, S * 0.1, S * 0.15, 10);
      x.fill();
      let g = x.createLinearGradient(0, S * 0.5, 0, S * 0.9);
      g.addColorStop(0, "#ff5a4f");
      g.addColorStop(1, "#a81a16");
      x.fillStyle = g;
      rr(S * 0.25, S * 0.5, S * 0.5, S * 0.4, S * 0.07);
      x.fill();
      x.fillStyle = "rgba(255,255,255,.28)";
      rr(S * 0.27, S * 0.51, S * 0.46, S * 0.03, 10);
      x.fill();
      g = x.createLinearGradient(0, S * 0.55, 0, S * 0.72);
      g.addColorStop(0, "#27415f");
      g.addColorStop(1, "#0e1b2c");
      x.fillStyle = g;
      rr(S * 0.3, S * 0.555, S * 0.4, S * 0.17, S * 0.03);
      x.fill();
      x.save();
      rr(S * 0.3, S * 0.555, S * 0.4, S * 0.17, S * 0.03);
      x.clip();
      x.fillStyle = "rgba(255,255,255,.16)";
      x.beginPath();
      x.moveTo(S * 0.34, S * 0.555);
      x.lineTo(S * 0.43, S * 0.555);
      x.lineTo(S * 0.37, S * 0.725);
      x.lineTo(S * 0.28, S * 0.725);
      x.fill();
      x.fillStyle = "rgba(255,180,90,.35)";
      x.fillRect(S * 0.3, S * 0.68, S * 0.4, S * 0.045);
      x.restore();
      x.fillStyle = "#111";
      rr(S * 0.33, S * 0.755, S * 0.34, S * 0.09, 12);
      x.fill();
      x.fillStyle = "#b8bec6";
      for (let k = 0; k < 4; k++) x.fillRect(S * 0.35, S * 0.77 + k * S * 0.018, S * 0.3, S * 0.007);
      for (const sd of [-1, 1]) {
        const hx = S / 2 + sd * S * 0.215,
          hy = S * 0.8;
        let rg = x.createRadialGradient(hx, hy, 2, hx, hy, S * 0.1);
        rg.addColorStop(0, "rgba(255,248,200,.95)");
        rg.addColorStop(1, "rgba(255,230,140,0)");
        x.fillStyle = rg;
        x.fillRect(hx - S * 0.1, hy - S * 0.1, S * 0.2, S * 0.2);
        x.fillStyle = "#fffbe6";
        x.beginPath();
        x.arc(hx, hy, S * 0.032, 0, 6.3);
        x.fill();
        x.strokeStyle = "#3a3a3a";
        x.lineWidth = 4;
        x.stroke();
      }
      x.fillStyle = "#2b2f36";
      rr(S * 0.27, S * 0.865, S * 0.46, S * 0.045, 10);
      x.fill();
      x.fillStyle = "#e8e8e8";
      rr(S * 0.43, S * 0.872, S * 0.14, S * 0.03, 6);
      x.fill();
      const cw = S * 0.3,
        ch = S * 0.17,
        cX = S / 2,
        cb = S * 0.525;
      g = x.createLinearGradient(0, cb - ch, 0, cb);
      g.addColorStop(0, "#fff1a8");
      g.addColorStop(0.5, "#ffc933");
      g.addColorStop(1, "#d78a00");
      x.fillStyle = g;
      x.strokeStyle = "#8a5200";
      x.lineWidth = 5;
      x.lineJoin = "round";
      x.beginPath();
      x.moveTo(cX - cw / 2, cb);
      x.lineTo(cX - cw / 2 - S * 0.015, cb - ch * 0.72);
      x.lineTo(cX - cw / 4, cb - ch * 0.4);
      x.lineTo(cX, cb - ch);
      x.lineTo(cX + cw / 4, cb - ch * 0.4);
      x.lineTo(cX + cw / 2 + S * 0.015, cb - ch * 0.72);
      x.lineTo(cX + cw / 2, cb);
      x.closePath();
      x.fill();
      x.stroke();
      for (const [px, py, col] of [
        [cX - cw / 2 - S * 0.015, cb - ch * 0.72, "#ff5252"],
        [cX, cb - ch, "#4fc3f7"],
        [cX + cw / 2 + S * 0.015, cb - ch * 0.72, "#ff5252"],
      ]) {
        x.fillStyle = col;
        x.beginPath();
        x.arc(px, py, S * 0.017, 0, 6.3);
        x.fill();
        x.strokeStyle = "#8a5200";
        x.lineWidth = 3;
        x.stroke();
      }
      x.fillStyle = "rgba(255,255,255,.4)";
      x.fillRect(cX - cw / 2 + 8, cb - ch * 0.22, cw - 16, 4);
    }

    const ic = c.toDataURL("image/png"),
      l = document.createElement("link");
    l.rel = "apple-touch-icon";
    l.href = ic;
    l.setAttribute("sizes", "180x180");
    document.head.appendChild(l);
    try {
      const mf = new Blob(
        [
          JSON.stringify({
            name: "Asphalt King",
            short_name: "Asphalt King",
            display: "standalone",
            orientation: "landscape",
            start_url: location.href,
            background_color: "#0b1d2e",
            theme_color: "#0b1d2e",
            icons: [{ src: ic, sizes: "512x512", type: "image/png", purpose: "any" }],
          }),
        ],
        { type: "application/manifest+json" },
      );
      const k = document.createElement("link");
      k.rel = "manifest";
      k.href = URL.createObjectURL(mf);
      document.head.appendChild(k);
    } catch (e) {}
  })();
  let dp = null;
  addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    dp = e;
  });
  $("#tg-ins").onclick = () => {
    if (dp) {
      dp.prompt();
      dp = null;
    } else $("#tg-hp").hidden = !$("#tg-hp").hidden;
  };
  const lockSt = document.createElement("style");
  lockSt.textContent = "html,body{overflow:hidden!important;overscroll-behavior:none!important;touch-action:none!important;height:100%!important}";
  document.head.appendChild(lockSt);
  (function () {
    let v = document.querySelector("meta[name=viewport]");
    if (!v) {
      v = document.createElement("meta");
      v.name = "viewport";
      document.head.appendChild(v);
    }
    v.content = "width=device-width,initial-scale=1,maximum-scale=1,minimum-scale=1,user-scalable=no,viewport-fit=cover";
    const on = () => G.style.display !== "none";
    ["gesturestart", "gesturechange", "gestureend", "dblclick", "contextmenu"].forEach((t) =>
      document.addEventListener(
        t,
        (e) => {
          if (on()) e.preventDefault();
        },
        { passive: false },
      ),
    );
    document.addEventListener(
      "touchmove",
      (e) => {
        if (on() && !(e.target.closest && e.target.closest(".scrl"))) e.preventDefault();
      },
      { passive: false },
    );
    addEventListener(
      "wheel",
      (e) => {
        if (e.ctrlKey) e.preventDefault();
      },
      { passive: false },
    );
    addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && ["+", "-", "=", "0", "_"].includes(e.key)) e.preventDefault();
    });
  })();
  /* yol üretimi */
  function hs(n) {
    const x = Math.sin(n * 127.1 + seed * 311.7) * 43758.5453;
    return x - Math.floor(x);
  }
  function rawC(s) {
    const r = hs(s);
    return r < 0.35 ? 0 : (hs(s + 99) - 0.5) * (r > 0.8 ? 8 : 4);
  }
  function curve(i) {
    const s = Math.floor(i / 60),
      t = (i - s * 60) / 60,
      k = t * t * (3 - 2 * t);
    return rawC(s) * (1 - k) + rawC(s + 1) * k;
  }
  function Y(i) {
    return Math.sin(i / 45 + seed) * 420 + Math.sin(i / 130 + seed * 2) * 900 + Math.sin(i / 17) * 60;
  }
  function bio(i) {
    const v = hs(Math.floor(i / 1500) + 201);
    return v < 0.2 ? 0 : v < 0.5 ? 1 : v < 0.75 ? 2 : 3;
  }
  const BC = [
    [70, 150, 70],
    [56, 136, 56],
    [178, 158, 100],
    [92, 118, 84],
  ];
  function dist(a, b) {
    const t = Math.PI / 180,
      dl = (b[1] - a[1]) * t,
      dn = (b[2] - a[2]) * t,
      h = Math.sin(dl / 2) ** 2 + Math.cos(a[1] * t) * Math.cos(b[1] * t) * Math.sin(dn / 2) ** 2;
    return 2 * 6371 * Math.asin(Math.sqrt(h)) * 1.28;
  }
  function akNext(A) {
    try {
      const d = X2.disc || {},
        q = X2.q;
      if (q && q.to !== A[0]) {
        const t = CT.find((c) => c[0] === q.to);
        if (t && dist(A, t) >= 95) return t;
      }
      const L = CT.filter((c) => DSC[c[0]] && !d[c[0]] && c !== A && c[3] === A[3])
        .map((c) => [c, dist(A, c)])
        .filter((p) => p[1] > 95 && p[1] < 600)
        .sort((a, b) => a[1] - b[1]);
      return L.length ? pick(L.slice(0, 5))[0] : null;
    } catch (e) {
      return null;
    }
  }
  function newRoute(fromName, toName) {
    fromName = ALI[fromName] || fromName;
    toName = ALI[toName] || toName;
    const A = CT.find((c) => c[0] === fromName) || CT[0];
    let B, km;
    do {
      B = (toName && CT.find((c) => c[0] === toName)) || akNext(A) || pick(CT);
      km = Math.round(dist(A, B));
    } while (!(toName && B[0] === toName) && (B === A || km < 90 || km > 1100));
    km = Math.max(km, 60);
    route = { from: A[0], to: B[0], km, start: pos, len: km * UPK, fer: null, limit: Math.round((km * UPK) / (MS * 0.55) + 25), el: 0 };
    const ra = A[3],
      rb = B[3];
    if ((ra === "KK") !== (rb === "KK")) {
      const toK = rb === "KK";
      route.fer = {
        f: 0.45 + Math.random() * 0.2,
        name: toK ? "Taşucu → Girne vapuru" : "Gazimağusa → Mersin vapuru",
        port: toK ? "Taşucu Limanı" : "Gazimağusa Limanı",
        mand: true,
        skip: Math.min(110, km * 0.3),
        done: false,
      };
    } else if (ra === "TR" && rb === "TR" && (A[0] === "İstanbul" || B[0] === "İstanbul") && Math.max(A[2], B[2]) > 29.1 && Math.random() < 0.65) {
      const fi = A[0] === "İstanbul";
      route.fer = {
        f: fi ? 0.07 + Math.random() * 0.04 : 0.9 + Math.random() * 0.03,
        name: (fi ? "Eminönü → Kadıköy" : "Kadıköy → Eminönü") + " vapuru",
        port: (fi ? "Eminönü" : "Kadıköy") + " İskelesi",
        mand: false,
        skip: Math.min(12, km * 0.1),
        done: false,
      };
    }
    if (route.fer) route.fer.z = Math.round((route.start + route.len * route.fer.f) / SL) * SL;
    if (!route.fer && (ra === "AZ") !== (rb === "AZ") && ra !== "KK" && rb !== "KK")
      route.bd = { z: Math.round((route.start + route.len * 0.5) / SL) * SL, done: false, fee: 150, name: "Sınır kapısı kontrolü" };
  }
  let vt = "emektar",
    vcol = color,
    foot = false,
    walkT = 0,
    left = [],
    taken = new Set(),
    lid = 0,
    sig = 0,
    hazard = false,
    sigX = 0,
    rn = 0,
    blink = 0,
    exitA = 0,
    NF = 0,
    hnS = 0,
    auto = false,
    tilt = 0,
    tiltOn = false,
    tBase = null,
    tInv = false,
    fy = null,
    empT = false,
    lim = 140,
    dens = 0.4,
    whS = 0,
    hitchT = 0,
    hitchCar = null,
    camMode = 0,
    bladder = 10,
    blW = false,
    pax = null,
    wantedT = 0,
    lightsOn = false,
    lHint = false,
    hr = 9,
    rhd = false,
    lf = false,
    curNP = null,
    curHK = null,
    ST = { km: 0, topSpeed: 0, deliv: 0, pax: 0, escape: 0, cash: 0, fines: 0, tolls: 0, rest: 0, ferry: 0 },
    own = { emektar: { u: [0, 0, 0], c: "#9aa27e" } },
    ach = [],
    miss = [],
    dmg = 0,
    fatigue = 0,
    flat = false,
    flatDir = 1,
    sn = 0,
    fg = 0,
    flash = 0,
    lastHit = -9,
    lastSave = 0,
    lastChk = 0,
    evd = new Set(),
    ws = null,
    gpTab = "g",
    rzArm = false,
    ftW = false,
    noSave = false,
    got = new Set(),
    hgone = new Set(),
    drained = new Map();
  newRoute(pick(ALL));
  const cvH = document.createElement("canvas");
  cvH.id = "c2";
  cv.after(cvH);
  const cxH = cvH.getContext("2d");
  {
    const f = cxH.fillText.bind(cxH),
      m = cxH.measureText.bind(cxH);
    cxH.fillText = function (t, x, y, w) {
      t = T(String(t));
      return w === undefined ? f(t, x, y) : f(t, x, y, w);
    };
    cxH.measureText = function (t) {
      return m(T(String(t)));
    };
  }
  function rs() {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = G.clientWidth || 1;
    H = G.clientHeight || 1;
    const hdOn = (() => {
      try {
        return !!X2.gfx;
      } catch (e) {
        return false;
      }
    })();
    const k = hdOn ? W / Math.min(1920, Math.max(W, W * (devicePixelRatio || 1))) : Math.max(1, H / 540);
    cv.classList.add("hd");
    cv.width = Math.max(1, Math.round(W / k));
    cv.height = Math.max(1, Math.round(H / k));
    cx.setTransform(cv.width / W, 0, 0, cv.height / H, 0, 0);
    cvH.width = W * d;
    cvH.height = H * d;
    cxH.setTransform(d, 0, 0, d, 0, 0);
  }
  new ResizeObserver(rs).observe(G);
  rs();
  /* kontroller */
  document.querySelectorAll("[data-k]").forEach((b) => {
    const k = b.dataset.k,
      on = (e) => {
        e.preventDefault();
        keys[k] = 1;
        b.classList.add("on");
      },
      off = () => {
        keys[k] = 0;
        b.classList.remove("on");
      };
    b.addEventListener("pointerdown", on);
    ["pointerup", "pointercancel", "pointerleave"].forEach((t) => b.addEventListener(t, off));
    b.addEventListener("contextmenu", (e) => e.preventDefault());
  });
  const KM = { ArrowLeft: "l", KeyA: "l", ArrowRight: "r", KeyD: "r", ArrowUp: "up", KeyW: "up", ArrowDown: "dn", KeyS: "dn", Space: "dn", KeyH: "hn", KeyJ: "ah" };
  addEventListener("keydown", (e) => {
    if (KM[e.code]) {
      keys[KM[e.code]] = 1;
      e.preventDefault();
    }
    if (e.repeat || !play) return;
    if (e.code === "KeyF" || e.code === "Enter") act();
    else if (e.code === "KeyV") $("#tg-cm").onclick();
    else if (e.code === "KeyL") $("#tg-lt").onclick();
  });
  addEventListener("keyup", (e) => {
    if (KM[e.code]) keys[KM[e.code]] = 0;
  });
  const sw = $("#tg-sw");
  function drawSw() {
    sw.innerHTML = "";
    SWC.forEach((c) => {
      const i = document.createElement("i");
      i.style.background = c;
      if (c === color) i.className = "s";
      i.onclick = () => {
        color = c;
        vcol = c;
        if (own[vt]) own[vt].c = c;
        save();
        drawSw();
      };
      sw.appendChild(i);
    });
  }
  drawSw();
  $("#tg-pc").oninput = (e) => {
    color = e.target.value;
    vcol = color;
    save();
    drawSw();
  };
  $("#tg-go").onclick = () => {
    tBase = null;
    play = true;
    if (Math.abs(px) < 0.2 && !foot) px = 0.36;
    setScr("");
    startAudio();
    daily();
  };
  $("#tg-mb").onclick = () => {
    play = false;
    setScr("main");
    save();
  };
  $("#tg-fsb").onclick = () => {
    try {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen && document.documentElement.requestFullscreen();
      else document.exitFullscreen();
    } catch (e) {}
  };
  $("#tg-sb").onclick = () => {
    muted = !muted;
    if (mus) mus.g.gain.value = muted ? 0 : 0.5;
    stx($("#tg-sb"), muted ? "🔇" : "🔊");
  };
  $("#tg-tow").onclick = () => {
    fuel = 30;
    money = Math.max(0, money - 300);
    $("#tg-tow").hidden = true;
    toast("Yol yardımı geldi: +30 L");
  };
  $("#tg-ag").checked = auto;
  $("#tg-ag").onchange = (e) => {
    auto = e.target.checked;
  };
  $("#tg-ti").onchange = (e) => {
    tInv = e.target.checked;
  };
  function onTilt(e) {
    const a = window.__rot ? 90 : (screen.orientation && screen.orientation.angle) || window.orientation || 0;
    const v = a === 90 ? e.beta : a === -90 || a === 270 ? -e.beta : a === 180 ? -e.gamma : e.gamma;
    if (v == null) return;
    if (tBase === null) tBase = v;
    const d = (v - tBase) / 22;
    tilt = Math.max(-1, Math.min(1, tInv ? -d : d));
  }
  $("#tg-tl").onchange = async (e) => {
    tiltOn = e.target.checked;
    tBase = null;
    if (tiltOn) {
      try {
        if (typeof DeviceOrientationEvent !== "undefined" && DeviceOrientationEvent.requestPermission) {
          const q = await DeviceOrientationEvent.requestPermission();
          if (q !== "granted") {
            tiltOn = false;
            e.target.checked = false;
            return;
          }
        }
        addEventListener("deviceorientation", onTilt);
      } catch (x) {
        tiltOn = false;
        e.target.checked = false;
      }
    } else {
      removeEventListener("deviceorientation", onTilt);
      tilt = 0;
    }
  };
  $("#tg-ex").onclick = () => {
    play = false;
    save();
    G.style.display = "none";
    $("#tg-op").hidden = false;
    lockSt.disabled = true;
  };
  $("#tg-op").onclick = () => {
    G.style.display = "";
    setScr("main");
    $("#tg-op").hidden = true;
    lockSt.disabled = false;
  };
  $("#tg-fb").onclick = () => boardFerry();
  $("#tg-sp").onclick = () => swap();
  $("#tg-bd").onclick = () => passBorder();
  $("#tg-rd").onclick = () => nextRadio();
  function hitch() {
    if (!foot || exitA > 0 || hitchT > 0) return;
    for (let k = 0; k < 8 && !cars.some((c) => c.z < pos && pos - c.z < SL * 80); k++) spawn(true);
    let best = null,
      bd = 1e9;
    for (const c of cars) {
      if (c.z < pos && pos - c.z < SL * 80 && pos - c.z < bd) {
        bd = pos - c.z;
        best = c;
      }
    }
    if (!best) {
      toast("Yakında araç yok");
      return;
    }
    best.v00 = best.v0;
    best.stopZ = pos + SL * 0.3;
    best.ch = Math.max(-0.95, Math.min(0.95, px));
    best.sg = best.ch > best.x ? 1 : -1;
    best.sT = 0.4;
    hitchT = 12;
    hitchCar = best;
    toast("👍 Otostop: araç yavaşlıyor…");
  }
  $("#tg-ht").onclick = hitch;
  $("#tg-gb").onclick = () => {
    gpTab = "g";
    setScr("gar");
    gpRender();
  };
  $("#tg-mbn").onclick = () => {
    gpTab = "m";
    setScr("gar");
    gpRender();
  };
  $("#tg-gp").onclick = (e) => {
    const b = e.target.closest && e.target.closest("button");
    if (!b || b.disabled) return;
    const a = b.dataset.a,
      t = b.dataset.t;
    if (a === "back") {
      setScr("main");
      return;
    }
    if (a === "tab") {
      gpTab = t;
      gpRender();
      return;
    }
    if (a === "job") {
      setJob(t);
      gpRender();
      return;
    }
    if (a === "buy") {
      if (money >= PRICE[t]) {
        money -= PRICE[t];
        own[t] = { u: [0, 0, 0], c: SPC[t] || color };
        toast("🛒 " + VT[t].name + " satın alındı");
        save();
      }
    } else if (a === "sel") {
      selectVeh(t);
      save();
    } else if (a === "up") {
      const k = +b.dataset.k;
      if (lvl(vt, k) < 5 && money >= upCost(vt, k)) {
        money -= upCost(vt, k);
        own[vt].u[k]++;
        TANK = vtank(vt);
        if (k === 1) fuel = TANK;
        save();
      }
    }
    gpRender();
  };
  $("#tg-rs").onclick = () => {
    if (money < 25) {
      toast("Para yetersiz");
      return;
    }
    money -= 25;
    fatigue = 0;
    ST.rest++;
    toast("☕ Dinlendin, yorgunluk sıfırlandı");
  };
  $("#tg-rp").onclick = () => mkOpen();
  $("#tg-lv2").onchange = connectLive;
  $("#tg-rz").onclick = () => {
    if (!rzArm) {
      rzArm = true;
      stx($("#tg-rz"), "⚠ Emin misin? Tekrar bas");
      setTimeout(() => {
        rzArm = false;
        stx($("#tg-rz"), "🗑 İlerlemeyi sıfırla");
      }, 4000);
      return;
    }
    noSave = true;
    try {
      localStorage.removeItem("tir2");
      localStorage.removeItem("tir2x");
      localStorage.removeItem("tir");
    } catch (e) {}
    location.reload();
  };
  $("#tg-fs").onclick = stealFuel;
  $("#tg-pk").onclick = takePax;
  $("#tg-wc").onclick = wcGo;
  $("#tg-rh").onchange = (e) => {
    rhd = e.target.checked;
  };
  $("#tg-lt").onclick = () => {
    lightsOn = !lightsOn;
    stx($("#tg-lt"), lightsOn ? "💡 Açık" : "💡 Kapalı");
  };
  $("#tg-cm").onclick = () => {
    X2.cam = camMode === 1 ? 0 : 1;
    sx2();
    camMode = X2.cam;
    stx($("#tg-cm"), camMode ? "🚗 Araç içi" : "🎥 Dışarıdan");
    toast(camMode ? "🚗 Araç içi kamera (FPS)" : "🎥 Dışarıdan kamera");
  };
  function setLim(v) {
    lim = v;
    $("#tg-ls").value = v;
    stx($("#tg-lv"), v >= 170 ? "limitsiz" : v);
    stx($("#tg-lm"), "🚦 " + (v >= 170 ? "∞" : v));
  }
  $("#tg-ls").oninput = (e) => setLim(+e.target.value);
  $("#tg-lm").onclick = () => {
    const L = [50, 70, 90, 110, 130, 150, 170];
    setLim(L[(L.indexOf(lim) + 1) % L.length]);
  };
  setLim(140);
  $("#tg-td").oninput = (e) => {
    dens = e.target.value / 100;
    stx($("#tg-tdl"), dens < 0.2 ? "çok az" : dens < 0.5 ? "az" : dens < 0.8 ? "orta" : "yoğun");
  };

  const wh = $("#tg-wh");
  let whId = null;
  function whMove(e) {
    const r = wh.getBoundingClientRect(),
      a = Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2)));
    whS = Math.max(-1, Math.min(1, a / 1.2));
    wh.style.transform = "rotate(" + whS * 100 + "deg)";
  }
  wh.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    whId = e.pointerId;
    try {
      wh.setPointerCapture(e.pointerId);
    } catch (x) {}
    whMove(e);
  });
  wh.addEventListener("pointermove", (e) => {
    if (e.pointerId === whId) whMove(e);
  });
  const whEnd = (e) => {
    if (e.pointerId === whId) {
      whId = null;
      whS = 0;
      wh.style.transform = "rotate(0deg)";
    }
  };
  wh.addEventListener("pointerup", whEnd);
  wh.addEventListener("pointercancel", whEnd);
  try {
    $("#tg-ez").value = localStorage.getItem("tirEz") || "";
  } catch (e) {}
  $("#tg-ez").onchange = (e) => {
    try {
      localStorage.setItem("tirEz", e.target.value.trim());
    } catch (x) {}
  };

  function toast(s) {
    msg = { t: 3, s };
    if (s.indexOf("💥") === 0 && !foot && tt - lastHit > 0.6) {
      lastHit = tt;
      dmg = Math.min(100, dmg + 6 * DIF.dm);
      if (Math.random() < 0.3 + dmg / 160) dropPart();
    }
    if (s.indexOf("💥") === 0 || s.indexOf("🚑") === 0) {
      thump();
      try {
        navigator.vibrate && navigator.vibrate(70);
      } catch (e) {}
    }
  }
  function parkedList(base) {
    const out = [],
      k0 = Math.floor(base / STN);
    for (let k = k0 - 1; k <= k0 + 1; k++)
      for (let j = 0; j < 2; j++) {
        const id = "s" + k + "_" + j;
        if (taken.has(id) || hs(k * 7 + j + 500) > 0.85) continue;
        const t = TW[Math.floor(hs(k * 13 + j) * TW.length)];
        out.push({
          id,
          t,
          col: SPC[t] || PAL[Math.floor(hs(k + j * 3) * PAL.length)],
          x: j ? 1.75 : 1.4,
          z: (k * STN + ZS + 30 + j * 14) * SL,
          fuel: drained.has(id) ? drained.get(id) : null,
        });
      }
    return out.concat(left);
  }
  function nearV() {
    let best = null,
      bd = 1e9;
    for (const p of parkedList(Math.floor(pos / SL)).concat(cars)) {
      const dz = p.z - pos,
        dx = p.x - px;
      if (Math.abs(dz) < SL * 4 && Math.abs(dx) < 0.6) {
        const d = Math.abs(dz) / SL + Math.abs(dx) * 3;
        if (d < bd) {
          bd = d;
          best = p;
        }
      }
    }
    return best;
  }
  function sync() {
    $("#tg-sgl").classList.toggle("on", sig === -1);
    $("#tg-sgr").classList.toggle("on", sig === 1);
    $("#tg-hz").classList.toggle("on", hazard);
  }
  $("#tg-sgl").onclick = () => {
    sig = sig === -1 ? 0 : -1;
    hazard = false;
    sigX = px;
    sync();
  };
  $("#tg-sgr").onclick = () => {
    sig = sig === 1 ? 0 : 1;
    hazard = false;
    sigX = px;
    sync();
  };
  $("#tg-hz").onclick = () => {
    hazard = !hazard;
    sig = 0;
    sync();
  };
  function act() {
    if (!play) return;
    if (foot) {
      if (exitA > 0) return;
      const p = nearV();
      if (p) board(p);
    } else if (speed < MS * 0.35) exitV();
    else toast("Önce yavaşla (fren)");
  }
  $("#tg-bx").onclick = act;
  function startChange(c, force) {
    const L = [0.36, 0.72];
    let ci = 0,
      bd = 9;
    L.forEach((v, k) => {
      if (Math.abs(c.x - v) < bd) {
        bd = Math.abs(c.x - v);
        ci = k;
      }
    });
    let ni = ci + (Math.random() < 0.5 ? -1 : 1);
    if (ni < 0 || ni > 1) ni = ci === 0 ? 1 : 0;
    if (ni === ci) return;
    const tx = L[ni];
    if (cars.some((d) => d !== c && Math.abs(d.x - tx) < 0.3 && Math.abs(d.z - c.z) < SL * 12)) return;
    if (left.some((q) => Math.abs(q.x - tx) < 0.4 && Math.abs(q.z - c.z) < SL * 12)) return;
    if (!foot && !c.chase && Math.abs(px - tx) < 0.45 && Math.abs(c.z - pos) < SL * (12 + (speed / MS) * 10)) return;
    if (cars.some((d) => d !== c && d.ch != null && Math.abs(d.ch - tx) < 0.3 && Math.abs(d.z - c.z) < SL * 14)) return;
    c.ch = tx;
    c.sg = tx > c.x ? 1 : -1;
    c.sT = force ? 0.5 : 1.3;
  }
  function tick() {
    if (!au || muted) return;
    if (window.__rs && __rs("tick")) return;
    try {
      const o = au.createOscillator(),
        g = au.createGain();
      o.type = "square";
      o.frequency.value = 900;
      g.gain.value = 0.015;
      o.connect(g);
      g.connect(au.destination);
      o.start();
      o.stop(au.currentTime + 0.03);
    } catch (e) {}
  }
  let hornO = null;

  function exitV() {
    left.push({
      id: "l" + ++lid,
      t: vt,
      col: vcol,
      fuel: fuel,
      tank: TANK,
      x: px,
      z: pos,
      v: speed,
      door: 1.8,
      sg: hazard ? 2 : 0,
      br: speed > 0,
      dm: dmg,
      lost: lost.slice(),
      ft: flat,
      cg: cargo,
      tr: TRL,
      sl: soil,
    });
    if (curOwn && own[vt]) {
      own[vt].dm = dmg;
      own[vt].lost = lost.slice();
      own[vt].cg = cargo;
      own[vt].tr = TRL;
      own[vt].sl = soil;
    }
    engOn = false;
    crankT = 0;
    foot = true;
    exitA = 0.55;
    speed = 0;
    sig = 0;
    hazard = false;
    sync();
    $("#tg-tow").hidden = true;
    toast("🚶 Araçtan indin");
  }
  function board(p) {
    hitchT = 0;
    hitchCar = null;
    if (p.fuel == null) p.fuel = VT[p.t].tank * (0.3 + hs(p.z) * 0.6);
    vt = p.t;
    vcol = p.col;
    dmg = p.dm || 0;
    lost = (p.lost || []).slice();
    flat = !!p.ft;
    cargo = p.cg || null;
    TRL = !!p.tr;
    soil = !!p.sl;
    curOwn = false;
    engOn = true;
    crankT = 0;
    TANK = vtank(vt);
    fuel = Math.min(p.fuel, TANK);
    px = p.x;
    pos = p.z;
    foot = false;
    speed = p.v || 0;
    sig = 0;
    hazard = false;
    sync();
    if (cars.includes(p)) cars = cars.filter((q) => q !== p);
    else if (p.id[0] === "s") taken.add(p.id);
    else left = left.filter((q) => q !== p);
    toast("🚪 " + VT[vt].name + " ile devam, yakıt " + Math.round(fuel) + " L");
  }
  function ferFare(F) {
    return FARE[VT[vt].cls][F.mand ? 0 : 1];
  }
  function passBorder() {
    const B = route.bd;
    if (!B || B.done || fy || foot) return;
    if (money < B.fee) {
      toast("Para yetersiz: " + B.fee + " ₺ gerekli");
      return;
    }
    money -= B.fee;
    speed = 0;
    fy = { t: 0, dur: 3, F: B };
  }
  function booth(X, Y, w) {
    cx.fillStyle = "#eceff1";
    cx.fillRect(X - 0.25 * w, Y - 0.4 * w, 0.5 * w, 0.4 * w);
    cx.fillStyle = "#6a1b9a";
    cx.fillRect(X - 0.3 * w, Y - 0.45 * w, 0.6 * w, 0.06 * w);
    cx.fillStyle = "#1b2a38";
    cx.fillRect(X - 0.18 * w, Y - 0.3 * w, 0.36 * w, 0.15 * w);
  }
  let radio = 0,
    nxt = 0,
    rbeat = 0,
    lastMosque = -1,
    ezT = -99,
    ra = null;
  const RS = [
    { n: "📻 Pop FM", sc: [0, 3, 5, 7, 10, 12, 15], b: 0.27, w: "triangle", r: 220 },
    { n: "📻 Anadolu FM", sc: [0, 1, 4, 5, 7, 8, 11, 12], b: 0.36, w: "sawtooth", r: 196 },
    { n: "📻 Gece FM", sc: [0, 4, 7, 11, 14, 16], b: 0.5, w: "sine", r: 174.6 },
  ];
  function nextRadio() {
    const url = $("#tg-rm").value.trim(),
      n = RS.length + (url ? 1 : 0);
    radio = (radio + 1) % (n + 1);
    startAudio();
    if (ra) {
      ra.pause();
      ra = null;
    }
    if (radio === 4) {
      try {
        ra = new Audio(url);
        ra.loop = true;
        ra.volume = 0.6;
        ra.play().catch(() => {});
      } catch (e) {}
    }
    toast(radio === 4 ? "📻 Kendi radyom" : radio ? RS[radio - 1].n : "📻 Radyo kapalı");
  }
  function radioTick() {
    if (!radio || radio > 3 || !au || muted || tt < nxt) return;
    const R = RS[radio - 1];
    nxt = tt + R.b;
    rbeat++;
    try {
      const nt = (f, ty, d, v) => {
        const o = au.createOscillator(),
          g = au.createGain();
        o.type = ty;
        o.frequency.value = f;
        g.gain.setValueAtTime(v, au.currentTime);
        g.gain.exponentialRampToValueAtTime(0.0001, au.currentTime + d);
        o.connect(g);
        g.connect(au.destination);
        o.start();
        o.stop(au.currentTime + d);
      };
      nt(R.r * Math.pow(2, (R.sc[(Math.random() * R.sc.length) | 0] + (Math.random() < 0.2 ? 12 : 0)) / 12), R.w, R.b * 1.8, 0.045);
      if (rbeat % 4 === 0) nt(R.r / 2, "sine", R.b * 3, 0.07);
    } catch (e) {}
  }
  function playEzan() {
    let u = "";
    try {
      u = localStorage.getItem("tirEz") || "";
    } catch (e) {}
    if (!u || tt - ezT < 90) return;
    ezT = tt;
    try {
      const a = new Audio(u);
      a.volume = 0.5;
      a.play().catch(() => {});
    } catch (e) {}
  }
  function boardFerry() {
    const F = route.fer;
    if (!F || F.done || fy || foot) return;
    const f = ferFare(F);
    if (money < f) {
      toast("Para yetersiz: " + f + " ₺ gerekli");
      return;
    }
    money -= f;
    speed = 0;
    fy = { t: 0, dur: 7, F };
  }
  function endFerry() {
    const F = fy.F;
    F.done = true;
    if (!F.fee) ST.ferry++;
    pos += (F.skip || 0) * UPK;
    speed = 0;
    cars = [];
    fy = null;
    save();
    toast(F.fee ? "🛂 Kontrol tamam, iyi yolculuklar" : "🚢 " + F.name + " tamamlandı · " + Math.round(F.skip) + " km ilerlendi");
  }
  function swap() {
    let best = null,
      bd = 1e9;
    for (const c of cars) {
      const d = Math.abs(c.z - pos);
      if (d < SL * 80 && d < bd) {
        bd = d;
        best = c;
      }
    }
    if (!best) {
      toast("Yakında araç yok, yol yardımı çağır");
      return;
    }
    exitV();
    exitA = 0;
    board(best);
    $("#tg-tow").hidden = true;
    toast("🚗 " + VT[vt].name + " aracına geçtin");
  }
  function beep() {
    if (!au || muted || window.AKSND) return;
    try {
      const o = au.createOscillator(),
        g = au.createGain();
      o.type = "square";
      o.frequency.value = 380;
      g.gain.value = 0.03;
      o.connect(g);
      g.connect(au.destination);
      o.start();
      o.stop(au.currentTime + 0.25);
    } catch (e) {}
  }
  function ui() {
    const b = $("#tg-bx");
    let h, t;
    if (!play || fy) {
      h = true;
      t = "";
    } else if (foot) {
      const p = nearV();
      h = !p || exitA > 0;
      t = "🚗 Bin|" + (p ? VT[p.t].name : "");
    } else {
      h = !(speed < MS * 0.35);
      t = "🚪 İn|" + VT[vt].name;
    }
    if (b.hidden !== h) b.hidden = h;
    if (t) {
      const sp = t.split("|");
      stx($("#tg-bxa"), sp[0]);
      stx($("#tg-bxb"), sp[1] || "");
    }
    const F = route.fer,
      fe = $("#tg-fb"),
      se = $("#tg-sp"),
      fh = !(play && !foot && !fy && F && !F.done && pos > F.z - SL * 40 && pos < F.z + SL * 22 && speed < MS * 0.2),
      sh = !(play && !foot && !fy && fuel <= 0);
    if (fe.hidden !== fh) fe.hidden = fh;
    if (!fh) {
      const x = "🚢 Vapura bin (" + ferFare(F) + " ₺)";
      stx(fe, x);
    }
    if (se.hidden !== sh) se.hidden = sh;
    const B = route.bd,
      bh = !(play && !foot && !fy && B && !B.done && pos > B.z - SL * 40 && pos < B.z + SL * 12 && speed < MS * 0.2),
      be = $("#tg-bd");
    if (be.hidden !== bh) be.hidden = bh;
    if (!bh) {
      const x2 = "🛂 Kontrolden geç (" + B.fee + " ₺)";
      stx(be, x2);
    }
    const bs = Math.floor(pos / SL),
      si2 = mod(bs, STN),
      wk = !fy && play;
    let np = null;
    if (wk && !foot && speed < MS * 0.08 && fuel < TANK * 0.98) {
      for (const q of parkedList(bs)) {
        const dz = q.z - pos,
          dx = q.x - px;
        if (Math.abs(dz) < SL * 3 && Math.abs(dx) < 0.9 && (q.fuel == null || q.fuel > 2)) {
          np = q;
          break;
        }
      }
    }
    curNP = np;
    const fsE = $("#tg-fs"),
      fsH = !np;
    if (fsE.hidden !== fsH) fsE.hidden = fsH;
    let hk = null;
    if (wk && !foot && !pax && speed < MS * 0.08 && px > 0.75) {
      for (let k = bs - 3; k <= bs + 3; k++)
        if (mod(k, 1200) === 60 && !hgone.has(k)) {
          hk = k;
          break;
        }
    }
    curHK = hk;
    const pkE = $("#tg-pk"),
      pkH = hk === null;
    if (pkH !== pkE.hidden) pkE.hidden = pkH;
    if (!pkH) {
      const t3 = "🧍 " + (hs(hk) < 0.5 ? "Kadın" : "Erkek") + " otostopçu al";
      stx(pkE, t3);
    }
    const nwc = wk && foot && exitA <= 0 && bladder > 25 && ((si2 >= ZS && px > 1.3) || Math.abs(px) > 1.5),
      wcE = $("#tg-wc"),
      wcH = !nwc;
    if (wcE.hidden !== wcH) wcE.hidden = wcH;
    if (nwc) {
      const t4 = si2 >= ZS && px > 1.3 ? "🚻 Tuvalet (10 ₺)" : "🌳 Doğaya git";
      stx(wcE, t4);
    }
    const atSt = wk && !foot && speed < MS * 0.1 && si2 >= ZS && px > 1.1,
      rsE = $("#tg-rs"),
      rpE = $("#tg-rp"),
      rsH = !(atSt && fatigue > 10),
      rpH = !atSt;
    if (rsE.hidden !== rsH) rsE.hidden = rsH;
    if (!rsH) {
      const t5 = "☕ Mola ver (25 ₺)";
      stx(rsE, t5);
    }
    if (rpE.hidden !== rpH) rpE.hidden = rpH;
    if (!rpH) {
      const t6 = "🔧 Tamirhane ve market";
      stx(rpE, t6);
    }
    if (foot !== lf) {
      lf = foot;
      G.classList.toggle("foot", foot);
      stx($("#tg-up"), foot ? "🚶⬆" : "GAZ");
      stx($("#tg-dn"), foot ? "⬇" : "FREN");
    }
    const he = $("#tg-ht"),
      hh = !(play && foot && exitA <= 0 && hitchT <= 0 && !fy);
    if (he.hidden !== hh) he.hidden = hh;
    if (fuel > 0 && !$("#tg-tow").hidden) $("#tg-tow").hidden = true;
  }

  function mosque(X, Y, w) {
    const m = (c) => mix(c, [15, 20, 30], NF * 0.8);
    cx.fillStyle = m([232, 222, 198]);
    cx.fillRect(X - 0.45 * w, Y - 0.4 * w, 0.9 * w, 0.4 * w);
    cx.fillStyle = m([90, 120, 130]);
    cx.beginPath();
    cx.arc(X, Y - 0.4 * w, 0.24 * w, Math.PI, 0);
    cx.fill();
    cx.fillRect(X - 0.015 * w, Y - 0.7 * w, 0.03 * w, 0.08 * w);
    cx.fillStyle = m([60, 40, 30]);
    cx.fillRect(X - 0.07 * w, Y - 0.17 * w, 0.14 * w, 0.17 * w);
    for (const sd of [-1, 1]) {
      const mx = X + sd * 0.55 * w;
      cx.fillStyle = m([240, 235, 225]);
      cx.fillRect(mx - 0.03 * w, Y - 1.1 * w, 0.06 * w, 1.1 * w);
      cx.fillRect(mx - 0.045 * w, Y - 0.95 * w, 0.09 * w, 0.03 * w);
      cx.fillStyle = m([80, 110, 120]);
      cx.beginPath();
      cx.moveTo(mx - 0.05 * w, Y - 1.1 * w);
      cx.lineTo(mx, Y - 1.3 * w);
      cx.lineTo(mx + 0.05 * w, Y - 1.1 * w);
      cx.fill();
    }
  }
  function apt(X, Y, w, i) {
    if (akProp("apt", Math.floor(hs(i + 3) * 6), X + (X > W / 2 ? 1 : -1) * w * 0.3, Y, w * 0.8, { lit: NF > 0.45 ? 1 : 0 })) return;
    const fl = 3 + Math.floor(hs(i + 3) * 6),
      bw = 0.55 * w,
      bh = fl * 0.13 * w;
    cx.fillStyle = mix(
      [
        [200, 190, 175],
        [190, 170, 160],
        [175, 185, 195],
        [210, 205, 190],
      ][Math.floor(hs(i + 9) * 4)],
      [15, 20, 30],
      NF * 0.8,
    );
    cx.fillRect(X - bw / 2, Y - bh, bw, bh);
    if (w > 22)
      for (let q = 0; q < fl; q++)
        for (let c = 0; c < 3; c++) {
          cx.fillStyle = NF > 0.35 && hs(i + q * 7 + c) > 0.4 ? "#ffe082" : "#5c7a8c";
          cx.fillRect(X - bw / 2 + bw * (0.12 + c * 0.3), Y - bh + q * 0.13 * w + 0.03 * w, bw * 0.18, 0.07 * w);
        }
  }
  function tower(X, Y, w) {
    cx.fillStyle = "#9aa5ab";
    cx.fillRect(X - 0.12 * w, Y - 0.5 * w, 0.03 * w, 0.5 * w);
    cx.fillRect(X + 0.09 * w, Y - 0.5 * w, 0.03 * w, 0.5 * w);
    cx.fillRect(X - 0.18 * w, Y - 0.8 * w, 0.36 * w, 0.3 * w);
    cx.fillStyle = "#78909c";
    cx.fillRect(X - 0.18 * w, Y - 0.8 * w, 0.36 * w, 0.05 * w);
  }
  function flag(X, Y, w) {
    cx.fillStyle = "#ccc";
    cx.fillRect(X - 0.01 * w, Y - 0.8 * w, 0.02 * w, 0.8 * w);
    cx.fillStyle = "#e30a17";
    cx.fillRect(X + 0.01 * w, Y - 0.8 * w, 0.3 * w, 0.2 * w);
    cx.fillStyle = "#fff";
    cx.beginPath();
    cx.arc(X + 0.1 * w, Y - 0.7 * w, 0.055 * w, 0, 6.3);
    cx.fill();
    cx.fillStyle = "#e30a17";
    cx.beginPath();
    cx.arc(X + 0.115 * w, Y - 0.7 * w, 0.045 * w, 0, 6.3);
    cx.fill();
  }
  function post(X, Y, w) {
    if (w < 15) return;
    cx.fillStyle = "#eee";
    cx.fillRect(X - 0.007 * w, Y - 0.1 * w, 0.014 * w, 0.1 * w);
    cx.fillStyle = "#d32f2f";
    cx.fillRect(X - 0.007 * w, Y - 0.1 * w, 0.014 * w, 0.025 * w);
  }
  function door(X, Y, w, t, col) {
    const h = w * (VS[t] || VS.sedan)[0];
    cx.fillStyle = col;
    cx.strokeStyle = "rgba(0,0,0,.5)";
    cx.beginPath();
    cx.moveTo(X - w * 0.5, Y - h * 0.6);
    cx.lineTo(X - w * 0.82, Y - h * 0.45);
    cx.lineTo(X - w * 0.82, Y - h * 0.1);
    cx.lineTo(X - w * 0.5, Y - h * 0.2);
    cx.closePath();
    cx.fill();
    cx.stroke();
  }
  function shade(c) {
    if (c[0] !== "#") return "#222";
    const n = parseInt(c.slice(1), 16);
    return "rgb(" + (((n >> 16) * 0.6) | 0) + "," + ((((n >> 8) & 255) * 0.6) | 0) + "," + (((n & 255) * 0.6) | 0) + ")";
  }
  function tree(X, Y, w, b) {
    const m = (c) => mix(c, [8, 24, 20], NF * 0.8);
    if (b === 2) {
      if (w > 12) {
        cx.fillStyle = m([140, 125, 70]);
        cx.beginPath();
        cx.ellipse(X, Y - 0.05 * w, 0.12 * w, 0.07 * w, 0, 0, 6.3);
        cx.fill();
      }
      return;
    }
    if (b === 0) {
      cx.strokeStyle = "#6d4c41";
      cx.lineWidth = Math.max(1, 0.03 * w);
      cx.beginPath();
      cx.moveTo(X, Y);
      cx.quadraticCurveTo(X + 0.04 * w, Y - 0.3 * w, X + 0.02 * w, Y - 0.5 * w);
      cx.stroke();
      if (!akZone().south) {
        cx.fillStyle = m([38, 112, 58]);
        cx.beginPath();
        cx.arc(X + 0.02 * w, Y - 0.5 * w, 0.17 * w, 0, 6.3);
        cx.fill();
        cx.fillStyle = m([54, 134, 70]);
        cx.beginPath();
        cx.arc(X - 0.02 * w, Y - 0.55 * w, 0.1 * w, 0, 6.3);
        cx.fill();
        return;
      }
      cx.strokeStyle = m([40, 130, 60]);
      cx.lineWidth = Math.max(1, 0.025 * w);
      for (let k = -2; k <= 2; k++) {
        cx.beginPath();
        cx.moveTo(X + 0.02 * w, Y - 0.5 * w);
        cx.quadraticCurveTo(X + 0.02 * w + k * 0.1 * w, Y - 0.62 * w, X + 0.02 * w + k * 0.17 * w, Y - 0.42 * w);
        cx.stroke();
      }
      return;
    }
    if (b === 3) {
      cx.fillStyle = "#4e342e";
      cx.fillRect(X - 0.015 * w, Y - 0.1 * w, 0.03 * w, 0.1 * w);
      cx.fillStyle = m([25, 85, 50]);
      for (let k = 0; k < 3; k++) {
        cx.beginPath();
        cx.moveTo(X - (0.16 - k * 0.04) * w, Y - (0.08 + k * 0.14) * w);
        cx.lineTo(X, Y - (0.28 + k * 0.14) * w);
        cx.lineTo(X + (0.16 - k * 0.04) * w, Y - (0.08 + k * 0.14) * w);
        cx.fill();
      }
      return;
    }
    cx.fillStyle = "#5d4037";
    cx.fillRect(X - 0.02 * w, Y - 0.18 * w, 0.04 * w, 0.18 * w);
    cx.fillStyle = m([30, 110, 45]);
    cx.beginPath();
    cx.arc(X, Y - 0.26 * w, 0.13 * w, 0, 6.3);
    cx.fill();
  }
  function dock(X, Y, w) {
    cx.fillStyle = "#cfd8dc";
    cx.fillRect(X - 0.5 * w, Y - 0.35 * w, w, 0.35 * w);
    cx.fillStyle = "#0277bd";
    cx.fillRect(X - 0.5 * w, Y - 0.4 * w, w, 0.06 * w);
    cx.fillStyle = "#fff";
    cx.font = "800 " + Math.max(6, w * 0.08) + "px system-ui";
    cx.textAlign = "center";
    cx.textBaseline = "middle";
    cx.fillText("İSKELE", X, Y - 0.2 * w);
  }
  function barrier(X, Y, w) {
    for (let k = 0; k < 8; k++) {
      cx.fillStyle = k % 2 ? "#fff" : "#d32f2f";
      cx.fillRect(X - w + (k * w) / 4, Y - 0.14 * w, w / 4, 0.05 * w);
    }
    cx.fillStyle = "#888";
    cx.fillRect(X - w, Y - 0.15 * w, 0.03 * w, 0.15 * w);
    cx.fillRect(X + w - 0.03 * w, Y - 0.15 * w, 0.03 * w, 0.15 * w);
  }
  function skyFx(nf) {
    if (nf > 0.4) {
      cx.fillStyle = "rgba(255,255,255," + Math.min(1, (nf - 0.4) * 2) + ")";
      for (let k = 0; k < 70; k++) cx.fillRect(mod(hs(k + 1) * W + skyOff * 30, W), hs(k + 2) * H * 0.42, 1.6, 1.6);
    }
    cx.fillStyle = nf < 0.55 ? "rgba(255,240,170,.95)" : "rgba(235,240,255,.9)";
    cx.beginPath();
    cx.arc(W * 0.72, H * 0.14 + nf * H * 0.3, H * 0.045, 0, 6.3);
    cx.fill();
    cx.fillStyle = "rgba(255,255,255," + (0.65 - nf * 0.5) + ")";
    for (let k = 0; k < 6; k++) {
      const x = mod(hs(k + 40) * W * 1.4 + skyOff * 25 + tt * 5, W * 1.4) - W * 0.2,
        y = H * 0.05 + hs(k + 50) * H * 0.2,
        q = H * 0.04 + hs(k + 60) * H * 0.03;
      cx.beginPath();
      cx.ellipse(x, y, q * 2.2, q, 0, 0, 6.3);
      cx.ellipse(x + q * 1.2, y + q * 0.2, q * 1.6, q * 0.8, 0, 0, 6.3);
      cx.fill();
    }
  }
  function renderFerry() {
    const p = fy.t / fy.dur,
      nf = NF;
    if (fy.F.fee) {
      cx.fillStyle = "#10202e";
      cx.fillRect(0, 0, W, H);
      const u = Math.min(W, H * 1.4) / 12;
      booth(W / 2, H * 0.62, u * 5);
      barrier(W / 2, H * 0.7, u * 5);
      cx.fillStyle = "#fff";
      cx.font = "700 " + Math.max(14, u * 0.55) + "px system-ui,sans-serif";
      cx.textAlign = "center";
      cx.textBaseline = "top";
      cx.fillText("🛂 Pasaport ve gümrük kontrolü…", W / 2, H * 0.08, W * 0.9);
      bar(W * 0.2, H * 0.08 + u, W * 0.6, u * 0.35, p, "#ba68c8");
      return;
    }
    const g = cx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, mix([110, 170, 235], [8, 14, 40], nf));
    g.addColorStop(0.55, mix([200, 225, 245], [40, 50, 90], nf));
    g.addColorStop(0.551, mix([30, 110, 170], [8, 25, 55], nf));
    g.addColorStop(1, mix([10, 60, 110], [4, 12, 30], nf));
    cx.fillStyle = g;
    cx.fillRect(0, 0, W, H);
    skyFx(nf);
    cx.strokeStyle = "rgba(255,255,255,.25)";
    cx.lineWidth = 2;
    for (let k = 0; k < 26; k++) {
      const y = H * 0.58 + ((k * 37) % (H * 0.4)),
        x = ((k * 131 + tt * 60 * (1 + (k % 3))) % (W + 80)) - 40;
      cx.beginPath();
      cx.moveTo(x, y);
      cx.lineTo(x + 30, y);
      cx.stroke();
    }
    const u = Math.min(W, H * 1.4) / 12,
      bx = W * 0.5 + Math.sin(tt * 1.3) * u * 0.2,
      by = H * 0.62 + Math.sin(tt * 2) * u * 0.15;
    cx.fillStyle = "#eceff1";
    cx.fillRect(bx - u * 5, by - u * 1.4, u * 10, u * 1.4);
    cx.fillStyle = "#37474f";
    cx.beginPath();
    cx.moveTo(bx - u * 5.4, by - u * 1.4);
    cx.lineTo(bx + u * 5.4, by - u * 1.4);
    cx.lineTo(bx + u * 4.6, by + u * 0.6);
    cx.lineTo(bx - u * 4.6, by + u * 0.6);
    cx.fill();
    cx.fillStyle = "#e53935";
    cx.fillRect(bx - u * 5, by - u * 0.5, u * 10, u * 0.2);
    cx.fillStyle = "#cfd8dc";
    cx.fillRect(bx - u * 1.5, by - u * 2.8, u * 3, u * 1.4);
    cx.fillStyle = "#1b2a38";
    for (let k = 0; k < 5; k++) cx.fillRect(bx - u * 1.3 + k * u * 0.58, by - u * 2.5, u * 0.4, u * 0.4);
    cx.fillStyle = "#e53935";
    cx.fillRect(bx + u * 0.2, by - u * 3.4, u * 0.7, u * 0.7);
    cx.save();
    cx.translate(bx - u * 3, by - u * 1.4);
    dv(0, 0, u * 1.1, vt, vcol, false, 0);
    cx.restore();
    cx.fillStyle = "#fff";
    cx.font = "700 " + Math.max(14, u * 0.55) + "px system-ui,sans-serif";
    cx.textAlign = "center";
    cx.textBaseline = "top";
    cx.fillText("🚢 " + fy.F.name, W / 2, H * 0.08, W * 0.9);
    cx.fillText("Seyahat sürüyor…", W / 2, H * 0.08 + u * 0.9);
    bar(W * 0.2, H * 0.08 + u * 1.9, W * 0.6, u * 0.35, p, "#4fc3f7");
  }

  function walker() {
    const u = Math.max(W * 0.05, H * 0.075),
      s = Math.sin(walkT * 9) * u * 0.14,
      f = (c, x, top, w, h) => {
        cx.fillStyle = c;
        cx.fillRect(x, -top, w, h);
      };
    f("rgba(0,0,0,.3)", -u * 0.4, u * 0.04, u * 0.8, u * 0.08);
    f("#263238", -u * 0.26 + s, u * 0.55, u * 0.22, u * 0.55);
    f("#263238", u * 0.04 - s, u * 0.55, u * 0.22, u * 0.55);
    f(vcol, -u * 0.3, u * 1.15, u * 0.6, u * 0.6);
    f("#37474f", -u * 0.42, u * 1.1, u * 0.12, u * 0.45);
    if (hitchT > 0) {
      f("#37474f", u * 0.3, u * 1.9, u * 0.12, u * 0.8);
      f("#ffcc99", u * 0.3, u * 2.05, u * 0.12, u * 0.16);
    } else f("#37474f", u * 0.3, u * 1.1, u * 0.12, u * 0.45);
    f("#ffcc99", -u * 0.16, u * 1.5, u * 0.32, u * 0.32);
    f("#3e2723", -u * 0.18, u * 1.52, u * 0.36, u * 0.16);
  }
  /* trafik */
  function spawn(back) {
    if (X2.traf === 2 || X2.free || (X2.traf === 1 && Math.random() < 0.6)) return;
    const lane = pick([0.36, 0.72]),
      z = back ? pos - SL * (30 + Math.random() * 50) : pos + SL * (60 + Math.random() * 90);
    if (cars.some((c) => Math.abs(c.x - lane) < 0.3 && Math.abs(c.z - z) < SL * 22)) return;
    const t = pick(TW),
      v0 = MS * (back ? 0.6 + Math.random() * 0.4 : 0.22 + Math.random() * 0.38) * (VT[t].cls === 1 ? 0.8 : 1);
    cars.push({ x: lane, z, v: v0, v0, t, col: SPC[t] || pick(PAL) });
  }
  /* güncelleme */
  function update(dt) {
    x3Update(dt);
    x4Update(dt);
    x5Update(dt);
    x7Update(dt);
    x8Update(dt);
    x10Update(dt);
    x14Update(dt);
    x16Update(dt);
    const sp = speed / MS,
      base = Math.floor(pos / SL),
      si = mod(base, STN);
    const up = (keys.up || (auto && !foot)) && (engOn || foot),
      dn = keys.dn;
    {
      const sT = Math.max(-1, Math.min(1, (keys.r ? 1 : 0) - (keys.l ? 1 : 0) + (tiltOn ? tilt : 0) + whS));
      sR += (sT - sR) * Math.min(1, dt * (sT === 0 ? 9 : 4.5));
      st = Math.abs(sR) < 0.01 ? 0 : sR;
    }
    const onpad = si >= ZS && px > 1.1;
    if (foot) {
      if (exitA > 0) {
        exitA -= dt;
        px -= dt * 0.55;
        walkT += dt;
      } else {
        pos += (up ? 1 : dn ? -1 : 0) * MS * 0.09 * dt;
        px = Math.max(-2.2, Math.min(2.2, px + st * dt * 0.9));
        walkT += up || dn || st ? dt : 0;
      }
      speed = 0;
    } else {
      if (fuel > 0) empT = false;
      if (fuel <= 0) {
        fuel = 0;
        if (!empT) {
          empT = true;
          toast("⛽ Yakıt bitti! Telefondan yol yardımı çağır");
        }
        if ($("#tg-tow").hidden && speed < MS * 0.05) $("#tg-tow").hidden = false;
      }
      if (dn) speed -= (MS / (2.2 + rn * 0.9 + sn * 1.4)) * dt;
      else if (up && fuel > 0 && (keys.up || speed < Math.min(MS * 0.85 * vms(), lim >= 170 ? 1e9 : (lim / 120) * MS))) speed += (MS / 5) * dt * (1.35 - 0.85 * sp);
      else speed -= (MS / 6) * dt;
      if ((px < -1.05 || px > 1.05) && !onpad) {
        if (speed > MS / 4) speed -= (MS / 1.5) * dt;
        shake = Math.max(shake, 0.15);
      }
      {
        const lv = rev ? MS * 0.16 : lim >= 170 || nitro > 0 ? 1e9 : (lim / 120) * MS;
        if (speed > lv) speed = Math.max(lv, speed - MS * 0.5 * dt);
        speed = Math.max(0, Math.min(MS * vms(), speed));
      }
      px += dt * akTurn(dt, sp);
      speed = Math.max(0, speed - Math.min(MS * 0.12, Math.abs(curve(base)) * sp * sp * MS * 0.03) * dt);
      px -= dt * 2 * sp * sp * curve(base) * (0.16 + rn * 0.08 + sn * 0.1);
      px = Math.max(-2.2, Math.min(2.2, px));
      pos += (rev ? -1 : 1) * speed * dt;
      if (pos < route.start + SL * 3) {
        pos = route.start + SL * 3;
        if (rev) speed = 0;
      }
      fuel = Math.max(0, fuel - speed * dt * 0.000015 * vcons() * DIF.fu);
      {
        const F = route.fer;
        if (F && !F.done && F.mand && pos > F.z + SL * 20) {
          pos = F.z + SL * 20;
          speed = 0;
          toast("🚢 Deniz! Vapura binmelisin");
        }
      }
      {
        const B = route.bd;
        if (B && !B.done && pos > B.z + SL * 8) {
          pos = B.z + SL * 8;
          speed = 0;
          toast("🛂 Sınır kapısı: kontrol için dur");
        }
      }
      {
        const mi = Math.floor(pos / SL);
        if (mod(mi, 700) === 262 && lastMosque !== mi) {
          lastMosque = mi;
          if (Math.random() < 0.5) playEzan();
        }
      }
      fuelling = false;
      if (onpad && speed < MS * 0.15 && fuel < TANK) {
        {
          const l = Math.min(45 * dt, TANK - fuel);
          fuel += l;
          fBill += l * 8;
          fuelling = true;
          toast("Yakıt alınıyor… " + Math.round(fuel) + " L");
        }
      }
      if (pos - route.start >= route.len) {
        let pay = Math.round(route.km * PAYK[VT[vt].cls] * 6);
        const hubB = route.to === X2.hub;
        if (hubB) pay = Math.round(pay * 1.25);
        const early = route.el <= route.limit;
        if (early) pay = Math.round(pay * 1.5);
        ST.deliv++;
        cities.add(route.to);
        cities.add(route.from);
        pay = Math.round(pay * 0.65);
        sx2();
        money += pay;
        toast("📍 " + window.__ek(route.to, "e") + " vardın! +" + pay + " ₺" + (early ? "" : "") + (hubB ? " 🏠 +25%" : ""));
        newRoute(route.to);
        save();
      }
    }
    if (cars.filter((c) => c.z > pos).length < Math.round(2 + dens * 10)) spawn(false);
    oppUpdate(dt);
    if (cars.filter((c) => c.z <= pos).length < Math.max(1, Math.round(dens * 4)) && Math.random() < dt) spawn(true);
    const honk = !foot && (keys.hn || keys.ah);
    for (const c of cars) {
      c.z += c.v * dt;
      let tv = c.v0;
      tv = aiFollow(c, tv, dt);
      for (const q of left) if (Math.abs(q.x - c.x) < 0.4 && q.z > c.z && q.z - c.z < SL * 8) tv = q.z - c.z < SL * 3 ? 0 : Math.min(tv, MS * 0.08);
      if (Math.abs(c.x - px) < 0.3 && c.z < pos && pos - c.z < SL * 10 && tv > speed) tv = Math.max(speed, MS * 0.1);
      if (!c.chase && Math.abs(c.x - px) < 0.3 && c.z < pos && pos - c.z < SL * 14 && c.v0 > speed + MS * 0.05 && c.ch == null) {
        startChange(c, true);
      }
      if (c.chase) {
        tv = c.v0;
      }
      if (c.stopZ != null) {
        const d = c.stopZ - c.z;
        tv = d < 0 ? 0 : Math.min(tv, Math.max(0, (d / SL) * MS * 0.22));
        if (d < SL * 2 && c.v < 300) {
          c.v = 0;
          c.v0 = 0;
        }
      }
      if (tv < c.v - 20) c.bt = 0.6;
      c.bt = Math.max(0, (c.bt || 0) - dt);
      c.br = c.bt > 0;
      c.v += (tv - c.v) * Math.min(1, dt * (tv < c.v ? 2.5 : 0.8));
      if (c.ch == null && !c.wreck && Math.random() < dt * 0.002) startChange(c, false);
      if (honk && !c.wreck && c.ch == null && c.z > pos && c.z - pos < SL * 35 && Math.abs(c.x - px) < 0.35) startChange(c, true);
      if (c.ch != null) {
        if (c.sT > 0) c.sT -= dt;
        else {
          const dd = c.ch - c.x;
          c.x += Math.sign(dd) * Math.min(Math.abs(dd), dt * 0.55);
          if (Math.abs(c.ch - c.x) < 0.005) {
            c.x = c.ch;
            c.ch = null;
            c.sg = 0;
          }
        }
      }
      const dz = c.z - pos;
      if (c.stopZ == null && dz > -SL * 0.6 && dz < SL * 0.9 && Math.abs(c.x - px) < zHb(c)) {
        if (foot) {
          px = px >= 0 ? 1.4 : -1.4;
          money -= 100;
          shake = 0.6;
          toast("🚑 Araç çarptı, kenara savruldun (−100 ₺)");
        } else {
          carHit(c);
        }
      }
    }
    cars = cars.filter((c) => !c.dead && (c.chase || c.rb || (c.z > pos - SL * 70 && c.z < pos + SL * 165)));
    for (const q of left) {
      if (q.v > 0) {
        q.z += q.v * dt;
        q.v = Math.max(0, q.v - MS * 0.35 * dt);
      }
      q.br = q.v > 0;
      if (q.door > 0) q.door -= dt;
    }
    if (!foot)
      for (const q of parkedList(base)) {
        const dz = q.z - pos;
        if (dz > -SL * 0.6 && dz < SL * 0.9 && Math.abs(q.x - px) < 0.28) {
          if (speed > MS * 0.3) startSpin(1);
          speed *= 0.2;
          shake = 0.6;
          px += (px >= q.x ? 1 : -1) * 0.06;
          toast("💥 Çarpma!");
        }
      }
    if (!foot && !fy) {
      const ri = Math.floor(pos / SL);
      for (let q = ri - 1; q <= ri + 1; q++) {
        const hz = hazAt(q);
        if (hz && !hazHit.has(q)) {
          const dz = q * SL + SL / 2 - pos;
          if (dz > -SL * 0.6 && dz < SL * 0.9 && Math.abs(hz.x - px) < (hz.k === "oil" ? 0.24 : 0.2)) {
            hazHit.add(q);
            hazDo(hz.k);
          }
        }
      }
    }
    if (hitchT > 0) {
      hitchT -= dt;
      if (hitchT <= 0 && hitchCar) {
        hitchCar.stopZ = null;
        hitchCar.v0 = hitchCar.v00;
        hitchCar = null;
      }
    }
    if (route) {
      route.el += dt;
      msCheck();
    }
    ST.km += (speed * dt) / UPK;
    ST.topSpeed = Math.max(ST.topSpeed, (speed / MS) * 120);
    flash = Math.max(0, flash - dt);
    if (!foot) {
      fatigue = Math.min(100, fatigue + dt * (speed > 0 ? 0.07 * DIF.ft : 0));
      if (fatigue > 70 && !ftW) {
        ftW = true;
        toast("😴 Yoruldın! İstasyonda mola ver");
      }
      if (fatigue < 50) ftW = false;
      if (fatigue > 85) px += (Math.sin(tt * 0.9) * dt * 0.12 * (fatigue - 85)) / 15;
      if (fatigue >= 100) {
        fatigue = 60;
        speed *= 0.3;
        shake = 1;
        dmg = Math.min(100, dmg + 10);
        toast("😴 Uyuyakaldın!");
      }
      if (dmg > 40 && !flat && Math.random() < (dt * 0.004 * dmg) / 50) {
        flat = true;
        flatDir = Math.random() < 0.5 ? -1 : 1;
        toast("🛞 Lastik patladı! Tamire git");
      }
      if (flat) px += dt * 0.1 * Math.min(1, speed / MS) * flatDir;
      for (let k = base - 1; k <= base + 1; k++) {
        const dz = k * SL + SL / 2 - pos;
        if (Math.abs(dz) > SL * 0.9) continue;
        if (mod(k, 600) === 400 && !evd.has("r" + k)) {
          evd.add("r" + k);
          const L = hs(k) < 0.5 ? 90 : 110,
            kmh = (speed / MS) * 120;
          if (kmh > L + 5) {
            const fine = 100 + Math.round((kmh - L) * 5);
            money = Math.max(0, money - fine);
            ST.fines++;
            flash = 0.3;
            toast("📸 Radar! " + Math.round(kmh) + " km/h · −" + fine + " ₺");
          }
        }
        if (mod(k, 900) === 500 && !evd.has("t" + k)) {
          evd.add("t" + k);
          const fee = { 1: 40, 2: 25, 3: 15 }[VT[vt].cls];
          money = Math.max(0, money - fee);
          ST.tolls++;
          toast("🛣 HGS geçişi −" + fee + " ₺");
        }
      }
    }
    hr = LW.on ? liveHr() : (hr + dt * 0.0125) % 24;
    if (NF > 0.55 && !lightsOn && !lHint) {
      lHint = true;
      toast("💡 Karanlık bastı: farları aç");
    }
    if (NF < 0.3) lHint = false;
    for (let k = base - 1; k <= base + 1; k++) {
      if (hasCash(k) && !got.has(k)) {
        const dz = k * SL + SL / 2 - pos,
          dx = cashX(k) - px;
        if (Math.abs(dz) < SL * 0.9 && Math.abs(dx) < 0.32) {
          got.add(k);
          const am = 10 + Math.floor(hs(k + 23) * 90);
          money += am;
          ST.cash += am;
          toast("💰 +" + am + " ₺");
        }
      }
    }
    if (wantedT > 0) {
      wantedT -= copNear ? dt * 0.2 : dt;
      for (const c of cars)
        if (c.chase) {
          const d = pos - c.z;
          if (d < SL * 1.3 && d > -SL * 0.5 && Math.abs(c.x - px) < 0.4) {
            if (speed < MS * 0.22) {
              bust();
              break;
            } else ram(c);
          }
        }
      if (wantedT <= 0) {
        for (const c of cars)
          if (c.chase) {
            c.chase = false;
            c.v0 = MS * 0.5;
          }
        ST.escape++;
        wl = 0;
        chaseAge = 0;
        rbClear();
        toast("🚓 Polisi atlattın!");
      }
    }
    if (pax && pos >= pax.until) {
      if (pax.thief) {
        const l = Math.min(money, 150);
        money -= l;
        toast("🥷 Yolcu seni soydu! −" + Math.round(l) + " ₺");
      } else {
        pax.fare = Math.round(pax.fare * 0.65);
        money += pax.fare;
        toast("🧍 Yolcu indi: +" + pax.fare + " ₺");
      }
      pax = null;
    }
    bladder = Math.min(100, bladder + dt * 0.1);
    if (bladder > 70 && !blW) {
      blW = true;
      toast("🚻 Tuvaletin geldi! İstasyondaki WC ya da yol kenarı");
    }
    if (bladder < 50) blW = false;
    if (bladder >= 100) {
      bladder = 35;
      if (!foot) {
        soil = true;
        if (pax) {
          pax = null;
        }
        ST.acc = (ST.acc || 0) + 1;
        toast("🚽💦 Kendini tutamadın! Araç içi pislendi, tamirhanede temizlet");
      } else {
        money = Math.max(0, money - 100);
        toast("😬 Tuvaleti kaçırdın! −100 ₺");
      }
    }
    skyOff += curve(base) * sp * dt * 0.6;
    shake = Math.max(0, shake - dt * 2);
    if (fuel > 0 && fuel < TANK * 0.2 && !fuelling && (!msg || msg.t <= 0)) toast("⛽ Yakıt azalıyor! Benzin tabelalarını izle");
  }
  /* çizim */
  function clipped(cl, f) {
    cx.save();
    cx.beginPath();
    cx.rect(0, 0, W, cl);
    cx.clip();
    f();
    cx.restore();
  }
  const WS = { bus: 1.15, truck: 1.05, garbage: 1.1, sport: 0.96, sedan: 0.98, pickup: 1.02 };
  function rgb(c) {
    if (c && c[0] === "#") {
      const n = parseInt(c.slice(1), 16);
      return [n >> 16, (n >> 8) & 255, n & 255];
    }
    return [150, 150, 150];
  }
  function rr(x, y, w, h, r) {
    cx.beginPath();
    cx.moveTo(x + r, y);
    cx.lineTo(x + w - r, y);
    cx.quadraticCurveTo(x + w, y, x + w, y + r);
    cx.lineTo(x + w, y + h - r);
    cx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    cx.lineTo(x + r, y + h);
    cx.quadraticCurveTo(x, y + h, x, y + h - r);
    cx.lineTo(x, y + r);
    cx.quadraticCurveTo(x, y, x + r, y);
    cx.closePath();
  }
  function pth(x, y, w, h, ins) {
    if (ins) {
      cx.beginPath();
      cx.moveTo(x + ins, y);
      cx.lineTo(x + w - ins, y);
      cx.lineTo(x + w, y + h);
      cx.lineTo(x, y + h);
      cx.closePath();
    } else rr(x, y, w, h, Math.min(w, h) * 0.14);
  }
  /* ===== v76: 3D model (PBR) katmanı + parçacıklar ===== */
  let AKD = false,
    AKI = 0,
    AKP = null;
  const A3 = () => {
    const a = window.AK3D;
    if (!a) return null;
    if (!AKI) AKI = a.init() ? 1 : 2;
    return AKI === 1 && a.ok() ? a : null;
  };
  const AKG = {};
  function akGlow(c) {
    if (AKG[c]) return AKG[c];
    const k = document.createElement("canvas");
    k.width = k.height = 64;
    const x = k.getContext("2d"),
      g = x.createRadialGradient(32, 32, 1, 32, 32, 32);
    g.addColorStop(0, "rgba(" + c + ",1)");
    g.addColorStop(0.25, "rgba(" + c + ",.55)");
    g.addColorStop(1, "rgba(" + c + ",0)");
    x.fillStyle = g;
    x.fillRect(0, 0, 64, 64);
    return (AKG[c] = k);
  }
  const AKS2 = { truck: 1.18, tanker: 1.18, garbage: 1.16, fire: 1.16, bus: 1.16, coach: 1.18, van: 1.06, minibus: 1.08, ambulance: 1.08, suv: 1.04, pickup: 1.02 };
  const MINE = (t) => t === "emektar" || t === "tosba" || t === "canavar";
  /* oyuncunun görünüşü her sahnede aynı */
  const akMe = (o) => Object.assign({ f: ZCH.g === "f" ? 1 : 0, hs: ZCH.hs || "s", sk: ZCH.skin || "#e0ac7e", c: ZCH.shirt || "#2f6fb0", h: ZCH.hair || "#2e211a" }, o);
  let akTurn = () => 0;
  const AKT1 = { yaw: 0, roll: 0, rv: 0, pitch: 0, cam: 0, lat: 0, slip: 0 };
  let AKH = 0;
  let akBoard = null,
    akSmoke = null;
  let akPh = () => 4,
    akPhone = null,
    akShop = null,
    akMod = () => "{}",
    akNeon = () => "",
    akBreak = null,
    akGarage = null,
    akV6 = null,
    akTow = null,
    akLast = null,
    akWalk = null,
    akDeb = null,
    akObs = null,
    akSpots = () => [],
    akGeo = () => ({ nw: 90, nh: 140, sh: 2, x: 0, y: 0 }),
    akWreck = () => false,
    akSpare = null,
    akBuy = null,
    akGame = null,
    akFlt = () => false,
    akFltName = () => "",
    akFix = null,
    akBrk = null,
    akFuelShow = () => fuel / TANK;
  /* rüzgârda dalgalanan Türk bayrağı: dikey şeritler, dalga ve gölge */
  let akFC = null;
  function akFlagC() {
    if (akFC) return akFC;
    const G1 = 160,
      c = document.createElement("canvas"),
      x = c.getContext("2d");
    c.width = 240;
    c.height = G1;
    x.fillStyle = "#e30a17";
    x.fillRect(0, 0, 240, G1);
    const d = (a, b, r, f) => {
      x.fillStyle = f;
      x.beginPath();
      x.arc(a, b, r, 0, 6.3);
      x.fill();
    };
    d(G1 / 2, G1 / 2, G1 / 4, "#fff");
    d(G1 * 0.5625, G1 / 2, G1 / 5, "#e30a17");
    x.fillStyle = "#fff";
    x.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = Math.PI + (i * Math.PI) / 5,
        r = (G1 / 8) * (i % 2 ? 0.382 : 1);
      x.lineTo(G1 * 0.8208 + Math.cos(a) * r, G1 / 2 + Math.sin(a) * r);
    }
    x.fill();
    return (akFC = c);
  }
  /* a: direk ucu, b: bayrağın alt bağlantısı, e: uç yönü (piksel), v: 0..1 hız */
  function akFlag(x, a, b, e, v, t, ph) {
    const c = akFlagC(),
      n = 24,
      h = Math.hypot(b[0] - a[0], b[1] - a[1]),
      dx = e[0] - a[0],
      dy = e[1] - a[1],
      L = Math.hypot(dx, dy) || 1,
      wv = 0.35 + v * 0.65,
      dr = (1 - v) * h * 0.55,
      sp = 5 + v * 9,
      m0 = x.getTransform();
    const P = (u) => {
      const s = Math.sin(u * 7.2 - t * sp + ph),
        q = u * wv;
      return [a[0] + dx * u * (0.72 + 0.28 * v) + s * q * L * 0.05, a[1] + dy * u + s * q * h * 0.17 + dr * u * u, Math.cos(u * 7.2 - t * sp + ph) * Math.min(1, u * 3) * wv];
    };
    let p = P(0);
    for (let i = 0; i < n; i++) {
      const q = P((i + 1) / n),
        w = q[0] - p[0];
      x.setTransform(m0);
      x.transform(w / 10, (q[1] - p[1]) / 10, (b[0] - a[0]) / 160, (b[1] - a[1]) / 160, p[0], p[1]);
      x.drawImage(c, i * 10, 0, 10, 160, 0, 0, 10.6, 160);
      const k = p[2];
      x.fillStyle = k > 0 ? "rgba(0,0,0," + k * 0.3 + ")" : "rgba(255,255,255," + -k * 0.2 + ")";
      x.fillRect(0, 0, 10.6, 160);
      p = q;
    }
    x.setTransform(m0);
  }
  function akFlags(x, o, X, Y, w, v, t) {
    if (!o.fl || w < 30) return;
    const f = (p) => [X + p[0] * w, Y - p[1] * w];
    o.fl.forEach((q, i) => akFlag(x, f(q[0]), f(q[1]), f(q[2]), v, t, i * 1.7));
  }
  /* alt neon: zemine vuran ışık */
  function akUnder(x, X, Y, w, a) {
    const c = akNeon();
    if (!c) return;
    const n = parseInt(c.slice(1), 16),
      k = (n >> 16) + "," + ((n >> 8) & 255) + "," + (n & 255),
      g0 = x.globalCompositeOperation;
    x.globalCompositeOperation = "lighter";
    x.globalAlpha = a;
    x.drawImage(akGlow(k), X - w, Y - w * 0.3, w * 2, w * 0.6);
    x.globalAlpha = a * 0.8;
    x.drawImage(akGlow(k), X - w * 0.7, Y - w * 0.16, w * 1.4, w * 0.32);
    x.globalAlpha = 1;
    x.globalCompositeOperation = g0;
  }
  function akYaw(X, big) {
    /* büyük araç 4 derecelik adımlarla döner; trafik yolun yönüne bakar */
    return big ? Math.max(-4, Math.min(4, Math.round((-AKT1.yaw / 0.13) * 2) / 2)) : Math.max(-5, Math.min(5, Math.round(((X - W / 2) / W) * 7 - AKH / 0.13)));
  }
  function akDv(X, Y, w0, t, col, br, sg, flat3) {
    AKD = false;
    const a = A3();
    if (!a || !col || col[0] !== "#") return false;
    const big = !!flat3 || (X === 0 && Y === 0),
      w = w0 * (AKS2[t] || 1),
      pt = MINE(t) ? akMod() : big ? PT | 0 : 0;
    let y = flat3 ? 0 : AKM ? 0 : akYaw(X, big),
      o = null;
    if (MINE(t) && big) a.frame(akLast && akLast[0] === t ? 2 : 4, NF > 0.5); /* kendi araban ilk karede hazır */
    for (;;) {
      o = a.vehicle(t, col, FRONT, y, pt, big);
      if (o || !y) break;
      if (big) {
        if (akLast && akLast[0] === t && !FRONT) break;
        y = 0;
      } else y -= Math.sign(y);
    }
    /* yeni görünüş hazırlanana kadar son hazır Emektar çizilir */
    if (MINE(t) && big && !FRONT) {
      if (o) akLast = [t, o];
      else if (akLast && akLast[0] === t) o = akLast[1];
    }
    if (!o) return false;
    AKD = true;
    cx.__k = cx === cxH ? 1 : cv.width / W;
    if (t === vt && MINE(t)) akUnder(cx, X, Y - w * 0.06, w * 1.05, 0.55 + NF * 0.45);
    const fv = MINE(t) ? (big ? Math.min(1, speed / MS) : 0) : 0;
    if (rn > 0.15 && !flat3 && !AKM && w > 14 && cx !== cxH) {
      /* ıslak asfaltta yansıma */
      cx.save();
      cx.globalAlpha = Math.min(0.34, rn * 0.36);
      cx.translate(X, Y - w * 0.05);
      cx.scale(1, -0.62);
      a.put(cx, o, 0, 0, w);
      cx.restore();
      if (o.tl && !FRONT && (br || NF > 0.3)) {
        cx.save();
        cx.globalCompositeOperation = "lighter";
        cx.globalAlpha = Math.min(0.5, rn * 0.5) * (br ? 1 : 0.6);
        for (const p of o.tl) cx.drawImage(akGlow("255,40,28"), X + p[0] * w - w * 0.09, Y, w * 0.18, w * 0.62);
        cx.restore();
      }
    }
    if (o.fl && !FRONT) akFlags(cx, o, X, Y, w, fv, tt);
    a.put(cx, o, X, Y, w);
    if (o.fl && FRONT) akFlags(cx, o, X, Y, w, fv, tt);
    const G2 = (p, c, r, al) => {
      cx.globalAlpha = al;
      cx.drawImage(akGlow(c), X + p[0] * w - r, Y - p[1] * w - r, r * 2, r * 2);
    };
    const lit = o.tl && (br || (NF > 0.3 && !flat3));
    if (lit || (o.tl && sg && blink) || (o.lb && EMF)) {
      const g0 = cx.globalCompositeOperation;
      cx.globalCompositeOperation = "lighter";
      if (lit)
        o.tl.forEach((p, k) => {
          if (!(DL && DL.includes(k ? "lampR" : "lampL"))) G2(p, "255,40,28", w * (br ? 0.3 : 0.16), br ? 0.95 : 0.55);
        });
      if (o.tl && sg && blink) (o.ta || o.tl).forEach((p, k) => (sg === 2 || (k ? sg > 0 : sg < 0)) && G2(p, "255,160,20", w * 0.22, 0.95));
      if (o.lb && EMF) {
        const f = Math.floor(tt * 7) % 2;
        G2(o.lb[f], f ? "40,110,255" : "255,30,60", w * 0.75, 0.95);
      }
      cx.globalAlpha = 1;
      cx.globalCompositeOperation = g0;
    }
    if (big && PL && o.pl && !flat3 && !MINE(t)) {
      const pw = o.pw * w * 1.12,
        ph = pw * 0.25,
        x = X + o.pl[0] * w,
        yy = Y - o.pl[1] * w;
      cx.fillStyle = "#f4f3ea";
      cx.fillRect(x - pw / 2, yy - ph / 2, pw, ph);
      cx.fillStyle = "#0d47a1";
      cx.fillRect(x - pw / 2, yy - ph / 2, ph * 0.42, ph);
      cx.fillStyle = "#111";
      cx.font = "700 " + ph * 0.92 + "px AK,system-ui,sans-serif";
      cx.textAlign = "center";
      cx.textBaseline = "middle";
      cx.fillText(PL, x + ph * 0.2, yy + ph * 0.05, pw - ph * 0.6);
    }
    if (DV > 0.3 && o.tl && !FRONT && VT[t].cls === 3) {
      cx.strokeStyle = "rgba(230,240,248,.8)";
      cx.lineWidth = Math.max(1, w * 0.008);
      cx.beginPath();
      const gx = X - w * 0.1,
        gy = Y - w * (VT[t].cls === 3 ? 0.64 : 0.8);
      for (let k = 0; k < 6; k++) {
        const an = k * 1.05 + 0.3,
          r = w * (0.07 + 0.05 * hs(k + 3)) * (0.6 + DV);
        cx.moveTo(gx, gy);
        cx.lineTo(gx + Math.cos(an) * r, gy + Math.sin(an) * r * 0.7);
      }
      cx.stroke();
    }
    if (!big && !AKM && w > 26 && rn + sn > 0.25 && !FRONT) akEmit("spray", X, Y - w * 0.05, w, 0.35);
    return true;
  }
  let AKM = false;
  function akProp(kind, v, X, Y, w, o) {
    const a = A3();
    if (!a) return false;
    const s = kind === "house" || kind === "apt" ? (X > W / 2 ? 1 : -1) : 0,
      p = a.prop(kind, v, s, o);
    if (!p) return false;
    cx.__k = cv.width / W;
    a.put(cx, p, X, Y, w);
    return true;
  }
  /* dokulu yol: her satır perspektife göre örneklenir */
  function akRoad(fp) {
    const a = A3();
    if (!a || X2.low) return;
    const T3 = a.road(),
      Gd = a.ground(),
      cz = pos - (fp ? 700 : 1400 * CD),
      KP = cv.width / W,
      yM = fp ? H * 0.8 : H,
      step = X2.gfx > 1 ? 1.5 : 2.5;
    let prev = 1e9;
    for (const s of segs) {
      if (!s.vis || s.a.sw < W * 0.055) continue;
      const A = s.a,
        B = s.b,
        top = Math.max(B.sy, 0),
        bot = Math.min(A.sy, yM, prev);
      if (bot <= top) continue;
      prev = top;
      const r = RZ(s.i),
        n = Math.max(1, Math.ceil((bot - top) / step)),
        dh = (bot - top) / n;
      for (let k = 0; k < n; k++) {
        /* satırlar cihaz pikseline oturur, üst üste binmez: yolda yatay çizgi kalmaz */
        const y = Math.round((top + dh * k) * KP) / KP,
          hh = Math.round((top + dh * (k + 1)) * KP) / KP - y;
        if (hh <= 0) continue;
        const t = (y + hh / 2 - B.sy) / (A.sy - B.sy),
          sw = B.sw + (A.sw - B.sw) * t,
          sx = B.sx + (A.sx - B.sx) * t,
          z = (CD * RW * W) / 2 / sw,
          wz = cz + z,
          f = Math.min(1, (sw - W * 0.05) / (W * 0.16)),
          v = (((-wz / 1500) % 1) + 1) % 1;
        cx.globalAlpha = f;
        if (r !== 5) cx.drawImage(T3, 0, v * 255, 256, 1, sx - sw * 1.2, y, sw * 2.4, hh);
        if (sw > W * 0.1 || X2.gfx > 1) {
          cx.globalAlpha = f * (bio(s.i) === 5 ? 0.35 : 0.8);
          const v2 = (((-wz / 2600) % 1) + 1) % 1,
            tw = sw * 2.6;
          for (let x = sx + sw * 1.2; x < W; x += tw) cx.drawImage(Gd, 0, v2 * 255, 256, 1, x, y, tw, hh);
          for (let x = sx - sw * 1.2 - tw; x > -tw; x -= tw) cx.drawImage(Gd, 0, v2 * 255, 256, 1, x, y, tw, hh);
        }
      }
    }
    cx.globalAlpha = 1;
  }
  /* parçacık sistemi: sabit havuz, dokular bir kez üretilir */
  const PX = { a: [], sp: {}, t: 0 },
    PK = {
      /* renk, ömür, yarıçap(0-1), büyüme, hız(x,y), yerçekimi, alfa, parlak */
      exh: ["190,194,200", 0.9, 0.05, 2.6, 0.12, 0.1, -0.12, 0.34],
      smoke: ["236,236,238", 1.1, 0.1, 3, 0.35, 0.12, -0.18, 0.5],
      dust: ["176,146,104", 1.1, 0.09, 3.2, 0.45, 0.28, -0.05, 0.5],
      snowp: ["240,245,252", 0.9, 0.08, 2.8, 0.45, 0.35, 0.2, 0.6],
      spray: ["205,218,230", 0.55, 0.06, 2.6, 0.35, 0.35, 0.5, 0.34],
      black: ["38,38,42", 1.5, 0.1, 3.2, 0.12, 0.5, -0.25, 0.55],
      spark: ["255,190,90", 0.55, 0.012, 0, 1.6, 1.5, 3.4, 1, 1],
      fire: ["255,120,30", 0.4, 0.09, 0.8, 0.12, 0.5, -0.6, 0.75, 1],
      leaf: ["150,120,50", 2.4, 0.012, 0, 0.8, 0.5, 0.35, 0.95],
    };
  function akPuff(c) {
    if (PX.sp[c]) return PX.sp[c];
    const k = document.createElement("canvas");
    k.width = k.height = 64;
    const x = k.getContext("2d");
    for (let i = 0; i < 16; i++) {
      const an = i * 2.4,
        r = 4 + (i % 5) * 3,
        X = 32 + Math.cos(an) * r,
        Y = 32 + Math.sin(an) * r,
        R1 = 12 + (i % 4) * 2,
        g = x.createRadialGradient(X, Y, 0, X, Y, R1);
      g.addColorStop(0, "rgba(" + c + ",.2)");
      g.addColorStop(1, "rgba(" + c + ",0)");
      x.fillStyle = g;
      x.fillRect(0, 0, 64, 64);
    }
    return (PX.sp[c] = k);
  }
  function akEmit(k, X, Y, w, pb, n, dir) {
    if (pb < 1 && Math.random() > pb) return;
    const q = PK[k],
      mx = X2.low ? 40 : X2.gfx > 1 ? 220 : 130;
    for (let i = 0; i < (n || 1) && PX.a.length < mx; i++)
      PX.a.push({
        k,
        x: X + (Math.random() - 0.5) * w * 0.12,
        y: Y,
        w,
        vx: ((Math.random() - 0.5) * 2 * q[4] + (dir || 0)) * w,
        vy: -(0.3 + Math.random()) * q[5] * w,
        l: 1,
        d: 1 / (q[1] * (0.7 + Math.random() * 0.6)),
        r: q[2] * w * (0.7 + Math.random() * 0.6),
        an: Math.random() * 6.3,
      });
  }
  function akPart(fp) {
    const dt = Math.min(0.05, Math.max(0, tt - PX.t));
    PX.t = tt;
    if (!PX.a.length) return;
    cx.save();
    for (const p of PX.a) {
      const q = PK[p.k];
      p.l -= p.d * dt;
      if (p.l <= 0) continue;
      p.vy += q[6] * p.w * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      const r = p.r * (1 + (1 - p.l) * q[3]);
      cx.globalAlpha = Math.max(0, Math.min(1, p.l * 1.6)) * q[7];
      if (p.k === "spark") {
        cx.globalCompositeOperation = "lighter";
        cx.strokeStyle = p.l > 0.5 ? "#fff1c4" : "#ff9a3c";
        cx.lineWidth = Math.max(1, r);
        cx.beginPath();
        cx.moveTo(p.x, p.y);
        cx.lineTo(p.x - p.vx * 0.035, p.y - p.vy * 0.035);
        cx.stroke();
        cx.globalCompositeOperation = "source-over";
      } else if (p.k === "leaf") {
        cx.fillStyle = p.an > 3 ? "#a8792c" : "#7f8c34";
        cx.save();
        cx.translate(p.x, p.y);
        cx.rotate(p.an + tt * 5);
        cx.scale(1, Math.abs(Math.sin(tt * 6 + p.an)) + 0.2);
        cx.fillRect(-r * 1.6, -r, r * 3.2, r * 2);
        cx.restore();
      } else {
        if (q[8]) cx.globalCompositeOperation = "lighter";
        cx.drawImage(q[8] ? akGlow(q[0]) : akPuff(q[0]), p.x - r, p.y - r, r * 2, r * 2);
        if (q[8]) cx.globalCompositeOperation = "source-over";
      }
    }
    cx.restore();
    PX.a = PX.a.filter((p) => p.l > 0);
  }
  /* oyuncu aracının parçacıkları */
  function akPlayerFx(pw, fp) {
    if (foot || fy || !play || G.dataset.s) return;
    const w = fp ? W * 0.5 : pw,
      cx0 = W / 2,
      cy = fp ? H * 0.76 : H * cyf(),
      k = (speed / MS) * 120,
      off = px < -1.06 || px > 1.06,
      dk = (AKP == null ? dmg : dmg - AKP) || 0;
    AKP = dmg;
    if (dk > 1.5) akEmit("spark", cx0 + (Math.random() - 0.5) * w * 0.6, cy - w * 0.25, w, 1, Math.min(26, 8 + dk));
    if (!fp) {
      if (engOn && (k < 25 || keys.up)) akEmit("exh", cx0 + w * 0.26, cy - w * 0.06, w, k < 25 ? 0.25 : 0.12, 1, 0.05);
      for (const sd of [-1, 1]) {
        const X = cx0 + sd * w * 0.4,
          Y = cy - w * 0.04;
        if (off && k > 12) akEmit(sn > 0.2 ? "snowp" : "dust", X, Y, w, Math.min(0.8, k / 70), 1, sd * 0.3);
        else if (sn > 0.25 && k > 35) akEmit("snowp", X, Y, w, 0.3, 1, sd * 0.2);
        else if (rn > 0.25 && k > 35) akEmit("spray", X, Y, w, 0.65, 1, sd * 0.3);
        if (!off && ((keys.dn && k > 70 && rn < 0.3) || (ZQ.hb && k > 20) || AKT1.slip > 0.45)) akEmit("smoke", X, Y, w, 0.7, 1, sd * 0.2);
        if (nitro > 0) akEmit("fire", cx0 + sd * w * 0.2, cy - w * 0.08, w, 0.8);
      }
    }
    if (dmg > 60) akEmit("black", cx0, fp ? H * 0.72 : cy - w * 0.62, w * (fp ? 0.6 : 0.8), (dmg - 50) / 160);
    if (k > 60 && !fp && rn + sn < 0.1 && [1, 3].includes(bio(Math.floor(pos / SL)))) akEmit("leaf", cx0 + (Math.random() - 0.5) * W * 0.9, H * 0.62, w, 0.05, 1);
  }
  function dv(X, Y, w, t, col, br, sg) {
    if (window.__shadow) window.__shadow(X, Y, w * (WS[t] || 1));
    if (akDv(X, Y, w, t, col, br, sg)) return;
    w *= WS[t] || 1;
    const S = VS[t] || VS.sedan,
      h = w * S[0],
      f = (c, x, top, wd, ht) => {
        cx.fillStyle = c;
        cx.fillRect(X + x * w, Y - top * h, wd * w, ht * h);
      },
      red = FRONT ? "#fff4c2" : br ? "#ff3b30" : "#a01010",
      on = blink && sg,
      L = on && (sg < 0 || sg === 2),
      Rr = on && (sg > 0 || sg === 2),
      am = "#ffab00",
      dam = "#6d4300",
      ly = S[1];
    const bdy = (c, x, top, wd, ht, ins) => {
      const x0 = X + x * w,
        y0 = Y - top * h,
        ww = wd * w,
        hh = ht * h;
      pth(x0, y0, ww, hh, (ins || 0) * w);
      cx.fillStyle = c;
      cx.fill();
      const g = cx.createLinearGradient(0, y0, 0, y0 + hh);
      g.addColorStop(0, "rgba(255,255,255,.3)");
      g.addColorStop(0.4, "rgba(255,255,255,0)");
      g.addColorStop(1, "rgba(0,0,0,.28)");
      cx.fillStyle = g;
      cx.fill();
      cx.strokeStyle = "rgba(0,0,0,.5)";
      cx.lineWidth = Math.max(1, w * 0.012);
      cx.stroke();
    };
    const gls = (x, top, wd, ht, ins) => {
      const x0 = X + x * w,
        y0 = Y - top * h,
        ww = wd * w,
        hh = ht * h;
      pth(x0, y0, ww, hh, (ins || 0) * w);
      const g = cx.createLinearGradient(x0, y0, x0 + ww, y0 + hh);
      g.addColorStop(0, "#2c4256");
      g.addColorStop(0.5, "#16222e");
      g.addColorStop(1, "#1b2a38");
      cx.fillStyle = g;
      cx.fill();
      cx.fillStyle = "rgba(200,225,250,.2)";
      cx.fillRect(x0 + ww * 0.1, y0 + hh * 0.12, ww * 0.28, hh * 0.5);
      cx.strokeStyle = "rgba(0,0,0,.5)";
      cx.lineWidth = Math.max(1, w * 0.01);
      cx.stroke();
    };
    const lamp = (x, top, wd, ht, c, glow) => {
      const x0 = X + x * w,
        y0 = Y - top * h,
        ww = wd * w,
        hh = ht * h;
      rr(x0, y0, ww, hh, Math.min(ww, hh) * 0.35);
      cx.fillStyle = c;
      cx.fill();
      const g = cx.createLinearGradient(0, y0, 0, y0 + hh);
      g.addColorStop(0, "rgba(255,255,255,.5)");
      g.addColorStop(0.5, "rgba(255,255,255,0)");
      g.addColorStop(1, "rgba(0,0,0,.35)");
      cx.fillStyle = g;
      cx.fill();
      cx.strokeStyle = "rgba(0,0,0,.55)";
      cx.lineWidth = Math.max(1, w * 0.008);
      cx.stroke();
      cx.fillStyle = "rgba(255,255,255,.55)";
      cx.fillRect(x0 + ww * 0.15, y0 + hh * 0.15, ww * 0.3, Math.max(1, hh * 0.12));
      if (c === red && !FRONT && ww > 3 && (glow || NF > 0.25)) {
        cx.save();
        cx.globalCompositeOperation = "lighter";
        const gx = x0 + ww / 2,
          gy = y0 + hh / 2,
          gr = ww * (glow ? 1.6 : 1),
          gg = cx.createRadialGradient(gx, gy, 1, gx, gy, gr);
        gg.addColorStop(0, "rgba(255,50,40," + (glow ? 0.55 : 0.25 * NF) + ")");
        gg.addColorStop(1, "rgba(255,40,30,0)");
        cx.fillStyle = gg;
        cx.fillRect(gx - gr, gy - gr, gr * 2, gr * 2);
        cx.restore();
      }
    };
    if (S[0] < 0.7) {
      f("#222", -0.58, 0.74, 0.1, 0.06);
      f("#222", 0.48, 0.74, 0.1, 0.06);
    }
    if (t === "truck") {
      bdy(col, -0.5, 0.95, 1, 0.78);
      f("rgba(0,0,0,.28)", -0.5, 0.3, 1, 0.13);
      f("rgba(0,0,0,.3)", -0.01, 0.9, 0.02, 0.6);
      f("rgba(0,0,0,.14)", -0.5, 0.7, 1, 0.02);
      f("rgba(0,0,0,.14)", -0.5, 0.5, 1, 0.02);
      f("#ffb300", -0.4, 0.98, 0.1, 0.03);
      f("#ffb300", -0.05, 0.98, 0.1, 0.03);
      f("#ffb300", 0.3, 0.98, 0.1, 0.03);
      f("#c62828", -0.5, 0.17, 0.5, 0.025);
      f("#eee", 0, 0.17, 0.5, 0.025);
    } else if (t === "tanker") {
      cx.fillStyle = col;
      cx.beginPath();
      cx.ellipse(X, Y - h * 0.55, w * 0.5, h * 0.42, 0, 0, 6.3);
      cx.fill();
      const g = cx.createLinearGradient(0, Y - h * 0.97, 0, Y - h * 0.13);
      g.addColorStop(0, "rgba(255,255,255,.3)");
      g.addColorStop(0.5, "rgba(255,255,255,0)");
      g.addColorStop(1, "rgba(0,0,0,.3)");
      cx.fillStyle = g;
      cx.fill();
      cx.strokeStyle = "rgba(0,0,0,.5)";
      cx.lineWidth = Math.max(1, w * 0.012);
      cx.stroke();
      f("#b71c1c", -0.5, 0.3, 1, 0.05);
      f("#555", -0.05, 0.97, 0.1, 0.06);
    } else
      for (const q of S[2]) {
        if (q[0] === "B") bdy(col, q[1], q[2], q[3], q[4], q[5]);
        else if (q[0] === "G") gls(q[1], q[2], q[3], q[4], q[5]);
        else f(CK[q[0]], q[1], q[2], q[3], q[4]);
      }
    if (t === "sedan" || t === "taxi" || t === "police") f("rgba(0,0,0,.3)", -0.46, 0.6, 0.92, 0.012);
    lamp(-0.49, ly, 0.15, 0.08, red, br);
    lamp(0.34, ly, 0.15, 0.08, red, br);
    lamp(-0.49, ly - 0.09, 0.15, 0.05, L ? am : dam);
    lamp(0.34, ly - 0.09, 0.15, 0.05, Rr ? am : dam);
    if (S[0] < 0.9) {
      f("#f5f5f5", -0.13, 0.3, 0.26, 0.07);
      f("rgba(0,0,0,.35)", -0.13, 0.25, 0.26, 0.012);
    }
    if (S[0] < 0.7) {
      cx.fillStyle = "#333";
      cx.beginPath();
      cx.ellipse(X + 0.3 * w, Y - 0.13 * h, 0.03 * w, 0.02 * w + 1, 0, 0, 6.3);
      cx.fill();
    }
    f("#9aa5ab", -0.5, 0.19, 1, 0.05);
    f("rgba(0,0,0,.3)", -0.5, 0.145, 1, 0.012);
    const th = Math.min(0.2 * h, 0.19 * w),
      tw = 0.15 * w;
    for (const wx of [-0.36, 0.36]) {
      rr(X + wx * w - tw / 2, Y - th, tw, th, tw * 0.28);
      cx.fillStyle = "#0e0e0e";
      cx.fill();
      cx.fillStyle = "#3a3a3a";
      cx.fillRect(X + wx * w - tw * 0.32, Y - th + 1, tw * 0.64, th * 0.18);
      cx.fillStyle = "#9aa0a6";
      cx.fillRect(X + wx * w - tw * 0.18, Y - th * 0.62, tw * 0.36, th * 0.36);
    }
    if (t === "police" || t === "ambulance") {
      f(blink ? "#e53935" : "#1e88e5", -0.32, 1.1, 0.28, 0.1);
      f(blink ? "#1e88e5" : "#e53935", 0.04, 1.1, 0.28, 0.1);
    }
    if (DV > 0.02 || DL.length) {
      const n = Math.floor(DV * 9);
      for (let i = 0; i < n; i++) {
        const r1 = hs(i * 7.3 + 3),
          r2 = hs(i * 3.7 + 11),
          r3 = hs(i * 5.1 + 7);
        f(i % 3 ? "rgba(25,18,12,.5)" : "rgba(120,70,40,.55)", -0.46 + r1 * 0.8, 0.25 + r2 * S[0] * 0.5, 0.05 + r3 * 0.14, 0.02 + r3 * 0.05);
      }
      if (DV > 0.35) {
        cx.strokeStyle = "rgba(235,245,255,.75)";
        cx.lineWidth = Math.max(1, w * 0.012);
        cx.beginPath();
        const gx = X + (-0.2 + hs(5) * 0.4) * w,
          gy = Y - h * S[0] * 0.8;
        cx.moveTo(gx, gy);
        cx.lineTo(gx + w * 0.12, gy - h * 0.1);
        cx.moveTo(gx, gy);
        cx.lineTo(gx - w * 0.1, gy - h * 0.07);
        cx.moveTo(gx, gy);
        cx.lineTo(gx + w * 0.05, gy + h * 0.08);
        cx.stroke();
      }
      if (DV > 0.6) {
        f("rgba(40,40,40,.8)", -0.5, 0.5, 0.14, 0.12);
        f("rgba(40,40,40,.8)", 0.36, 0.62, 0.14, 0.1);
      }
      for (const k of DL) {
        if (k === "bumper") {
          f("#0a0a0a", -0.5, 0.19, 1, 0.05);
          f("#444", -0.5, 0.14, 0.35, 0.04);
          f("#444", 0.2, 0.12, 0.3, 0.03);
        } else if (k === "lampL") f("#111", -0.49, ly, 0.15, 0.08);
        else if (k === "lampR") f("#111", 0.34, ly, 0.15, 0.08);
        else if (k === "mirror") f("#0a0a0a", -0.58, 0.72, 0.1, 0.06);
        else if (k === "door") f("rgba(10,10,10,.6)", 0, 0.55, 0.3, 0.3);
      }
    }
    if (PT && t !== "tanker") {
      if (PT === 1) {
        f("rgba(255,255,255,.88)", -0.12, 0.62, 0.08, 0.44);
        f("rgba(255,255,255,.88)", 0.04, 0.62, 0.08, 0.44);
      } else if (PT === 2) {
        f("rgba(0,0,0,.35)", -0.5, 0.4, 1, 0.22);
      } else if (PT === 3) {
        for (let k = 0; k < 10; k++) {
          f(k % 2 ? "#111" : "#fff", -0.5 + k * 0.1, 0.36, 0.1, 0.045);
          f(k % 2 ? "#fff" : "#111", -0.5 + k * 0.1, 0.315, 0.1, 0.045);
        }
      } else if (PT === 4) {
        for (const sd of [-1, 1])
          for (let k = 0; k < 3; k++) {
            const bx = X + sd * 0.5 * w,
              by = Y - (0.28 + k * 0.1) * h;
            cx.fillStyle = k % 2 ? "#ffca28" : "#ff6d00";
            cx.beginPath();
            cx.moveTo(bx, by);
            cx.lineTo(bx - sd * 0.3 * w, by - 0.03 * h);
            cx.lineTo(bx, by - 0.07 * h);
            cx.closePath();
            cx.fill();
          }
      }
    }
    if (PL && S[0] < 0.9 && w > 26) {
      const pw2 = Math.max(34, w * 0.3),
        ph2 = pw2 * 0.24,
        py2 = Y - 0.265 * h;
      cx.fillStyle = "#f5f5f0";
      cx.fillRect(X - pw2 / 2, py2 - ph2 / 2, pw2, ph2);
      cx.strokeStyle = "#222";
      cx.lineWidth = Math.max(1, ph2 * 0.07);
      cx.strokeRect(X - pw2 / 2, py2 - ph2 / 2, pw2, ph2);
      cx.fillStyle = "#0d47a1";
      cx.fillRect(X - pw2 / 2, py2 - ph2 / 2, ph2 * 0.4, ph2);
      cx.fillStyle = "#111";
      cx.font = "900 " + ph2 * 0.68 + 'px AK,"Roboto Condensed",system-ui,sans-serif';
      cx.textAlign = "center";
      cx.textBaseline = "middle";
      cx.fillText(PL, X + ph2 * 0.2, py2 + ph2 * 0.04, pw2 - ph2 * 0.55);
    }
  }
  function cockpit(bob) {
    const nf = NF,
      m = (c) => mix(c, [6, 8, 14], nf * 0.7),
      hc = rgb(vcol),
      sh = shake ? (Math.random() - 0.5) * shake * 5 : 0;
    cx.save();
    cx.translate(sh, bob * 0.4);
    paxBack(m);
    let g = cx.createLinearGradient(0, H * 0.7, 0, H * 0.82);
    g.addColorStop(0, m(hc.map((v) => Math.min(255, v * 1.1 + 20))));
    g.addColorStop(1, m(hc.map((v) => v * 0.55)));
    cx.fillStyle = g;
    cx.beginPath();
    cx.moveTo(W * 0.02, H * 0.82);
    cx.lineTo(W * 0.98, H * 0.82);
    cx.lineTo(W * 0.74, H * 0.71);
    cx.lineTo(W * 0.26, H * 0.71);
    cx.fill();
    g = cx.createLinearGradient(0, H * 0.8, 0, H);
    g.addColorStop(0, m([52, 55, 60]));
    g.addColorStop(1, m([16, 18, 20]));
    cx.fillStyle = g;
    cx.fillRect(-10, H * 0.8, W + 20, H * 0.21);
    cx.fillStyle = m([80, 84, 90]);
    cx.fillRect(-10, H * 0.8, W + 20, 3);
    cx.fillStyle = m([26, 28, 32]);
    cx.beginPath();
    cx.moveTo(-10, 0);
    cx.lineTo(W * 0.1, 0);
    cx.lineTo(W * 0.035, H * 0.82);
    cx.lineTo(-10, H * 0.82);
    cx.fill();
    cx.beginPath();
    cx.moveTo(W + 10, 0);
    cx.lineTo(W * 0.9, 0);
    cx.lineTo(W * 0.965, H * 0.82);
    cx.lineTo(W + 10, H * 0.82);
    cx.fill();
    cx.beginPath();
    cx.moveTo(-10, 0);
    cx.lineTo(W + 10, 0);
    cx.lineTo(W + 10, H * 0.05);
    cx.quadraticCurveTo(W / 2, H * 0.1, -10, H * 0.05);
    cx.fill();
    const mw = W * 0.2,
      mh = H * 0.07,
      mx = W / 2 - mw / 2,
      my = H * 0.085;
    cx.fillStyle = m([20, 24, 28]);
    rr(mx - 4, my - 4, mw + 8, mh + 8, 8);
    cx.fill();
    cx.fillStyle = m([90, 130, 170]);
    cx.fillRect(mx, my, mw, mh * 0.45);
    cx.fillStyle = m([70, 75, 80]);
    cx.fillRect(mx, my + mh * 0.45, mw, mh * 0.55);
    for (const c of cars) {
      const d = pos - c.z;
      if (d > 0 && d < SL * 60) {
        const q = 1 - d / (SL * 60),
          cw = mw * 0.22 * q + 2,
          ox = mx + mw / 2 + (c.x - px) * mw * 0.3 * q;
        cx.save();
        cx.beginPath();
        cx.rect(mx, my, mw, mh);
        cx.clip();
        FRONT = AKM = true;
        dv(ox, my + mh * 0.55 + mh * 0.4 * q, cw * 0.8, c.t, c.col, false, 0);
        FRONT = AKM = false;
        cx.restore();
      }
    }
    paxLegs(m);
    const wx = W * (rhd ? 0.66 : 0.34),
      r = Math.min(W * 0.12, H * 0.1),
      sx = wx,
      sy = H * 0.9,
      kmh = (speed / MS) * 120;
    cx.fillStyle = m([8, 10, 12]);
    cx.beginPath();
    cx.arc(sx, sy, r, 0, 6.3);
    cx.fill();
    cx.strokeStyle = m([150, 160, 170]);
    cx.lineWidth = 2;
    cx.stroke();
    for (let k = 0; k <= 10; k++) {
      const a = -2.35 + k * 0.47;
      cx.strokeStyle = m([200, 200, 200]);
      cx.beginPath();
      cx.moveTo(sx + Math.cos(a) * r * 0.82, sy + Math.sin(a) * r * 0.82);
      cx.lineTo(sx + Math.cos(a) * r * 0.95, sy + Math.sin(a) * r * 0.95);
      cx.stroke();
    }
    const na = -2.35 + Math.min(1, kmh / 200) * 4.7;
    cx.strokeStyle = "#ff5252";
    cx.lineWidth = 3;
    cx.beginPath();
    cx.moveTo(sx, sy);
    cx.lineTo(sx + Math.cos(na) * r * 0.85, sy + Math.sin(na) * r * 0.85);
    cx.stroke();
    cx.fillStyle = "#fff";
    cx.font = "700 " + r * 0.28 + "px system-ui";
    cx.textAlign = "center";
    cx.textBaseline = "middle";
    cx.fillText(Math.round(kmh), sx, sy + r * 0.45);
    cx.fillStyle = m([8, 10, 12]);
    cx.fillRect(sx + r * 1.25, sy - r * 0.5, r * 0.9, r * 0.25);
    cx.fillStyle = fuel < TANK * 0.2 ? "#ff5252" : "#81c784";
    cx.fillRect(sx + r * 1.25, sy - r * 0.5, r * 0.9 * Math.min(1, fuel / TANK), r * 0.25);
    cx.fillStyle = "#fff";
    cx.font = "600 " + r * 0.22 + "px system-ui";
    cx.fillText("⛽", sx + r * 1.1, sy - r * 0.37);
    const R = Math.min(W * 0.26, H * 0.3);
    cx.save();
    cx.translate(wx, H * 1.02);
    cx.rotate(st * 0.9);
    cx.strokeStyle = m([26, 28, 30]);
    cx.lineWidth = R * 0.16;
    cx.beginPath();
    cx.arc(0, 0, R, 0, 6.3);
    cx.stroke();
    cx.lineWidth = R * 0.1;
    cx.beginPath();
    cx.moveTo(-R, 0);
    cx.lineTo(R, 0);
    cx.moveTo(0, 0);
    cx.lineTo(0, R);
    cx.stroke();
    cx.fillStyle = "#e53935";
    cx.fillRect(-4, -R - R * 0.08, 8, R * 0.16);
    cx.restore();
    dashSig(m, sx, sy, r);
    handsFx(wx, H * 1.02, R, m);
    cx.restore();
  }
  function hasCash(i) {
    return hs(i * 3 + 11) > 0.965;
  }
  function cashX(i) {
    return hs(i + 17) * 3.4 - 1.5;
  }
  function cash(X, Y, w) {
    const u = w * 0.07;
    cx.fillStyle = "#2e7d32";
    cx.fillRect(X - u, Y - u * 1.2, u * 2, u * 1.1);
    cx.fillStyle = "#a5d6a7";
    cx.fillRect(X - u * 0.8, Y - u * 1.1, u * 1.6, u * 0.9);
    cx.fillStyle = "#1b5e20";
    cx.font = "800 " + Math.max(5, u * 0.9) + "px system-ui";
    cx.textAlign = "center";
    cx.textBaseline = "middle";
    cx.fillText("₺", X, Y - u * 0.65);
  }
  function person(X, Y, w, g, sd, thumb) {
    const u = w * 0.1,
      s = Math.sin(tt * 6 + sd) * u * 0.1,
      cl = ["#c62828", "#1565c0", "#2e7d32", "#6a1b9a", "#f9a825", "#455a64"][Math.floor(hs(sd) * 6)],
      f = (c, x, top, wd, ht) => {
        cx.fillStyle = c;
        cx.fillRect(X + x, Y - top, wd, ht);
      };
    if (g === "f") {
      cx.fillStyle = cl;
      cx.beginPath();
      cx.moveTo(X - u * 0.35, Y - u * 0.5);
      cx.lineTo(X + u * 0.35, Y - u * 0.5);
      cx.lineTo(X + u * 0.18, Y - u * 1.1);
      cx.lineTo(X - u * 0.18, Y - u * 1.1);
      cx.fill();
      f("#ffcc99", -u * 0.1 + s, u * 0.5, u * 0.08, u * 0.5);
      f("#ffcc99", u * 0.04 - s, u * 0.5, u * 0.08, u * 0.5);
    } else {
      f("#263238", -u * 0.17 + s, u * 0.55, u * 0.14, u * 0.55);
      f("#263238", u * 0.03 - s, u * 0.55, u * 0.14, u * 0.55);
      f(cl, -u * 0.2, u * 1.15, u * 0.4, u * 0.6);
    }
    f("#ffcc99", -u * 0.1, u * 1.55, u * 0.2, u * 0.2);
    f(g === "f" ? "#4e342e" : "#222", -u * 0.12, u * 1.6, u * 0.24, u * 0.1);
    if (thumb) {
      f(cl, u * 0.2, u * 1.9, u * 0.08, u * 0.7);
      f("#ffcc99", u * 0.2, u * 2.05, u * 0.09, u * 0.12);
    }
  }
  function wc(X, Y, w) {
    cx.fillStyle = "#e0e0e0";
    cx.fillRect(X - 0.25 * w, Y - 0.35 * w, 0.5 * w, 0.35 * w);
    cx.fillStyle = "#1565c0";
    cx.fillRect(X - 0.28 * w, Y - 0.4 * w, 0.56 * w, 0.06 * w);
    cx.fillStyle = "#fff";
    cx.font = "800 " + Math.max(6, w * 0.1) + "px system-ui";
    cx.textAlign = "center";
    cx.textBaseline = "middle";
    cx.fillText("WC", X, Y - 0.2 * w);
  }
  function stealFuel() {
    const p = curNP;
    if (!p) return;
    const cur = p.fuel == null ? VT[p.t].tank * (0.3 + hs(p.z) * 0.6) : p.fuel,
      amt = Math.min(TANK - fuel, cur);
    if (amt < 1) return;
    fuel += amt;
    if (p.id[0] === "s") drained.set(p.id, cur - amt);
    else p.fuel = cur - amt;
    toast("⛽ " + Math.round(amt) + " L benzin çaldın");
    if (Math.random() < 0.7) startWanted();
  }

  function takePax() {
    const k = curHK;
    if (k === null || pax) return;
    if (soil) {
      toast("🤢 Araç kirli, yolcu binmez");
      return;
    }
    const g = hs(k) < 0.5 ? "f" : "m",
      km = 20 + Math.floor(hs(k + 4) * 60);
    pax = { sd: k, g, fare: 60 + Math.floor(hs(k + 5) * 200), until: pos + km * UPK, thief: hs(k + 6) < 0.15 };
    hgone.add(k);
    ST.pax++;
    toast("🧍 " + (g === "f" ? "Kadın" : "Erkek") + " yolcu bindi · " + km + " km sonra inecek");
  }
  function wcGo() {
    if (!foot) return;
    const si = mod(Math.floor(pos / SL), STN);
    if (si >= ZS && px > 1.3) {
      if (money < 10) {
        toast("Para yetersiz");
        return;
      }
      money -= 10;
      bladder = 0;
      toast("🚻 Rahatladın (−10 ₺)");
    } else if (Math.abs(px) > 1.5) {
      bladder = 0;
      toast("🌳 Rahatladın");
    } else toast("Tuvalet için istasyondaki WC ya da yol kenarına git");
  }
  const lvl = (t, k) => (own[t] ? own[t].u[k] : 0);
  function vms() {
    return (nitro > 0 ? 1.3 : 1) * VT[vt].ms * (1 + 0.08 * lvl(vt, 0)) * (1 - dmg / 250) * (flat ? 0.5 : 1) * cargoK() * rzk;
  }
  function vcons() {
    return VT[vt].cons * (1 - 0.07 * lvl(vt, 2));
  }
  function vtank(t) {
    return Math.round(VT[t].tank * (1 + 0.15 * lvl(t, 1)));
  }
  function fmt(x) {
    return Math.floor(x / 60) + ":" + String(Math.floor(x % 60)).padStart(2, "0");
  }
  const PRICE = {
    emektar: 6000,
    tosba: 6000,
    canavar: 25000,
    sedan: 15000,
    hatch: 12000,
    taxi: 18000,
    police: 60000,
    sport: 45000,
    pickup: 25000,
    van: 30000,
    minibus: 40000,
    ambulance: 50000,
    bus: 90000,
    garbage: 70000,
    truck: 0,
    tanker: 100000,
  };
  function upCost(t, k) {
    return Math.round(3000 * (lvl(t, k) + 1) * { 1: 1.5, 2: 1, 3: 0.8 }[VT[t].cls]);
  }
  const MT = [
    { k: "km", g: [30, 60, 120], t: (n) => "Toplam " + n + " km sür", r: (n) => n * 30 },
    { k: "deliv", g: [1, 2, 3], t: (n) => n + " şehre ulaş", r: (n) => n * 1500 },
    { k: "pax", g: [1, 2], t: (n) => n + " otostopçu al", r: (n) => n * 800 },
    { k: "cash", g: [300, 600], t: (n) => "Yolda " + n + " ₺ para topla", r: (n) => n * 2 },
    { k: "escape", g: [1], t: () => "Polisten kaç", r: () => 3000 },
    { k: "tolls", g: [2, 3], t: (n) => n + " HGS geçişi yap", r: (n) => n * 400 },
    { k: "rest", g: [1], t: () => "Molada dinlen", r: () => 600 },
  ];
  function newMission() {
    const m = pick(MT),
      g = pick(m.g);
    miss.push({ k: m.k, g, b: ST[m.k] || 0, t: m.t(g), r: m.r(g) });
  }
  const AC = [
    { id: "a1", t: "İlk şehre varış", f: () => ST.deliv >= 1 },
    { id: "a2", t: "100 km yol", f: () => ST.km >= 100 },
    { id: "a3", t: "1000 km yol", f: () => ST.km >= 1000 },
    { id: "a4", t: "Polisten kaçtın", f: () => ST.escape >= 1 },
    { id: "a5", t: "5 otostopçu al", f: () => ST.pax >= 5 },
    { id: "a6", t: "10.000 ₺ biriktir", f: () => money >= 10000 },
    { id: "a7", t: "150 km/h hıza ulaş", f: () => ST.topSpeed >= 150 },
    { id: "a8", t: "Emektar'a 3 parça tak", f: () => Object.keys(X2.modB || {}).length >= 3 },
    { id: "a9", t: "Vapurla denizi geç", f: () => ST.ferry >= 1 },
    { id: "a10", t: "5 şehre varış", f: () => ST.deliv >= 5 },
  ];
  function chk() {
    for (let k = miss.length - 1; k >= 0; k--) {
      const m = miss[k];
      if (ST[m.k] - m.b >= m.g) {
        money += m.r;
        toast("🎯 Görev tamam: " + m.t + " +" + m.r + " ₺");
        miss.splice(k, 1);
        newMission();
        save();
      }
    }
    for (const a of AC)
      if (!ach.includes(a.id) && a.f()) {
        ach.push(a.id);
        toast("🏆 Başarım: " + a.t);
        save();
      }
  }
  function selectVeh(t) {
    if (curOwn && own[vt]) {
      own[vt].dm = dmg;
      own[vt].lost = lost.slice();
      own[vt].cg = cargo;
      own[vt].tr = TRL;
      own[vt].sl = soil;
    }
    vt = t;
    vcol = own[t].c;
    dmg = own[t].dm || 0;
    lost = (own[t].lost || []).slice();
    cargo = own[t].cg || null;
    TRL = !!own[t].tr;
    soil = !!own[t].sl;
    flat = false;
    curOwn = true;
    engOn = false;
    crankT = 0;
    TANK = vtank(t);
    fuel = TANK;
    speed = 0;
    foot = false;
    toast("🚗 " + VT[t].name + " seçildi");
  }
  function gpRender() {
    let h =
      '<div class="tabs"><button data-a="back">← Geri</button><button data-a="tab" data-t="g"' +
      (gpTab === "g" ? ' class="on"' : "") +
      '>🏪 Garaj</button><button data-a="tab" data-t="m"' +
      (gpTab === "m" ? ' class="on"' : "") +
      ">🎯 Görevler</button></div><b>" +
      (gpTab === "g" ? "🏪 Garaj ve mağaza" : "🎯 Görevler ve başarımlar") +
      '</b><div style="margin:6px 0">💰 ' +
      Math.round(money) +
      " ₺</div>";
    if (gpTab === "g") {
      for (const t in VT) {
        const o = own[t];
        h +=
          '<div class="rw"><span>' +
          VT[t].name +
          (o ? " ✓" : "") +
          "</span>" +
          (o
            ? vt === t
              ? "<button disabled>Seçili</button>"
              : '<button data-a="sel" data-t="' + t + '">Seç</button>'
            : '<button data-a="buy" data-t="' + t + '"' + (money < PRICE[t] ? " disabled" : "") + ">" + PRICE[t] + " ₺</button>") +
          "</div>";
      }
      if (own[vt]) {
        h += '<div style="margin-top:8px"><b>' + VT[vt].name + " yükseltmeleri</b></div>";
        ["Motor (hız +%8)", "Depo (+%15)", "Verim (−%7 yakıt)"].forEach((n, k) => {
          const lv = lvl(vt, k);
          h +=
            '<div class="rw"><span>' +
            n +
            " · Sv " +
            lv +
            "/5</span>" +
            (lv >= 5
              ? "<button disabled>MAX</button>"
              : '<button data-a="up" data-k="' + k + '"' + (money < upCost(vt, k) ? " disabled" : "") + ">" + upCost(vt, k) + " ₺</button>") +
            "</div>";
        });
      }
    } else {
      h += "<b>🎯 Görevler</b>";
      miss.forEach((m) => {
        const pg = Math.max(0, Math.min(m.g, Math.floor(ST[m.k] - m.b)));
        h += '<div class="rw"><span>' + m.t + "</span><span>" + pg + "/" + m.g + " · +" + m.r + " ₺</span></div>";
      });
      h += x4Missions();
      h += '<div style="margin-top:8px"><b>🏆 Başarımlar</b></div>';
      AC.forEach((a) => {
        h += '<div class="rw"><span>' + (ach.includes(a.id) ? "✅ " : "⬜ ") + a.t + "</span></div>";
      });
      h +=
        lbHtml() +
        '<div style="margin-top:8px"><b>📊 Rekorlar (bu cihazda)</b></div><div class="rw"><span>Toplam yol</span><span>' +
        Math.round(ST.km) +
        ' km</span></div><div class="rw"><span>En yüksek hız</span><span>' +
        Math.round(ST.topSpeed) +
        ' km/h</span></div><div class="rw"><span>Vardığın şehir</span><span>' +
        ST.deliv +
        '</span></div><div class="rw"><span>Polisten kaçış</span><span>' +
        ST.escape +
        '</span></div><div class="rw"><span>Radar cezası</span><span>' +
        ST.fines +
        '</span></div><div class="rw"><span>Solladığın araç</span><span>' +
        (ST.over || 0) +
        '</span></div><div class="rw"><span>Gezdiğin şehir</span><span>' +
        cities.size +
        "</span></div>";
    }
    $("#tg-gp").innerHTML = h;
    trTree($("#tg-gp"));
  }
  function hornBurst() {
    horn(1);
    setTimeout(() => horn(0), 600);
  }
  function connectLive() {
    const u = $("#tg-lv2").value.trim();
    if (ws) {
      try {
        ws.close();
      } catch (e) {}
      ws = null;
    }
    if (!u) return;
    try {
      ws = new WebSocket(u);
      ws.onopen = () => toast("📡 Canlı yayın bağlandı");
      ws.onmessage = (e) => {
        try {
          liveEv(JSON.parse(e.data));
        } catch (x) {}
      };
      ws.onclose = () => {
        ws = null;
      };
    } catch (e) {
      toast("Canlı yayına bağlanılamadı");
    }
  }
  function liveEv(d) {
    const t = d.type || d.event,
      u = d.user || d.nickname || "izleyici",
      tx = String(d.text || d.comment || "").toLowerCase();
    liveExtra(t, u, d);
    if (t === "gift") {
      const v = +d.value || +d.diamonds || 50;
      money += v;
      toast("🎁 " + u + " hediye: +" + v + " ₺");
    } else if (t === "like") {
      money += 10;
      toast("❤ " + u + " +10 ₺");
    } else if (t === "follow") {
      money += 100;
      toast("➕ " + u + " takip etti +100 ₺");
    } else if (t === "chat" || t === "comment") {
      if (tx.includes("nitro")) {
        nitro = 6;
        toast("🔥 " + u + " nitro verdi!");
      } else if (tx.includes("gece")) hr = 22;
      else if (tx.includes("gunduz") || tx.includes("gündüz")) hr = 12;
      else if (tx.includes("korna")) hornBurst();
      else if (tx.includes("polis")) startWanted();
      else if (tx.includes("yagmur") || tx.includes("yağmur")) rn = 1;
      else if (tx.includes("sis")) fg = 1;
      else if (tx.includes("kar")) sn = 1;
      else if (tx.includes("para")) {
        money += 25;
        toast("💬 " + u + ": +25 ₺");
      } else toast("💬 " + u + ": " + tx.slice(0, 30));
    }
  }
  window.tirEvent = liveEv;
  function radar(X, Y, w) {
    cx.fillStyle = "#777";
    cx.fillRect(X - 0.01 * w, Y - 0.6 * w, 0.02 * w, 0.6 * w);
    cx.fillStyle = "#37474f";
    cx.fillRect(X - 0.12 * w, Y - 0.75 * w, 0.24 * w, 0.16 * w);
    cx.fillStyle = "#e53935";
    cx.beginPath();
    cx.arc(X, Y - 0.67 * w, 0.045 * w, 0, 6.3);
    cx.fill();
  }
  function gantry(X, Y, w) {
    cx.strokeStyle = "#546e7a";
    cx.lineWidth = Math.max(2, w * 0.03);
    cx.beginPath();
    cx.moveTo(X - 1.15 * w, Y);
    cx.lineTo(X - 1.15 * w, Y - 0.65 * w);
    cx.lineTo(X + 1.15 * w, Y - 0.65 * w);
    cx.lineTo(X + 1.15 * w, Y);
    cx.stroke();
    cx.fillStyle = "#1565c0";
    cx.fillRect(X - 0.3 * w, Y - 0.75 * w, 0.6 * w, 0.16 * w);
    cx.fillStyle = "#fff";
    cx.font = "800 " + Math.max(6, w * 0.09) + "px system-ui";
    cx.textAlign = "center";
    cx.textBaseline = "middle";
    cx.fillText("HGS", X, Y - 0.67 * w);
  }
  function fog() {
    if (fg < 0.02) return;
    const g = cx.createLinearGradient(0, 0, 0, H * 0.86);
    g.addColorStop(0, "rgba(205,210,220," + fg * 0.35 + ")");
    g.addColorStop(0.5, "rgba(205,210,220," + fg * 0.9 + ")");
    g.addColorStop(0.62, "rgba(205,210,220," + fg * 0.72 + ")");
    g.addColorStop(1, "rgba(205,210,220,0)");
    cx.fillStyle = g;
    cx.fillRect(0, 0, W, H * 0.86);
  }

  function bar(x, y, w, h, p, c) {
    cx.fillStyle = "rgba(255,255,255,.2)";
    cx.fillRect(x, y, w, h);
    cx.fillStyle = c;
    cx.fillRect(x, y, w * Math.max(0, Math.min(1, p)), h);
  }
  function pr(z, y, cxe) {
    const sc = CD / z;
    return { sx: W / 2 - (sc * cxe * W) / 2, sy: H / 2 - (sc * y * H) / 2, sw: (sc * RW * W) / 2, sc };
  }
  const segs = [];
  function render() {
    const fp = camMode === 1 && !foot,
      CHx = fp ? 520 : 1400,
      CBx = fp ? 700 : CHx * CD,
      cz = pos - CBx,
      base = Math.floor(cz / SL),
      fr = cz / SL - base,
      camY = CHx + Y(pos / SL),
      cxe0 = (px + (fp ? (rhd ? 0.18 : -0.18) : 0)) * RW;
    const F = route.fer && !route.fer.done ? route.fer : null,
      fz = F ? F.z / SL : -1e9,
      Bd = route.bd && !route.bd.done ? route.bd : null,
      bz = Bd ? Bd.z / SL : -1e9;
    const hh = G.dataset.s ? 18.3 : hr,
      nf = (1 - Math.cos(((hh - 12) / 24) * 6.2832)) / 2;
    NF = nf;
    if (spin && fp) {
      cx.save();
      cx.translate(W / 2, H / 2);
      cx.rotate(spin.dir * Math.sin((spin.t / spin.d) * 3.1416) * 0.45);
      cx.scale(1.18, 1.18);
      cx.translate(-W / 2, -H / 2);
    }
    let g = cx.createLinearGradient(0, 0, 0, H / 2);
    g.addColorStop(0, mix([70, 150, 230], [8, 14, 40], nf));
    g.addColorStop(1, mix([200, 230, 255], [40, 50, 90], nf));
    cx.fillStyle = g;
    cx.fillRect(0, 0, W, H / 2 + 2);
    skyFx(nf);
    for (let L = 0; L < 2; L++) {
      cx.fillStyle = mix(hzc(L), [10, 20, 30], nf * 0.9);
      cx.beginPath();
      cx.moveTo(0, H / 2);
      for (let x = 0; x <= W; x += 12) cx.lineTo(x, H / 2 - (8 + L * 8) - Math.abs(Math.sin(((x / W) * 3 + skyOff * (L + 1) * 0.3) * 1.7 + L)) * H * 0.09);
      cx.lineTo(W, H / 2);
      cx.fill();
    }
    cx.fillStyle = mix(BC[bio(base + D)] || BC[1], [12, 34, 26], nf * 0.9);
    cx.fillRect(0, H / 2, W, H / 2);
    let x = 0,
      dx = -curve(base) * fr - (foot ? 0 : AKT1.cam * 428),
      maxy = H;
    segs.length = 0;
    for (let n = 0; n < D; n++) {
      const i = base + n,
        c = curve(i),
        a = pr(i * SL - cz, Y(i) - camY, cxe0 - x),
        b = pr((i + 1) * SL - cz, Y(i + 1) - camY, cxe0 - x - dx);
      x += dx;
      dx += c;
      const s = { a, b, i, vis: false, clip: maxy, h: x };
      segs.push(s);
      if (i * SL - cz <= 1 || b.sy >= a.sy || b.sy >= maxy) continue;
      s.vis = true;
      const dk = (i >> 2) & 1;
      const strip = (k1, k2, col) => {
        cx.fillStyle = col;
        cx.beginPath();
        /* 1,2 piksellik taşma kenar eğimini izler, çizgiler basamak yapmaz */
        const e = Math.min(1, 1.2 / (a.sy - b.sy)),
          X1 = a.sx + k1 * a.sw,
          X2k = a.sx + k2 * a.sw;
        cx.moveTo(X1 + (X1 - b.sx - k1 * b.sw) * e, a.sy + 1.2 * Math.min(1, a.sy - b.sy));
        cx.lineTo(X2k + (X2k - b.sx - k2 * b.sw) * e, a.sy + 1.2 * Math.min(1, a.sy - b.sy));
        cx.lineTo(b.sx + k2 * b.sw, b.sy);
        cx.lineTo(b.sx + k1 * b.sw, b.sy);
        cx.fill();
      };
      const bi = bio(i),
        bc = BC[bi];
      cx.fillStyle = mix(dk ? bc.map((v) => v * 0.92) : bc, [12, 34, 26], nf * 0.9);
      cx.fillRect(0, b.sy, W, a.sy - b.sy + 0.6);
      if (bi === 0 && a.sx - a.sw * 2.6 > 0) {
        cx.fillStyle = mix([40, 120, 190], [8, 24, 50], nf * 0.9);
        cx.fillRect(0, b.sy, a.sx - b.sw * 2.6, a.sy - b.sy + 1);
      }
      if (F && F.mand && i > fz + 24) {
        strip(-40, 40, mix([30, 110, 180], [6, 24, 50], nf * 0.9));
        maxy = a.sy;
        continue;
      }
      if (mod(i, STN) >= ZS || (F && i >= fz - 40 && i <= fz + 12)) {
        strip(1.12, 2, "#6a6a6e");
        strip(1.12, 1.16, "#fdd835");
      }
      if (!x5Road(i, dk, strip, nf, a, b)) {
        strip(-1.2, 1.2, dk ? "#8b8577" : "#847e71");
        strip(-1.06, 1.06, "#5c5d61");
        strip(-1, 1, dk ? "#47484d" : "#494a4f");
        strip(-0.97, -0.94, "#fff");
        strip(0.94, 0.97, "#fff");
        strip(-0.035, -0.015, "#f2c200");
        strip(0.015, 0.035, "#f2c200");
        if (dk) {
          strip(0.525, 0.545, "#fff");
          strip(-0.545, -0.525, "#fff");
        }
      }
      maxy = a.sy;
    }
    {
      const a3 = A3();
      if (a3) a3.frame(play && !G.dataset.s ? 1 : 3, NF > 0.5);
    }
    akRoad(fp);
    const bk = {};
    for (const c of cars.concat(opp, parkedList(base))) {
      const n = Math.floor(c.z / SL) - base;
      if (n >= 3 && n < D) (bk[n] = bk[n] || []).push(c);
    }
    for (let n = D - 1; n > 0; n--) {
      const s = segs[n];
      if (!s.vis) continue;
      const i = s.i,
        a = s.a,
        b = s.b,
        w = a.sw,
        Yg = a.sy,
        si = mod(i, STN);
      if (w > 6)
        clipped(s.clip, () => {
          if (i % 5 === 0)
            for (const sd of [-1, 1]) {
              if (sd > 0 && akNear(i)) continue;
              const h = hs(i * 2 + sd * 0.5);
              if (h > 0.62) continue;
              const X = a.sx + sd * (1.4 + hs(i + sd) * 1.3) * w;
              if (h < 0.2) {
                houseA(X, Yg, w, i, sd, nf);
              } else ((AKT = i * 3 + sd), tree(X, Yg, w, bio(i)));
            }
          if (w > 8) {
            const cz2 = hs(Math.floor(i / 400) + 31) > 0.5;
            if (hasCash(i) && !got.has(i)) cash(a.sx + cashX(i) * w, Yg, w);
            {
              const hz = hazAt(i);
              if (hz) drawHaz(a.sx + hz.x * w, Yg, w, hz.k);
            }
            x3Seg(i, a, Yg, w);
            if (cz2 && i % 7 === 2)
              person(a.sx + (hs(i + 1) < 0.5 ? -1 : 1) * (1.22 + hs(i + 2) * 0.3) * w + Math.sin(tt * 0.8 + i) * w * 0.05, Yg, w, hs(i + 8) < 0.5 ? "f" : "m", i, false);
            if (mod(i, 1200) === 60 && !hgone.has(i)) person(a.sx + 1.25 * w, Yg, w, hs(i) < 0.5 ? "f" : "m", i, true);
            if (si === ZS + 22) wc(a.sx + 1.9 * w, Yg, w);
            if (mod(i, 600) === 400) radar(a.sx + 1.2 * w, Yg, w);
            if (mod(i, 900) === 500) gantry(a.sx, Yg, w);
            if (i % 10 === 0) {
              const X = a.sx - 1.35 * w;
              cx.fillStyle = "#4e342e";
              cx.fillRect(X - 0.01 * w, Yg - 0.9 * w, 0.02 * w, 0.9 * w);
              cx.fillRect(X - 0.07 * w, Yg - 0.88 * w, 0.14 * w, 0.015 * w);
              const q = segs[n + 10];
              if (q && q.vis) {
                cx.strokeStyle = "rgba(20,20,20,.55)";
                cx.lineWidth = 1;
                cx.beginPath();
                cx.moveTo(X, Yg - 0.88 * w);
                cx.lineTo(q.a.sx - 1.35 * q.a.sw, q.a.sy - 0.88 * q.a.sw);
                cx.stroke();
              }
            }
            if (cz2 && i % 6 === 3) {
              const X = a.sx + 1.3 * w;
              cx.fillStyle = "#777";
              cx.fillRect(X - 0.008 * w, Yg - 0.55 * w, 0.016 * w, 0.55 * w);
              cx.fillRect(X - 0.09 * w, Yg - 0.56 * w, 0.1 * w, 0.012 * w);
              if (NF > 0.3) {
                const gr = cx.createRadialGradient(X - 0.08 * w, Yg - 0.55 * w, 1, X - 0.08 * w, Yg - 0.55 * w, w * 0.3);
                gr.addColorStop(0, "rgba(255,244,214," + NF * 0.85 + ")");
                gr.addColorStop(0.07, "rgba(255,226,150," + NF * 0.32 + ")");
                gr.addColorStop(0.4, "rgba(255,226,150," + NF * 0.07 + ")");
                gr.addColorStop(1, "rgba(255,230,150,0)");
                cx.fillStyle = gr;
                cx.fillRect(X - 0.38 * w, Yg - 0.85 * w, 0.6 * w, 0.6 * w);
              }
            }
            if (mod(i, 420) === 180) {
              const X = a.sx + 1.25 * w;
              cx.fillStyle = "#888";
              cx.fillRect(X - 0.01 * w, Yg - 0.4 * w, 0.02 * w, 0.4 * w);
              cx.fillStyle = "#fff";
              cx.beginPath();
              cx.arc(X, Yg - 0.5 * w, 0.1 * w, 0, 6.3);
              cx.fill();
              cx.strokeStyle = "#d32f2f";
              cx.lineWidth = Math.max(1, w * 0.025);
              cx.stroke();
              cx.fillStyle = "#111";
              cx.font = "800 " + Math.max(6, w * 0.09) + "px system-ui";
              cx.textAlign = "center";
              cx.textBaseline = "middle";
              cx.fillText(["50", "70", "90", "110"][Math.floor(hs(i) * 4)], X, Yg - 0.5 * w);
            }
            if (mod(i, 520) === 60) {
              const X = a.sx + (hs(i) < 0.5 ? -1 : 1) * 2.2 * w;
              cx.fillStyle = "#555";
              cx.fillRect(X - 0.02 * w, Yg - 0.7 * w, 0.04 * w, 0.7 * w);
              cx.fillStyle = ["#1565c0", "#c62828", "#2e7d32"][Math.floor(hs(i + 3) * 3)];
              cx.fillRect(X - 0.4 * w, Yg - 1.1 * w, 0.8 * w, 0.4 * w);
              cx.fillStyle = "#fff";
              cx.font = "800 " + Math.max(6, w * 0.1) + "px system-ui";
              cx.textAlign = "center";
              cx.textBaseline = "middle";
              cx.fillText(["EMLAK", "OTEL", "LOKANTA", "MARKET", "TAMİRCİ"][Math.floor(hs(i + 5) * 5)], X, Yg - 0.9 * w);
            }
            if (mod(i, 700) === 260 && !akNear(i)) mosque(a.sx + (hs(i) < 0.5 ? -1 : 1) * 2.4 * w, Yg, w);
            if (cz2 && mod(i, 12) === 6 && !akNear(i)) apt(a.sx + (hs(i + 5) < 0.5 ? -1 : 1) * (1.7 + hs(i + 2) * 0.5) * w, Yg, w, i);
            if (mod(i, 600) === 300) tower(a.sx - 1.9 * w, Yg, w);
            if (mod(i, 250) === 110) flag(a.sx + 1.25 * w, Yg, w);
            if (i % 8 === 0 && si < ZS - 10) for (const sd of [-1, 1]) post(a.sx + sd * 1.17 * w, Yg, w);
            if (hs(Math.floor(i / 40) + 5) > 0.78 && si < ZS - 100)
              for (const sd of [-1, 1]) {
                cx.strokeStyle = "#aeb7bd";
                cx.lineWidth = Math.max(1, w * 0.018);
                cx.beginPath();
                cx.moveTo(a.sx + sd * 1.22 * a.sw, a.sy - a.sw * 0.07);
                cx.lineTo(b.sx + sd * 1.22 * b.sw, b.sy - b.sw * 0.07);
                cx.stroke();
              }
          }
          const sign = (txt, col, ox) => {
            const X = a.sx + ox * w;
            txt = txt.replace(/^[^\p{L}\d]+/u, "");
            akPosts(X, Yg - w * 0.74, Yg, w * 0.86, w);
            akPanel(X, Yg - w * 0.8, w * 0.86, w * 0.3, col, w);
            cx.fillStyle = "#fff";
            cx.font = "700 " + Math.max(6, w * 0.15) + "px AK,system-ui,sans-serif";
            cx.textAlign = "center";
            cx.textBaseline = "middle";
            cx.fillText(txt, X, Yg - w * 0.645, w * 0.76);
          };
          if (si === ZS - 400) sign("Akaryakıt 4 km", "#0b4ea2", 1.3);
          if (si === ZS - 50) sign("Akaryakıt 500 m", "#0b4ea2", 1.3);
          if (mod(i, 600) === 150) sign("Radarla hız kontrolü", "#0b4ea2", 1.3);
          if (mod(i, 900) === 260) sign("HGS 1 km", "#0b4ea2", 1.3);
          if (F) {
            if (i === fz - 250) sign("Feribot iskelesi 2 km", "#0b4ea2", 1.3);
            if (i === fz - 60) sign(F.port, "#0b4ea2", 1.3);
            if (i === fz - 20) dock(a.sx + 1.65 * w, Yg, w);
            if (F.mand && i === fz + 22) barrier(a.sx, Yg, w);
          }
          if (Bd) {
            if (i === bz - 250) sign("Sınır kapısı 2 km", "#0b4ea2", 1.3);
            if (i === bz - 20) booth(a.sx + 1.3 * w, Yg, w);
            if (i === bz + 8) barrier(a.sx, Yg, w);
          }
          if (si === ZS + 10) {
            const X = a.sx + 1.55 * w;
            cx.fillStyle = "#bbb";
            cx.fillRect(X - w * 0.4, Yg - w * 0.45, w * 0.03, w * 0.45);
            cx.fillRect(X + w * 0.37, Yg - w * 0.45, w * 0.03, w * 0.45);
            cx.fillStyle = "#e53935";
            cx.fillRect(X - w * 0.45, Yg - w * 0.55, w * 0.9, w * 0.1);
            cx.fillStyle = "#fff";
            cx.font = "800 " + Math.max(6, w * 0.07) + "px system-ui";
            cx.textAlign = "center";
            cx.textBaseline = "middle";
            cx.fillText("BENZİN", X, Yg - w * 0.5);
            cx.fillStyle = "#fdd835";
            cx.fillRect(X - w * 0.2, Yg - w * 0.2, w * 0.1, w * 0.2);
            cx.fillRect(X + w * 0.1, Yg - w * 0.2, w * 0.1, w * 0.2);
          }
        });
      if (bk[n])
        for (const c of bk[n]) {
          const pc = c.z / SL - Math.floor(c.z / SL),
            X = lerp(a.sx, b.sx, pc) + c.x * lerp(a.sw, b.sw, pc),
            Yc = lerp(a.sy, b.sy, pc),
            cw = lerp(a.sw, b.sw, pc) * 0.26;
          clipped(s.clip, () => {
            EMF = c.em && !c.wreck ? 1 : 0;
            AKH = n + 4 < segs.length ? Math.max(-0.5, Math.min(0.5, ((segs[n + 4].h - segs[n].h) / 4) * 0.02 + AKT1.cam * 0.6)) * (c.opp ? -1 : 1) : 0;
            FRONT = !!c.opp;
            DV = c.wreck ? 1 : c.dm ? c.dm / 100 : 0;
            DL = c.wreck ? ["bumper", "lampL", "lampR", "door", "mirror"] : c.lost || [];
            dv(X, Yc, cw, c.t, c.wreck ? "#2b2b2e" : c.col, c.wreck ? false : c.br, c.wreck ? 0 : c.sg || 0);
            DV = 0;
            DL = [];
            if (c.wreck) wreckFx(X, Yc, cw);
            FRONT = false;
            if (!c.opp && lightsOn && NF > 0.1 && !foot && c.z > pos && c.z - pos < SL * 28) beamHit(X, Yc, cw, 1 - (c.z - pos) / (SL * 28));
            if (c.opp && NF > 0.15) lampGlow(X, Yc, cw);
            if (c.door > 0) door(X, Yc, cw, c.t, c.col);
            if (c.tag && cw > 7) tagDraw(X, Yc, cw, c.tag);
          });
        }
    }
    const sp = speed / MS,
      bob = Math.sin(pos / 90) * sp * 2 + (shake ? (Math.random() - 0.5) * shake * 14 : 0);
    const pw = (0.26 * (CD / CBx) * RW * W) / 2;
    if (fp) {
      akPlayerFx(pw, 1);
      akPart(1);
    }
    if (fp) {
      {
        const f0 = fg;
        fg = Math.max(fg, fgZ);
        fog();
        fg = f0;
      }
      snow();
      cockpit(bob);
    }
    else {
      cx.save();
      cx.translate(W / 2, H * cyf() + bob);
      if (foot) walker();
      else {
        cx.save();
        cx.translate(-W / 2, -H * cyf() - bob);
        hl2(pw);
        cx.restore();
        /* tekerler yerde kalır, gövde dışa yatar */
        cx.transform(1, 0, AKT1.roll, 1 + AKT1.pitch, -Math.sin(AKT1.yaw) * pw * 0.5, 0);
        if (spin) {
          const u = spin.t / spin.d,
            e = 1 - Math.pow(1 - u, 2),
            a = spin.dir * e * 6.2832 * spin.k,
            s1 = Math.sin(u * 3.1416);
          cx.translate(spin.dir * s1 * pw * 0.55, -s1 * pw * 0.12);
          cx.rotate(spin.dir * s1 * 0.38);
          cx.scale(Math.max(0.28, Math.abs(Math.cos(a / 2))), 1);
        }
        ((DV = dmg / 100),
          (DL = lost),
          (PT = X2.pt | 0),
          (PL = X2.pl || "34 AK 001"),
          (EMF = X10.mySir && EMT[vt] && !foot ? 1 : 0),
          dv(0, 0, { 1: 0.68, 2: 0.76, 3: 0.8 }[VT[vt].cls] * pw, vt, vcol, keys.dn, hazard ? 2 : sig),
          (DV = 0),
          (DL = []),
          (PT = 0),
          (PL = ""));
      }
      cx.restore();
    }
    if (nitro > 0 && !G.dataset.s) speedLines();
    if (!fp) {
      akPlayerFx(pw, 0);
      akPart(0);
    }
    cx.fillStyle = "rgba(0,10,30," + nf * (lightsOn || G.dataset.s ? 0.42 : 0.62) + ")";
    cx.fillRect(0, 0, W, H);
    headlights(pw);
    emFx();
    wsClip(() => {
      rain();
      wiper();
    });
    if (!fp) {
      const f0 = fg;
      fg = Math.max(fg, fgZ);
      fog();
      fg = f0;
      snow();
    }
    if (fatigue > 85) {
      const g2 = cx.createRadialGradient(W / 2, H / 2, H * 0.2, W / 2, H / 2, H * 0.8);
      g2.addColorStop(0, "rgba(0,0,0,0)");
      g2.addColorStop(1, "rgba(0,0,0," + ((fatigue - 85) / 15) * 0.7 + ")");
      cx.fillStyle = g2;
      cx.fillRect(0, 0, W, H);
    }
    if (flash > 0) {
      cx.fillStyle = "rgba(255,255,255," + Math.min(1, flash * 3) + ")";
      cx.fillRect(0, 0, W, H);
    }
    if (spin && fp) cx.restore();
    fpFx();
    heliDraw();
    soilFx();
    x5Fx();
    mapDraw();
    hud();
  }
  function pick2(i, sd) {
    const p = [
      [200, 190, 170],
      [210, 160, 130],
      [190, 200, 210],
      [220, 210, 150],
    ];
    return p[Math.floor(hs(i + sd * 3) * 4)];
  }
  const SA = { l: 0, t: 0, r: 0, b: 0 },
    saP = document.createElement("div");
  saP.style.cssText =
    "position:absolute;left:0;top:0;width:0;height:0;visibility:hidden;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)";
  G.appendChild(saP);
  function saR() {
    const c = getComputedStyle(saP);
    SA.t = parseFloat(c.paddingTop) || 0;
    SA.r = parseFloat(c.paddingRight) || 0;
    SA.b = parseFloat(c.paddingBottom) || 0;
    SA.l = parseFloat(c.paddingLeft) || 0;
  }
  saR();
  addEventListener("resize", saR);
  addEventListener("orientationchange", () => setTimeout(saR, 300));
  let mus = null,
    qi = 0,
    md = 0;
  function menuMusic(on) {
    if (!au) return;
    if (!on) {
      if (mus) {
        clearInterval(mus.iv);
        try {
          mus.g.gain.setTargetAtTime(0, au.currentTime, 0.4);
        } catch (e) {}
        mus = null;
      }
      return;
    }
    if (mus) return;
    const mg = au.createGain();
    mg.gain.value = 0;
    mg.connect(au.destination);
    const dl = au.createDelay(1);
    dl.delayTime.value = 0.42;
    const fb = au.createGain();
    fb.gain.value = 0.38;
    dl.connect(fb);
    fb.connect(dl);
    const wet = au.createGain();
    wet.gain.value = 0.5;
    dl.connect(wet);
    wet.connect(mg);
    mg.gain.setTargetAtTime(muted ? 0 : 0.5, au.currentTime, 1.2);
    const CH = [
      [57, 60, 64],
      [53, 57, 60],
      [48, 52, 55],
      [55, 59, 62],
    ];
    let k = 0,
      step = 0;
    const note = (m, t, d, ty, v, dest) => {
      const o = au.createOscillator(),
        g = au.createGain();
      o.type = ty;
      o.frequency.value = 440 * Math.pow(2, (m - 69) / 12);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(v, t + Math.min(0.6, d * 0.3));
      g.gain.linearRampToValueAtTime(0, t + d);
      o.connect(g);
      g.connect(dest);
      o.start(t);
      o.stop(t + d + 0.05);
    };
    const tk = () => {
      if (!au) return;
      const t = au.currentTime + 0.05,
        c = CH[k % 4];
      if (step % 8 === 0) {
        c.forEach((m) => note(m - 12, t, 4.4, "triangle", 0.06, mg));
        note(c[0] - 24, t, 4.4, "sine", 0.13, mg);
      }
      const m = c[step % 3] + 12 + (step % 6 > 2 ? 12 : 0);
      note(m, t, 1.3, "sine", 0.07, dl);
      note(m, t, 1.3, "sine", 0.035, mg);
      step++;
      if (step % 8 === 0) k++;
    };
    mus = { g: mg, iv: setInterval(tk, 525) };
    tk();
  }
  function mainInfo() {
    stx($("#tg-go"), ST.km > 1 ? "▶ Yola devam et" : "▶ Sürüşe başla");
    stx(
      $("#tg-mst"),
      ST.km > 1 ? "🏁 Toplam yol: " + Math.round(ST.km) + " km · 💰 " + Math.round(money) + " ₺ · 🗺 " + cities.size + " şehir" : "🌅 Yeni bir yolculuğa hazır mısın?",
    );
  }
  const QS = [
    "Yol bitmez; yeter ki sen durma.",
    "Her kilometrede yeni bir hikâye seni bekliyor.",
    "Gece çökerken farlar yanar, yol sana yoldaş olur.",
    "Bir şehirden ötekine… bir hayalden diğerine.",
  ];
  function setScr(s) {
    s = s || "";
    G.dataset.s = s;
    G.classList.toggle("menu", !!s);
    $("#tg-gp").hidden = s !== "gar";
    if (s === "main") mainInfo();
    if (s === "main" || s === "set" || s === "gar") menuMusic(true);
    else menuMusic(false);
    if (s !== "intro") {
      try {
        $("#tg-iv").pause();
      } catch (e) {}
    }
  }
  function startIntro() {
    if (window.QulvarisIntro) QulvarisIntro.bitince(() => setScr("main"));
    else setScr("main");
  }
  $("#tg-lgT").onclick = () => {
    setLang("tr");
    startIntro();
  };
  $("#tg-lgE").onclick = () => {
    setLang("en");
    startIntro();
  };
  $("#tg-lgT2").onclick = () => setLang("tr");
  $("#tg-lgE2").onclick = () => setLang("en");
  $("#tg-st").onclick = () => setScr("set");
  $("#tg-mback").onclick = () => setScr("main");
  stx($("#tg-mq"), QS[0]);
  setInterval(() => {
    if (G.dataset.s !== "main") return;
    qi = (qi + 1) % QS.length;
    const e = $("#tg-mq");
    e.classList.add("fo");
    setTimeout(() => {
      stx(e, QS[qi]);
      e.classList.remove("fo");
    }, 650);
  }, 5200);
  let spin = null,
    parts = [];
  function startSpin(k) {
    if (foot || fy || spin) return;
    dropPart();
    spin = { t: 0, d: 1.15, dir: Math.random() < 0.5 ? -1 : 1, k: k || 1 };
    shake = 1;
    dmg = Math.min(100, dmg + 8);
    screech();
    for (let i = 0; i < 16; i++)
      parts.push({ x: (Math.random() - 0.5) * 70, y: 0, vx: (Math.random() - 0.5) * 90, vy: -25 - Math.random() * 50, l: 1, s: 9 + Math.random() * 16 });
  }
  function screech() {
    if (!au || muted) return;
    try {
      const n = au.createBufferSource(),
        b = au.createBuffer(1, au.sampleRate, au.sampleRate),
        d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp((-i / d.length) * 2.2);
      n.buffer = b;
      const f = au.createBiquadFilter();
      f.type = "bandpass";
      f.frequency.value = 1900;
      f.Q.value = 4;
      const g = au.createGain();
      g.gain.value = 0.22;
      n.connect(f);
      f.connect(g);
      g.connect(au.destination);
      n.start();
      f.frequency.linearRampToValueAtTime(800, au.currentTime + 0.9);
    } catch (e) {}
  }
  function cyf() {
    return H > W ? 0.79 : 0.985;
  }
  function drawParts(pw) {
    const cy = H * cyf() - pw * 0.21;
    for (const q of parts) {
      cx.fillStyle = "rgba(225,225,225," + Math.max(0, q.l * 0.5) + ")";
      cx.beginPath();
      cx.arc(W / 2 + q.x, cy + q.y, q.s * (2.1 - q.l), 0, 6.2832);
      cx.fill();
    }
  }
  let nitro = 0,
    streamMode = false,
    FRONT = false,
    walkSg = 0,
    lastWarn = 0,
    opp = [];
  const hazHit = new Set();
  let X2 = { day: "", streak: 0, cities: [], lb: {}, sm: 0, gfx: 1 };
  try {
    X2 = Object.assign(X2, JSON.parse(localStorage.getItem("tir2x") || "{}"));
  } catch (e) {}
  const cities = new Set(X2.cities || []),
    lb = X2.lb || {};
  function sx2() {
    X2.cities = [...cities];
    X2.lb = lb;
    try {
      localStorage.setItem("tir2x", JSON.stringify(X2));
    } catch (e) {}
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  }
  function daily() {
    const d = new Date().toISOString().slice(0, 10);
    if (X2.day === d) return;
    const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
    X2.streak = X2.day === y ? X2.streak + 1 : 1;
    X2.day = d;
    const r = 200 + Math.min(7, X2.streak) * 60;
    money += r;
    sx2();
    toast("🎁 Günlük ödül: +" + r + " ₺ (seri: " + X2.streak + " gün)");
  }
  function lbAdd(n, p) {
    n = String(n).slice(0, 16);
    lb[n] = (lb[n] || 0) + p;
    const k = Object.keys(lb);
    if (k.length > 60) {
      k.sort((a, b) => lb[a] - lb[b]);
      for (let i = 0; i < k.length - 40; i++) delete lb[k[i]];
    }
    sx2();
  }
  function lbHtml() {
    const a = Object.entries(lb)
      .sort((x, y) => y[1] - x[1])
      .slice(0, 5);
    if (!a.length) return "";
    return (
      '<div style="margin-top:8px"><b>🥇 İzleyici sıralaması</b></div>' +
      a.map((e, k) => '<div class="rw"><span>' + ["🥇", "🥈", "🥉", "4.", "5."][k] + " " + esc(e[0]) + "</span><span>" + e[1] + "</span></div>").join("")
    );
  }
  function vcar(name) {
    if (!play || foot || fy) return;
    const lane = pick([0.36, 0.72]),
      z = pos + SL * (70 + Math.random() * 30);
    if (cars.some((c) => Math.abs(c.x - lane) < 0.3 && Math.abs(c.z - z) < SL * 20)) return;
    const t = pick(TW),
      v0 = MS * (0.3 + Math.random() * 0.3);
    cars.push({ x: lane, z, v: v0, v0, t, col: SPC[t] || pick(PAL), tag: String(name).slice(0, 14) });
  }
  function liveExtra(t, u, d) {
    if (t === "gift") {
      lbAdd(u, +d.value || +d.diamonds || 50);
      vcar(u);
      nitro = Math.max(nitro, 4);
    } else if (t === "like") lbAdd(u, 1);
    else if (t === "chat" || t === "comment") {
      lbAdd(u, 2);
      vcar(u);
    }
  }
  function tagDraw(X, Y, cw, n) {
    cx.font = "700 " + Math.max(8, cw * 0.5) + "px system-ui,sans-serif";
    const w = cx.measureText(n).width + cw * 0.5,
      h = Math.max(11, cw * 0.66),
      y = Y - cw * 1.7;
    rr(X - w / 2, y - h / 2, w, h, h / 2);
    cx.fillStyle = "rgba(10,20,40,.8)";
    cx.fill();
    cx.strokeStyle = "rgba(255,213,79,.6)";
    cx.lineWidth = 1;
    cx.stroke();
    cx.fillStyle = "#ffd54f";
    cx.textAlign = "center";
    cx.textBaseline = "middle";
    cx.fillText(n, X, y + 1);
  }
  function lampGlow(X, Y, cw) {
    cx.save();
    cx.globalCompositeOperation = "lighter";
    for (const sx of [-1, 1]) {
      const gx = X + sx * cw * 0.36,
        gy = Y - cw * 0.12,
        g = cx.createRadialGradient(gx, gy, 1, gx, gy, cw * 0.75);
      g.addColorStop(0, "rgba(255,250,210," + Math.min(1, NF * 0.9) + ")");
      g.addColorStop(1, "rgba(255,240,180,0)");
      cx.fillStyle = g;
      cx.beginPath();
      cx.arc(gx, gy, cw * 0.75, 0, 6.2832);
      cx.fill();
    }
    cx.restore();
  }
  function oppUpdate(dt) {
    if (fy) return;
    if (opp.filter((c) => c.z > pos).length < Math.round(1 + dens * 7) && Math.random() < dt * 2) {
      const lane = pick([-0.36, -0.72]),
        z = pos + SL * (110 + Math.random() * 60);
      if (!opp.some((c) => Math.abs(c.x - lane) < 0.2 && Math.abs(c.z - z) < SL * 25)) {
        const t = pick(TW);
        opp.push({ x: lane, z, v: MS * (0.3 + Math.random() * 0.35) * (VT[t].cls === 1 ? 0.85 : 1), t, col: SPC[t] || pick(PAL), opp: true });
      }
    }
    for (const c of opp) {
      c.z -= c.v * dt;
      const dz = c.z - pos;
      if (!c.hit && dz > -SL * 0.7 && dz < SL * 0.7 && Math.abs(c.x - px) < 0.24) {
        c.hit = true;
        c.wreck = true;
        c.v = 0;
        if (foot) {
          px = px >= 0 ? 1.4 : -1.4;
          money = Math.max(0, money - 100);
          shake = 0.6;
          toast("🚑 Araç çarptı, kenara savruldun (−100 ₺)");
        } else {
          speed = Math.min(speed, MS * 0.1);
          shake = 1;
          dmg = Math.min(100, dmg + 22);
          money = Math.max(0, money - 300);
          startSpin(1.6);
          toast("💥 Kafa kafaya çarpışma! (−300 ₺)");
        }
      }
    }
    opp = opp.filter((c) => c.z > pos - SL * 30 && !c.hit);
    if (!foot && px < 0.1) {
      const n = opp.find((c) => c.z > pos && c.z - pos < SL * 45 && Math.abs(c.x - px) < 0.4);
      if (n && tt - lastWarn > 2.5) {
        lastWarn = tt;
        toast("⚠ Karşıdan araç geliyor!");
      }
    }
    for (const c of cars) {
      const a = c.z > pos;
      if (c.ov === undefined) c.ov = a;
      else if (c.ov && !a) {
        c.ov = false;
        if (!foot && !c.chase && Math.abs(c.x - px) < 0.9 && speed > c.v + MS * 0.05) {
          ST.over = (ST.over || 0) + 1;
          const b = px < 0.15 ? 30 : 10;
          money += b;
          toast("🏎 Solladın +" + b + " ₺" + (px < 0.15 ? " (karşı şeritten!)" : ""));
        }
      } else if (!c.ov && a) c.ov = true;
    }
  }
  function hazAt(i) {
    if (mod(i, 45) !== 17 || hs(Math.floor(i / 45) + 91) < 0.9) return null;
    return { k: hs(i + 3) < 0.55 ? "pot" : "oil", x: (hs(i) < 0.8 ? 1 : -1) * (0.2 + hs(i + 9) * 0.7) };
  }
  function hazDo(k) {
    if (k === "pot") {
      if (speed > MS * 0.15) {
        shake = 1;
        speed *= 0.75;
        dmg = Math.min(100, dmg + 4);
        if (speed > MS * 0.4 && !flat && Math.random() < 0.35) {
          flat = true;
          toast("🛞 Lastik patladı! Tamire git");
        } else toast("🕳 Çukur! Araç sarsıldı");
      }
    } else if (speed > MS * 0.15) {
      startSpin(1.2);
      speed *= 0.8;
      toast("🛢 Yağ lekesi! Kayıyorsun");
    }
  }
  function drawHaz(X, Y, w, k) {
    const m = (c) => mix(c, [8, 10, 16], NF * 0.7);
    if (k === "pot") {
      cx.fillStyle = m([58, 58, 62]);
      cx.beginPath();
      cx.ellipse(X, Y, w * 0.14, w * 0.036, 0, 0, 6.2832);
      cx.fill();
      cx.fillStyle = m([20, 20, 24]);
      cx.beginPath();
      cx.ellipse(X, Y + w * 0.004, w * 0.105, w * 0.025, 0, 0, 6.2832);
      cx.fill();
      cx.strokeStyle = m([130, 130, 136]);
      cx.lineWidth = Math.max(1, w * 0.006);
      cx.beginPath();
      cx.ellipse(X, Y, w * 0.14, w * 0.036, 0, Math.PI * 1.05, Math.PI * 1.95);
      cx.stroke();
    } else {
      const g = cx.createRadialGradient(X, Y, 1, X, Y, w * 0.2);
      g.addColorStop(0, "rgba(10,8,14,.92)");
      g.addColorStop(0.7, "rgba(22,18,30,.8)");
      g.addColorStop(1, "rgba(22,18,30,0)");
      cx.save();
      cx.translate(X, Y);
      cx.scale(1, 0.2);
      cx.translate(-X, -Y);
      cx.fillStyle = g;
      cx.beginPath();
      cx.arc(X, Y, w * 0.2, 0, 6.2832);
      cx.fill();
      cx.restore();
      cx.fillStyle = "rgba(120,200,255,.25)";
      cx.beginPath();
      cx.ellipse(X - w * 0.04, Y - w * 0.004, w * 0.06, w * 0.01, 0, 0, 6.2832);
      cx.fill();
      cx.fillStyle = "rgba(255,140,200,.2)";
      cx.beginPath();
      cx.ellipse(X + w * 0.05, Y + w * 0.004, w * 0.05, w * 0.008, 0, 0, 6.2832);
      cx.fill();
    }
  }
  function thump() {
    if (!au || muted) return;
    try {
      const n = au.createBufferSource(),
        b = au.createBuffer(1, au.sampleRate * 0.4, au.sampleRate),
        d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp((-i / d.length) * 7);
      n.buffer = b;
      const f = au.createBiquadFilter();
      f.type = "lowpass";
      f.frequency.value = 260;
      const g = au.createGain();
      g.gain.value = 0.5;
      n.connect(f);
      f.connect(g);
      g.connect(au.destination);
      n.start();
    } catch (e) {}
  }
  function msCheck() {
    if (!route) return;
    const pg = Math.min(1, Math.max(0, (pos - route.start) / route.len)),
      left = route.km * (1 - pg);
    if (!route.m1 && pg >= 0.5) {
      route.m1 = 1;
      toast("🌅 Yolun yarısı geride!");
    }
    if (!route.m2 && left <= 10 && left > 0) {
      route.m2 = 1;
      toast("🏁 10 km kaldı: " + route.to);
    }
  }
  function speedLines() {
    cx.save();
    cx.strokeStyle = "rgba(255,200,120,.35)";
    cx.lineWidth = 2;
    for (let k = 0; k < 22; k++) {
      const a = (k / 22) * 6.2832 + tt * 0.3,
        r1 = Math.min(W, H) * (0.35 + ((k * 37) % 10) / 50),
        r2 = r1 + Math.min(W, H) * 0.25;
      cx.beginPath();
      cx.moveTo(W / 2 + Math.cos(a) * r1 * 1.4, H * 0.55 + Math.sin(a) * r1 * 0.8);
      cx.lineTo(W / 2 + Math.cos(a) * r2 * 1.5, H * 0.55 + Math.sin(a) * r2 * 0.9);
      cx.stroke();
    }
    cx.restore();
  }

  function etaTxt(m) {
    return m >= 60 ? Math.floor(m / 60) + " sa " + Math.round(m % 60) + " dk" : Math.max(1, Math.round(m)) + " dk";
  }
  function vemo() {
    const c = VT[vt].cls;
    return vt === "bus"
      ? "🚌"
      : vt === "ambulance"
        ? "🚑"
        : vt === "police"
          ? "🚓"
          : vt === "sport"
            ? "🏎"
            : vt === "pickup" || vt === "van"
              ? "🛻"
              : c === 1
                ? "🚛"
                : "🚗";
  }
  function walker() {
    const u = Math.max(W * 0.05, H * 0.075),
      mv = foot && (keys.up || keys.dn || Math.abs(st) > 0.05 || exitA > 0),
      ph = walkT * 9,
      sw = mv ? Math.sin(ph) : 0,
      bp = mv ? Math.abs(Math.cos(ph)) * u * 0.06 : 0,
      skin = ZCH.skin,
      pants = "#2b3a4a",
      sh = "#17171b";
    cx.fillStyle = "rgba(0,0,0,.28)";
    cx.beginPath();
    cx.ellipse(0, 0, u * 0.42, u * 0.09, 0, 0, 6.2832);
    cx.fill();
    const limb = (x, y, len, w2, ang, col, col2) => {
      cx.save();
      cx.translate(x, y);
      cx.rotate(ang);
      rr(-w2 / 2, 0, w2, len, w2 * 0.45);
      cx.fillStyle = col;
      cx.fill();
      if (col2) {
        cx.fillStyle = col2;
        rr(-w2 / 2 - 1, len * 0.84, w2 + 2, len * 0.16, w2 * 0.3);
        cx.fill();
      }
      cx.restore();
    };
    cx.save();
    cx.translate(0, -bp);
    const hy = -u * 0.62,
      sy = -u * 1.16;
    limb(-u * 0.11, hy, u * 0.62, u * 0.2, sw * 0.55, pants, sh);
    limb(u * 0.11, hy, u * 0.62, u * 0.2, -sw * 0.55, pants, sh);
    limb(-u * 0.32, sy, u * 0.52, u * 0.13, -sw * 0.5, skin);
    rr(-u * 0.29, -u * 1.24, u * 0.58, u * 0.66, u * 0.15);
    const tg = cx.createLinearGradient(-u * 0.29, 0, u * 0.29, 0);
    tg.addColorStop(0, ZCH.shirt);
    tg.addColorStop(1, "rgba(0,0,0,.45)");
    cx.fillStyle = ZCH.shirt;
    cx.fill();
    cx.fillStyle = tg;
    cx.fill();
    cx.fillStyle = "rgba(255,255,255,.22)";
    cx.fillRect(-u * 0.03, -u * 1.22, u * 0.06, u * 0.6);
    if (hitchT > 0) {
      cx.save();
      cx.translate(u * 0.32, sy);
      cx.rotate(Math.PI * 0.93 + Math.sin(tt * 6) * 0.08);
      rr(-u * 0.065, 0, u * 0.13, u * 0.56, u * 0.06);
      cx.fillStyle = skin;
      cx.fill();
      rr(-u * 0.07, u * 0.5, u * 0.14, u * 0.14, u * 0.06);
      cx.fill();
      rr(u * 0.02, u * 0.5, u * 0.05, u * 0.2, u * 0.025);
      cx.fill();
      cx.restore();
    } else limb(u * 0.32, sy, u * 0.52, u * 0.13, sw * 0.5, skin);
    cx.fillStyle = skin;
    cx.fillRect(-u * 0.06, -u * 1.3, u * 0.12, u * 0.08);
    cx.beginPath();
    cx.arc(0, -u * 1.46, u * 0.2, 0, 6.2832);
    cx.fill();
    zHair(u);
    cx.restore();
    if (mv) {
      const sg = Math.sign(Math.sin(ph));
      if (sg !== walkSg) {
        walkSg = sg;
        parts.push({ x: (Math.random() - 0.5) * u * 0.5, y: W * 0.04, vx: (Math.random() - 0.5) * 26, vy: -8 - Math.random() * 12, l: 0.7, s: 3 + Math.random() * 4 });
      }
    }
  }
  function rr(x, y, w, h, r) {
    cx.beginPath();
    cx.moveTo(x + r, y);
    cx.arcTo(x + w, y, x + w, y + h, r);
    cx.arcTo(x + w, y + h, x, y + h, r);
    cx.arcTo(x, y + h, x, y, r);
    cx.arcTo(x, y, x + w, y, r);
    cx.closePath();
  }
  function glass(x, y, w, h, r) {
    rr(x, y, w, h, r);
    const g = cx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, "rgba(18,24,38,.5)");
    g.addColorStop(1, "rgba(10,14,24,.5)");
    cx.fillStyle = g;
    cx.fill();
    cx.strokeStyle = "rgba(255,255,255,.26)";
    cx.lineWidth = 1;
    cx.stroke();
  }
  function ring(X, Y, r, p, col, ic, warn) {
    cx.beginPath();
    cx.arc(X, Y, r, 0, 6.2832);
    const g = cx.createRadialGradient(X, Y - r * 0.4, 1, X, Y, r);
    g.addColorStop(0, "rgba(18,24,38,.55)");
    g.addColorStop(1, "rgba(10,14,24,.55)");
    cx.fillStyle = g;
    cx.fill();
    cx.strokeStyle = "rgba(255,255,255,.24)";
    cx.lineWidth = 1;
    cx.stroke();
    cx.lineCap = "round";
    cx.lineWidth = r * 0.2;
    cx.strokeStyle = "rgba(255,255,255,.14)";
    cx.beginPath();
    cx.arc(X, Y, r * 0.8, 0, 6.2832);
    cx.stroke();
    if (p > 0.01) {
      const fl = warn && Math.floor(tt * 4) % 2;
      cx.strokeStyle = fl ? "#ff5252" : col;
      cx.shadowColor = fl ? "#ff5252" : col;
      cx.shadowBlur = 6;
      cx.beginPath();
      cx.arc(X, Y, r * 0.8, -1.5708, -1.5708 + 6.2832 * Math.min(1, p));
      cx.stroke();
      cx.shadowBlur = 0;
    }
    cx.font = r * 0.78 + "px system-ui,sans-serif";
    cx.textAlign = "center";
    cx.textBaseline = "middle";
    cx.fillStyle = "#fff";
    cx.fillText(ic, X, Y + r * 0.05);
  }
  let rowK = "";
  function placeRow(x, y) {
    const k = Math.round(x) + "," + Math.round(y);
    if (k !== rowK) {
      rowK = k;
      const e = $("#tg-rowb");
      e.style.left = x + "px";
      e.style.top = y + "px";
    }
  }
  function hud() {
    return;
    const S = Math.min(W, H),
      u = Math.max(11, Math.min(S / 28, 15)) * (streamMode ? 1.2 : 1),
      por = H > W,
      p = 8,
      X0 = p + SA.l,
      X1 = W - p - SA.r,
      Y0 = p + SA.t,
      tbw = 4 * 44,
      F = route.fer && !route.fer.done;
    const cy0 = por ? Y0 + 44 : Y0,
      cw = por ? Math.min(X1 - X0, 440) : Math.min(272, X1 - X0 - tbw - 8),
      ch = u * 6.2,
      rs = u * 3.1,
      sy = por ? cy0 + ch + 8 + rs : Y0 + 44 + rs;
    glass(X0, cy0, cw, ch, 14);
    const pg = Math.min(1, Math.max(0, (pos - route.start) / route.len)),
      left = Math.max(0, Math.round(route.km * (1 - pg))),
      eta = (left / Math.max(40, (speed / MS) * 120)) * 60;
    cx.textAlign = "left";
    cx.textBaseline = "middle";
    cx.fillStyle = "rgba(255,255,255,.8)";
    cx.font = "700 " + u * 0.85 + "px system-ui,sans-serif";
    cx.fillText("📍 " + route.from + " → " + route.to + (F ? " 🚢" : "") + " 🏁", X0 + 12, cy0 + u * 0.95, cw - 24);
    cx.fillStyle = "#fff";
    cx.font = "800 " + u * 2.2 + "px system-ui,sans-serif";
    const ns = String(left);
    cx.fillText(ns, X0 + 12, cy0 + u * 2.85);
    const nw = cx.measureText(ns).width;
    cx.font = "700 " + u * 0.95 + "px system-ui,sans-serif";
    cx.fillStyle = "#ffe0b2";
    cx.fillText(" km kaldı", X0 + 12 + nw, cy0 + u * 3.0);
    const kw = cx.measureText(" km kaldı").width;
    if (nw + kw + u * 7 < cw) {
      cx.textAlign = "right";
      cx.fillStyle = "rgba(255,255,255,.85)";
      cx.font = "700 " + u * 0.9 + "px system-ui,sans-serif";
      cx.fillText("⏱ ~" + etaTxt(eta), X0 + cw - 12, cy0 + u * 3.0);
    }
    const bx = X0 + 14,
      bw = cw - 28,
      by = cy0 + u * 4.1,
      bh = u * 0.55;
    rr(bx, by, bw, bh, bh / 2);
    cx.fillStyle = "rgba(255,255,255,.16)";
    cx.fill();
    if (pg > 0.002) {
      const g = cx.createLinearGradient(bx, 0, bx + bw, 0);
      g.addColorStop(0, "#ff9800");
      g.addColorStop(0.6, "#ffd54f");
      g.addColorStop(1, "#66bb6a");
      rr(bx, by, Math.max(bh, bw * pg), bh, bh / 2);
      cx.fillStyle = g;
      cx.shadowColor = "#ffb300";
      cx.shadowBlur = 7;
      cx.fill();
      cx.shadowBlur = 0;
    }
    cx.fillStyle = "rgba(255,255,255,.5)";
    for (const q of [0.25, 0.5, 0.75]) cx.fillRect(bx + bw * q - 0.5, by - 2, 1, bh + 4);
    cx.fillStyle = "#fff";
    cx.beginPath();
    cx.arc(bx, by + bh / 2, bh * 0.8, 0, 6.2832);
    cx.fill();
    cx.beginPath();
    cx.arc(bx + bw, by + bh / 2, bh * 0.8, 0, 6.2832);
    cx.fillStyle = pg > 0.97 ? "#66bb6a" : "#fff";
    cx.fill();
    if (F) {
      const fq = Math.min(1, Math.max(0, (route.fer.z - route.start) / route.len));
      cx.font = u * 0.9 + "px system-ui,sans-serif";
      cx.textAlign = "center";
      cx.fillText("🚢", bx + bw * fq, by - u * 0.5);
    }
    cx.font = u * 1.35 + "px system-ui,sans-serif";
    cx.textAlign = "center";
    cx.fillText(vemo(), bx + bw * pg, by + bh / 2 + 1);
    const msg2 =
      pg < 0.08
        ? "Yolculuk başladı, iyi yolculuklar!"
        : pg < 0.3
          ? "Güzel bir yola çıktın."
          : pg < 0.5
            ? "Yolun yarısına yaklaşıyorsun."
            : pg < 0.75
              ? "Yarıyı geçtin, devam et!"
              : pg < 0.92
                ? "Az kaldı, " + route.to + " görünmeye başladı."
                : "Son kilometreler, " + route.to + " seni bekliyor.";
    cx.textAlign = "left";
    cx.fillStyle = "#ffcc80";
    cx.font = "italic 600 " + u * 0.8 + "px system-ui,sans-serif";
    cx.fillText(msg2, X0 + 12, cy0 + u * 5.55, cw - 24);
    const r0 = u * 1.35,
      ry = por ? sy : cy0 + ch + 8 + r0,
      low = fuel < TANK * 0.2;
    ring(X0 + r0, ry, r0, fuel / TANK, "#81c784", "⛽", low);
    ring(X0 + r0 * 3 + 7, ry, r0, bladder / 100, "#ffd54f", "🚻", bladder > 70);
    ring(X0 + r0 * 5 + 14, ry, r0, fatigue / 100, "#90caf9", "😴", fatigue > 70);
    ring(X0 + r0 * 7 + 21, ry, r0, dmg / 100, "#ff8a65", flat ? "🛞" : "🔧", dmg > 60 || flat);
    const side = !por && X0 + cw + 10 + 290 < X1 - tbw;
    if (side) placeRow(X0 + cw + 10, Y0);
    else placeRow(X0, ry + r0 + 8);
    const sx = X1 - rs,
      kmh = Math.round((speed / MS) * 120),
      kmax = Math.max(140, Math.ceil((120 * vms()) / 20) * 20 + 20),
      f = Math.min(1, kmh / kmax),
      a0 = Math.PI * 0.75,
      a1 = a0 + Math.PI * 1.5;
    cx.beginPath();
    cx.arc(sx, sy, rs, 0, 6.2832);
    const bg = cx.createRadialGradient(sx, sy - rs * 0.4, 1, sx, sy, rs);
    bg.addColorStop(0, "rgba(44,64,96,.9)");
    bg.addColorStop(1, "rgba(6,10,22,.92)");
    cx.fillStyle = bg;
    cx.fill();
    cx.strokeStyle = window.__gk ? window.__gk.r : "rgba(255,255,255,.3)";
    cx.lineWidth = window.__gk ? 3.5 : 1.5;
    cx.stroke();
    cx.lineCap = "round";
    cx.lineWidth = rs * 0.15;
    cx.strokeStyle = "rgba(255,255,255,.14)";
    cx.beginPath();
    cx.arc(sx, sy, rs * 0.8, a0, a1);
    cx.stroke();
    if (f > 0.005) {
      const col = window.__gk ? window.__gk.c : "hsl(" + Math.round(125 - 125 * f) + ",85%,55%)";
      cx.strokeStyle = col;
      cx.shadowColor = col;
      cx.shadowBlur = 8;
      cx.beginPath();
      cx.arc(sx, sy, rs * 0.8, a0, a0 + (a1 - a0) * f);
      cx.stroke();
      cx.shadowBlur = 0;
    }
    if (lim < 170) {
      const la = a0 + (a1 - a0) * Math.min(1, lim / kmax);
      cx.strokeStyle = "#ff5252";
      cx.lineWidth = 2.5;
      cx.lineCap = "butt";
      cx.beginPath();
      cx.moveTo(sx + Math.cos(la) * rs * 0.66, sy + Math.sin(la) * rs * 0.66);
      cx.lineTo(sx + Math.cos(la) * rs * 0.95, sy + Math.sin(la) * rs * 0.95);
      cx.stroke();
    }
    cx.textAlign = "center";
    cx.textBaseline = "middle";
    cx.fillStyle = "#fff";
    cx.font = "800 " + rs * 0.6 + "px system-ui,sans-serif";
    cx.fillText(String(kmh), sx, sy + rs * 0.02);
    cx.font = "700 " + rs * 0.21 + "px system-ui,sans-serif";
    cx.fillStyle = "rgba(255,255,255,.7)";
    cx.fillText("km/h", sx, sy + rs * 0.42);
    if (!foot && (sig || hazard) && blink) {
      cx.fillStyle = "#69f0ae";
      const ay = sy - rs * 0.46,
        aw = rs * 0.17;
      if (hazard || sig < 0) {
        cx.beginPath();
        cx.moveTo(sx - rs * 0.5, ay);
        cx.lineTo(sx - rs * 0.5 + aw, ay - aw);
        cx.lineTo(sx - rs * 0.5 + aw, ay + aw);
        cx.fill();
      }
      if (hazard || sig > 0) {
        cx.beginPath();
        cx.moveTo(sx + rs * 0.5, ay);
        cx.lineTo(sx + rs * 0.5 - aw, ay - aw);
        cx.lineTo(sx + rs * 0.5 - aw, ay + aw);
        cx.fill();
      }
    }
    {
      const lx = sx + rs * 0.7,
        ly = sy + rs * 0.76,
        lr = rs * 0.29;
      cx.beginPath();
      cx.arc(lx, ly, lr, 0, 6.2832);
      cx.fillStyle = "#fff";
      cx.fill();
      cx.lineWidth = lr * 0.22;
      cx.strokeStyle = "#e53935";
      cx.stroke();
      cx.fillStyle = "#111";
      cx.font = "800 " + lr * (lim >= 170 ? 1.2 : 0.92) + "px system-ui,sans-serif";
      cx.fillText(lim >= 170 ? "∞" : String(lim), lx, ly + lr * 0.04);
    }
    let cxr, cy;
    if (por) {
      cxr = X1;
      cy = sy + rs * 1.3;
    } else {
      cxr = sx - rs - 8;
      cy = sy - rs;
    }
    const chip = (txt, col) => {
      if (!por && cy > sy + rs * 0.9) return;
      cx.font = "700 " + u * 0.9 + "px system-ui,sans-serif";
      const w = cx.measureText(txt).width + u * 1.4,
        h = u * 1.9;
      glass(cxr - w, cy, w, h, h / 2);
      cx.fillStyle = col;
      cx.textAlign = "left";
      cx.textBaseline = "middle";
      cx.fillText(txt, cxr - w + u * 0.7, cy + h / 2 + 1);
      cy += h + 5;
    };
    chip("💰 " + Math.round(money) + " ₺", "#ffd54f");
    chip("🕒 " + clkTxt() + " " + wxTxt(), "#fff");
    if (TRL) chip("🔗 Römork", "#b0bec5");
    if (cargo) chip("📦 " + GOODS[cargo.g].n + " ×" + cargo.q, "#ffe082");
    if (camMode !== 1) chip("🏁 " + etaMin() + " dk · ⏱ " + Math.floor(sessT / 60) + " dk", "#b3e5fc");
    if (soil) chip("🤢 Araç kirli", "#c5e1a5");
    if (nitro > 0) chip("🔥 NİTRO " + Math.ceil(nitro) + " sn", "#ff8a65");
    if (pax) chip("🧍 " + Math.max(0, Math.round((pax.until - pos) / UPK)) + " km · +" + pax.fare + " ₺", "#b9f6ca");
    if (route.limit) chip("⏳ " + fmt(Math.max(0, route.limit - route.el)), "#fff");
    const ty = H * (por ? 0.46 : 0.2);
    cx.textAlign = "center";
    cx.textBaseline = "middle";
    if (msg && msg.t > 0) {
      cx.font = "700 " + u * 1.1 + "px system-ui,sans-serif";
      const tw = Math.min(W * 0.92, cx.measureText(msg.s).width + u * 2.4);
      glass(W / 2 - tw / 2, ty, tw, u * 2.3, u * 1.15);
      cx.fillStyle = "#fff";
      cx.fillText(msg.s, W / 2, ty + u * 1.17, tw - u);
    }
    if (wantedT > 0) {
      cx.font = "800 " + u * 1.3 + "px system-ui,sans-serif";
      cx.fillStyle = blink ? "#ff5252" : "#448aff";
      cx.shadowColor = cx.fillStyle;
      cx.shadowBlur = 10;
      cx.fillText("🚨 ARANIYORSUN " + "★".repeat(wl) + "☆".repeat(Math.max(0, 5 - wl)) + " " + Math.ceil(wantedT) + " sn", W / 2, ty + u * 3.8);
      cx.shadowBlur = 0;
    }
    if (foot) {
      cx.font = "700 " + u + "px system-ui,sans-serif";
      cx.fillStyle = "#fff";
      cx.fillText("🚶 Yayasın: park halindeki araca yaklaş, “Bin” düğmesine bas", W / 2, H * (por ? 0.56 : 0.34), W * 0.92);
    }
  }
  function headlights(pw) {
    if (camMode === 1 && !G.dataset.s) hl2(pw);
    return;
    const fp = camMode === 1 && !G.dataset.s,
      k = Math.min(1, NF * 1.35),
      hy = H * 0.5,
      wet = Math.max(rn, fg) * 0.25;
    cx.save();
    cx.globalCompositeOperation = "lighter";
    for (const sx of [-1, 1]) {
      const bx = W / 2 + sx * W * (fp ? 0.2 : 0.07),
        tx = W / 2 + sx * W * 0.012,
        g = cx.createLinearGradient(0, H, 0, hy);
      g.addColorStop(0, "rgba(255,244,205," + 0.5 * k + ")");
      g.addColorStop(0.3, "rgba(255,238,175," + (0.24 * k + wet * 0.2) + ")");
      g.addColorStop(1, "rgba(255,230,160,0)");
      cx.fillStyle = g;
      cx.beginPath();
      cx.moveTo(bx - W * 0.055, H);
      cx.lineTo(bx + W * 0.055, H);
      cx.lineTo(tx + W * 0.022, hy + H * 0.015);
      cx.lineTo(tx - W * 0.022, hy + H * 0.015);
      cx.closePath();
      cx.fill();
    }
    cx.save();
    cx.translate(W / 2, H * 0.7);
    cx.scale(1, 0.34);
    const pr = W * 0.36,
      rg = cx.createRadialGradient(0, 0, 2, 0, 0, pr);
    rg.addColorStop(0, "rgba(255,246,215," + 0.42 * k + ")");
    rg.addColorStop(0.5, "rgba(255,236,170," + 0.16 * k + ")");
    rg.addColorStop(1, "rgba(255,230,160,0)");
    cx.fillStyle = rg;
    cx.beginPath();
    cx.arc(0, 0, pr, 0, 6.2832);
    cx.fill();
    cx.restore();
    const fr = cx.createRadialGradient(W / 2, hy + H * 0.02, 1, W / 2, hy + H * 0.02, W * 0.22);
    fr.addColorStop(0, "rgba(255,240,190," + 0.22 * k + ")");
    fr.addColorStop(1, "rgba(255,240,190,0)");
    cx.fillStyle = fr;
    cx.fillRect(W * 0.2, hy - H * 0.15, W * 0.6, H * 0.35);
    cx.restore();
    if (!fp && pw && NF > 0.15) {
      cx.save();
      cx.globalCompositeOperation = "lighter";
      for (const sx of [-1, 1]) {
        const X = W / 2 + sx * pw * 0.38,
          Y = H * cyf() - pw * 0.17,
          g = cx.createRadialGradient(X, Y, 1, X, Y, pw * 0.2);
        const kb = keys.dn ? 1 : 0.45;
        g.addColorStop(0, "rgba(255,60,50," + 0.7 * kb * NF + ")");
        g.addColorStop(1, "rgba(255,40,30,0)");
        cx.fillStyle = g;
        cx.beginPath();
        cx.arc(X, Y, pw * 0.2, 0, 6.2832);
        cx.fill();
      }
      cx.restore();
    }
  }

  /* ===== blk3: hasar/parça, polis, engeller, tamirhane/market, ses, hava ===== */
  let lost = [],
    curOwn = true,
    bag = [],
    deb = [],
    engOn = false,
    crankT = 0,
    igW = 0,
    wl = 0,
    chaseAge = 0,
    copNear = false,
    DV = 0,
    DL = [],
    wipeM = 0,
    rkHit = new Set(),
    lightn = 0,
    rbOn = false,
    lastRam = -9,
    stopT = 0,
    mkF = false,
    curDeb = null,
    sirO = null,
    wdrops = [],
    wasWp = 0,
    thT = 0;
  const PARTS = { bumper: ["Tampon", "🔩"], lampL: ["Sol far", "💡"], lampR: ["Sağ far", "💡"], mirror: ["Ayna", "🪞"], door: ["Kapı", "🚪"] };
  const MK = [
    { id: "tea", n: "☕ Çay", p: 10, f: 12, b: 3, e: "☕", t: "Çay içtin" },
    { id: "toast", n: "🥪 Tost", p: 25, f: 25, b: 6, e: "🥪", t: "Tost yedin" },
    { id: "drink", n: "🥤 Enerji içeceği", p: 40, f: 45, b: 12, e: "🥤", t: "Enerjin yükseldi" },
    { id: "water", n: "💧 Su", p: 8, f: 5, b: 8, e: "💧", t: "Su içtin" },
  ];
  function dropPart() {
    const have = Object.keys(PARTS).filter((k) => !lost.includes(k));
    if (!have.length) return;
    const k = have[Math.floor(Math.random() * have.length)];
    lost.push(k);
    const z = pos + SL * (1.5 + Math.random() * 3);
    deb.push({ k, z, i: Math.floor(z / SL), x: Math.max(-0.9, Math.min(0.9, px + (Math.random() - 0.5) * 0.6)) });
    toast("🔩 " + PARTS[k][0] + " koptu! Yola düştü");
  }
  /* --- engeller --- */
  function roadAt(q) {
    const b = Math.floor(q / 50),
      m = mod(q, 50);
    if (hs(b + 211) < 0.95 || m < 16 || m > 27) return [];
    const o = [];
    if (m === 16) o.push({ n: 0, k: "sign", x: 1.12, r: 0 });
    if (m >= 20 && m <= 26 && m % 2 === 0) {
      const xs = hs(b + 5) < 0.5 ? [0.54, 0.72, 0.9] : [0.2, 0.36, 0.54];
      xs.forEach((x, k) => o.push({ n: k + 1, k: "cone", x, r: 0.1 }));
    }
    return o;
  }
  function animAt(q) {
    if (mod(q, 90) !== 41 || hs(Math.floor(q / 90) + 303) < 0.92) return null;
    const e = ["🐄", "🐑", "🐕", "🦌", "🐐"][Math.floor(hs(q + 9) * 5)];
    return { n: 5, k: "animal", e, x: Math.sin(tt * 0.5 + q) * 0.55 + 0.2, r: 0.17 };
  }
  function segObj(q) {
    const o = roadAt(q),
      a = animAt(q);
    if (a) o.push(a);
    return o;
  }
  function x3Seg(i, a, Yg, w) {
    x4Seg(i, a, Yg, w);
    if (w < 5) return;
    for (const o of segObj(i)) {
      const X = a.sx + o.x * w,
        hit = rkHit.has(i * 10 + o.n);
      if (akObs && akObs(o, X, Yg, w, hit)) continue;
      if (o.k === "cone") {
        cx.fillStyle = "rgba(0,0,0,.3)";
        cx.beginPath();
        cx.ellipse(X, Yg, w * 0.03, w * 0.008, 0, 0, 6.3);
        cx.fill();
        if (hit) {
          cx.fillStyle = "#ff6d00";
          cx.beginPath();
          cx.ellipse(X + w * 0.03, Yg - w * 0.006, w * 0.04, w * 0.012, 0.2, 0, 6.3);
          cx.fill();
        } else {
          cx.fillStyle = "#ff6d00";
          cx.beginPath();
          cx.moveTo(X - w * 0.025, Yg);
          cx.lineTo(X + w * 0.025, Yg);
          cx.lineTo(X + w * 0.008, Yg - w * 0.07);
          cx.lineTo(X - w * 0.008, Yg - w * 0.07);
          cx.closePath();
          cx.fill();
          cx.fillStyle = "#fff";
          cx.fillRect(X - w * 0.015, Yg - w * 0.04, w * 0.03, w * 0.012);
        }
      } else if (o.k === "sign") {
        cx.fillStyle = "#777";
        cx.fillRect(X - w * 0.01, Yg - w * 0.3, w * 0.02, w * 0.3);
        cx.save();
        cx.translate(X, Yg - w * 0.36);
        cx.rotate(0.785);
        cx.fillStyle = "#ffc107";
        cx.fillRect(-w * 0.07, -w * 0.07, w * 0.14, w * 0.14);
        cx.strokeStyle = "#222";
        cx.lineWidth = Math.max(1, w * 0.01);
        cx.strokeRect(-w * 0.07, -w * 0.07, w * 0.14, w * 0.14);
        cx.restore();
        cx.font = Math.max(8, w * 0.09) + "px system-ui";
        cx.textAlign = "center";
        cx.textBaseline = "middle";
        cx.fillText("🚧", X, Yg - w * 0.36);
      } else {
        cx.fillStyle = "rgba(0,0,0,.3)";
        cx.beginPath();
        cx.ellipse(X, Yg, w * 0.09, w * 0.02, 0, 0, 6.3);
        cx.fill();
        cx.font = Math.max(10, w * 0.22) + "px system-ui";
        cx.textAlign = "center";
        cx.textBaseline = "bottom";
        cx.fillText(hit ? "💫" : o.e, X, Yg + w * 0.01);
      }
    }
    for (const d of deb)
      if (d.i === i) {
        if (akDeb && akDeb(d, a.sx + d.x * w, Yg, w)) continue;
        const X = a.sx + d.x * w,
          pu = 0.5 + 0.5 * Math.sin(tt * 5);
        cx.strokeStyle = "rgba(255,213,79," + (0.4 + pu * 0.5) + ")";
        cx.lineWidth = Math.max(1, w * 0.01);
        cx.beginPath();
        cx.ellipse(X, Yg - w * 0.015, w * 0.06, w * 0.025, 0, 0, 6.3);
        cx.stroke();
        cx.font = Math.max(8, w * 0.1) + "px system-ui";
        cx.textAlign = "center";
        cx.textBaseline = "bottom";
        cx.fillText(PARTS[d.k][1], X, Yg);
      }
  }
  function hitObj(o) {
    if (o.k === "cone") {
      if (speed > MS * 0.08) {
        speed *= 0.92;
        shake = 0.35;
      }
      toast("🚧 Koni devrildi");
    } else if (o.k === "animal") {
      shake = 1;
      speed *= 0.35;
      money = Math.max(0, money - 150);
      if (speed > MS * 0.2) startSpin(1);
      toast("💥 Hayvana çarptın! (−150 ₺)");
    }
  }
  /* --- polis --- */
  function addCops(n) {
    for (let k = 0; k < n; k++)
      cars.push({ x: pick([0.36, 0.72]), z: pos - SL * (30 + k * 14 + Math.random() * 12), v: MS * 0.9, v0: MS * 1.1, t: "police", col: "#eceff1", chase: true });
  }
  function startWanted() {
    if (wantedT > 0) {
      wantedT = Math.max(wantedT, 30);
      return;
    }
    wl = 1;
    chaseAge = 0;
    rbOn = false;
    wantedT = 35;
    addCops(2);
    toast("🚨 Polis peşinde! Kaç!");
  }
  function bust() {
    const f = Math.round(300 * Math.max(1, wl) * DIF.fine);
    money = Math.max(0, money - f);
    wantedT = 0;
    wl = 0;
    chaseAge = 0;
    speed = 0;
    rbClear();
    for (const c of cars)
      if (c.chase) {
        c.chase = false;
        c.v0 = MS * 0.4;
      }
    toast("🚔 Yakalandın! −" + f + " ₺ ceza");
  }
  function rbClear() {
    rbOn = false;
    for (const c of cars)
      if (c.rb) {
        c.rb = false;
        c.v0 = MS * 0.3;
      }
  }
  function ram(c) {
    if (tt - lastRam < 0.9) return;
    lastRam = tt;
    shake = 0.9;
    speed *= 0.82;
    px = Math.max(-0.95, Math.min(0.95, px + (px >= c.x ? 1 : -1) * 0.1));
    toast("💥 Polis çarptı!");
  }
  function heliDraw() {
    if (wl < 4 || wantedT <= 0 || G.dataset.s || foot) return;
    const sx = W / 2 + Math.sin(tt * 0.9) * W * 0.12,
      sy = H * 0.62;
    cx.save();
    cx.globalCompositeOperation = "lighter";
    const g = cx.createRadialGradient(sx, sy, 2, sx, sy, W * 0.22);
    g.addColorStop(0, "rgba(255,255,230,.45)");
    g.addColorStop(1, "rgba(255,255,230,0)");
    cx.fillStyle = g;
    cx.beginPath();
    cx.ellipse(sx, sy, W * 0.22, H * 0.11, 0, 0, 6.3);
    cx.fill();
    cx.restore();
    cx.font = Math.round(H * 0.06) + "px system-ui";
    cx.textAlign = "center";
    cx.textBaseline = "middle";
    cx.fillText("🚁", sx - W * 0.02, H * 0.14 + Math.sin(tt * 3) * 3);
  }
  function fpFx() {
    if (!(camMode === 1 && !foot && !G.dataset.s) || dmg < 30) return;
    cx.save();
    cx.strokeStyle = "rgba(235,245,255,.6)";
    cx.lineWidth = Math.max(1, W * 0.0025);
    const n = Math.floor(dmg / 20);
    for (let k = 0; k < n; k++) {
      const x0 = W * (0.25 + hs(k * 3 + 1) * 0.5),
        y0 = H * (0.12 + hs(k * 5 + 2) * 0.2);
      cx.beginPath();
      cx.moveTo(x0, y0);
      cx.lineTo(x0 + W * 0.06 * (hs(k + 7) - 0.3), y0 + H * 0.09);
      cx.moveTo(x0, y0);
      cx.lineTo(x0 - W * 0.05, y0 + H * 0.05);
      cx.moveTo(x0, y0);
      cx.lineTo(x0 + W * 0.04, y0 - H * 0.05);
      cx.stroke();
    }
    cx.restore();
  }
  function sirenSnd(on) {
    if (!au) return;
    if (on && !sirO && !muted) {
      const o = au.createOscillator(),
        l = au.createOscillator(),
        lg = au.createGain(),
        g = au.createGain();
      o.type = "sawtooth";
      o.frequency.value = 850;
      l.type = "sine";
      l.frequency.value = 0.6;
      lg.gain.value = 260;
      l.connect(lg);
      lg.connect(o.frequency);
      g.gain.value = 0.012;
      o.connect(g);
      g.connect(au.destination);
      o.start();
      l.start();
      sirO = [o, l, g];
    } else if (!on && sirO) {
      try {
        sirO[2].gain.setTargetAtTime(0, au.currentTime, 0.1);
        sirO[0].stop(au.currentTime + 0.5);
        sirO[1].stop(au.currentTime + 0.5);
      } catch (e) {}
      sirO = null;
    }
  }
  /* --- tamirhane + market --- */
  function mkOpen() {
    mkF = true;
    $("#tg-mkp").hidden = false;
    mkR();
  }
  function mkClose() {
    mkF = false;
    $("#tg-mkp").hidden = true;
  }
  function mkR() {
    const p = $("#tg-mkp"),
      bc = Math.round(dmg * 8);
    let h =
      '<div class="mkh"><button data-a="x">← Geri</button><b>🔧 Tamirhane ve market</b><span>💰 ' +
      Math.round(money) +
      ' ₺</span></div><div class="mks">🔧 Tamirhane</div>';
    h +=
      '<div class="rw"><span>Gövde hasarı %' +
      Math.round(dmg) +
      "</span>" +
      (dmg > 3 ? '<button data-a="body"' + (money < bc ? " disabled" : "") + ">Onar " + bc + " ₺</button>" : "<button disabled>Sağlam</button>") +
      "</div>";
    if (flat) h += '<div class="rw"><span>🛞 Patlak lastik</span><button data-a="tire"' + (money < 60 ? " disabled" : "") + ">Değiştir 60 ₺</button></div>";
    for (const k of lost) {
      const have = bag.includes(k);
      h +=
        '<div class="rw"><span>' +
        PARTS[k][1] +
        " " +
        PARTS[k][0] +
        ' eksik</span><button data-a="fit" data-k="' +
        k +
        '"' +
        (!have && money < 90 ? " disabled" : "") +
        ">" +
        (have ? "Çantadan tak" : "Yeni parça 90 ₺") +
        "</button></div>";
    }
    if (soil) h += '<div class="rw"><span>🤢 Araç içi kirli</span><button data-a="clean"' + (money < 120 ? " disabled" : "") + ">🧽 Temizle 120 ₺</button></div>";
    if (bag.length) h += '<div class="rw"><span>🎒 Çanta: ' + bag.map((k) => PARTS[k][0]).join(", ") + "</span></div>";
    if (!lost.length && dmg <= 3 && !flat) h += '<div class="rw"><span>✅ Araç sapasağlam</span></div>';
    h += '<div class="mks">🛒 Market</div>';
    for (const it of MK)
      h += '<div class="rw"><span>' + it.n + '</span><button data-a="buy" data-k="' + it.id + '"' + (money < it.p ? " disabled" : "") + ">" + it.p + " ₺</button></div>";
    h += tradeHtml();
    p.innerHTML = h;
    trTree(p);
  }
  $("#tg-mkp").onclick = (e) => {
    const b = e.target.closest && e.target.closest("button");
    if (!b || b.disabled) return;
    const a = b.dataset.a,
      k = b.dataset.k;
    if (a === "x") {
      mkClose();
      return;
    }
    if (a === "clean") {
      if (money < 120) return;
      money -= 120;
      soil = false;
      toast("🧽 Araç içi temizlendi");
      mkR();
      save();
      return;
    }
    if (a === "trl" || a === "tbuy" || a === "tsell") {
      tradeAct(a, k);
      mkR();
      save();
      return;
    }
    if (a === "body") {
      const c = Math.round(dmg * 8);
      if (money < c) return;
      money -= c;
      dmg = 0;
      ST.rest = ST.rest || 0;
      toast("🔧 Gövde onarıldı");
    } else if (a === "tire") {
      if (money < 60) return;
      money -= 60;
      flat = false;
      toast("🛞 Lastik değişti");
    } else if (a === "fit") {
      const i = bag.indexOf(k);
      if (i >= 0) bag.splice(i, 1);
      else {
        if (money < 90) return;
        money -= 90;
      }
      lost = lost.filter((x) => x !== k);
      toast("🔩 Parça takıldı");
    } else if (a === "buy") {
      const it = MK.find((x) => x.id === k);
      if (!it || money < it.p) return;
      money -= it.p;
      fatigue = Math.max(0, fatigue - it.f);
      bladder = Math.min(100, bladder + it.b);
      toast(it.e + " " + it.t);
    }
    mkR();
    save();
  };
  $("#tg-pp").onclick = () => {
    if (!curDeb) return;
    bag.push(curDeb.k);
    deb = deb.filter((d) => d !== curDeb);
    toast("🎒 " + PARTS[curDeb.k][0] + " çantaya alındı");
    curDeb = null;
  };
  $("#tg-ig").onclick = () => startEngine();
  $("#tg-l").textContent = "‹";
  $("#tg-r").textContent = "›";
  $("#tg-mback2").onclick = () => setScr("main");
  addEventListener("keydown", (e) => {
    if (e.code === "KeyK" && play && !foot) startEngine();
    if (e.code === "Escape") {
      if (mkF) mkClose();
      else if (G.dataset.s === "set" || G.dataset.s === "gar") setScr("main");
    }
  });
  $("#tg-wp").onclick = () => {
    wipeM = (wipeM + 1) % 3;
    stx($("#tg-wp"), ["🌧 Oto", "🌧 Açık", "🌧 Kapalı"][wipeM]);
  };
  /* --- güncelleme --- */
  function x3Update(dt) {
    if (!play) {
      return;
    }
    if (mkF) speed = 0;
    if (crankT > 0) {
      crankT -= dt;
      if (crankT <= 0) {
        engOn = true;
        rpm = 0.95;
      }
    }
    if (!engOn && !foot && !fy && crankT <= 0 && !G.dataset.s) {
      if (keys.up) startEngine();
      else if (auto) {
        igW += dt;
        if (igW > 0.9) startEngine();
      }
    } else igW = 0;
    const wpe = $("#tg-wp"),
      wph = !(rn > 0.1 || wipeM);
    if (wpe.hidden !== wph) wpe.hidden = wph;
    const ig = $("#tg-ig"),
      igh = !(!foot && !fy && !G.dataset.s);
    if (ig.hidden !== igh) ig.hidden = igh;
    copNear = false;
    if (wantedT > 0) {
      chaseAge += dt;
      let touch = false;
      for (const c of cars)
        if (c.chase) {
          const d = pos - c.z;
          if (Math.abs(d) < SL * 45) copNear = true;
          if (d > -SL * 2.5 && d < SL * 2.5 && Math.abs(c.x - px) < 0.5) touch = true;
          let v;
          if (c.z < pos) {
            v = Math.min(Math.max(speed * (1.08 + 0.03 * wl) + MS * 0.03, MS * 0.45), MS * vms() * 1.25);
          } else {
            v = Math.max(MS * 0.2, speed * 0.75);
          }
          c.v0 = v * DIF.pol;
          if (Math.abs(d) < SL * 40) {
            c.ch = null;
            c.x += (Math.max(-0.95, Math.min(0.95, px)) - c.x) * Math.min(1, dt * (c.z < pos ? 1.2 : 2.4));
          }
        }
      if (touch && speed < MS * 0.08 && !foot) {
        stopT += dt;
        if (stopT > 1.2) {
          stopT = 0;
          bust();
        }
      } else stopT = 0;
      if (chaseAge > 22 + 4 * wl && wl < 5) {
        chaseAge = 0;
        wl++;
        addCops(1);
        toast("⭐ Arama seviyesi " + wl);
      }
      if (wl >= 3 && !rbOn) {
        rbOn = true;
        for (const x of [0.36, 0.72]) cars.push({ x, z: pos + SL * 130, v: 0, v0: 0, t: "police", col: "#eceff1", rb: true, br: true });
        toast("🚧 Polis barikat kurdu!");
      }
    } else {
      stopT = 0;
      if (wl) wl = 0;
    }
    for (const c of cars)
      if (c.rb) {
        c.v0 = 0;
        const dz = c.z - pos;
        if (!foot && !fy && dz > -SL * 0.6 && dz < SL * 0.9 && Math.abs(c.x - px) < 0.3) {
          c.rb = false;
          speed = 0;
          shake = 1;
          startSpin(1.5);
          dropPart();
          toast("💥 Barikata çarptın!");
        }
      }
    if (!foot && !fy) {
      const ri = Math.floor(pos / SL);
      for (let q = ri - 1; q <= ri + 1; q++) {
        const dz = q * SL + SL / 2 - pos;
        if (dz < -SL * 0.6 || dz > SL * 0.9) continue;
        for (const o of segObj(q)) {
          const key = q * 10 + o.n;
          if (o.r && !rkHit.has(key) && Math.abs(o.x - px) < o.r) {
            rkHit.add(key);
            hitObj(o);
          }
        }
      }
      if (rkHit.size > 500) rkHit.clear();
    }
    let nd = null;
    if (foot && !fy) {
      for (const d of deb) {
        const dz = d.z - pos;
        if (dz > -SL * 1.2 && dz < SL * 1.5 && Math.abs(d.x - px) < 0.45) {
          nd = d;
          break;
        }
      }
    }
    curDeb = nd;
    const pp = $("#tg-pp"),
      hh = !nd;
    if (pp.hidden !== hh) pp.hidden = hh;
    if (nd) stx(pp, "🔩 " + PARTS[nd.k][0] + " al");
    if (deb.length && deb.some((d) => d.z < pos - SL * 400)) deb = deb.filter((d) => d.z > pos - SL * 400);
    if (!foot && dmg > 60 && Math.random() < dt * (dmg > 85 ? 14 : 6))
      parts.push({ x: (Math.random() - 0.5) * 30, y: -5, vx: (Math.random() - 0.5) * 20, vy: -20 - Math.random() * 20, l: 1, s: 6 + Math.random() * 8 });
    sirenSnd(wantedT > 0 && copNear);
    if (au && wxG) {
      const q = muted || G.dataset.s ? 0 : rn * 0.07 + sn * 0.03;
      wxG.gain.setTargetAtTime(q, au.currentTime, 0.4);
      wxF.type = rn >= sn ? "bandpass" : "lowpass";
      wxF.frequency.value = rn >= sn ? 2600 : 520;
    }
  }
  /* --- ses: motor / marş / korna --- */
  const EP = {
    canavar: { b: 40, r: 150, c0: 180, c1: 1200, g: 0.032, rt: 8, rd: 0.24, cr: 1.4, w: "sawtooth" },
    tosba: { b: 50, r: 120, c0: 200, c1: 900, g: 0.026, rt: 8, rd: 0.2, cr: 1, w: "sawtooth" },
    emektar: { b: 44, r: 118, c0: 190, c1: 900, g: 0.028, rt: 8, rd: 0.2, cr: 1.1, w: "sawtooth" },
    sedan: { b: 52, r: 140, c0: 240, c1: 1200, g: 0.026, rt: 0, rd: 0, cr: 0.8, w: "sawtooth" },
    hatch: { b: 62, r: 150, c0: 260, c1: 1300, g: 0.024, rt: 0, rd: 0, cr: 0.7, w: "sawtooth" },
    taxi: { b: 46, r: 125, c0: 200, c1: 900, g: 0.028, rt: 7, rd: 0.18, cr: 0.9, w: "sawtooth" },
    police: { b: 50, r: 175, c0: 300, c1: 1600, g: 0.03, rt: 0, rd: 0, cr: 0.7, w: "sawtooth" },
    sport: { b: 66, r: 230, c0: 420, c1: 2400, g: 0.034, rt: 0, rd: 0, cr: 0.6, w: "sawtooth" },
    pickup: { b: 42, r: 110, c0: 180, c1: 850, g: 0.032, rt: 11, rd: 0.3, cr: 1.1, w: "sawtooth" },
    van: { b: 40, r: 105, c0: 170, c1: 800, g: 0.032, rt: 10, rd: 0.3, cr: 1.1, w: "sawtooth" },
    minibus: { b: 38, r: 100, c0: 170, c1: 760, g: 0.034, rt: 12, rd: 0.35, cr: 1.2, w: "sawtooth" },
    ambulance: { b: 44, r: 120, c0: 200, c1: 900, g: 0.032, rt: 9, rd: 0.25, cr: 1, w: "sawtooth" },
    bus: { b: 33, r: 80, c0: 140, c1: 640, g: 0.038, rt: 14, rd: 0.45, cr: 1.5, w: "sawtooth" },
    garbage: { b: 31, r: 75, c0: 130, c1: 600, g: 0.04, rt: 15, rd: 0.5, cr: 1.5, w: "sawtooth" },
    truck: { b: 29, r: 72, c0: 120, c1: 580, g: 0.042, rt: 16, rd: 0.55, cr: 1.6, w: "sawtooth" },
    tanker: { b: 28, r: 70, c0: 120, c1: 560, g: 0.042, rt: 16, rd: 0.55, cr: 1.7, w: "sawtooth" },
  };
  const HP = {
    sedan: { f: [440, 554], w: "square", g: 0.045 },
    hatch: { f: [494, 622], w: "square", g: 0.045 },
    taxi: { f: [392, 494], w: "triangle", g: 0.1 },
    police: { s: 1 },
    ambulance: { s: 2 },
    sport: { f: [523, 659, 784], w: "sawtooth", g: 0.04 },
    pickup: { f: [349, 440], w: "square", g: 0.05 },
    van: { f: [370, 466], w: "square", g: 0.05 },
    minibus: { f: [311, 392], w: "sawtooth", g: 0.05 },
    bus: { f: [233, 294, 349], w: "sawtooth", g: 0.08 },
    garbage: { f: [196, 247], w: "sawtooth", g: 0.08 },
    truck: { f: [311, 370, 466], w: "sawtooth", g: 0.09 },
    tanker: { f: [247, 311, 370], w: "sawtooth", g: 0.09 },
  };
  function ep() {
    return EP[vt] || EP.sedan;
  }
  function startEngine() {
    if (engOn || crankT > 0 || foot || !play) return;
    const E = ep();
    crankT = E.cr;
    ignSnd(E);
  }
  function ignSnd(E) {
    if (!au || muted) return;
    try {
      const t = au.currentTime,
        o = au.createOscillator(),
        g = au.createGain(),
        f = au.createBiquadFilter(),
        k = au.createOscillator(),
        kg = au.createGain();
      o.type = "sawtooth";
      f.type = "lowpass";
      f.frequency.value = 420;
      const lo = E.cr > 1.2;
      o.frequency.setValueAtTime(lo ? 22 : 32, t);
      o.frequency.linearRampToValueAtTime(lo ? 44 : 60, t + E.cr);
      o.connect(f);
      f.connect(g);
      g.connect(au.destination);
      const n = Math.round(E.cr * 7);
      g.gain.setValueAtTime(0, t);
      for (let i = 0; i < n; i++) {
        const t0 = t + 0.05 + i * (E.cr / n);
        g.gain.setValueAtTime(0.1, t0);
        g.gain.setValueAtTime(0.03, t0 + (E.cr / n) * 0.55);
      }
      g.gain.setValueAtTime(0, t + E.cr + 0.05);
      o.start(t);
      o.stop(t + E.cr + 0.1);
      k.type = "square";
      k.frequency.value = 1700;
      kg.gain.setValueAtTime(0.05, t);
      kg.gain.setValueAtTime(0, t + 0.03);
      k.connect(kg);
      kg.connect(au.destination);
      k.start(t);
      k.stop(t + 0.05);
    } catch (e) {}
  }
  function horn(m) {
    if (!au) return;
    if (m && !hornO && !muted) {
      const P = HP[vt] || HP.sedan,
        air = m === 2 && !P.s ? 1.3 : 1;
      if (P.s) {
        const o = au.createOscillator(),
          g = au.createGain(),
          l = au.createOscillator(),
          lg = au.createGain();
        o.type = P.s === 1 ? "sawtooth" : "square";
        o.frequency.value = P.s === 1 ? 820 : 700;
        l.type = P.s === 1 ? "sine" : "square";
        l.frequency.value = P.s === 1 ? (m === 2 ? 4 : 0.7) : 1.4;
        lg.gain.value = P.s === 1 ? (m === 2 ? 160 : 280) : 200;
        l.connect(lg);
        lg.connect(o.frequency);
        g.gain.value = 0.06;
        o.connect(g);
        g.connect(au.destination);
        o.start();
        l.start();
        hornO = [
          [o, g],
          [l, lg],
        ];
      } else
        hornO = P.f.map((fr) => {
          const o = au.createOscillator(),
            g = au.createGain();
          o.type = P.w;
          o.frequency.value = fr * (m === 2 ? 0.98 : 1);
          g.gain.value = P.g * air;
          o.connect(g);
          g.connect(au.destination);
          o.start();
          return [o, g];
        });
    } else if (!m && hornO) {
      hornO.forEach((x) => {
        try {
          x[1].gain.setTargetAtTime(0, au.currentTime, 0.03);
          x[0].stop(au.currentTime + 0.2);
        } catch (e) {}
      });
      hornO = null;
    }
  }
  let au,
    osc,
    osc2,
    sub,
    flt,
    gn,
    rat,
    ratG,
    wxG,
    wxF,
    nbuf,
    rpm = 0.1,
    gear = 1;
  function nz() {
    if (nbuf) return nbuf;
    const b = au.createBuffer(1, au.sampleRate * 2, au.sampleRate),
      d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return (nbuf = b);
  }
  function startAudio() {
    if (au) return;
    try {
      au = new (window.AudioContext || window.webkitAudioContext)();
      osc = au.createOscillator();
      osc.type = "sawtooth";
      osc2 = au.createOscillator();
      osc2.type = "square";
      sub = au.createOscillator();
      sub.type = "sine";
      flt = au.createBiquadFilter();
      flt.type = "lowpass";
      flt.frequency.value = 500;
      gn = au.createGain();
      gn.gain.value = 0;
      const g2 = au.createGain(),
        g3 = au.createGain();
      g2.gain.value = 0.35;
      g3.gain.value = 0.8;
      osc.connect(flt);
      osc2.connect(g2);
      g2.connect(flt);
      sub.connect(g3);
      g3.connect(flt);
      flt.connect(gn);
      gn.connect(au.destination);
      rat = au.createOscillator();
      rat.type = "sine";
      rat.frequency.value = 12;
      ratG = au.createGain();
      ratG.gain.value = 0;
      rat.connect(ratG);
      ratG.connect(gn.gain);
      osc.start();
      osc2.start();
      sub.start();
      rat.start();
      const ns = au.createBufferSource();
      ns.buffer = nz();
      ns.loop = true;
      wxF = au.createBiquadFilter();
      wxF.type = "bandpass";
      wxF.frequency.value = 2600;
      wxG = au.createGain();
      wxG.gain.value = 0;
      ns.connect(wxF);
      wxF.connect(wxG);
      wxG.connect(au.destination);
      ns.start();
    } catch (e) {
      au = null;
    }
  }
  function engine(dt) {
    if (!osc) return;
    const E = ep(),
      cr = crankT > 0,
      on = play && !foot && !fy && fuel > 0 && !muted && (engOn || cr),
      sp = speed / (MS * vms()),
      gs = Math.min(5, Math.floor(sp * 5) + 1);
    if (gs !== gear) {
      gear = gs;
      rpm = Math.max(0.1, rpm - 0.35);
    }
    const thr = (keys.up || auto) && speed < MS * vms() && engOn ? 1 : 0,
      tgt = cr ? 0.22 + Math.random() * 0.12 : 0.12 + (sp > 0 ? ((sp * 5) % 1) * 0.8 : 0) + thr * 0.08;
    rpm += (tgt - rpm) * Math.min(1, dt * (cr ? 14 : 6));
    const f = E.b + rpm * E.r + Math.sin(tt * 37) * 2;
    osc.type = E.w;
    osc.frequency.value = f;
    osc2.frequency.value = f * 2.02;
    sub.frequency.value = f * 0.5;
    flt.frequency.value = E.c0 + rpm * (E.c1 - E.c0);
    ratG.gain.value = on && E.rt ? E.g * E.rd : 0;
    rat.frequency.value = E.rt ? E.rt + rpm * 6 : 12;
    gn.gain.value = on ? (cr ? E.g * 0.7 : (E.g + thr * E.g * 0.7 + rpm * E.g * 0.7) * (1 - E.rd * 0.4)) : 0;
  }
  function thunder() {
    if (!au || muted) return;
    try {
      const t = au.currentTime + 0.5,
        s = au.createBufferSource(),
        f = au.createBiquadFilter(),
        g = au.createGain();
      s.buffer = nz();
      f.type = "lowpass";
      f.frequency.value = 220;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.35, t + 0.15);
      g.gain.exponentialRampToValueAtTime(0.001, t + 2.4);
      s.connect(f);
      f.connect(g);
      g.connect(au.destination);
      s.start(t);
      s.stop(t + 2.5);
    } catch (e) {}
  }
  /* --- ışık, silecek, hava --- */
  function beamFx(pw) {
    if (foot || G.dataset.s || !lightsOn || NF < 0.08 || fy) return;
    const k = Math.min(1, NF * 1.3),
      fp = camMode === 1,
      cyy = fp ? H * 0.93 : H * cyf() - pw * 0.8,
      hy = H * 0.5;
    cx.save();
    cx.globalCompositeOperation = "lighter";
    for (const sx of [-1, 1]) {
      const bx = W / 2 + sx * (fp ? W * 0.2 : pw * 0.3),
        g = cx.createLinearGradient(0, cyy, 0, hy);
      g.addColorStop(0, "rgba(255,244,205," + 0.2 * k + ")");
      g.addColorStop(0.5, "rgba(255,240,190," + 0.08 * k + ")");
      g.addColorStop(1, "rgba(255,240,190,0)");
      cx.fillStyle = g;
      cx.beginPath();
      cx.moveTo(bx - pw * 0.04, cyy);
      cx.lineTo(bx + pw * 0.04, cyy);
      cx.lineTo(W / 2 + sx * W * 0.11 + st * W * 0.03, hy);
      cx.lineTo(W / 2 + sx * W * 0.012, hy);
      cx.closePath();
      cx.fill();
    }
    const g2 = cx.createRadialGradient(W / 2, H * 0.7, 2, W / 2, H * 0.7, W * 0.3);
    g2.addColorStop(0, "rgba(255,245,210," + 0.16 * k + ")");
    g2.addColorStop(1, "rgba(255,245,210,0)");
    cx.save();
    cx.translate(0, H * 0.7);
    cx.scale(1, 0.35);
    cx.translate(0, -H * 0.7);
    cx.fillStyle = g2;
    cx.fillRect(0, H * 0.2, W, H * 1.6);
    cx.restore();
    if (rn > 0.15) {
      const g3 = cx.createLinearGradient(0, H * 0.5, 0, H);
      g3.addColorStop(0, "rgba(255,240,200,0)");
      g3.addColorStop(1, "rgba(255,240,200," + 0.2 * rn * k + ")");
      cx.fillStyle = g3;
      cx.fillRect(W / 2 - W * 0.07, H * 0.5, W * 0.14, H * 0.5);
    }
    cx.restore();
  }
  function beamHit(X, Y, w, q) {
    if (AKD) return;
    cx.save();
    cx.globalCompositeOperation = "lighter";
    cx.fillStyle = "rgba(255,240,190," + 0.25 * q * Math.min(1, NF * 1.3) + ")";
    cx.fillRect(X - w * 0.5, Y - w * 0.6, w, w * 0.6);
    cx.restore();
  }
  function wiper() {
    const act = wipeM === 1 || (wipeM === 0 && rn > 0.25);
    if (!act || G.dataset.s || !(camMode === 1 && !foot)) return;
    const s = Math.sin(tt * 3.2),
      a = s * 0.9;
    if ((wasWp <= 0 && s > 0) || (wasWp >= 0 && s < 0)) wdrops.length = 0;
    wasWp = s;
    for (const d of [-1, 1]) {
      cx.save();
      cx.translate(W / 2 + d * W * 0.16, H * 0.99);
      cx.rotate(a);
      cx.strokeStyle = "rgba(12,12,14,.9)";
      cx.lineWidth = Math.max(3, W * 0.006);
      cx.lineCap = "round";
      cx.beginPath();
      cx.moveTo(0, 0);
      cx.lineTo(0, -H * 0.4);
      cx.stroke();
      cx.strokeStyle = "rgba(60,60,66,.9)";
      cx.lineWidth = Math.max(1.5, W * 0.003);
      cx.beginPath();
      cx.moveTo(0, -H * 0.04);
      cx.lineTo(0, -H * 0.38);
      cx.stroke();
      cx.restore();
    }
  }
  function rain() {
    if (rn < 0.02) return;
    cx.fillStyle = "rgba(20,30,50," + rn * 0.3 + ")";
    cx.fillRect(0, 0, W, H);
    const sp = Math.min(1, speed / MS),
      lean = 0.12 + sp * 0.5,
      n = Math.floor(150 * rn);
    cx.strokeStyle = "rgba(205,220,240,.5)";
    cx.lineWidth = 1.2;
    cx.beginPath();
    for (let k = 0; k < n; k++) {
      const ph = ((k * 57.7 + tt * 1100 * (1 + (k % 3) * 0.25)) % (H + 80)) - 40,
        x = ((((k * 97.3 - ph * lean) % (W + 120)) + W + 120) % (W + 120)) - 60;
      cx.moveTo(x, ph);
      cx.lineTo(x - lean * 30, ph + 30 + (k % 4) * 6);
    }
    cx.stroke();
    cx.strokeStyle = "rgba(220,235,255,.4)";
    cx.lineWidth = 1;
    for (let k = 0; k < Math.floor(26 * rn); k++) {
      const ph = (tt * 2.2 + k * 0.37) % 1,
        x = (k * 131.7) % W,
        y = H * 0.62 + ((k * 53.3) % (H * 0.36));
      cx.globalAlpha = 1 - ph;
      cx.beginPath();
      cx.ellipse(x, y, ph * 10 + 1, ph * 3 + 0.5, 0, 0, 6.3);
      cx.stroke();
    }
    cx.globalAlpha = 1;
    if (camMode === 1 && !foot && !G.dataset.s) {
      if (Math.random() < rn * 0.5 && wdrops.length < 70) wdrops.push({ x: Math.random() * W, y: Math.random() * H * 0.75, r: 2 + Math.random() * 4 });
      cx.fillStyle = "rgba(210,230,255,.28)";
      cx.strokeStyle = "rgba(255,255,255,.35)";
      for (const d of wdrops) {
        cx.beginPath();
        cx.ellipse(d.x, d.y, d.r * 0.8, d.r, 0, 0, 6.3);
        cx.fill();
        cx.stroke();
      }
    }
    if (rn > 0.7 && Math.random() < 0.0012) {
      lightn = 1;
      thunder();
    }
    if (lightn > 0) {
      lightn -= 0.05;
      cx.fillStyle = "rgba(220,230,255," + Math.max(0, lightn) * 0.35 + ")";
      cx.fillRect(0, 0, W, H);
    }
  }
  function snow() {
    if (sn < 0.02) return;
    cx.fillStyle = "rgba(235,240,250," + sn * 0.22 + ")";
    cx.fillRect(0, 0, W, H);
    const g = cx.createLinearGradient(0, H * 0.75, 0, H);
    g.addColorStop(0, "rgba(255,255,255,0)");
    g.addColorStop(1, "rgba(255,255,255," + sn * 0.14 + ")");
    cx.fillStyle = g;
    cx.fillRect(0, H * 0.75, W, H * 0.25);
    const sp = Math.min(1, speed / MS),
      n = Math.floor(130 * sn);
    for (let k = 0; k < n; k++) {
      const z = 0.4 + (k % 4) * 0.22,
        x = ((((k * 53.7 + Math.sin(tt * 0.8 + k) * 25 * z) % (W + 30)) + W + 30) % (W + 30)) - 15,
        y = (k * 37.3 + tt * (45 + 60 * z + sp * 80)) % (H + 10);
      cx.fillStyle = "rgba(255,255,255," + (0.45 + 0.4 * z) + ")";
      cx.beginPath();
      cx.arc(x, y, 1 + z * 2.2, 0, 6.3);
      cx.fill();
    }
  }

  /* ===== blk4: kokpit eller, ışık/kavşak, römork-yük, harita, kontrol noktası, meslek, zorluk, sis, boya, haftalık ===== */
  let soil = false,
    PT = 0,
    PL = "",
    cargo = null,
    TRL = false,
    mapOn = false,
    fgZ = 0,
    pIdx = 0,
    prevDmg = 0,
    jobT = 0,
    stopHold = 0,
    wkT = 0,
    hnL = 0,
    hnR = 0,
    DIF = { dm: 1, ft: 1, fine: 1, pol: 1, fu: 1 };
  const DIFS = [
    { dm: 0.6, ft: 0.6, fine: 0.5, pol: 0.85, fu: 0.8 },
    { dm: 1, ft: 1, fine: 1, pol: 1, fu: 1 },
    { dm: 1.5, ft: 1.4, fine: 1.5, pol: 1.15, fu: 1.25 },
  ];
  function setDif(k) {
    k = +k || 0;
    X2.dif = k;
    DIF = DIFS[k] || DIFS[1];
    sx2();
  }
  const GOODS = [
    { id: "un", n: "🌾 Un", b: 60, fr: 0 },
    { id: "nr", n: "🍊 Narenciye", b: 90, fr: 0 },
    { id: "tx", n: "🧵 Tekstil", b: 140, fr: 0 },
    { id: "sr", n: "🏺 Seramik", b: 180, fr: 1 },
    { id: "el", n: "📺 Elektronik", b: 260, fr: 1 },
  ];
  const CAP = { truck: 8, tanker: 8, pickup: 3, van: 4, minibus: 2, bus: 0, garbage: 0, ambulance: 0, police: 0, taxi: 1, sedan: 1, hatch: 1, sport: 1 };
  function capOf() {
    return Math.round((CAP[vt] || 0) * (TRL && VT[vt].cls === 1 ? 2.5 : 1));
  }
  function cargoK() {
    if (!cargo) return 1;
    const c = capOf();
    return 1 - 0.18 * Math.min(1, cargo.q / Math.max(1, c));
  }
  function stId() {
    return Math.floor(pos / (SL * STN));
  }
  function stName(id) {
    return ALL[Math.floor(hs(id + 55) * ALL.length)];
  }
  function gPrice(id, gi) {
    const g = GOODS[gi];
    return Math.max(5, Math.round(g.b * (0.7 + 0.7 * hs(id * 13 + gi * 7 + 3))));
  }
  /* --- kokpit: eller ve kollar --- */
  function handsFx(wx, wy, R, m) {
    const rot = st * 0.9,
      hornD = keys.hn || keys.ah ? 1 : 0,
      sw = Math.sin(tt * 1.3) * 0.02,
      skin = m(hexRgb(ZCH.skin)),
      dk = m(hexRgb(ZCH.skin).map((v) => Math.round(v * 0.85))),
      sleeve = m(hexRgb(ZCH.shirt)),
      cuff = m([205, 210, 218]);
    hnR += (hornD - hnR) * 0.3;
    cx.save();
    cx.lineCap = "round";
    for (const sd of [-1, 1]) {
      let a = rot + sd * (0.95 + sw);
      const inner = st * sd > 0.45;
      if (inner) a -= sd * 0.35 * Math.min(1, (Math.abs(st) - 0.45) * 3);
      let hx = wx + Math.sin(a) * R,
        hy = wy - Math.cos(a) * R;
      if (sd === 1 && hnR > 0.02) {
        hx += (wx - hx) * hnR * 0.9;
        hy += (wy - R * 0.35 - hy) * hnR * 0.9;
      }
      const shx = wx + sd * W * 0.27,
        shy = H * 1.16,
        dx = shx - hx,
        dy = shy - hy,
        ln = Math.hypot(dx, dy) || 1,
        wxr = hx + (dx / ln) * R * 0.22,
        wyr = hy + (dy / ln) * R * 0.22,
        ex = (shx + wxr) / 2 + sd * R * 0.3,
        ey = (shy + wyr) / 2 - R * 0.15;
      cx.strokeStyle = sleeve;
      cx.lineWidth = R * 0.32;
      cx.beginPath();
      cx.moveTo(shx, shy);
      cx.quadraticCurveTo(ex, ey, wxr, wyr);
      cx.stroke();
      cx.fillStyle = cuff;
      cx.beginPath();
      cx.arc(wxr, wyr, R * 0.17, 0, 6.3);
      cx.fill();
      cx.save();
      cx.translate(hx, hy);
      cx.rotate(a);
      cx.fillStyle = skin;
      cx.beginPath();
      cx.ellipse(0, 0, R * 0.22, R * 0.13, 0, 0, 6.3);
      cx.fill();
      cx.fillStyle = dk;
      for (let k = 0; k < 4; k++) {
        cx.beginPath();
        cx.arc(-R * 0.15 + k * R * 0.1, -R * 0.08, R * 0.05, 0, 6.3);
        cx.fill();
      }
      cx.fillStyle = skin;
      cx.beginPath();
      cx.ellipse(sd * R * 0.13, R * 0.07, R * 0.05, R * 0.09, sd * 0.5, 0, 6.3);
      cx.fill();
      cx.restore();
    }
    cx.restore();
  }
  /* --- trafik ışığı ve kavşak --- */
  function jAt(J) {
    return mod(J, 1100) === 550 && hs(Math.floor(J / 1100) + 401) > 0.45;
  }
  function nextJ(seg) {
    for (let k = Math.ceil((seg - 550) / 1100), n = 0; n < 5; k++, n++) {
      if (hs(k + 401) > 0.45) return k * 1100 + 550;
    }
    return null;
  }
  function lPh(J) {
    return (tt + J * 0.013) % 16;
  }
  function lState(J) {
    const p = lPh(J);
    return p < 8 ? 0 : p < 10 ? 1 : 2;
  }
  function ckAt(q) {
    return mod(q, 1300) === 777 && hs(Math.floor(q / 1300) + 17) > 0.55;
  }
  function nextCk(seg) {
    for (let k = Math.ceil((seg - 777) / 1300), n = 0; n < 5; k++, n++) {
      if (hs(k + 17) > 0.55) return k * 1300 + 777;
    }
    return null;
  }
  function x4Seg(i, a, Yg, w) {
    if (w < 6) return;
    if (jAt(i)) {
      cx.fillStyle = "#3c4046";
      cx.fillRect(a.sx - 4 * w, Yg - w * 0.03, 8 * w, w * 0.09);
      cx.fillStyle = "rgba(255,255,255,.5)";
      for (let k = -7; k < 8; k++) cx.fillRect(a.sx + k * 0.5 * w, Yg + w * 0.012, w * 0.22, w * 0.01);
      if (lState(i) !== 0) {
        const x = ((tt * 0.5 + i * 0.37) % 1) * 7 - 3.5;
        cx.save();
        cx.translate(a.sx + x * w, Yg + w * 0.03);
        cx.fillStyle = ["#e53935", "#1e88e5", "#fdd835", "#fff"][Math.floor(hs(i) * 4)];
        cx.fillRect(-w * 0.12, -w * 0.09, w * 0.24, w * 0.09);
        cx.fillStyle = "#222";
        cx.fillRect(-w * 0.08, -w * 0.085, w * 0.16, w * 0.03);
        cx.restore();
      }
    }
    if (jAt(i + 6)) {
      const J = i + 6,
        s = lState(J);
      cx.fillStyle = "#f2f2f2";
      cx.fillRect(a.sx + 0.04 * w, Yg - w * 0.012, 0.94 * w, w * 0.025);
      cx.fillStyle = "#777";
      cx.fillRect(a.sx + 1.15 * w, Yg - w * 0.5, w * 0.025, w * 0.5);
      cx.fillStyle = "#222";
      cx.fillRect(a.sx + 1.09 * w, Yg - w * 0.78, w * 0.14, w * 0.3);
      const cl = ["#43a047", "#fdd835", "#e53935"];
      for (let k = 0; k < 3; k++) {
        cx.fillStyle = (k === 0 && s === 0) || (k === 1 && s === 1) || (k === 2 && s === 2) ? cl[k === 0 ? 0 : k === 1 ? 1 : 2] : "#3a3a3a";
        cx.beginPath();
        cx.arc(a.sx + 1.16 * w, Yg - w * 0.72 + k * w * 0.09, w * 0.032, 0, 6.3);
        cx.fill();
      }
      if (s === 2) {
        cx.save();
        cx.globalCompositeOperation = "lighter";
        const g = cx.createRadialGradient(a.sx + 1.16 * w, Yg - w * 0.54, 1, a.sx + 1.16 * w, Yg - w * 0.54, w * 0.2);
        g.addColorStop(0, "rgba(255,60,50,.45)");
        g.addColorStop(1, "rgba(255,60,50,0)");
        cx.fillStyle = g;
        cx.fillRect(a.sx + 0.9 * w, Yg - w * 0.8, w * 0.5, w * 0.5);
        cx.restore();
      }
    }
    if (jAt(i + 4)) {
      cx.fillStyle = "rgba(245,245,245,.9)";
      for (let k = 0; k < 8; k++) cx.fillRect(a.sx + (-0.95 + k * 0.25) * w, Yg - w * 0.02, w * 0.12, w * 0.03);
    }
    if (ckAt(i - 30) || jAt(i + 40)) {
      const lbl = ckAt(i - 30) ? "🚓 Polis kontrol" : "🚦 Kavşak";
      cx.fillStyle = "#888";
      cx.fillRect(a.sx + 1.25 * w - w * 0.01, Yg - w * 0.4, w * 0.02, w * 0.4);
      cx.fillStyle = ckAt(i - 30) ? "#1565c0" : "#455a64";
      cx.fillRect(a.sx + 1.25 * w - w * 0.3, Yg - w * 0.6, w * 0.6, w * 0.2);
      cx.fillStyle = "#fff";
      cx.font = "700 " + Math.max(6, w * 0.06) + "px system-ui";
      cx.textAlign = "center";
      cx.textBaseline = "middle";
      cx.fillText(lbl, a.sx + 1.25 * w, Yg - w * 0.5, w * 0.56);
    }
    if (ckAt(i)) {
      for (let k = 0; k < 4; k++) {
        const X = a.sx + (0.25 + k * 0.25) * w;
        cx.fillStyle = "#ff6d00";
        cx.beginPath();
        cx.moveTo(X - w * 0.025, Yg);
        cx.lineTo(X + w * 0.025, Yg);
        cx.lineTo(X + w * 0.008, Yg - w * 0.07);
        cx.lineTo(X - w * 0.008, Yg - w * 0.07);
        cx.closePath();
        cx.fill();
      }
      if (w > 14) {
        FRONT = false;
        dv(a.sx + 1.12 * w, Yg, w * 0.26, "police", "#eceff1", false, 0);
      }
    }
  }
  /* --- römork / yük / ticaret --- */
  function tradeHtml() {
    const id = stId(),
      cp = capOf();
    let h = '<div class="mks">📦 Ticaret · ' + stName(id) + "</div>";
    if (!cp) return h + '<div class="rw"><span>Bu araç yük taşıyamaz</span></div>';
    h +=
      '<div class="rw"><span>🔗 Römork' +
      (TRL ? " takılı" : "") +
      "</span>" +
      (VT[vt].cls === 1 ? '<button data-a="trl">' + (TRL ? "Çıkar" : "Tak 400 ₺") + "</button>" : "<button disabled>Sadece tır</button>") +
      "</div>";
    h += '<div class="rw"><span>Kapasite ' + cp + " birim" + (cargo ? " · yükte: " + GOODS[cargo.g].n + " ×" + cargo.q : "") + "</span></div>";
    if (cargo) {
      const p = gPrice(id, cargo.g),
        tot = Math.round(p * cargo.q * cargo.cond);
      h +=
        '<div class="rw"><span>Burada satış fiyatı ' +
        p +
        " ₺/birim (durum %" +
        Math.round(cargo.cond * 100) +
        ')</span><button data-a="tsell">Sat ' +
        tot +
        " ₺</button></div>";
    } else
      GOODS.forEach((g, gi) => {
        const p = gPrice(id, gi),
          tot = p * cp;
        h +=
          '<div class="rw"><span>' +
          g.n +
          (g.fr ? " (kırılgan)" : "") +
          " · " +
          p +
          ' ₺</span><button data-a="tbuy" data-k="' +
          gi +
          '"' +
          (money < p ? " disabled" : "") +
          ">Yükle</button></div>";
      });
    return h;
  }
  function tradeAct(a, k) {
    const id = stId();
    if (a === "trl") {
      if (TRL) {
        TRL = false;
        if (cargo && cargo.q > capOf()) cargo.q = capOf();
      } else {
        if (money < 400) return;
        money -= 400;
        TRL = true;
        toast("🔗 Römork takıldı");
      }
    } else if (a === "tbuy") {
      const gi = +k,
        p = gPrice(id, gi),
        n = Math.min(capOf(), Math.floor(money / p));
      if (n < 1) return;
      money -= n * p;
      cargo = { g: gi, q: n, cond: 1, paid: p * n, from: id };
      toast("📦 " + GOODS[gi].n + " yüklendi");
    } else if (a === "tsell" && cargo) {
      const p = gPrice(id, cargo.g),
        tot = Math.round(p * cargo.q * cargo.cond),
        pf = tot - cargo.paid;
      money += tot;
      ST.trade = (ST.trade || 0) + 1;
      toast("💰 Satış " + tot + " ₺ (" + (pf >= 0 ? "+" : "") + pf + " kâr)");
      cargo = null;
    }
  }
  /* --- harita --- */
  function mapDraw() {
    if (!mapOn || G.dataset.s) return;
    const u = Math.min(W, H * 1.4) / 30,
      pw = Math.min(W * 0.5, u * 16),
      ph = Math.min(H * 0.6, u * 11),
      x0 = W / 2 - pw / 2,
      y0 = H * 0.33;
    cx.save();
    glass(x0, y0, pw, ph);
    cx.textAlign = "left";
    cx.textBaseline = "middle";
    cx.fillStyle = "#ffcc80";
    cx.font = "800 " + u * 0.8 + "px system-ui";
    cx.fillText("🗺 " + route.from + " → " + route.to, x0 + u * 0.8, y0 + u * 1);
    const rp = Math.max(0, Math.min(1, (pos - route.start) / route.len)),
      bx = x0 + u * 0.8,
      bw = pw - u * 1.6,
      by = y0 + u * 2.3;
    cx.fillStyle = "rgba(255,255,255,.2)";
    cx.fillRect(bx, by, bw, u * 0.3);
    cx.fillStyle = "#ffb300";
    cx.fillRect(bx, by, bw * rp, u * 0.3);
    cx.font = u * 0.9 + "px system-ui";
    cx.textAlign = "center";
    cx.fillText("🚛", bx + bw * rp, by + u * 0.15);
    for (const o of [route.fer, route.bd]) {
      if (o && !o.done) {
        const q = (o.z - route.start) / route.len;
        if (q > 0 && q < 1) cx.fillText(o === route.fer ? "🚢" : "🛂", bx + bw * q, by - u * 0.7);
      }
    }
    cx.fillText("🏁", bx + bw, by - u * 0.7);
    const i = Math.floor(pos / SL),
      sg = mod(i, STN) < ZS ? Math.floor(i / STN) * STN + ZS : (Math.floor(i / STN) + 1) * STN + ZS,
      J = nextJ(i + 2),
      C = nextCk(i + 2);
    cx.textAlign = "left";
    cx.font = "700 " + u * 0.75 + "px system-ui";
    cx.fillStyle = "#fff";
    let ly = by + u * 1.8;
    const row = (t) => {
      cx.fillText(t, x0 + u * 0.8, ly, pw * 0.56 - u);
      ly += u * 1.1;
    };
    row("📏 Kalan: " + Math.max(0, Math.round((route.start + route.len - pos) / UPK)) + " km");
    row("⛽ İstasyon: " + (((sg - i) * SL) / UPK).toFixed(1) + " km");
    if (J != null) row("🚦 Kavşak: " + (((J - i) * SL) / UPK).toFixed(1) + " km " + ["🟢", "🟡", "🔴"][lState(J)]);
    if (C != null) row("🚓 Kontrol: " + (((C - i) * SL) / UPK).toFixed(1) + " km");
    if (wantedT > 0) row("🚨 Aranıyorsun: " + wl + " ★");
    const rx = x0 + pw * 0.62,
      rw = pw * 0.34,
      ry = by + u * 1.2,
      rh = ph - (by - y0) - u * 1.8;
    cx.fillStyle = "#2b2f35";
    cx.fillRect(rx, ry, rw, rh);
    cx.fillStyle = "rgba(255,255,255,.35)";
    cx.fillRect(rx + rw / 2 - 1, ry, 2, rh);
    const sc = rh / (SL * 70),
      px0 = rx + rw / 2,
      toX = (x) => px0 + x * rw * 0.46,
      toY = (z) => ry + rh - (z - pos) * sc - rh * 0.12;
    for (let k = 0; k < 70; k += 1) {
      const q = i + k;
      if (jAt(q)) {
        cx.fillStyle = "#fdd835";
        cx.fillRect(rx, toY(q * SL), rw, 2);
      }
      if (ckAt(q)) {
        cx.fillStyle = "#1e88e5";
        cx.fillRect(rx, toY(q * SL), rw, 3);
      }
      for (const o of roadAt(q))
        if (o.k === "cone") {
          cx.fillStyle = "#ff6d00";
          cx.fillRect(toX(o.x) - 1.5, toY(q * SL) - 1.5, 3, 3);
        }
    }
    for (const c of cars) {
      if (c.z > pos - SL * 8 && c.z < pos + SL * 70) {
        cx.fillStyle = c.chase ? (blink ? "#e53935" : "#1e88e5") : c.rb ? "#1e88e5" : "#cfd8dc";
        cx.fillRect(toX(c.x) - 2.5, toY(c.z) - 3, 5, 6);
      }
    }
    for (const c of opp) {
      if (c.z > pos - SL * 8 && c.z < pos + SL * 70) {
        cx.fillStyle = "#ef9a9a";
        cx.fillRect(toX(c.x) - 2.5, toY(c.z) - 3, 5, 6);
      }
    }
    for (const d of deb) {
      if (d.z > pos - SL * 8 && d.z < pos + SL * 70) {
        cx.fillStyle = "#ffd54f";
        cx.fillRect(toX(d.x) - 2, toY(d.z) - 2, 4, 4);
      }
    }
    cx.fillStyle = "#69f0ae";
    cx.fillRect(toX(px) - 3, toY(pos) - 4, 6, 8);
    cx.restore();
  }
  /* --- meslek / haftalık --- */
  const JOBS = [
    { id: "tir", n: "🚛 Tır şoförü", k: "trade", u: "satış", m: 1 },
    { id: "taksi", n: "🚕 Taksi", k: "pax", u: "yolcu", m: 1 },
    { id: "otobus", n: "🚌 Otobüs seferi", k: "stop", u: "durak", m: 1 },
    { id: "amb", n: "🚑 Ambulans", k: "emg", u: "sn acil sürüş", m: 10 },
  ];
  function jobGoal(j, t) {
    return (2 + t * 2) * j.m * (j.k === "emg" ? 1.5 : 1);
  }
  function setJob(id) {
    const j = JOBS.find((x) => x.id === id);
    if (!j) return;
    X2.job = { id, tier: 0, base: ST[j.k] || 0 };
    sx2();
    toast("💼 Meslek: " + j.n);
  }
  function jobTick() {
    const jb = X2.job;
    if (!jb) return;
    const j = JOBS.find((x) => x.id === jb.id);
    if (!j) return;
    const g = Math.round(jobGoal(j, jb.tier)),
      pg = (ST[j.k] || 0) - jb.base;
    if (pg >= g) {
      const r = 400 + jb.tier * 250;
      money += r;
      jb.tier++;
      jb.base = ST[j.k] || 0;
      sx2();
      toast("💼 Meslek görevi tamam! +" + r + " ₺");
    }
  }
  function wkId() {
    return Math.floor((Date.now() / 864e5 + 3) / 7);
  }
  const WKT = [
    { t: "Bu hafta 300 km yol yap", k: "km", g: 300, r: 3000 },
    { t: "Bu hafta 60 araç solla", k: "over", g: 60, r: 2500 },
    { t: "Bu hafta 10 ticaret satışı yap", k: "trade", g: 10, r: 3500 },
  ];
  function wkInit() {
    const id = wkId();
    if (!X2.wk || X2.wk.id !== id) {
      if (X2.wk) {
        X2.hist = (X2.hist || []).concat([X2.wk.score || 0]).slice(-8);
      }
      X2.wk = { id, b: { km: ST.km, over: ST.over || 0, trade: ST.trade || 0 }, d: [0, 0, 0], score: 0 };
      sx2();
    }
  }
  function wkTick() {
    wkInit();
    const w = X2.wk;
    let sc = 0;
    WKT.forEach((t, k) => {
      const pg = Math.max(0, (ST[t.k] || 0) - w.b[t.k]);
      sc += pg * { km: 1, over: 2, trade: 20 }[t.k];
      if (!w.d[k] && pg >= t.g) {
        w.d[k] = 1;
        money += t.r;
        toast("🏅 Haftalık görev: +" + t.r + " ₺");
        sx2();
      }
    });
    w.score = Math.round(sc);
  }
  function x4Missions() {
    wkInit();
    const w = X2.wk;
    let h = "";
    [].forEach((j) => {
      const on = X2.job && X2.job.id === j.id;
      h +=
        '<div class="rw"><span>' +
        j.n +
        (on
          ? " · Seviye " + (X2.job.tier + 1) + " · " + Math.max(0, Math.floor((ST[j.k] || 0) - X2.job.base)) + "/" + Math.round(jobGoal(j, X2.job.tier)) + " " + j.u
          : "") +
        "</span>" +
        (on ? "<button disabled>Seçili</button>" : '<button data-a="job" data-t="' + j.id + '">Seç</button>') +
        "</div>";
    });
    h += '<div style="margin-top:8px"><b>📅 Haftalık meydan okuma</b></div>';
    WKT.forEach((t, k) => {
      const pg = Math.max(0, Math.min(t.g, Math.floor((ST[t.k] || 0) - w.b[t.k])));
      h += '<div class="rw"><span>' + (w.d[k] ? "✅ " : "⬜ ") + t.t + "</span><span>" + pg + "/" + t.g + " · +" + t.r + " ₺</span></div>";
    });
    h += '<div class="rw"><span>Bu haftaki puanın</span><span>' + w.score + "</span></div>";
    const hs2 = X2.hist || [];
    if (hs2.length) h += '<div class="rw"><span>Geçmiş haftalar</span><span>' + hs2.join(" · ") + "</span></div>";
    return h;
  }
  /* --- kontrol noktası / ışık ihlali / sis / ana güncelleme --- */
  function x4Update(dt) {
    if (!play) return;
    const i0 = Math.floor(pos / SL);
    if (pIdx && !foot && !fy && i0 > pIdx && i0 - pIdx < 6) {
      for (let q = pIdx + 1; q <= i0; q++) {
        if (jAt(q + 6) && lState(q + 6) === 2 && speed > MS * 0.12) {
          const f = Math.round(200 * DIF.fine);
          money = Math.max(0, money - f);
          toast("🚦 Kırmızı ışık ihlali! −" + f + " ₺");
          if (Math.random() < 0.4 && wantedT <= 0) startWanted();
        }
        if (ckAt(q)) {
          if (speed > MS * 0.3) {
            const f = Math.round(150 * DIF.fine);
            money = Math.max(0, money - f);
            toast("🚓 Kontrol noktasından hızla geçtin! −" + f + " ₺");
            if (wantedT <= 0 && Math.random() < 0.6) startWanted();
          } else if (dmg > 70 || flat) {
            const f = Math.round(100 * DIF.fine);
            money = Math.max(0, money - f);
            toast("🚓 Araç muayene dışı! −" + f + " ₺");
          } else toast("🚓 Kontrol: her şey yolunda, iyi yolculuklar");
        }
      }
    }
    pIdx = i0;
    aiAvoid();
    for (const c of cars) {
      if (c.chase || c.rb) continue;
      const J = nextJ(Math.floor(c.z / SL) + 6);
      if (J == null) continue;
      const sz = (J - 6) * SL,
        g = sz - c.z;
      if (g > 0 && g < SL * 14 && lState(J) !== 0) c.v = Math.min(c.v, Math.max(0, (g / SL) * MS * 0.22));
    }
    if (cargo && cargo.fr && dmg > prevDmg) cargo.cond = Math.max(0.3, cargo.cond - (dmg - prevDmg) * 0.012);
    prevDmg = dmg;
    if (TRL && !foot && speed > MS * 0.7 && Math.abs(st) > 0.6) px += st * dt * 0.12;
    const zone = hs(Math.floor(pos / 260000) + 909) > 0.82 ? 0.85 : 0;
    fgZ += (zone - fgZ) * dt * 0.4;
    const atS = !foot && speed < MS * 0.05 && mod(i0, STN) >= ZS && px > 1.1;
    if (atS) {
      stopHold += dt;
      if (stopHold > 1.5 && stopHold < 1.5 + dt + 0.01) ST.stop = (ST.stop || 0) + 1;
    } else stopHold = 0;
    if (vt === "ambulance" && keys.ah && speed > MS * 0.5) ST.emg = (ST.emg || 0) + dt;
    if (speed > 0) avgV += (speed - avgV) * Math.min(1, dt * 0.15);
    if (!G.dataset.s) {
      sessT += dt;
      X2.ps = (X2.ps || 0) + dt;
    }
    jobT += dt;
    if (jobT > 1) {
      jobT = 0;
      jobTick();
      wkTick();
      if (Math.floor(sessT) % 15 === 0) sx2();
    }
  }

  $("#tg-mp").onclick = () => {
    mapOn = !mapOn;
    $("#tg-mp").classList.toggle("on", mapOn);
  };
  $("#tg-pt").value = X2.pt | 0;
  $("#tg-pl").value = X2.pl || "";
  $("#tg-dif").value = X2.dif == null ? 1 : X2.dif;
  setDif($("#tg-dif").value);
  $("#tg-pt").onchange = (e) => {
    X2.pt = +e.target.value;
    sx2();
  };
  $("#tg-pl").oninput = (e) => {
    e.target.value = e.target.value
      .toUpperCase()
      .replace(/[^A-Z0-9 ]/g, "")
      .slice(0, 9);
    X2.pl = e.target.value;
    sx2();
  };
  $("#tg-dif").onchange = (e) => setDif(e.target.value);

  let akBm = null;
  function hl2(pw) {
    if (foot || fy || !(lightsOn || G.dataset.s) || NF < 0.06) return;
    if (!akBm) {
      akBm = document.createElement("canvas");
      akBm.width = akBm.height = 160;
      const x = akBm.getContext("2d"),
        im = x.createImageData(160, 160);
      for (let y = 0; y < 160; y++)
        for (let i = 0; i < 160; i++) {
          const u = (i - 80) / 80,
            v = y / 160,
            hw = 0.62 - 0.2 * v,
            s = 0.17 + 0.05 * (1 - v),
            a = Math.exp(-Math.pow((u - s) / hw, 2) * 5) + Math.exp(-Math.pow((u + s) / hw, 2) * 5),
            f = Math.min(1, v / 0.22) * Math.min(1, (1 - v) / 0.25),
            o = (y * 160 + i) * 4;
          im.data[o] = 255;
          im.data[o + 1] = 241;
          im.data[o + 2] = 205;
          im.data[o + 3] = Math.min(255, a * f * (0.45 + 0.55 * v) * 200);
        }
      x.putImageData(im, 0, 0);
    }
    const fp = camMode === 1 && !G.dataset.s,
      k = Math.min(1, NF * 1.35),
      hy = H * 0.485,
      by = fp ? H * 0.8 : H * cyf() - pw * 0.55,
      w = W * (fp ? 0.9 : 0.72);
    cx.save();
    cx.globalCompositeOperation = "lighter";
    cx.globalAlpha = (fp ? 0.5 : 0.85) * k;
    cx.drawImage(akBm, W / 2 - w / 2 + st * W * 0.04, hy, w, by - hy);
    cx.restore();
  }
  function soilFx() {
    if (!soil || foot || G.dataset.s) return;
    const fp = camMode === 1;
    if (fp) {
      cx.save();
      cx.fillStyle = "rgba(90,70,20,.55)";
      cx.beginPath();
      cx.ellipse(W * 0.5, H * 0.93, W * 0.09, H * 0.035, 0, 0, 6.3);
      cx.fill();
      cx.restore();
    }
    cx.save();
    cx.strokeStyle = "rgba(150,200,60,.55)";
    cx.lineWidth = 2;
    for (let k = 0; k < 3; k++) {
      const bx = W * 0.5 + (k - 1) * W * 0.04,
        by = fp ? H * 0.9 : H * cyf() - H * 0.1;
      cx.beginPath();
      for (let t = 0; t <= 1; t += 0.1) {
        const y = by - t * H * 0.12,
          x = bx + Math.sin(tt * 3 + k * 2 + t * 6) * W * 0.008;
        t ? cx.lineTo(x, y) : cx.moveTo(x, y);
      }
      cx.stroke();
    }
    cx.restore();
  }
  /* --- navigasyon, oyun süresi, kontrol düzeni --- */
  let avgV = 0,
    sessT = 0,
    sR = 0;
  function etaMin() {
    const rem = Math.max(0, route.start + route.len - pos),
      v = Math.max(avgV, MS * 0.25);
    return Math.max(1, Math.round((rem / UPK / ((Math.max(v, MS * 0.7) / MS) * 120)) * 60));
  }
  function fmtMin(t) {
    t = Math.floor(t / 60);
    return t >= 60 ? Math.floor(t / 60) + " sa " + (t % 60) + " dk" : t + " dk";
  }
  function navInfo() {
    const i = Math.floor(pos / SL);
    for (let q = i + 3; q < i + 160; q += 3) {
      const c = curve(q);
      if (Math.abs(c) > 1.3) return { d: (q - i) / 5, dir: c > 0 ? 1 : -1 };
    }
    return { d: null, dir: 0 };
  }
  function navDraw(m) {
    const por = H > W,
      nw = Math.max(W * 0.17, 100),
      nh = nw * 0.64,
      x = por ? W * 0.6 : W * 0.52,
      y = por ? H * 0.46 : H * 0.15,
      ni = navInfo();
    cx.save();
    cx.fillStyle = m([12, 14, 18]);
    rr(x - 4, y - 4, nw + 8, nh + 8, 11);
    cx.fill();
    cx.fillStyle = m([16, 34, 40]);
    rr(x, y, nw, nh, 8);
    cx.fill();
    cx.strokeStyle = "rgba(120,210,255,.95)";
    cx.lineWidth = Math.max(2, nw * 0.03);
    cx.lineCap = "round";
    cx.lineJoin = "round";
    cx.beginPath();
    cx.moveTo(x + nw * 0.27, y + nh * 0.92);
    cx.lineTo(x + nw * 0.27, y + nh * 0.58);
    cx.lineTo(x + nw * 0.27 + ni.dir * nw * 0.13, y + nh * 0.28);
    cx.stroke();
    cx.fillStyle = "#69f0ae";
    cx.beginPath();
    cx.arc(x + nw * 0.27, y + nh * 0.86, nw * 0.035, 0, 6.3);
    cx.fill();
    const fs = Math.max(9, nh * 0.17);
    cx.textAlign = "left";
    cx.textBaseline = "middle";
    cx.fillStyle = "#fff";
    cx.font = "800 " + fs * 1.15 + "px system-ui";
    cx.fillText((ni.dir > 0 ? "↱ " : ni.dir < 0 ? "↰ " : "↑ ") + (ni.d != null ? ni.d.toFixed(1) + " km" : "düz"), x + nw * 0.5, y + nh * 0.22, nw * 0.46);
    cx.fillStyle = "#ffe082";
    cx.font = "700 " + fs + "px system-ui";
    cx.fillText("🏁 " + etaMin() + " dk", x + nw * 0.5, y + nh * 0.5, nw * 0.46);
    cx.fillStyle = "#b3e5fc";
    cx.font = "600 " + fs * 0.9 + "px system-ui";
    cx.fillText("⏱ " + Math.floor(sessT / 60) + " dk", x + nw * 0.5, y + nh * 0.76, nw * 0.46);
    cx.restore();
  }
  $("#tg-go").addEventListener("click", () => {
    if (!X2.tut)
      setTimeout(() => {
        $("#tg-tut").hidden = false;
      }, 500);
  });
  $("#tg-tutok").onclick = () => {
    X2.tut = 1;
    sx2();
    $("#tg-tut").hidden = true;
  };
  $("#tg-hlp").onclick = () => {
    setScr("");
    $("#tg-tut").hidden = false;
  };
  addEventListener("keydown", (e) => {
    if (e.code === "KeyM" && play && !G.dataset.s) $("#tg-mp").click();
  });
  document.querySelectorAll("[data-k]").forEach((b) =>
    b.addEventListener("pointerdown", (e) => {
      try {
        b.setPointerCapture(e.pointerId);
      } catch (x) {}
      try {
        navigator.vibrate && navigator.vibrate(8);
      } catch (x) {}
    }),
  );
  /* --- trafik yapay zekası ve hurda araçlar --- */
  function aiFollow(c, tv, dt) {
    if (c.wreck) {
      c.wt = (c.wt || 0) + dt;
      c.v = Math.max(0, c.v - MS * 0.7 * dt);
      if (c.wt > 25) c.dead = true;
      return 0;
    }
    for (const d of cars) {
      if (d === c || Math.abs(d.x - c.x) > 0.34 || d.z <= c.z) continue;
      const g = d.z - c.z;
      if (g < SL * 14) {
        tv = Math.min(tv, g < SL * 4 ? d.v * 0.7 : g < SL * 7 ? d.v * 0.9 : Math.max(d.v, 0));
      }
      if (g < SL * 2.3 && !c.chase) {
        c.z = d.z - SL * 2.3;
        if (c.v > d.v) c.v = d.v;
      }
      if (g < SL * 11 && c.ch == null && !c.chase && (d.wreck || d.v < c.v0 * 0.75)) startChange(c, false);
    }
    if (!foot && !c.chase && Math.abs(c.x - px) < 0.34 && c.z < pos && pos - c.z < SL * 2.4) {
      c.z = pos - SL * 2.4;
      c.v = Math.min(c.v, Math.max(speed, 0));
    }
    return tv;
  }
  function carHit(c) {
    if (c.chase || c.rb) {
      if (c.z < pos) {
        speed = Math.max(speed, c.v * 0.9);
        shake = 0.4;
        toast("💥 Arkadan çarptılar!");
      } else {
        speed = Math.min(speed, c.v * 0.6);
        shake = 0.6;
        toast("💥 Çarpma!");
      }
      return;
    }
    if (c.wreck) {
      if (tt - (c.hw || 0) > 0.5) {
        c.hw = tt;
        speed *= 0.35;
        shake = 0.6;
        toast("💥 Enkaza çarptın!");
      }
      return;
    }
    const s0 = speed;
    c.wreck = true;
    c.wt = 0;
    c.v0 = 0;
    c.sg = 0;
    c.ch = null;
    speed = Math.min(speed, Math.max(c.v, 0) * 0.6 + MS * 0.05);
    shake = 0.7;
    if (s0 > MS * 0.28) startSpin(1);
    px += (px >= c.x ? 1 : -1) * 0.05;
    toast("💥 Çarpma! Araç hurda oldu");
  }
  function wreckFx(X, Y, w) {
    if (w < 6) return;
    cx.save();
    for (let k = 0; k < 4; k++) {
      const ph = (tt * 0.5 + k * 0.25) % 1,
        a = (1 - ph) * 0.5;
      cx.fillStyle = "rgba(60,60,64," + a + ")";
      cx.beginPath();
      cx.arc(X + Math.sin(tt * 2 + k * 2) * w * 0.12, Y - w * 0.45 - ph * w * 0.9, w * 0.1 + ph * w * 0.14, 0, 6.3);
      cx.fill();
    }
    cx.globalCompositeOperation = "lighter";
    const g = cx.createRadialGradient(X, Y - w * 0.3, 1, X, Y - w * 0.3, w * 0.25);
    g.addColorStop(0, "rgba(255,140,40," + (0.25 + 0.15 * Math.sin(tt * 9)) + ")");
    g.addColorStop(1, "rgba(255,100,20,0)");
    cx.fillStyle = g;
    cx.fillRect(X - w * 0.3, Y - w * 0.6, w * 0.6, w * 0.6);
    cx.restore();
  }
  function aiAvoid() {
    for (const c of cars) {
      if (c.chase || c.rb || c.wreck) continue;
      const i = Math.floor(c.z / SL);
      let hit = false;
      for (let k = 3; k <= 12 && !hit; k += 3)
        for (const o of segObj(i + k)) {
          if ((o.k === "cone" || o.k === "animal") && Math.abs(o.x - c.x) < 0.22) {
            hit = true;
            if (c.ch == null) startChange(c, true);
            if (c.ch == null || Math.abs(c.ch - o.x) < 0.22) c.v = Math.min(c.v, MS * 0.1);
            break;
          }
        }
    }
  }

  /* --- v15: kokpit paneli, geri vites, biyomlar, yol türleri --- */
  let rev = false,
    rzk = 1,
    rzLast = -1,
    revB = 0;
  function setRev(v) {
    if (foot || fy || !play || v === rev) return;
    if (speed > MS * 0.05) {
      toast("↩ Geri vites için önce dur");
      return;
    }
    rev = v;
    $("#tg-rv").classList.toggle("on", rev);
  }
  $("#tg-rv").onclick = () => setRev(!rev);
  addEventListener("keydown", (e) => {
    if (e.code === "KeyR" && !e.repeat && play && !G.dataset.s) setRev(!rev);
  });
  const RSN = ["", "Toprak yol", "Taşlı yol", "Kumlu yol", "Parke yol", "Karlı yol"],
    RSK = [1, 0.84, 0.88, 0.78, 0.93, 0.82];
  BC.length = 0;
  for (const c of [
    [70, 150, 70],
    [56, 136, 56],
    [178, 158, 100],
    [92, 118, 84],
    [168, 92, 62],
    [224, 231, 238],
    [150, 146, 72],
  ])
    BC.push(c);
  bio = function (i) {
    const v = hs(Math.floor(i / 1500) + 201);
    const b = v < 0.14 ? 0 : v < 0.32 ? 1 : v < 0.48 ? 2 : v < 0.62 ? 3 : v < 0.75 ? 4 : v < 0.88 ? 5 : 6,
      z = akZone();
    if (b === 0 && !akCoast(i)) return 1;
    if (b === 5 && !z.cold) return z.south ? 6 : 3;
    if ((b === 2 || b === 4) && z.north) return b === 2 ? 1 : 3;
    return b;
  };
  const AKN = [67, 74, 37, 57, 55, 52, 28, 61, 53, 8, 81, 41, 59, 54],
    AKS = [7, 33, 1, 31, 48, 9, 35],
    AKE = [25, 75, 36, 4, 76, 65, 30, 49, 12, 13, 58, 24, 69, 8];
  let akZR = null,
    akZ = { sea: 0, cold: 0, south: 0, north: 0 };
  /* deniz ve palmiye yalnızca kıyı iline yakın kesimde */
  function akCoast(i) {
    if (!route || !akZone().sea) return false;
    const cs = (n) => {
        const c = CT.find((q) => q[0] === n);
        return !!c && (AKS.includes(c[4]) || AKN.includes(c[4]) || [34, 17, 10, 77, 16].includes(c[4]));
      },
      f = (i * SL - route.start) / route.len;
    return (cs(route.from) && f < 0.3) || (cs(route.to) && f > 0.72);
  }
  function akZone() {
    if (!route || akZR === route) return akZ;
    akZR = route;
    const P = [route.from, route.to].map((n) => CT.find((c) => c[0] === n)).filter(Boolean),
      pl = P.map((c) => (c[4] >= 200 ? 7 : c[4])),
      mo = new Date().getMonth(),
      cy = P.some((c) => c[3] !== "TR"),
      any = (L) => pl.some((x) => L.includes(x));
    akZ = { south: any(AKS) || cy, north: any(AKN), cold: any(AKE) || ((mo === 11 || mo < 2) && !any(AKS)) };
    akZ.sea = akZ.south || akZ.north || any([34, 17, 10, 77, 16]);
    rzC.clear();
    return akZ;
  }
  const rzC = new Map();
  function RZ(i) {
    const z = Math.floor(i / 360);
    let r = rzC.get(z);
    if (r === undefined) {
      const b = bio(z * 360 + 180),
        h = hs(z + 555),
        h2 = hs(z + 777),
        pa = [0.96, 0.92, 0.88, 0.9, 0.86, 0.8, 0.88][b];
      r = 0;
      if (h >= pa) {
        r = b === 2 ? (h2 < 0.6 ? 3 : 1) : b === 4 ? (h2 < 0.6 ? 2 : 1) : b === 5 ? 5 : b === 3 ? (h2 < 0.6 ? 2 : 1) : b === 0 ? 4 : h2 < 0.7 ? 1 : 2;
      }
      if (rzC.size > 400) rzC.clear();
      rzC.set(z, r);
    }
    if (route) {
      const s0 = route.start / SL;
      if (i < s0 + 160) return 0;
      const F = route.fer,
        B = route.bd;
      if (F && Math.abs(i - F.z / SL) < 90) return 0;
      if (B && Math.abs(i - B.z / SL) < 90) return 0;
    }
    return mod(i, STN) >= ZS - 60 ? 0 : r;
  }
  const lc = (a, b, t) => a.map((v, k) => v + (b[k] - v) * t);
  function x5Road(i, dk, strip, nf, a, b) {
    const r = RZ(i);
    if (!r) return false;
    const M = (c) => mix(c, [12, 18, 24], nf * 0.85),
      mud = Math.min(1, rn * 1.1),
      d = dk ? 0.93 : 1,
      sc = (c) => c.map((v) => v * d);
    if (r === 1) {
      const k = lc([158, 120, 80], [96, 74, 54], mud);
      strip(-1.22, 1.22, M(lc([118, 94, 62], [78, 62, 46], mud)));
      strip(-1.05, 1.05, M(sc(k)));
      strip(-0.66, -0.4, M(sc(k.map((v) => v * 0.82))));
      strip(0.4, 0.66, M(sc(k.map((v) => v * 0.82))));
      strip(-0.06, 0.06, M(k.map((v) => Math.min(255, v * 1.1))));
    } else if (r === 2) {
      strip(-1.22, 1.22, M([92, 92, 95]));
      strip(-1.05, 1.05, M(sc([132, 132, 134])));
      strip(-0.66, -0.4, M(sc([152, 152, 154])));
      strip(0.4, 0.66, M(sc([152, 152, 154])));
      if (a.sw > 14) {
        for (let k = 0; k < 5; k++) {
          const t = hs(i * 5 + k),
            X = a.sx + (hs(i * 9 + k) * 2 - 1) * a.sw * 1.05,
            Y = a.sy + (b.sy - a.sy) * t,
            s = Math.max(1.2, a.sw * 0.018);
          cx.fillStyle = M(hs(i + k * 3) < 0.5 ? [170, 170, 172] : [96, 96, 100]);
          cx.fillRect(X, Y, s * 1.6, s);
        }
      }
    } else if (r === 3) {
      strip(-1.22, 1.22, M([198, 174, 116]));
      strip(-1.05, 1.05, M(sc([218, 194, 134])));
      strip(-0.6, -0.36, M(sc([196, 170, 112])));
      strip(0.36, 0.6, M(sc([196, 170, 112])));
    } else if (r === 4) {
      strip(-1.2, 1.2, M([176, 166, 152]));
      strip(-1.04, 1.04, M(dk ? [122, 116, 110] : [108, 102, 98]));
      strip(-1.04, -0.98, M([150, 142, 132]));
      strip(0.98, 1.04, M([150, 142, 132]));
      strip(-0.5, -0.46, M([90, 86, 84]));
      strip(0.46, 0.5, M([90, 86, 84]));
    } else {
      strip(-1.22, 1.22, M([238, 242, 248]));
      strip(-1.05, 1.05, M(sc([196, 202, 210])));
      strip(-0.66, -0.4, M(sc([150, 158, 170])));
      strip(0.4, 0.66, M(sc([150, 158, 170])));
    }
    return true;
  }
  const _tree = tree;
  tree = function (X, Y, w, b) {
    {
      const v = (Math.abs(Math.round(AKT)) * 7) % 4;
      if (w > 5) {
        const k = b === 0 ? (akZone().south ? "palm" : "tree") : b === 1 ? "tree" : b === 3 || b === 5 ? "pine" : b === 4 ? "rock" : "bush";
        const s = k === "rock" ? 0.16 : k === "bush" ? 0.2 : k === "palm" ? 0.2 : 0.17 + v * 0.02;
        if (akProp(k, k === "pine" && b === 5 ? 4 + (v % 2) : v, X, Y, w * s)) return;
      }
    }
    const m = (c) => mix(c, [8, 24, 20], NF * 0.8),
      q = ((X * 7 + Y * 3) | 0) & 7;
    if (b === 4) {
      if (w < 10) return;
      const s = 0.1 + q * 0.018;
      cx.fillStyle = m([140, 78, 56]);
      cx.beginPath();
      cx.ellipse(X, Y - s * w * 0.7, s * w * 1.1, s * w * 0.8, 0, 0, 6.3);
      cx.fill();
      cx.fillStyle = m([108, 58, 44]);
      cx.beginPath();
      cx.ellipse(X + s * w * 0.3, Y - s * w * 0.5, s * w * 0.6, s * w * 0.5, 0, 0, 6.3);
      cx.fill();
      if (q > 4) {
        cx.fillStyle = m([158, 88, 62]);
        cx.fillRect(X - 0.12 * w, Y - 0.55 * w, 0.24 * w, 0.55 * w);
        cx.fillStyle = m([180, 104, 72]);
        cx.fillRect(X - 0.12 * w, Y - 0.55 * w, 0.24 * w, 0.04 * w);
      }
      return;
    }
    if (b === 5) {
      cx.fillStyle = "#5d4037";
      cx.fillRect(X - 0.015 * w, Y - 0.08 * w, 0.03 * w, 0.08 * w);
      for (let k = 0; k < 3; k++) {
        const yb = Y - (0.06 + k * 0.12) * w,
          hw = (0.17 - k * 0.04) * w;
        cx.fillStyle = m([30, 84, 64]);
        cx.beginPath();
        cx.moveTo(X - hw, yb);
        cx.lineTo(X, yb - 0.17 * w);
        cx.lineTo(X + hw, yb);
        cx.fill();
        cx.fillStyle = m([240, 246, 250]);
        cx.beginPath();
        cx.moveTo(X - hw * 0.55, yb - 0.075 * w);
        cx.lineTo(X, yb - 0.17 * w);
        cx.lineTo(X + hw * 0.55, yb - 0.075 * w);
        cx.fill();
      }
      return;
    }
    if (b === 6) {
      if (w < 10) return;
      if (q < 3) {
        cx.fillStyle = m([214, 184, 84]);
        cx.beginPath();
        cx.ellipse(X, Y - 0.07 * w, 0.1 * w, 0.075 * w, 0, 0, 6.3);
        cx.fill();
        cx.strokeStyle = m([150, 120, 50]);
        cx.lineWidth = Math.max(1, 0.012 * w);
        cx.stroke();
      } else {
        cx.strokeStyle = m([196, 176, 80]);
        cx.lineWidth = Math.max(1, 0.012 * w);
        for (let k = -2; k <= 2; k++) {
          cx.beginPath();
          cx.moveTo(X + k * 0.03 * w, Y);
          cx.lineTo(X + k * 0.045 * w, Y - 0.12 * w - (k & 1) * 0.03 * w);
          cx.stroke();
        }
      }
      return;
    }
    _tree(X, Y, w, b);
  };
  function hzc(L) {
    const b = bio(Math.floor(pos / SL) + 30);
    return b === 4
      ? L
        ? [130, 70, 50]
        : [176, 112, 92]
      : b === 5
        ? L
          ? [200, 210, 225]
          : [172, 186, 206]
        : b === 2
          ? L
            ? [190, 170, 110]
            : [204, 184, 146]
          : b === 6
            ? L
              ? [120, 130, 70]
              : [150, 150, 120]
            : L
              ? [60, 110, 70]
              : [90, 120, 150];
  }
  function x5Fx() {
    if (foot || fy || G.dataset.s || camMode === 1 || speed < MS * 0.1) return;
    const rg = RZ(Math.floor(pos / SL));
    if (!rg || rg === 4) return;
    const col = rg === 5 ? "236,242,250" : rg === 3 ? "222,196,140" : rg === 2 ? "170,170,172" : "170,130,90",
      k = speed / MS,
      by = H * cyf() + H * 0.01;
    cx.save();
    for (let n = 0; n < 7; n++) {
      const ph = (tt * 0.9 + n / 7) % 1,
        sd = n % 2 ? 1 : -1,
        x = W / 2 + sd * (W * 0.04 + ph * W * 0.12),
        y = by - ph * H * 0.1,
        r = W * 0.012 + ph * W * 0.04;
      cx.fillStyle = "rgba(" + col + "," + (1 - ph) * 0.34 * Math.min(1, k * 2) * (1 - NF * 0.6) + ")";
      cx.beginPath();
      cx.arc(x, y, r, 0, 6.3);
      cx.fill();
    }
    cx.restore();
  }
  function x5Update(dt) {
    const ig = $("#tg-ig"),
      rv = $("#tg-rv"),
      on = !foot && !fy && play && !G.dataset.s;
    if (ig) {
      ig.hidden = !on;
      ig.classList.toggle("on", engOn || crankT > 0);
    }
    if (rv) rv.hidden = !(on && engOn);
    if (foot || fy || !play) {
      if (rev) {
        rev = false;
        rv.classList.remove("on");
      }
      return;
    }
    const i = Math.floor(pos / SL),
      r = RZ(i + 4),
      rg = RZ(i);
    rzk += (RSK[rg] - rzk) * Math.min(1, dt * 2);
    if (r !== rzLast) {
      if (rzLast !== -1) toast(r ? "🛤 " + RSN[r] + " başladı" : "🛣 Asfalt yol başladı");
      rzLast = r;
    }
    if (rg && speed > MS * 0.1) shake = Math.max(shake, 0.05 + ((0.1 * speed) / MS) * (rg === 2 || rg === 4 ? 1.4 : 1));
    if (rev && speed > MS * 0.01) {
      revB -= dt;
      if (revB <= 0) {
        revB = 0.9;
        beep();
      }
    }
  }
  function arrowSh(x, y, s, d) {
    cx.beginPath();
    cx.moveTo(x + d * s, y);
    cx.lineTo(x - d * s * 0.1, y - s * 0.8);
    cx.lineTo(x - d * s * 0.1, y - s * 0.36);
    cx.lineTo(x - d * s, y - s * 0.36);
    cx.lineTo(x - d * s, y + s * 0.36);
    cx.lineTo(x - d * s * 0.1, y + s * 0.36);
    cx.lineTo(x - d * s * 0.1, y + s * 0.8);
    cx.closePath();
  }
  function dashSig(m, sx, sy, r) {
    const L = sig === -1 || hazard,
      R = sig === 1 || hazard;
    for (const d of [-1, 1]) {
      const on = d < 0 ? L : R;
      cx.fillStyle = on && blink ? "#69f0ae" : m([30, 44, 38]);
      if (on && blink) {
        cx.shadowColor = "#69f0ae";
        cx.shadowBlur = 12;
      }
      arrowSh(sx + d * r * 1.55, sy - r * 0.62, r * 0.22, d);
      cx.fill();
      cx.shadowBlur = 0;
    }
  }
  function hud() {
    return;
    const S = Math.min(W, H),
      u = Math.max(11, Math.min(S / 28, 15)) * (streamMode ? 1.2 : 1),
      por = H > W,
      p = 8,
      X0 = p + SA.l,
      X1 = W - p - SA.r,
      Y0 = p + SA.t,
      tbw = 4 * 44;
    const kmh = Math.round((speed / MS) * 120),
      pg = Math.min(1, Math.max(0, (pos - route.start) / route.len)),
      left = Math.max(0, Math.round(route.km * (1 - pg))),
      F = route.fer && !route.fer.done,
      eta = (left / Math.max(40, (speed / MS) * 120)) * 60,
      ni = navInfo();
    cx.textBaseline = "middle";
    cx.textAlign = "left";
    cx.font = "700 " + u * 0.9 + "px system-ui,sans-serif";
    const t1 = "💰 " + Math.round(money) + " ₺",
      t2 = "🕒 " + clkTxt() + " " + wxTxt(),
      w1 = cx.measureText(t1).width,
      w2 = cx.measureText(t2).width,
      ph = u * 1.9,
      pw1 = w1 + w2 + u * 2.9;
    glass(X0, Y0 + 2, pw1, ph, ph / 2);
    cx.fillStyle = "#ffd54f";
    cx.fillText(t1, X0 + u * 0.8, Y0 + 2 + ph / 2 + 1);
    cx.fillStyle = "#fff";
    cx.fillText(t2, X0 + u * 0.8 + w1 + u * 1.3, Y0 + 2 + ph / 2 + 1);
    const rowY = Y0 + ph + 8,
      ch = u * 5.6;
    let cwid = Math.min(por ? X1 - X0 : W * 0.44, 390),
      cxl,
      cyl;
    if (por) {
      cwid = Math.min(cwid, X1 - X0);
      cxl = (W - cwid) / 2;
      cyl = rowY + 38;
    } else {
      cxl = Math.max((W - cwid) / 2, X0 + pw1 + 10);
      cwid = Math.min(cwid, X1 - tbw - 8 - cxl);
      cyl = Y0 + 2;
    }
    {
      const re = $("#tg-rowb"),
        rw = re.offsetWidth || 330;
      if (por) placeRow(X0, rowY);
      else placeRow(Math.max(X0, Math.min(cxl + cwid / 2 - rw / 2, X1 - tbw - rw)), cyl + ch + u * 2.5);
    }
    glass(cxl, cyl, cwid, ch, 16);
    const mid = cxl + cwid / 2,
      L = sig === -1 || hazard,
      R = sig === 1 || hazard;
    cx.save();
    rr(cxl, cyl, cwid, ch, 16);
    cx.clip();
    for (const d of [-1, 1]) {
      if (!(d < 0 ? L : R)) continue;
      const gx = d < 0 ? cxl : cxl + cwid,
        g = cx.createLinearGradient(gx, 0, gx - d * cwid * 0.4, 0);
      g.addColorStop(0, "rgba(105,240,174," + (blink ? 0.42 : 0.1) + ")");
      g.addColorStop(1, "rgba(105,240,174,0)");
      cx.fillStyle = g;
      cx.fillRect(cxl, cyl, cwid, ch);
    }
    cx.restore();
    for (const d of [-1, 1]) {
      const on = d < 0 ? L : R,
        ax = mid + d * cwid * 0.34,
        ay = cyl + ch * 0.3,
        as = Math.min(u * 1.25, cwid * 0.07);
      if (on && blink) {
        cx.shadowColor = "#69f0ae";
        cx.shadowBlur = 14;
        cx.fillStyle = "#69f0ae";
      } else cx.fillStyle = on ? "rgba(105,240,174,.22)" : "rgba(255,255,255,.12)";
      arrowSh(ax, ay, as, d);
      cx.fill();
      cx.shadowBlur = 0;
    }
    cx.textAlign = "center";
    cx.fillStyle = kmh > lim + 3 && lim < 170 ? (blink ? "#ff5252" : "#ffab91") : "#fff";
    cx.font = "800 " + u * 2.5 + "px system-ui,sans-serif";
    cx.fillText(String(kmh), mid, cyl + ch * 0.3);
    cx.font = "700 " + u * 0.62 + "px system-ui,sans-serif";
    cx.fillStyle = rev ? "#ff8a80" : "rgba(255,255,255,.6)";
    cx.fillText(rev ? "R · GERİ · km/h" : "km/h", mid, cyl + ch * 0.55);
    {
      const lx = mid + cwid * 0.19,
        ly = cyl + ch * 0.3,
        lr = u * 0.62;
      cx.beginPath();
      cx.arc(lx, ly, lr, 0, 6.2832);
      cx.fillStyle = "#fff";
      cx.fill();
      cx.lineWidth = lr * 0.22;
      cx.strokeStyle = "#e53935";
      cx.stroke();
      cx.fillStyle = "#111";
      cx.font = "800 " + lr * (lim >= 170 ? 1.2 : 0.9) + "px system-ui,sans-serif";
      cx.fillText(lim >= 170 ? "∞" : String(lim), lx, ly + lr * 0.04);
    }
    cx.fillStyle = "rgba(255,255,255,.14)";
    cx.fillRect(cxl + cwid * 0.07, cyl + ch * 0.66, cwid * 0.86, 1);
    const ry = cyl + ch * 0.77;
    cx.font = "700 " + u * 0.82 + "px system-ui,sans-serif";
    cx.textAlign = "left";
    cx.fillStyle = "#8ee8ff";
    cx.fillText((ni.dir > 0 ? "↱ " : ni.dir < 0 ? "↰ " : "↑ ") + (ni.d != null ? ni.d.toFixed(1) + " km" : "düz"), cxl + cwid * 0.07, ry, cwid * 0.27);
    cx.textAlign = "center";
    cx.fillStyle = "#fff";
    cx.fillText("🏁 " + left + " km" + (F ? " 🚢" : ""), mid, ry, cwid * 0.3);
    cx.textAlign = "right";
    cx.fillStyle = "#ffe0b2";
    cx.fillText("⏱ " + etaTxt(eta), cxl + cwid * 0.93, ry, cwid * 0.3);
    {
      const bx = cxl + cwid * 0.07,
        bw = cwid * 0.86,
        by = cyl + ch * 0.92,
        bh = Math.max(3, u * 0.3);
      rr(bx, by - bh / 2, bw, bh, bh / 2);
      cx.fillStyle = "rgba(255,255,255,.16)";
      cx.fill();
      if (pg > 0.003) {
        const g = cx.createLinearGradient(bx, 0, bx + bw, 0);
        g.addColorStop(0, "#ff9800");
        g.addColorStop(1, "#66bb6a");
        rr(bx, by - bh / 2, Math.max(bh, bw * pg), bh, bh / 2);
        cx.fillStyle = g;
        cx.fill();
      }
      cx.textAlign = "center";
      cx.font = u * 1.05 + "px system-ui,sans-serif";
      cx.fillText(vemo(), bx + bw * pg, by - bh * 0.9);
    }
    {
      const gy = cyl + ch + u * 1.15,
        items = [
          ["⛽", fuel / TANK, "#81c784", fuel < TANK * 0.2],
          ["🚻", bladder / 100, "#ffd54f", bladder > 70],
          ["😴", fatigue / 100, "#90caf9", fatigue > 70],
          [flat ? "🛞" : "🔧", dmg / 100, "#ff8a65", dmg > 60 || flat],
        ],
        iw = u * 4.3,
        gx0 = mid - iw * 2 + u * 0.2;
      cx.textBaseline = "middle";
      items.forEach((it, k) => {
        const x = gx0 + k * iw;
        cx.textAlign = "left";
        cx.font = u * 0.95 + "px system-ui,sans-serif";
        cx.fillStyle = "#fff";
        cx.fillText(it[0], x, gy);
        const bx = x + u * 1.5,
          bw = iw - u * 2,
          bh = Math.max(3, u * 0.32);
        rr(bx, gy - bh / 2, bw, bh, bh / 2);
        cx.fillStyle = "rgba(255,255,255,.18)";
        cx.fill();
        rr(bx, gy - bh / 2, Math.max(bh, bw * Math.min(1, it[1])), bh, bh / 2);
        cx.fillStyle = it[3] && blink ? "#ff5252" : it[2];
        cx.fill();
      });
    }
    let cy = por ? cyl + ch + u * 2.6 : rowY + 4;
    const chip = (txt, col) => {
      cx.font = "700 " + u * 0.85 + "px system-ui,sans-serif";
      const w = cx.measureText(txt).width + u * 1.4,
        h = u * 1.7;
      glass(X0, cy, w, h, h / 2);
      cx.fillStyle = col;
      cx.textAlign = "left";
      cx.textBaseline = "middle";
      cx.fillText(txt, X0 + u * 0.7, cy + h / 2 + 1);
      cy += h + 4;
    };
    if (TRL) chip("🔗 Römork", "#b0bec5");
    if (cargo) chip("📦 " + GOODS[cargo.g].n + " ×" + cargo.q, "#ffe082");
    if (soil) chip("🤢 Araç kirli", "#c5e1a5");
    if (nitro > 0) chip("🔥 NİTRO " + Math.ceil(nitro) + " sn", "#ff8a65");
    if (pax) chip("🧍 " + Math.max(0, Math.round((pax.until - pos) / UPK)) + " km · +" + pax.fare + " ₺", "#b9f6ca");
    if (route.limit) chip("⏳ " + fmt(Math.max(0, route.limit - route.el)), "#fff");
    chip("⏱ " + Math.floor(sessT / 60) + " dk", "#b3e5fc");
    const ty = por ? H * 0.46 : cyl + ch + u * 2.5 + 40;
    cx.textAlign = "center";
    cx.textBaseline = "middle";
    if (msg && msg.t > 0) {
      cx.font = "700 " + u * 1.1 + "px system-ui,sans-serif";
      const tw = Math.min(W * 0.92, cx.measureText(msg.s).width + u * 2.4);
      glass(W / 2 - tw / 2, ty, tw, u * 2.3, u * 1.15);
      cx.fillStyle = "#fff";
      cx.fillText(msg.s, W / 2, ty + u * 1.17, tw - u);
    }
    if (wantedT > 0) {
      cx.font = "800 " + u * 1.3 + "px system-ui,sans-serif";
      cx.fillStyle = blink ? "#ff5252" : "#448aff";
      cx.shadowColor = cx.fillStyle;
      cx.shadowBlur = 10;
      cx.fillText("🚨 ARANIYORSUN " + "★".repeat(wl) + "☆".repeat(Math.max(0, 5 - wl)) + " " + Math.ceil(wantedT) + " sn", W / 2, ty + u * 3.8);
      cx.shadowBlur = 0;
    }
    if (foot) {
      cx.font = "700 " + u + "px system-ui,sans-serif";
      cx.fillStyle = "#fff";
      cx.fillText("🚶 Yayasın: park halindeki araca yaklaş, “Bin” düğmesine bas", W / 2, H * (por ? 0.56 : 0.34), W * 0.92);
    }
  }
  /* --- şehir bazlı ticaret + ana hub --- */
  function cStr(s) {
    let h = 0;
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 9973;
    return h;
  }
  function cityF(city, gi) {
    const x = Math.sin((cStr(city) * 3.7 + gi * 17 + 9) * 12.9898) * 43758.5453,
      h = x - Math.floor(x);
    return 0.55 + 1.05 * h;
  }
  gPrice = function (id, gi) {
    return Math.max(5, Math.round(GOODS[gi].b * cityF(stName(id), gi)));
  };
  const snC = new Map();
  stName = function (id) {
    if (!route) return ALL[0];
    const k = id + "|" + route.start + "|" + route.to;
    let r = snC.get(k);
    if (r) return r;
    const A = CT.find((c) => c[0] === route.from) || CT[0],
      B = CT.find((c) => c[0] === route.to) || CT[0],
      t = ((id * STN + ZS) * SL - route.start) / route.len;
    if (t <= 0) r = A[0];
    else if (t >= 1) r = B[0];
    else {
      const la = A[1] + (B[1] - A[1]) * t,
        lo = A[2] + (B[2] - A[2]) * t,
        co = Math.cos((la * Math.PI) / 180);
      let bd = 1e9;
      for (const c of CT) {
        if (c === A || c === B) continue;
        const d = (c[1] - la) ** 2 + ((c[2] - lo) * co) ** 2;
        if (d < bd) {
          bd = d;
          r = c[0];
        }
      }
    }
    if (snC.size > 200) snC.clear();
    snC.set(k, r);
    return r;
  };
  function bestBuyers(gi, n) {
    return CT.map((c) => ({ n: c[0], p: Math.round(GOODS[gi].b * cityF(c[0], gi)) }))
      .sort((a, b) => b.p - a.p)
      .slice(0, n);
  }
  tradeHtml = function () {
    const id = stId(),
      cp = capOf(),
      cn = stName(id);
    let h = '<div class="mks">📦 Ticaret · ' + cn + (cn === X2.hub ? " 🏠" : "") + "</div>";
    if (!cp) return h + '<div class="rw"><span>Bu araç yük taşıyamaz</span></div>';
    h +=
      '<div class="rw"><span>🔗 Römork' +
      (TRL ? " takılı" : "") +
      "</span>" +
      (VT[vt].cls === 1 ? '<button data-a="trl">' + (TRL ? "Çıkar" : "Tak 400 ₺") + "</button>" : "<button disabled>Sadece tır</button>") +
      "</div>";
    h += '<div class="rw"><span>Kapasite ' + cp + " birim" + (cargo ? " · yükte: " + GOODS[cargo.g].n + " ×" + cargo.q : "") + "</span></div>";
    if (cargo) {
      const p = gPrice(id, cargo.g),
        tot = Math.round(p * cargo.q * cargo.cond),
        pf = tot - cargo.paid;
      h +=
        '<div class="rw"><span>Burada satış fiyatı ' +
        p +
        " ₺/birim (durum %" +
        Math.round(cargo.cond * 100) +
        ')<small style="display:block;opacity:.75">📈 Kâr: ' +
        (pf >= 0 ? "+" : "") +
        pf +
        ' ₺</small></span><button data-a="tsell">Sat ' +
        tot +
        ' ₺</button></div><div class="rw"><span style="font-size:12px;opacity:.85">💡 En çok veren: ' +
        bestBuyers(cargo.g, 3)
          .map((c) => c.n + " " + c.p + " ₺")
          .join(" · ") +
        "</span></div>";
    } else
      GOODS.forEach((g, gi) => {
        const p = gPrice(id, gi),
          r = p / g.b,
          tag = r < 0.85 ? "🟢 ucuz" : r > 1.25 ? "🔴 pahalı" : "",
          b = bestBuyers(gi, 1)[0];
        h +=
          '<div class="rw"><span>' +
          g.n +
          (g.fr ? " (kırılgan)" : "") +
          " · " +
          p +
          " ₺ " +
          tag +
          '<small style="display:block;opacity:.7">↗ en çok veren: ' +
          b.n +
          " " +
          b.p +
          ' ₺</small></span><button data-a="tbuy" data-k="' +
          gi +
          '"' +
          (money < p ? " disabled" : "") +
          ">Yükle</button></div>";
      });
    return h;
  };
  function hubInit() {
    const s = $("#tg-hub");
    if (!s) return;
    [...new Set(ALL)]
      .sort((a, b) => a.localeCompare(b, "tr"))
      .forEach((n) => {
        const o = document.createElement("option");
        o.value = n;
        o.textContent = n;
        s.appendChild(o);
      });
    if (!X2.hub) {
      X2.hub = route.from;
      sx2();
    }
    s.value = X2.hub;
    if (ST.km <= 1 && route.from !== X2.hub) newRoute(X2.hub);
    s.onchange = () => {
      X2.hub = s.value;
      sx2();
      if (ST.km <= 1) newRoute(X2.hub);
    };
  }

  /* --- v16: yolcu bacakları, sinek, gerçekçi silecek, cam kırpma --- */
  function paxLook() {
    const sd = (pax && pax.sd) || 7,
      g = pax ? pax.g : "m",
      r = hs(sd + 9);
    return {
      g,
      skin: [
        [224, 172, 133],
        [198, 146, 108],
        [160, 112, 80],
      ][Math.floor(hs(sd + 1) * 3)],
      top: [
        [200, 60, 60],
        [60, 110, 190],
        [60, 150, 90],
        [150, 90, 170],
        [230, 190, 60],
        [90, 100, 110],
      ][Math.floor(hs(sd + 2) * 6)],
      hair: [
        [30, 24, 20],
        [70, 48, 30],
        [200, 170, 100],
        [20, 20, 22],
      ][Math.floor(hs(sd + 3) * 4)],
      bot: g === "m" ? (r < 0.5 ? "jeans" : "shorts") : r < 0.34 ? "skirt" : r < 0.67 ? "jeans" : "dress",
      fab:
        g === "f"
          ? [
              [200, 60, 110],
              [240, 240, 240],
              [40, 40, 60],
              [220, 150, 60],
            ][Math.floor(hs(sd + 4) * 4)]
          : [
              [150, 140, 110],
              [90, 90, 96],
              [60, 80, 60],
            ][Math.floor(hs(sd + 4) * 3)],
    };
  }
  function paxX() {
    return W * (rhd ? 0.38 : 0.62);
  }
  function paxBack(m) {
    if (!pax || foot || fy) return;
    const L = paxLook(),
      X = paxX() + Math.sin(tt * 0.7) * W * 0.004 - st * W * 0.012,
      hy = H * 0.47,
      hr = H * 0.062;
    cx.save();
    if (L.g === "f") {
      cx.fillStyle = m(L.hair);
      rr(X - hr * 1.15, hy - hr * 1.1, hr * 2.3, hr * 3.3, hr * 0.9);
      cx.fill();
    }
    cx.fillStyle = m(L.top);
    rr(X - W * 0.085, H * 0.585, W * 0.17, H * 0.5, W * 0.03);
    cx.fill();
    cx.fillStyle = "rgba(0,0,0,.14)";
    cx.fillRect(X - W * 0.085, H * 0.585, W * 0.02, H * 0.5);
    cx.fillStyle = m(L.skin.map((v) => v * 0.92));
    cx.fillRect(X - hr * 0.32, hy + hr * 0.8, hr * 0.64, hr * 0.5);
    cx.fillStyle = m(L.skin);
    cx.beginPath();
    cx.ellipse(X, hy, hr * 0.86, hr, 0, 0, 6.3);
    cx.fill();
    cx.fillStyle = m(L.hair);
    cx.beginPath();
    cx.ellipse(X, hy - hr * 0.28, hr * 0.92, hr * 0.78, 0, Math.PI, 6.2832);
    cx.fill();
    if (L.g === "m") {
      cx.fillRect(X - hr * 0.9, hy - hr * 0.3, hr * 0.18, hr * 0.5);
      cx.fillRect(X + hr * 0.72, hy - hr * 0.3, hr * 0.18, hr * 0.5);
    }
    cx.restore();
  }
  function paxLegs(m) {
    if (!pax || foot || fy) return;
    const L = paxLook(),
      X = paxX() - st * W * 0.006,
      por = H > W,
      ky = por ? H * 0.84 : H * 0.875,
      hy0 = H * 1.03,
      w0 = W * (por ? 0.13 : 0.085),
      w1 = W * (por ? 0.09 : 0.06);
    const lerp2 = (a, b, t) => a + (b - a) * t;
    cx.save();
    for (const i of [-1, 1]) {
      const x0 = X + i * w0 * 0.62,
        x1 = X + i * w0 * 0.72,
        P = (t) => [lerp2(x0, x1, t), lerp2(hy0, ky, t), lerp2(w0, w1, t)],
        seg = (t0, t1, col) => {
          const a = P(t0),
            b = P(t1);
          cx.fillStyle = col;
          cx.beginPath();
          cx.moveTo(a[0] - a[2] / 2, a[1]);
          cx.lineTo(a[0] + a[2] / 2, a[1]);
          cx.lineTo(b[0] + b[2] / 2, b[1]);
          cx.lineTo(b[0] - b[2] / 2, b[1]);
          cx.closePath();
          cx.fill();
        },
        sk = m(L.skin),
        jn = m([54, 78, 128]),
        fb = m(L.fab);
      if (L.bot === "jeans") {
        seg(0, 1, jn);
        const k = P(1);
        cx.fillStyle = jn;
        cx.beginPath();
        cx.arc(k[0], k[1], k[2] / 2, 0, 6.3);
        cx.fill();
        cx.fillStyle = "rgba(255,255,255,.14)";
        cx.fillRect(P(0.5)[0] - w1 * 0.04, P(1)[1], w1 * 0.08, P(0)[1] - P(1)[1]);
        cx.fillStyle = "rgba(255,255,255,.12)";
        cx.beginPath();
        cx.ellipse(k[0], k[1] + k[2] * 0.1, k[2] * 0.3, k[2] * 0.2, 0, 0, 6.3);
        cx.fill();
      } else {
        seg(0, 1, sk);
        const k = P(1);
        cx.fillStyle = sk;
        cx.beginPath();
        cx.arc(k[0], k[1], k[2] / 2, 0, 6.3);
        cx.fill();
        if (L.bot === "shorts") {
          cx.strokeStyle = "rgba(60,40,25,.65)";
          cx.lineWidth = Math.max(1, W * 0.0016);
          cx.beginPath();
          for (let n = 0; n < 26; n++) {
            const t = 0.42 + ((n % 13) / 13) * 0.58,
              p = P(t),
              sd = ((((n * 7) % 5) - 2) / 2) * p[2] * 0.42;
            cx.moveTo(p[0] + sd, p[1]);
            cx.lineTo(p[0] + sd + (n & 1 ? 1 : -1) * W * 0.004, p[1] - H * 0.009);
          }
          cx.stroke();
          seg(0, 0.4, fb);
        } else {
          seg(0, L.bot === "dress" ? 0.62 : 0.45, fb);
          const e = P(L.bot === "dress" ? 0.62 : 0.45);
          cx.fillStyle = "rgba(0,0,0,.18)";
          cx.fillRect(e[0] - e[2] / 2, e[1], e[2], H * 0.004);
        }
        cx.fillStyle = "rgba(255,255,255,.1)";
        cx.beginPath();
        cx.ellipse(k[0], k[1] + k[2] * 0.05, k[2] * 0.28, k[2] * 0.18, 0, 0, 6.3);
        cx.fill();
      }
    }
    if (L.bot === "skirt" || L.bot === "dress") {
      const a = (P0) => 0;
      cx.fillStyle = m(L.fab);
      cx.beginPath();
      cx.moveTo(X - w0 * 1.55, hy0);
      cx.lineTo(X + w0 * 1.55, hy0);
      cx.lineTo(X + w0 * 1.2, lerp2(hy0, ky, L.bot === "dress" ? 0.66 : 0.5));
      cx.lineTo(X - w0 * 1.2, lerp2(hy0, ky, L.bot === "dress" ? 0.66 : 0.5));
      cx.closePath();
      cx.fill();
      cx.fillStyle = "rgba(0,0,0,.15)";
      cx.fillRect(X - w0 * 1.2, lerp2(hy0, ky, L.bot === "dress" ? 0.66 : 0.5), w0 * 2.4, H * 0.004);
    }
    cx.restore();
  }
  soilFx = function () {
    if (!soil || foot || G.dataset.s || camMode !== 1) return;
    cx.save();
    for (let k = 0; k < 4; k++) {
      const t = tt * (1.3 + k * 0.37) + k * 5,
        x = W * (0.44 + k * 0.04) + Math.sin(t * 1.7) * W * 0.08 + Math.sin(t * 4.3) * W * 0.01,
        y = H * (0.5 + k * 0.05) + Math.cos(t * 1.3) * H * 0.08 + Math.sin(t * 5.1) * H * 0.01,
        s = Math.max(2, W * 0.0035),
        fl = Math.sin(tt * 70 + k) > 0;
      cx.fillStyle = "rgba(15,15,15,.92)";
      cx.beginPath();
      cx.ellipse(x, y, s * 1.3, s, t, 0, 6.3);
      cx.fill();
      cx.fillStyle = "rgba(225,232,240,.55)";
      for (const d of [-1, 1]) {
        cx.beginPath();
        cx.ellipse(x + d * s * 0.5, y - s * (fl ? 1.4 : 0.9), s * 1.5, s * 0.6, d * 0.5, 0, 6.3);
        cx.fill();
      }
    }
    cx.restore();
    if (au && !muted && !window.AKSND && tt > flyNext) {
      flyNext = tt + 1.2 + Math.random() * 1.5;
      try {
        const t = au.currentTime,
          o = au.createOscillator(),
          l = au.createOscillator(),
          lg = au.createGain(),
          g = au.createGain();
        o.type = "sawtooth";
        o.frequency.value = 150 + Math.random() * 50;
        l.frequency.value = 38;
        lg.gain.value = 0.01;
        l.connect(lg);
        lg.connect(g.gain);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.014, t + 0.08);
        g.gain.linearRampToValueAtTime(0.0001, t + 0.55);
        o.connect(g);
        g.connect(au.destination);
        o.start(t);
        l.start(t);
        o.stop(t + 0.6);
        l.stop(t + 0.6);
      } catch (e) {}
    }
  };
  let flyNext = 0,
    wpPh = 0,
    wpRun = false,
    wpNext = 0,
    wpT0 = 0;
  function wsClip(f) {
    if (camMode === 1 && !foot && !G.dataset.s) {
      cx.save();
      cx.beginPath();
      cx.moveTo(W * 0.1, H * 0.05);
      cx.lineTo(W * 0.9, H * 0.05);
      cx.lineTo(W * 0.965, H * 0.8);
      cx.lineTo(W * 0.035, H * 0.8);
      cx.closePath();
      cx.clip();
      f();
      cx.restore();
    } else f();
  }
  wiper = function () {
    if (G.dataset.s || !(camMode === 1 && !foot)) return;
    const dt = Math.min(0.1, Math.max(0, tt - wpT0));
    wpT0 = tt;
    const act = wipeM === 1 || (wipeM === 0 && rn > 0.25),
      fast = wipeM === 1 || rn > 0.6;
    if (!wpRun && act && tt >= wpNext) {
      wpRun = true;
      wpPh = 0;
    }
    if (wpRun) {
      wpPh += dt / (fast ? 0.8 : 1.05);
      if (wpPh >= 1) {
        wpPh = 0;
        wpRun = false;
        wpNext = tt + (fast ? 0.05 : 2.4);
      }
    }
    const u = wpPh < 0.5 ? wpPh * 2 : (1 - wpPh) * 2,
      e = (1 - Math.cos(Math.PI * u)) / 2,
      ang = 1.5 + (-0.12 - 1.5) * e,
      Ln = H * 0.42,
      py = H * 0.775,
      pv = [W * 0.28, W * 0.56];
    if (wpRun)
      for (let k = wdrops.length - 1; k >= 0; k--) {
        const d = wdrops[k],
          q = Math.abs(d.x - pv[0]) < Math.abs(d.x - pv[1]) ? pv[0] : pv[1],
          a = Math.atan2(d.x - q, py - d.y),
          r = Math.hypot(d.x - q, py - d.y);
        if (r > Ln * 0.2 && r < Ln * 1.02 && Math.abs(a - ang) < 0.1) wdrops.splice(k, 1);
      }
    for (const x0 of pv) {
      cx.save();
      cx.translate(x0, py);
      cx.rotate(ang);
      cx.lineCap = "round";
      cx.strokeStyle = "#6c727a";
      cx.lineWidth = Math.max(2, W * 0.004);
      cx.beginPath();
      cx.moveTo(0, 0);
      cx.lineTo(0, -Ln);
      cx.stroke();
      cx.strokeStyle = "#0a0a0c";
      cx.lineWidth = Math.max(3, W * 0.008);
      cx.beginPath();
      cx.moveTo(0, -Ln * 0.28);
      cx.lineTo(0, -Ln * 0.98);
      cx.stroke();
      cx.restore();
      cx.fillStyle = "#8a9098";
      cx.beginPath();
      cx.arc(x0, py, Math.max(3, W * 0.006), 0, 6.3);
      cx.fill();
    }
  };

  /* --- v17: sade HUD, yolcu sadece bacak, otomatik sinyal iptali --- */
  paxBack = function (m) {};
  let sigAge = 0,
    sigLast = 0;
  function x7Update(dt) {
    if (!play) return;
    const lt = $("#tg-lt"),
      cm = $("#tg-cm");
    if (lt) lt.classList.toggle("on", !!lightsOn);
    if (cm) cm.classList.toggle("on", camMode === 1);
    if (sig !== sigLast) {
      sigLast = sig;
      sigAge = 0;
    }
    if (sig && !hazard && !foot) {
      sigAge += dt;
      if ((Math.abs(px - sigX) > 0.42 && sigAge > 0.8) || sigAge > 14) {
        sig = 0;
        sigLast = 0;
        sync();
      }
    }
  }
  function hud() {
    return;
    const S = Math.min(W, H),
      u = Math.max(12, Math.min(S / 26, 15)) * (streamMode ? 1.2 : 1),
      por = H > W,
      p = 6,
      X0 = p + SA.l,
      X1 = W - p - SA.r,
      Y0 = p + SA.t,
      tbw = 4 * 44;
    const kmh = Math.round((speed / MS) * 120),
      pg = Math.min(1, Math.max(0, (pos - route.start) / route.len)),
      left = Math.max(0, Math.round(route.km * (1 - pg)));
    cx.textBaseline = "middle";
    cx.textAlign = "left";
    cx.font = "900 " + u * 0.85 + "px system-ui,sans-serif";
    const t1 = Math.round(money) + " ₺",
      t2 = clkTxt() + (LW.on && LW.ok && LW.temp != null ? " " + Math.round(LW.temp) + "°" : ""),
      w1 = cx.measureText(t1).width,
      w2 = cx.measureText(t2).width,
      ph = u * 1.9,
      pw1 = w1 + w2 + u * 3.2;
    glass(X0, Y0, pw1, ph);
    cx.fillStyle = "#ffd54f";
    cx.fillText(t1, X0 + u * 0.9, Y0 + ph / 2 + 1);
    cx.fillStyle = "#cfd8ff";
    cx.fillText(t2, X0 + u * 1.6 + w1 + u * 0.4, Y0 + ph / 2 + 1);
    const cpk3 = camMode === 1 && !foot,
      ch = foot ? 0 : cpk3 ? u * 0.1 : u * 2.3;
    let cwid = Math.min(por ? X1 - X0 : W * 0.24, 170),
      cxl,
      cyl;
    if (por) {
      cxl = (W - cwid) / 2;
      cyl = Y0 + ph + 8;
    } else {
      cxl = Math.max((W - cwid) / 2, X0 + pw1 + 10);
      cwid = Math.min(cwid, X1 - tbw - 8 - cxl);
      cyl = Y0;
    }
    const mid = cxl + cwid / 2,
      sf = "system-ui,sans-serif";
    if (!foot && !cpk3) {
      glass(cxl, cyl, cwid, ch);
      const over = kmh > lim + 3 && lim < 170,
        y1 = cyl + ch * 0.5,
        tx = String(kmh);
      cx.font = "900 " + u * 1.6 + "px " + sf;
      const nw = cx.measureText(tx).width;
      cx.textAlign = "left";
      cx.fillStyle = over ? (blink ? "#ff5252" : "#ffab91") : "#fff";
      cx.fillText(tx, cxl + u * 0.9, y1);
      cx.font = "900 " + u * 0.55 + "px " + sf;
      cx.fillStyle = rev ? "#ff8a80" : "#8ea0e8";
      cx.fillText(rev ? "R" : "KM/H", cxl + u * 0.9 + nw + 4, y1 + u * 0.4);
      const lx = cxl + cwid - u * 1.25,
        lr = u * 0.8;
      cx.fillStyle = "#fff";
      cx.fillRect(lx - lr, y1 - lr, lr * 2, lr * 2);
      cx.fillStyle = "#e53935";
      cx.fillRect(lx - lr, y1 - lr, lr * 2, 3);
      cx.fillRect(lx - lr, y1 + lr - 3, lr * 2, 3);
      cx.fillRect(lx - lr, y1 - lr, 3, lr * 2);
      cx.fillRect(lx + lr - 3, y1 - lr, 3, lr * 2);
      cx.fillStyle = "#111";
      cx.textAlign = "center";
      cx.font = "900 " + lr * (lim >= 170 ? 1.2 : 0.95) + "px " + sf;
      cx.fillText(lim >= 170 ? "∞" : String(lim), lx, y1 + 1);
    }
    /* göstergeler: sadece gerektiğinde, solda ince piksel çubuklar */
    const gi = [
      ["YAKIT", fuel / TANK, "#81c784", fuel < TANK * 0.2, 1],
      ["TUVALET", bladder / 100, "#ffd54f", bladder > 70, bladder > 45],
      ["UYKU", fatigue / 100, "#90caf9", fatigue > 70, fatigue > 45],
      [flat ? "LASTİK" : "HASAR", dmg / 100, "#ff8a65", dmg > 60 || flat, dmg > 15 || flat],
    ].filter((g) => g[4]);
    const bw = u * 8.6,
      rh = u * 1.45;
    let gy = por ? cyl + ch + 8 : Y0 + ph + 8;
    const gx = X0;
    cx.font = "900 " + u * 0.72 + "px " + sf;
    cx.textAlign = "left";
    for (const g of gi) {
      const fl = g[3] && Math.floor(tt * 4) % 2;
      cx.fillStyle = "rgba(7,11,38,.78)";
      cx.fillRect(gx, gy, bw, rh);
      cx.fillStyle = fl ? "#ff5252" : "#cfd8ff";
      cx.fillText(g[0], gx + 4, gy + rh / 2 + 1);
      const n = 8,
        x2 = gx + bw * 0.5,
        cw = (bw * 0.5 - 5) / n;
      for (let k = 0; k < n; k++) {
        cx.fillStyle = (k + 0.5) / n <= g[1] ? (fl ? "#ff5252" : g[2]) : "rgba(255,255,255,.16)";
        cx.fillRect(x2 + k * cw, gy + rh * 0.3, cw - 1.5, rh * 0.4);
      }
      gy += rh + 3;
    }
    {
      const re = $("#tg-rowb"),
        rw = re.offsetWidth || 150;
      placeRow(por ? Math.max(X0, mid - rw / 2) : Math.max(X0, Math.min(mid - rw / 2, X1 - tbw - rw)), cyl + ch + 6);
    }
    let yy = cyl + ch + 6 + 34;
    /* rozetler: kısa, sağ üstte değil solda altta */
    const bits = [];
    if (TRL) bits.push(["RÖMORK", "#b0bec5"]);
    if (cargo) bits.push([GOODS[cargo.g].n.toUpperCase() + " x" + cargo.q, "#ffe082"]);
    if (soil) bits.push(["KİRLİ", "#c5e1a5"]);
    if (nitro > 0) bits.push(["NİTRO " + Math.ceil(nitro), "#ff8a65"]);
    if (pax) bits.push(["YOLCU +" + pax.fare + " ₺", "#b9f6ca"]);
    if (route.limit) bits.push([fmt(Math.max(0, route.limit - route.el)), "#fff"]);
    if (bits.length && !foot) {
      cx.font = "900 " + u * 0.72 + "px " + sf;
      cx.textAlign = "left";
      const hh = u * 1.45;
      let by = Math.max(gy + 3, Y0 + ph + 8);
      if (!por && by + bits.length * (hh + 3) > H * 0.62) {
      }
      bits.slice(0, 3).forEach((b) => {
        const w = cx.measureText(b[0]).width + u;
        cx.fillStyle = "rgba(7,11,38,.78)";
        cx.fillRect(gx, by, w, hh);
        cx.fillStyle = b[1];
        cx.fillText(b[0], gx + u * 0.5, by + hh / 2 + 1);
        by += hh + 3;
      });
    }
    const ty = por ? Math.max(yy + 4, H * 0.4) : yy + 6;
    cx.textAlign = "center";
    cx.textBaseline = "middle";
    if (msg && msg.t > 0) {
      cx.font = "900 " + u * 0.95 + "px " + sf;
      const tw = Math.min(W * 0.8, cx.measureText(msg.s).width + u * 2.4);
      glass(W / 2 - tw / 2, ty, tw, u * 2.1);
      cx.fillStyle = "#fff";
      cx.fillText(msg.s, W / 2, ty + u * 1.05, tw - u);
    }
    if (wantedT > 0) {
      cx.font = "900 " + u * 1.1 + "px " + sf;
      cx.fillStyle = blink ? "#ff5252" : "#448aff";
      cx.fillText("ARANIYORSUN " + "★".repeat(wl) + "☆".repeat(Math.max(0, 5 - wl)) + " " + Math.ceil(wantedT) + " sn", W / 2, ty + u * 3.4);
    }
    if (foot) {
      cx.font = "900 " + u * 0.9 + "px " + sf;
      cx.fillStyle = "#fff";
      cx.fillText("YAYASIN: araca yaklaş, “Bin” düğmesine bas", W / 2, H * (por ? 0.56 : 0.34), W * 0.92);
    }
  }

  /* --- v18: gerçek hava durumu ve saat (Open-Meteo) --- */
  const LW = { on: false, ok: false, rn: 0, sn: 0, fg: 0, off: 3, sr: 7, ss: 17, temp: null, code: -1, key: "", t: 0, city: "", cache: new Map(), busy: false };
  function dlFall() {
    const d = new Date(),
      doy = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5),
      dl = 12.2 - 2.9 * Math.cos((2 * Math.PI * (doy + 10)) / 365);
    LW.sr = 12.4 - dl / 2;
    LW.ss = 12.4 + dl / 2;
  }
  dlFall();
  function locNow() {
    if (!route) return [39.9, 32.8];
    const A = CT.find((c) => c[0] === route.from) || CT[0],
      B = CT.find((c) => c[0] === route.to) || CT[0],
      t = Math.max(0, Math.min(1, (pos - route.start) / route.len));
    return [A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t];
  }
  function nearCity(la, lo) {
    let bd = 1e9,
      r = "";
    const co = Math.cos((la * Math.PI) / 180);
    for (const c of CT) {
      const d = (c[1] - la) ** 2 + ((c[2] - lo) * co) ** 2;
      if (d < bd) {
        bd = d;
        r = c[0];
      }
    }
    return r;
  }
  function clkHr() {
    const n = new Date();
    return LW.ok ? (n.getUTCHours() + n.getUTCMinutes() / 60 + n.getUTCSeconds() / 3600 + LW.off + 24) % 24 : n.getHours() + n.getMinutes() / 60 + n.getSeconds() / 3600;
  }
  function liveHr() {
    const t = clkHr(),
      sr = LW.sr,
      ss = LW.ss;
    if (t >= sr && t <= ss) return 6 + (12 * (t - sr)) / (ss - sr);
    const N = 24 - (ss - sr),
      u = (t > ss ? t - ss : t + 24 - ss) / N;
    return (18 + 6 * u) % 24;
  }
  function clkTxt() {
    if (!LW.on) return String(Math.floor(hr)).padStart(2, "0") + ":" + String(Math.floor((hr % 1) * 60)).padStart(2, "0");
    const t = clkHr();
    return String(Math.floor(t)).padStart(2, "0") + ":" + String(Math.floor((t % 1) * 60)).padStart(2, "0");
  }
  function wxTxt() {
    const e = rn > 0.5 ? "🌧" : sn > 0.5 ? "❄️" : fg > 0.5 ? "🌫" : NF > 0.6 ? "🌙" : "☀️";
    return e + (LW.on && LW.ok && LW.temp != null ? " " + Math.round(LW.temp) + "°" : "");
  }
  const WD = [
    [0, "Hava açık", 0, 0, 0],
    [1, "Hava açık", 0, 0, 0],
    [2, "Parçalı bulutlu", 0, 0, 0],
    [3, "Parçalı bulutlu", 0, 0, 0],
    [45, "Sisli", 0, 0, 0.85],
    [48, "Sisli", 0, 0, 0.85],
    [51, "Çiseleyen yağmur", 0.25, 0, 0],
    [53, "Çiseleyen yağmur", 0.35, 0, 0],
    [55, "Çiseleyen yağmur", 0.5, 0, 0],
    [56, "Dondurucu yağmur", 0.45, 0, 0],
    [57, "Dondurucu yağmur", 0.6, 0, 0],
    [61, "Yağmurlu", 0.45, 0, 0],
    [63, "Yağmurlu", 0.6, 0, 0],
    [65, "Yağmurlu", 0.68, 0, 0],
    [66, "Dondurucu yağmur", 0.55, 0, 0],
    [67, "Dondurucu yağmur", 0.68, 0, 0],
    [71, "Karlı", 0, 0.4, 0],
    [73, "Karlı", 0, 0.7, 0],
    [75, "Karlı", 0, 1, 0],
    [77, "Karlı", 0, 0.4, 0],
    [80, "Sağanak yağış", 0.5, 0, 0],
    [81, "Sağanak yağış", 0.62, 0, 0],
    [82, "Sağanak yağış", 0.7, 0, 0],
    [85, "Karla karışık sağanak", 0, 0.6, 0],
    [86, "Karla karışık sağanak", 0, 1, 0],
    [95, "Gök gürültülü fırtına", 1, 0, 0],
    [96, "Gök gürültülü fırtına", 1, 0, 0],
    [99, "Gök gürültülü fırtına", 1, 0, 0],
  ];
  async function lwFetch(la, lo) {
    if (LW.busy) return;
    const k = la.toFixed(1) + "," + lo.toFixed(1),
      c = LW.cache.get(k);
    if (c && Date.now() - c.at < 6e5) {
      lwApply(c.d, la, lo);
      return;
    }
    LW.busy = true;
    try {
      const r = await fetch(
        "https://api.open-meteo.com/v1/forecast?latitude=" +
          la.toFixed(2) +
          "&longitude=" +
          lo.toFixed(2) +
          "&current=temperature_2m,weather_code&daily=sunrise,sunset&timezone=auto&forecast_days=1",
      );
      if (!r.ok) throw 0;
      const d = await r.json();
      LW.cache.set(k, { d, at: Date.now() });
      if (LW.cache.size > 40) LW.cache.delete(LW.cache.keys().next().value);
      lwApply(d, la, lo);
    } catch (e) {
      LW.ok = false;
    }
    LW.busy = false;
  }
  function lwApply(d, la, lo) {
    try {
      const cur = d.current,
        hm = (s) => {
          const m = /T(\d+):(\d+)/.exec(s);
          return +m[1] + +m[2] / 60;
        };
      LW.off = (d.utc_offset_seconds || 0) / 3600;
      if (d.daily && d.daily.sunrise && d.daily.sunrise[0]) {
        LW.sr = hm(d.daily.sunrise[0]);
        LW.ss = hm(d.daily.sunset[0]);
      }
      const w = WD.find((x) => x[0] === cur.weather_code) || WD[0];
      LW.rn = w[2];
      LW.sn = w[3];
      LW.fg = w[4];
      LW.temp = cur.temperature_2m;
      LW.ok = true;
      LW.key = la.toFixed(1) + "," + lo.toFixed(1);
      if (LW.code !== w[0]) {
        const first = LW.code === -1;
        LW.code = w[0];
        LW.city = nearCity(la, lo);
        if (!first || w[2] || w[3] || w[4]) toast((w[3] ? "❄️ " : w[2] ? "🌧 " : w[4] ? "🌫 " : "☀️ ") + LW.city + ": " + w[1] + " · " + Math.round(LW.temp) + "°");
      }
    } catch (e) {
      LW.ok = false;
    }
  }
  function x8Update(dt) {
    if (!play || !LW.on) return;
    LW.t -= dt;
    if (LW.t <= 0) {
      LW.t = 15;
      const [la, lo] = locNow();
      if (!LW.ok || la.toFixed(1) + "," + lo.toFixed(1) !== LW.key || LW.t < -1) lwFetch(la, lo);
    }
    if (Math.floor(tt) % 90 === 0 && tt % 1 < dt) {
      const [la, lo] = locNow();
      LW.cache.delete(la.toFixed(1) + "," + lo.toFixed(1));
      lwFetch(la, lo);
    }
  }
  $("#tg-lw").checked = LW.on;
  $("#tg-lw").onchange = (e) => {
    LW.on = e.target.checked;
    X2.lw = +LW.on;
    sx2();
    LW.t = 0;
    if (!LW.on) {
      LW.ok = false;
      LW.code = -1;
    }
  };

  /* v19: yatay kilit */
  (function () {
    const r = document.createElement("div");
    r.id = "rot";
    r.innerHTML = "<i>📱</i>Telefonu yatay çevir<small>Asphalt King yalnızca yatay modda oynanır.</small>";
    document.body.appendChild(r);
    const lk = () => {
      try {
        const o = screen.orientation;
        if (o && o.lock) o.lock("landscape").catch(() => {});
      } catch (e) {}
    };
    window.lockLand = lk;
    document.addEventListener("pointerdown", lk, { once: true });
    addEventListener("orientationchange", lk);
    window.isPort = () => innerHeight > innerWidth;
  })();

  /* --- v20: acil durum araçları, siren sesleri, gösterge cilası --- */
  VT.fire = { ms: 0.95, tank: 180, cons: 1.1, name: "İtfaiye", cls: 1 };
  PRICE.fire = 85000;
  SPC.fire = "#d32f2f";
  WS.fire = 1.08;
  EP.fire = EP.bus || EP.truck;
  HP.fire = { s: 1 };
  if (typeof CAP !== "undefined") CAP.fire = 0;
  VS.fire = [
    1.02,
    0.36,
    [
      ["B", -0.5, 0.88, 1, 0.62],
      ["W", -0.44, 1.0, 0.88, 0.05],
      ["K", -0.44, 0.97, 0.88, 0.012],
      ["W", -0.5, 0.52, 1, 0.05],
      ["K", -0.4, 0.8, 0.8, 0.012],
      ["K", -0.5, 0.3, 1, 0.05],
      ["b", -0.5, 0.3, 1, 0.08],
    ],
  ];
  const EMT = { police: 1, ambulance: 1, fire: 1 },
    X10 = { mySir: false, nxt: 18, pd: 1e9, dop: 0, sg: null, warn: 0 };
  let EMF = 0;
  const dv0 = dv;
  dv = function (X, Y, w, t, col, br, sg) {
    dv0(X, Y, w, t, col, br, sg);
    if (EMF) {
      EMF = 0;
      if (!AKD) lbar(X, Y, w, t);
    }
  };
  function lbar(X, Y, w, t) {
    w *= WS[t] || 1;
    const S = VS[t] || VS.sedan;
    let top = 0.9;
    for (const q of S[2]) if (q[0] === "B") top = Math.max(top, q[2]);
    if (t === "fire") top = 1.04;
    const h = w * S[0],
      y = Y - top * h - w * 0.03,
      bw = w * 0.46,
      bh = Math.max(2, w * 0.06),
      ph = Math.floor(tt * 7) % 2,
      c0 = "#ff1744",
      c1 = t === "police" ? "#2979ff" : "#f5f5f5";
    cx.fillStyle = "#222";
    cx.fillRect(X - bw / 2 - 1, y - 1, bw + 2, bh + 2);
    cx.fillStyle = ph ? "#5a1020" : c0;
    cx.fillRect(X - bw / 2, y, bw / 2, bh);
    cx.fillStyle = ph ? c1 : t === "police" ? "#10244a" : "#777";
    cx.fillRect(X, y, bw / 2, bh);
    if (w > 6) {
      cx.save();
      cx.globalCompositeOperation = "lighter";
      const gx = X + (ph ? 1 : -1) * bw * 0.25,
        gr = w * 0.7,
        g = cx.createRadialGradient(gx, y + bh / 2, 1, gx, y + bh / 2, gr);
      const gc = ph ? (t === "police" ? "41,121,255" : "230,240,255") : "255,23,68";
      g.addColorStop(0, "rgba(" + gc + ",.55)");
      g.addColorStop(1, "rgba(" + gc + ",0)");
      cx.fillStyle = g;
      cx.fillRect(gx - gr, y - gr, gr * 2, gr * 2);
      cx.restore();
    }
  }
  function emFx() {
    if (G.dataset.s || !play) return;
    let a = X10.mySir && EMT[vt] && !foot ? 0.1 : 0;
    for (const c of cars)
      if (c.em && !c.wreck) {
        const d = Math.abs(c.z - pos) / SL;
        if (d < 45) a = Math.max(a, 0.12 * (1 - d / 45));
      }
    if (a < 0.01) return;
    const ph = Math.floor(tt * 7) % 2,
      g = cx.createLinearGradient(ph ? 0 : W, 0, ph ? W * 0.55 : W * 0.45, 0);
    g.addColorStop(0, ph ? "rgba(255,30,60," + a + ")" : "rgba(40,110,255," + a + ")");
    g.addColorStop(1, "rgba(0,0,0,0)");
    cx.save();
    cx.globalCompositeOperation = "lighter";
    cx.fillStyle = g;
    cx.fillRect(0, 0, W, H);
    cx.restore();
  }
  function spawnEm() {
    const t = pick(["police", "ambulance", "fire", "police", "ambulance"]),
      lane = Math.abs(px - 0.36) < Math.abs(px - 0.72) ? 0.36 : 0.72,
      v = Math.max(speed * 1.3, MS * 0.85);
    cars.push({ x: lane, z: pos - SL * 55, v, v0: v, t, col: SPC[t], em: t });
    toast((t === "police" ? "🚓 Polis" : t === "ambulance" ? "🚑 Ambulans" : "🚒 İtfaiye") + " arkandan geliyor – yol ver!");
  }
  function sirF(ty, t) {
    if (ty === "ambulance") return Math.floor(t * 1.6) % 2 ? 770 : 960;
    if (ty === "police") {
      const m = t % 14;
      return m < 9 ? 650 + 650 * (0.5 - 0.5 * Math.cos(t * 2.07)) : 700 + 700 * ((t * 5) % 1);
    }
    return t % 9 < 0.8 ? 330 : 420 + 380 * (0.5 - 0.5 * Math.cos(t * 1.76));
  }
  function sirEnsure() {
    if (X10.sg || !au) return;
    try {
      const g = au.createGain();
      g.gain.value = 0;
      const o = au.createOscillator(),
        o2 = au.createOscillator(),
        f = au.createBiquadFilter(),
        g2 = au.createGain();
      o.type = "sawtooth";
      o2.type = "square";
      f.type = "bandpass";
      f.frequency.value = 1200;
      f.Q.value = 0.6;
      g2.gain.value = 0.35;
      o.connect(f);
      o2.connect(g2);
      g2.connect(f);
      f.connect(g);
      if (au.createStereoPanner) {
        const p = au.createStereoPanner();
        g.connect(p);
        p.connect(au.destination);
        X10.pan = p;
      } else g.connect(au.destination);
      o.start();
      o2.start();
      X10.o = o;
      X10.o2 = o2;
      X10.sg = g;
      X10.f = f;
    } catch (e) {
      X10.sg = null;
    }
  }
  function sirTick(dt) {
    if (!au) return;
    sirEnsure();
    if (!X10.sg) return;
    const now = au.currentTime;
    let best = null,
      bd = 1e9;
    for (const c of cars)
      if (c.em && !c.wreck) {
        const d = Math.abs(c.z - pos);
        if (d < bd) {
          bd = d;
          best = c;
        }
      }
    let vol = 0,
      ty = null,
      pn = 0,
      fl = 2200;
    const live = play && !G.dataset.s && !muted && !fy;
    if (live && best && bd < SL * 110) {
      const d = bd / SL;
      vol = Math.pow(1 - d / 110, 1.5) * 0.2;
      ty = best.em;
      pn = Math.max(-1, Math.min(1, (best.x - px) * 1.4));
      const cl = (X10.pd - bd) / Math.max(dt, 0.001);
      X10.dop += (Math.max(-1, Math.min(1, cl / (MS * 0.5))) - X10.dop) * Math.min(1, dt * 5);
      fl = 800 + 1800 * (1 - d / 110);
    } else X10.dop *= 0.9;
    X10.pd = best ? bd : 1e9;
    if (live && X10.mySir && EMT[vt] && !foot && 0.11 > vol) {
      vol = 0.11;
      ty = vt;
      pn = 0;
      fl = 2200;
      X10.dop = 0;
    }
    const f = ty ? sirF(ty, tt) * (1 + X10.dop * 0.07) : 800;
    X10.o.frequency.setTargetAtTime(f, now, ty === "ambulance" ? 0.008 : 0.03);
    X10.o2.frequency.setTargetAtTime(f * 0.5, now, 0.03);
    window.AKSND && window.__sir && __sir(vol, 1 + X10.dop * 0.07);
    X10.sg.gain.setTargetAtTime(window.AKSND ? 0 : vol, now, 0.08);
    X10.f.frequency.setTargetAtTime(fl, now, 0.1);
    if (X10.pan) X10.pan.pan.setTargetAtTime(pn, now, 0.1);
  }
  function x10Update(dt) {
    if (!play || fy || G.dataset.s) return;
    const sr = $("#tg-sr");
    if (!EMT[vt] || foot) {
      if (X10.mySir) {
        X10.mySir = false;
        sr.classList.remove("on");
      }
    }
    const hh = !(EMT[vt] && !foot);
    if (sr.hidden !== hh) sr.hidden = hh;
    X10.nxt -= dt;
    if (X10.nxt <= 0) {
      X10.nxt = 150 + Math.random() * 150;
      if (!foot && !cars.some((c) => c.em)) spawnEm();
    }
    X10.warn -= dt;
    for (const e of cars) {
      if (!e.em) continue;
      if (e.wreck) {
        if (!e.fn) {
          e.fn = 1;
          money = Math.max(0, money - 800);
          toast("🚨 Acil durum aracına çarptın! −800 ₺");
        }
        continue;
      }
      for (const d of cars)
        if (d !== e && !d.em && !d.wreck && d.ch == null && d.z > e.z && d.z - e.z < SL * 35 && Math.abs(d.x - e.x) < 0.3 && tt - (d.yt || -9) > 4) {
          d.yt = tt;
          startChange(d, true);
        }
      if (!foot && e.z < pos && pos - e.z < SL * 12 && Math.abs(e.x - px) < 0.3 && X10.warn <= 0) {
        X10.warn = 7;
        toast("🚨 Yol ver! Şerit değiştir");
      }
    }
    if (X10.mySir && EMT[vt] && !foot)
      for (const d of cars)
        if (!d.em && !d.wreck && d.ch == null && d.z > pos && d.z - pos < SL * 35 && Math.abs(d.x - px) < 0.3 && tt - (d.yt || -9) > 4) {
          d.yt = tt;
          startChange(d, true);
        }
  }
  $("#tg-sr").onclick = () => {
    X10.mySir = !X10.mySir;
    $("#tg-sr").classList.toggle("on", X10.mySir);
    toast(X10.mySir ? "🚨 Siren açık" : "🚨 Siren kapalı");
  };

  /* --- v20: 16-bit menü --- */
  (function () {
    const mm = $("#tg-mm"),
      cv = document.createElement("canvas");
    cv.id = "pxc";
    mm.insertBefore(cv, mm.firstChild);
    const c2 = cv.getContext("2d");
    let PW = 192,
      PH = 108,
      img,
      buf,
      u32;
    function fit() {
      PH = 108;
      PW = Math.max(170, Math.round(PH * Math.max(1.3, innerWidth / innerHeight)));
      cv.width = PW;
      cv.height = PH;
      img = c2.createImageData(PW, PH);
      u32 = new Uint32Array(img.data.buffer);
      ttl();
    }
    const HC = {};
    function hx(c) {
      if (HC[c] != null) return HC[c];
      const n = parseInt(c.slice(1), 16);
      return (HC[c] = (255 << 24) | ((n & 255) << 16) | (n & 0xff00) | (n >> 16));
    }
    function rgb3(c) {
      const n = parseInt(c.slice(1), 16);
      return [n >> 16, (n >> 8) & 255, n & 255];
    }
    function pk(a) {
      return (255 << 24) | ((a[2] & 255) << 16) | ((a[1] & 255) << 8) | (a[0] & 255);
    }
    function mx(a, b, t) {
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
    }
    function R(x, y, w, h, c) {
      x |= 0;
      y |= 0;
      w |= 0;
      h |= 0;
      if (x < 0) {
        w += x;
        x = 0;
      }
      if (y < 0) {
        h += y;
        y = 0;
      }
      if (x + w > PW) w = PW - x;
      if (y + h > PH) h = PH - y;
      for (let j = 0; j < h; j++) {
        const o = (y + j) * PW + x;
        for (let i = 0; i < w; i++) u32[o + i] = c;
      }
    }
    function P1(x, y, c) {
      x |= 0;
      y |= 0;
      if (x >= 0 && y >= 0 && x < PW && y < PH) u32[y * PW + x] = c;
    }
    function disc(cx0, cy0, r, c) {
      for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + r * 0.6) P1(cx0 + x, cy0 + y, c);
    }
    const SKY = {
      d: ["#2b6ccf", "#3f86e0", "#5aa0ec", "#7bb8f5", "#a3d0fa", "#cbe6fc"],
      s: ["#2a1b5e", "#5b2a7e", "#a0407a", "#e0605a", "#f59a4a", "#ffd27a"],
      n: ["#050a1c", "#08122e", "#0c1a40", "#122552", "#1a3266", "#244078"],
    };
    const SK = {};
    for (const k in SKY) SK[k] = SKY[k].map(rgb3);
    const sm = (a, b, x) => {
      const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
      return t * t * (3 - 2 * t);
    };
    function hsh(n) {
      n = Math.imul(n ^ (n >>> 15), 2246822507);
      n = Math.imul(n ^ (n >>> 13), 3266489909);
      return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
    }
    /* başlık bitmap */
    const GL = {
      A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
      S: ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
      F: ["11111", "10000", "10000", "11110", "10000", "10000", "10000"],
      L: ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
      T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
      K: ["10001", "10010", "10100", "11000", "10100", "10010", "10001"],
      R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
      I: ["11111", "00100", "00100", "00100", "00100", "00100", "11111"],
      P: ["11110", "10001", "10001", "11110", "10000", "10000", "10000"],
      H: ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],
      N: ["10001", "11001", "10101", "10101", "10011", "10001", "10001"],
      G: ["01111", "10000", "10000", "10011", "10001", "10001", "01111"],
    };
    const TW = 150,
      TH = 22;
    let tcv = document.createElement("canvas");
    tcv.width = TW;
    tcv.height = TH;
    (function () {
      const t = tcv.getContext("2d");
      const lines = [
        ["ASPHALT", ["#ffffff", "#f1f6ff", "#dbe8ff", "#bdd4ff", "#9bbcf7", "#7ea4e6", "#6a90d2"], "#18265c"],
        ["KING", ["#fff3b0", "#ffe066", "#ffcc33", "#ffb300", "#ff9800", "#f57c00", "#e65100"], "#6e2a00"],
      ];
      let x0 = 3;
      const pix = [];
      for (const [txt, cols, ex] of lines) {
        for (const ch of txt) {
          const g = GL[ch];
          for (let r = 0; r < 7; r++) for (let c = 0; c < 5; c++) if (g[r][c] === "1") pix.push([x0 + c * 2, 2 + r * 2, cols[r], ex]);
          x0 += 12;
        }
        x0 += 6;
      }
      t.fillStyle = "#000";
      for (const p of pix) for (let k = 0; k <= 2; k++) t.fillRect(p[0] - 1 + k, p[1] - 1 + k, 4, 4);
      for (const p of pix) {
        t.fillStyle = p[3];
        for (let k = 1; k <= 2; k++) t.fillRect(p[0] + k, p[1] + k, 2, 2);
      }
      for (const p of pix) {
        t.fillStyle = p[2];
        t.fillRect(p[0], p[1], 2, 2);
      }
    })();
    const h1 = mm.querySelector("h1");
    function ttl() {
      const s = Math.max(2, Math.floor(Math.min(innerWidth * 0.44, 470) / TW));
      h1.style.width = TW * s + "px";
      h1.style.height = TH * s + "px";
      if (!h1.style.backgroundImage) h1.style.backgroundImage = "url(" + tcv.toDataURL() + ")";
    }
    /* sahne */
    const stars = [];
    for (let i = 0; i < 70; i++) stars.push([hsh(i * 3 + 1), hsh(i * 3 + 2), hsh(i * 3 + 3)]);
    function cl(x, y, w, c) {
      R(x + 1, y, w - 2, 1, c);
      R(x, y + 1, w, 1, c);
      R(x + 2, y - 1, w - 5, 1, c);
    }
    function scene(t) {
      const T = clkHr ? clkHr() : new Date().getHours(),
        wd = sm(5.6, 7.6, T) * (1 - sm(17, 19, T)),
        ws = Math.min(1, Math.max(0, 1 - Math.abs(T - 6.4) / 1.5) + Math.max(0, 1 - Math.abs(T - 18.2) / 1.5)),
        wn = Math.max(0, 1 - wd - ws),
        nt = wn;
      const hy = Math.floor(PH * 0.56),
        bh = hy / 6;
      const sc = SK.d.map((_, k) => {
        const a = SK.d[k],
          b = SK.s[k],
          c = SK.n[k],
          s = wd + ws + wn || 1;
        return [(a[0] * wd + b[0] * ws + c[0] * wn) / s, (a[1] * wd + b[1] * ws + c[1] * wn) / s, (a[2] * wd + b[2] * ws + c[2] * wn) / s];
      });
      for (let k = 0; k < 6; k++) {
        const y0 = Math.floor(k * bh),
          y1 = Math.floor((k + 1) * bh);
        R(0, y0, PW, y1 - y0, pk(sc[k]));
        if (k < 5) {
          const nc = pk(sc[k + 1]);
          for (let r = 0; r < 2; r++) for (let x = r % 2; x < PW; x += 2) P1(x, y1 - 1 - r + 0, nc);
        }
      }
      if (nt > 0.15)
        for (const s of stars) {
          const tw = (Math.floor(s[0] * PW) * 7 + Math.floor(t * 2 + s[2] * 9)) % 5 !== 0;
          if (tw && s[1] * hy < hy * 0.9) P1(s[0] * PW, s[1] * hy * 0.9, pk(mx([30, 40, 70], [255, 255, 255], Math.min(1, nt * 1.2))));
        }
      const sp = ((T + 24 - 6) % 24) / 12,
        mp = ((T + 24 - 18) % 24) / 12;
      if (wd + ws > 0.2) {
        const a = Math.min(1, sp),
          x = sp <= 1 ? PW * (0.08 + 0.84 * a) : -20,
          y = hy - Math.sin(a * Math.PI) * hy * 0.8 - 4;
        disc(x | 0, y | 0, 7, hx("#ff9f1c"));
        disc(x | 0, y | 0, 5, hx("#ffd54f"));
        disc((x - 1) | 0, (y - 1) | 0, 3, hx("#fff3a0"));
      }
      if (nt > 0.25) {
        const a = Math.min(1, mp),
          x = mp <= 1 ? PW * (0.08 + 0.84 * a) : -20,
          y = hy - Math.sin(a * Math.PI) * hy * 0.78 - 4;
        disc(x | 0, y | 0, 6, hx("#cfd8f0"));
        P1(x - 2, y - 1, hx("#aab4d4"));
        P1(x + 1, y + 2, hx("#aab4d4"));
        P1(x + 2, y - 2, hx("#aab4d4"));
      }
      const cc = pk(mx([255, 255, 255], [70, 84, 130], Math.min(1, nt + ws * 0.3)));
      for (let i = 0; i < 5; i++) {
        const w = 14 + (i % 3) * 6,
          x = ((i * 53 + t * (3 + i)) % (PW + 40)) - 20,
          y = 8 + ((i * 17) % (hy * 0.45));
        cl(x | 0, y | 0, w, cc);
      }
      const dayK = Math.min(1, wd + ws * 0.5),
        mt1 = pk(mx([30, 40, 70], [110, 140, 190], dayK)),
        mt2 = pk(mx([14, 20, 40], [70, 100, 140], dayK));
      for (let x = 0; x < PW; x++) {
        const o1 = x + t * 1.5,
          h = hy - 14 - Math.floor(7 * Math.sin(o1 * 0.045) + 5 * Math.sin(o1 * 0.11 + 2) + 3 * Math.sin(o1 * 0.3));
        R(x, h, 1, hy - h, mt1);
        const o2 = x + t * 4,
          h2 = hy - 6 - Math.floor(5 * Math.sin(o2 * 0.07 + 1) + 3 * Math.sin(o2 * 0.19) + 2 * Math.sin(o2 * 0.41));
        R(x, h2, 1, hy - h2, mt2);
        if (h < hy - 14 - 9) P1(x, h, hx("#e8f0ff"));
      }
      {
        const bc = pk(mx([10, 14, 30], [70, 86, 120], dayK)),
          off = Math.floor(t * 7);
        let x = -(off % 200);
        let i = Math.floor(off / 200) * 40;
        while (x < PW) {
          const w = 7 + Math.floor(hsh(i) * 9),
            h = 6 + Math.floor(hsh(i + 99) * 18);
          R(x, hy - h, w, h, bc);
          for (let wy = hy - h + 2; wy < hy - 1; wy += 3)
            for (let wx = x + 1; wx < x + w - 1; wx += 3) {
              const lit = hsh(i * 31 + wx * 7 + wy) > 0.45;
              if (nt > 0.2 && lit) P1(wx, wy, hx("#ffd54f"));
              else if (dayK > 0.5) P1(wx, wy, hx("#9db4d8"));
            }
          x += w + 1;
          i++;
        }
      }
      /* zemin ve yol */
      const gn = [mx([20, 40, 30], [90, 170, 70], dayK), mx([16, 34, 26], [78, 150, 60], dayK)],
        rd = [mx([20, 22, 30], [90, 94, 104], dayK), mx([24, 26, 34], [100, 104, 114], dayK)];
      const sway = Math.sin(t * 0.35) * 10;
      for (let y = hy; y < PH; y++) {
        const v = (y - hy + 1) / (PH - hy),
          z = 1 / (v + 0.04),
          ph = (((z * 1.4 - t * 7) % 2) + 2) % 2,
          k = ph < 1 ? 0 : 1,
          mid = PW / 2 + sway * v * v,
          rw = 2 + v * PW * 0.4,
          rb = rw * 0.12 + 0.6,
          gc = pk(gn[k]),
          rc = pk(rd[k]),
          ru = hx(k ? "#e53935" : "#f5f5f5");
        const xa = Math.floor(mid - rw - rb),
          xb = Math.ceil(mid + rw + rb);
        R(0, y, PW, 1, gc);
        R(xa, y, xb - xa, 1, ru);
        R(Math.floor(mid - rw), y, Math.ceil(rw * 2), 1, rc);
        if (ph < 0.55 && v > 0.05) {
          const dw = Math.max(1, v * 2.2);
          R(Math.floor(mid - dw / 2), y, Math.ceil(dw), 1, hx("#ffe082"));
        }
        if (v > 0.25 && (((z * 1.4 - t * 7) % 0.5) + 0.5) % 0.5 < 0.12) {
        }
      }
      /* diğer araçlar */
      for (let i = 0; i < 3; i++) {
        const v = (t * 0.07 + i * 0.34) % 1,
          vv = Math.pow(v, 1.7),
          y = hy + Math.floor(vv * (PH - hy)),
          mid = PW / 2 + sway * vv * vv,
          rw = 2 + vv * PW * 0.4,
          x = mid + (i % 2 ? 0.5 : -0.5) * rw * 0.9,
          w = Math.max(2, Math.floor(2 + vv * 18)),
          h = Math.max(2, Math.floor(w * 0.6));
        if (y < hy + 3 || y > PH - 14) continue;
        const cols = ["#1e88e5", "#fdd835", "#43a047"],
          cr = pk(mx(rgb3(cols[i]), [10, 14, 30], nt * 0.6));
        R(x - w / 2, y - h, w, h, cr);
        R(x - w / 2 + 1, y - h - 1, w - 2, 1, cr);
        R(x - w / 2, y - 1, w, 1, hx("#111"));
        P1(x - w / 2, y - h + 1, nt > 0.3 ? hx("#ff5252") : hx("#a01010"));
        P1(x + w / 2 - 1, y - h + 1, nt > 0.3 ? hx("#ff5252") : hx("#a01010"));
      }
      /* tır */
      {
        const bob = Math.floor(t * 4) % 2,
          tx = Math.floor(PW / 2 + Math.sin(t * 0.7) * 2 - 14),
          ty = PH - 5 - bob,
          dk = 1 - nt * 0.55,
          cm = (c) => pk(mx(rgb3(c), [8, 10, 24], 1 - dk));
        R(tx, ty - 24, 28, 18, cm("#d32f2f"));
        R(tx, ty - 24, 28, 2, cm("#ff6f60"));
        R(tx, ty - 8, 28, 2, cm("#8e1a1a"));
        R(tx + 13, ty - 24, 2, 18, cm("#9a1f1f"));
        R(tx + 1, ty - 17, 26, 2, cm("#f5f5f5"));
        R(tx + 3, ty - 28, 22, 4, cm("#37474f"));
        R(tx + 5, ty - 29, 18, 1, cm("#546e7a"));
        R(tx, ty - 6, 28, 3, hx("#2b2b30"));
        R(tx + 1, ty - 3, 5, 4, hx("#111"));
        R(tx + 22, ty - 3, 5, 4, hx("#111"));
        R(tx + 2, ty - 2, 3, 1, hx("#555"));
        R(tx + 23, ty - 2, 3, 1, hx("#555"));
        const tl = nt > 0.25 ? hx("#ff3b30") : hx("#b71c1c");
        R(tx + 1, ty - 12, 4, 3, tl);
        R(tx + 23, ty - 12, 4, 3, tl);
        if (nt > 0.25) {
          for (const gx of [tx + 3, tx + 25])
            for (let d = 1; d <= 2; d++) {
              P1(gx - d - 1, ty - 11, hx("#ff7a70"));
              P1(gx + d + 1, ty - 11, hx("#ff7a70"));
            }
        }
        window.__pl = null;
      }
      /* hava */
      if (rn > 0.25) {
        for (let i = 0; i < 46; i++) {
          const x = (hsh(i) * PW + t * 40 * (0.6 + hsh(i + 7))) % PW,
            y = (hsh(i + 3) * PH + t * (90 + hsh(i + 9) * 40)) % PH;
          P1(x, y, hx("#9ec7ff"));
          P1(x - 1, y - 2, hx("#6fa0e8"));
        }
      }
      if (sn > 0.25) {
        for (let i = 0; i < 50; i++) {
          const x = (hsh(i) * PW + Math.sin(t + i) * 4 + PW) % PW,
            y = (hsh(i + 3) * PH + t * (14 + hsh(i + 9) * 14)) % PH;
          P1(x, y, hx("#ffffff"));
          if (i % 4 === 0) P1(x + 1, y, hx("#dfe9ff"));
        }
      }
      /* sirenli polis arabası ara sıra */
      c2.putImageData(img, 0, 0);
    }
    let lt = 0;
    function mloop(ts) {
      requestAnimationFrame(mloop);
      return;
      lt = ts;
      try {
        scene(ts / 1000);
      } catch (e) {}
    }
    fit();
    addEventListener("resize", fit);
    requestAnimationFrame(mloop);
  })();

  /* --- v20: 16-bit HUD (tuval) --- */
  glass = function (x, y, w, h) {
    x = Math.round(x);
    y = Math.round(y);
    w = Math.round(w);
    h = Math.round(h);
    cx.fillStyle = "#15181b";
    cx.fillRect(x, y, w, h);
    cx.fillStyle = "rgba(14,20,66,.86)";
    cx.fillRect(x + 3, y + 3, w - 6, h - 6);
    cx.fillStyle = "#5b72e0";
    cx.fillRect(x + 3, y + 3, w - 6, 2);
    cx.fillRect(x + 3, y + 3, 2, h - 6);
    cx.fillStyle = "#141d55";
    cx.fillRect(x + 3, y + h - 5, w - 6, 2);
    cx.fillRect(x + w - 5, y + 3, 2, h - 6);
  };
  ring = function (X, Y, r, p, col, ic, warn) {
    const s = Math.round(r * 2),
      x = Math.round(X - r),
      y = Math.round(Y - r);
    glass(x, y, s, s);
    const fl = warn && Math.floor(tt * 4) % 2,
      n = 8,
      bw = Math.max(2, Math.floor((s - 10) / n)),
      by = y + s - 9;
    cx.font = Math.round(r * 0.9) + "px system-ui,sans-serif";
    cx.textAlign = "center";
    cx.textBaseline = "middle";
    cx.fillStyle = "#fff";
    cx.fillText(ic, X, Y - r * 0.18);
    for (let k = 0; k < n; k++) {
      cx.fillStyle = (k + 0.5) / n <= p ? (fl ? "#ff5252" : col) : "rgba(255,255,255,.14)";
      cx.fillRect(x + 5 + k * bw, by, bw - 1, 4);
    }
  };
  {
    const fd = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, "font");
    function pxf(on) {
      if (on)
        Object.defineProperty(cx, "font", {
          configurable: true,
          get() {
            return fd.get.call(this);
          },
          set(v) {
            fd.set.call(this, String(v).replace(/system-ui,\s*sans-serif/g, "AK,'Roboto Condensed',system-ui,sans-serif"));
          },
        });
      else delete cx.font;
    }
    const hud1 = hud;
    hud = function () {
      pxf(1);
      try {
        hud1();
      } finally {
        pxf(0);
      }
    };
  }

  /* v20: dil otomatik; marka açılışı */
  setLang(LANG);
  {
    let go = 0;
    const nx = () => {
      if (go) return;
      go = 1;
      startIntro();
    };
    nx();
  }
  /* --- v21: tüm oyun 16-bit çözünürlükte (HUD tam çözünürlük kalır) --- */
  {
    const full = (fn) => {
      const c0 = cx;
      cx = cxH;
      try {
        fn();
      } finally {
        cx = c0;
      }
    };
    const hud2 = hud,
      map2 = mapDraw,
      rf = renderFerry;
    const clr = () => {
      cxH.setTransform(1, 0, 0, 1, 0, 0);
      cxH.clearRect(0, 0, cvH.width, cvH.height);
      const d = cvH.width / W;
      cxH.setTransform(d, 0, 0, d, 0, 0);
    };
    mapDraw = function () {
      clr();
      full(map2);
    };
    hud = function () {
      full(hud2);
    };
    renderFerry = function () {
      clr();
      rf();
    };
  }
  /* --- v21: ilk açılışta bedava araç seçimi --- */
  (function () {
    const ST0 = ["sedan", "hatch", "taxi", "pickup", "van", "sport", "minibus"];
    PRICE.truck = Math.max(PRICE.truck, 120000);
    let box = null;
    function need() {
      try {
        return !X2.starter && !localStorage.getItem("tir2");
      } catch (e) {
        return false;
      }
    }
    function prev(cv2, t) {
      const c0 = cx;
      cx = cv2.getContext("2d");
      try {
        cx.clearRect(0, 0, cv2.width, cv2.height);
        const f0 = FRONT,
          d0 = DV,
          l0 = DL,
          e0 = EMF;
        FRONT = false;
        DV = 0;
        DL = [];
        EMF = 0;
        cx.save();
        cx.fillStyle = "rgba(0,0,0,.25)";
        cx.fillRect(10, cv2.height - 9, cv2.width - 20, 3);
        if (A3()) A3().frame(9, false);
        AKM = true;
        dv(cv2.width / 2, cv2.height - 12, cv2.width * 0.5, t, SPC[t] || color, false, 0);
        AKM = false;
        cx.restore();
        FRONT = f0;
        AKM = false;
        DV = d0;
        DL = l0;
      } finally {
        cx = c0;
      }
    }
    function show() {
      if (box) return;
      let pick1 = ST0[0];
      box = document.createElement("div");
      box.id = "sc";
      box.classList.add("scrl");
      box.innerHTML =
        '<div class="sct">İLK ARABANI SEÇ</div><div class="scs">Bedava! Diğer araçları sonra garajdan satın alabilirsin.</div><div class="scr">' +
        ST0.map(
          (t) =>
            '<button class="scc" data-t="' +
            t +
            '"><canvas width="132" height="80"></canvas><b>' +
            VT[t].name +
            "</b><small>⛽ " +
            VT[t].tank +
            " L · 🏁 " +
            Math.round(VT[t].ms * 100) +
            "</small></button>",
        ).join("") +
        '</div><button class="scg" id="scgo">SEÇ VE BAŞLA ▶</button>';
      G.appendChild(box);
      box.querySelectorAll(".scc").forEach((b) => {
        prev(b.querySelector("canvas"), b.dataset.t);
        b.onclick = () => {
          pick1 = b.dataset.t;
          box.querySelectorAll(".scc").forEach((x) => x.classList.toggle("on", x === b));
        };
      });
      box.querySelector(".scc").classList.add("on");
      box.querySelector("#scgo").onclick = () => {
        const t = pick1;
        own = {};
        own[t] = { u: [0, 0, 0], c: SPC[t] || color };
        vt = t;
        vcol = own[t].c;
        dmg = 0;
        lost = [];
        cargo = null;
        TRL = false;
        soil = false;
        flat = false;
        curOwn = true;
        TANK = vtank(vt);
        fuel = TANK;
        X2.starter = 1;
        sx2();
        save();
        box.remove();
        box = null;
        toast("🎁 " + VT[t].name + " hediye! Diğer araçlar garajda satılık");
        try {
          mainInfo();
        } catch (e) {}
      };
      trTree(box);
    }
    setInterval(() => {
      if (G.dataset.s === "main" && X2.char && !X2.starter) {
        if (need()) {
          own = { emektar: { u: [0, 0, 0], c: "#9aa27e" } };
          vt = "emektar";
          vcol = "#9aa27e";
          TANK = vtank(vt);
          fuel = TANK;
          curOwn = true;
        }
        X2.starter = 1;
        sx2();
        save();
        mainInfo();
      }
    }, 300);
  })();

  /* --- v22: aynalar, araç içi navigasyon, kavşaklar ve şehir seçimi --- */
  const JN = { open: false, cur: null, tm: 0 };
  window.isPort = () => innerHeight > innerWidth || JN.open;
  {
    const dv1 = dv;
    dv = function (X, Y, w, t, col, br, sg) {
      dv1(X, Y, w, t, col, br, sg);
      if (AKD || (DL && DL.indexOf("mirror") >= 0)) return;
      const S = VS[t] || VS.sedan,
        ww = w * (WS[t] || 1),
        h = ww * S[0],
        big = VT[t] && VT[t].cls === 1,
        mw = ww * (big ? 0.085 : 0.07),
        mh = ww * (big ? 0.13 : 0.07),
        yy = Y - (big ? 0.78 : 0.74) * h;
      for (const sx of [-1, 1]) {
        const mx = X + sx * (0.5 * ww + mw * 0.45) - mw / 2;
        cx.fillStyle = "#14171c";
        cx.fillRect(mx, yy, mw, mh);
        cx.fillStyle = "rgba(150,190,230,.6)";
        cx.fillRect(mx + (sx < 0 ? 0 : mw * 0.25), yy + mh * 0.12, mw * 0.72, mh * 0.76);
      }
    };
  }
  function mirDraw(x, y, w, h, side) {
    if (!W) return;
    const m = (c) => mix(c, [6, 8, 14], NF * 0.7);
    cx.save();
    cx.fillStyle = m([16, 18, 22]);
    rr(x - 4, y - 4, w + 8, h + 8, 10);
    cx.fill();
    rr(x, y, w, h, 8);
    cx.clip();
    const sg = cx.createLinearGradient(0, y, 0, y + h * 0.5);
    sg.addColorStop(0, m([70, 120, 190]));
    sg.addColorStop(1, m([170, 205, 235]));
    cx.fillStyle = sg;
    cx.fillRect(x, y, w, h * 0.5);
    cx.fillStyle = m([74, 78, 86]);
    cx.fillRect(x, y + h * 0.5, w, h * 0.5);
    cx.strokeStyle = m([225, 225, 225]);
    cx.lineWidth = 2;
    cx.beginPath();
    cx.moveTo(x + w * 0.5, y + h * 0.5);
    cx.lineTo(x + w * (0.5 + side * 0.55), y + h);
    cx.stroke();
    cx.strokeStyle = m([250, 210, 60]);
    cx.beginPath();
    cx.moveTo(x + w * 0.5, y + h * 0.5);
    cx.lineTo(x + w * (0.5 - side * 0.5), y + h);
    cx.stroke();
    const L = SL * 70;
    for (const c of cars) {
      const d = pos - c.z;
      if (d > 0 && d < L) {
        const q = 1 - d / L,
          cw = w * 0.55 * q * q + 3,
          ox = x + w * 0.5 + (c.x - px) * w * 0.45 * q + side * w * 0.1 * q,
          oy = y + h * 0.52 + h * 0.42 * q;
        const f0 = FRONT;
        FRONT = AKM = true;
        dv(ox, oy, cw * 0.8, c.t, c.col, false, 0);
        FRONT = f0;
        if (c.em) {
          cx.fillStyle = Math.floor(tt * 7) % 2 ? "#ff1744" : c.em === "police" ? "#2979ff" : "#fff";
          cx.fillRect(ox - cw * 0.3, oy - cw * 0.95, cw * 0.6, Math.max(2, cw * 0.12));
        }
      }
    }
    cx.fillStyle = "rgba(255,255,255,.12)";
    cx.beginPath();
    cx.moveTo(x, y);
    cx.lineTo(x + w * 0.5, y);
    cx.lineTo(x, y + h * 0.6);
    cx.fill();
    cx.restore();
  }
  function navDraw2() {
    const m = (c) => mix(c, [6, 8, 14], NF * 0.7),
      nw = Math.min(Math.max(W * 0.19, 120), 180),
      nh = nw * 0.62,
      x = W * 0.53,
      y = H * 0.7,
      ni = navInfo(),
      mono = "AK,'Roboto Condensed',system-ui,sans-serif",
      left = Math.max(0, route.km * (1 - Math.min(1, (pos - route.start) / route.len)));
    cx.save();
    cx.fillStyle = m([10, 12, 16]);
    rr(x - 5, y - 5, nw + 10, nh + 10, 9);
    cx.fill();
    cx.fillStyle = m([8, 28, 36]);
    rr(x, y, nw, nh, 6);
    cx.fill();
    cx.strokeStyle = "rgba(120,210,255,.12)";
    cx.lineWidth = 1;
    for (let k = 1; k < 5; k++) {
      cx.beginPath();
      cx.moveTo(x, y + (nh * k) / 5);
      cx.lineTo(x + nw, y + (nh * k) / 5);
      cx.stroke();
    }
    cx.textBaseline = "middle";
    cx.textAlign = "left";
    cx.fillStyle = "#69f0ae";
    cx.font = "900 " + nh * 0.3 + "px " + mono;
    cx.fillText(ni.dir > 0 ? "↱" : ni.dir < 0 ? "↰" : "↑", x + nw * 0.06, y + nh * 0.3);
    cx.fillStyle = "#fff";
    cx.font = "900 " + nh * 0.2 + "px " + mono;
    cx.fillText(ni.d != null ? ni.d.toFixed(1) + " km" : "DÜZ", x + nw * 0.28, y + nh * 0.3, nw * 0.68);
    cx.fillStyle = "#8ee8ff";
    cx.font = "800 " + nh * 0.15 + "px " + mono;
    cx.fillText("→ " + route.to, x + nw * 0.06, y + nh * 0.58, nw * 0.9);
    cx.fillStyle = "#ffe082";
    cx.fillText("🏁 " + Math.round(left) + " km  ⏱ " + etaTxt(etaMin()), x + nw * 0.06, y + nh * 0.82, nw * 0.9);
    const pg = Math.min(1, (pos - route.start) / route.len);
    cx.fillStyle = "rgba(255,255,255,.18)";
    cx.fillRect(x + nw * 0.06, y + nh * 0.93, nw * 0.88, 2);
    cx.fillStyle = "#69f0ae";
    cx.fillRect(x + nw * 0.06, y + nh * 0.93, nw * 0.88 * pg, 2);
    cx.restore();
  }
  {
    const ck0 = cockpit;
    cockpit = function (bob) {
      glassFx();
      ck0(bob);
      cx.save();
      cx.translate(0, bob * 0.4);
      mirDraw(W * 0.055, H * 0.36, W * 0.1, H * 0.2, -1);
      mirDraw(W * 0.745, H * 0.36, W * 0.1, H * 0.2, 1);
      navDraw3();
      dashDraw();
      cx.restore();
    };
  }
  /* kavşaklar */
  function jList() {
    if (route._jn) return route._jn;
    const A = CT.find((c) => c[0] === route.from) || CT[0],
      B = CT.find((c) => c[0] === route.to) || CT[1],
      arr = [],
      land = (c) => (c[3] === "KK" ? 1 : 0);
    if (route.km >= 100 && land(A) === land(B)) {
      const rl = land(A);
      for (const f of [0.2, 0.42, 0.64, 0.84]) {
        const la = A[1] + (B[1] - A[1]) * f,
          lo = A[2] + (B[2] - A[2]) * f,
          z = Math.round((route.start + route.len * f) / SL) * SL;
        if (route.fer && Math.abs(z - route.fer.z) < SL * 500) continue;
        if (route.bd && Math.abs(z - route.bd.z) < SL * 500) continue;
        const co = Math.cos((la * Math.PI) / 180),
          dx = (B[2] - A[2]) * co,
          dy = B[1] - A[1],
          dl = Math.hypot(dx, dy) || 1;
        let L = null,
          R = null;
        for (const c of CT) {
          if (c === A || c === B || land(c) !== rl) continue;
          const vx = (c[2] - lo) * co,
            vy = c[1] - la,
            vl = Math.hypot(vx, vy) || 1,
            km = dist(["", la, lo], c);
          if (km < 30 || km > 260) continue;
          const dot = (dx * vx + dy * vy) / (dl * vl),
            cr = (dx * vy - dy * vx) / (dl * vl);
          if (dot < -0.25 || Math.abs(cr) < 0.4) continue;
          if (cr > 0) {
            if (!L || km < L.k) L = { n: c[0], k: Math.round(km) };
          } else {
            if (!R || km < R.k) R = { n: c[0], k: Math.round(km) };
          }
        }
        if (L || R) arr.push({ z, f, L: L && L.n, Lk: L && L.k, R: R && R.n, Rk: R && R.k, done: false });
      }
    }
    return (route._jn = arr);
  }
  function reroute(city) {
    const [la, lo] = locNow(),
      co = Math.cos((la * Math.PI) / 180);
    let A = null,
      bd = 1e9;
    for (const c of CT) {
      if (c[0] === city) continue;
      const d = (c[1] - la) ** 2 + ((c[2] - lo) * co) ** 2;
      if (d < bd) {
        bd = d;
        A = c[0];
      }
    }
    newRoute(A, city);
    {
      const Bc = CT.find((c) => c[0] === city),
        k = Math.max(60, Math.round(dist(["", la, lo], Bc)));
      if (!route.fer && !route.bd) {
        route.km = k;
        route.len = k * UPK;
        route.limit = Math.round((k * UPK) / (MS * 0.55) + 25);
      }
    }
    JN.cur = null;
    hideJn();
    toast("🧭 Yeni hedef: " + city);
    save();
  }
  const jn = document.createElement("div");
  jn.id = "jn";
  jn.hidden = true;
  G.appendChild(jn);
  const cpk = document.createElement("div");
  cpk.id = "cpk";
  cpk.hidden = true;
  G.appendChild(cpk);
  function hideJn() {
    jn.hidden = true;
  }
  function jnHtml(j, d) {
    return (
      '<div class="jt">KAVŞAK · ' +
      d +
      ' km</div><div class="jr">' +
      (j.L ? '<button data-a="L"><span>◀ ' + j.L + "</span><small>" + j.Lk + " km</small></button>" : "<button disabled><span>◀ —</span></button>") +
      '<button data-a="S" class="s"><span>▲ DEVAM</span><small>' +
      route.to +
      "</small></button>" +
      (j.R ? '<button data-a="R"><span>' + j.R + " ▶</span><small>" + j.Rk + " km</small></button>" : "<button disabled><span>— ▶</span></button>") +
      '<button data-a="O" class="o">🔎</button></div>'
    );
  }
  jn.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b || !JN.cur) return;
    const a = b.dataset.a,
      j = JN.cur;
    if (a === "L") reroute(j.L);
    else if (a === "R") reroute(j.R);
    else if (a === "S") {
      j.done = true;
      JN.cur = null;
      hideJn();
      toast("⬆ Düz devam");
    } else if (a === "O") openCp();
  };
  function openCp() {
    const [la, lo] = locNow();
    JN.open = true;
    cpk.hidden = false;
    cpk.innerHTML =
      '<div class="cpt">ŞEHİR SEÇ</div><div class="cpl">' +
      CT.filter((c) => c[0] !== route.from)
        .map((c) => [c, Math.round(dist(["", la, lo], c))])
        .sort((a, b) => a[1] - b[1])
        .map((q) => '<button data-c="' + q[0][0] + '"><span>' + q[0][0] + "</span><small>" + q[1] + " km</small></button>")
        .join("") +
      '</div><button class="cpc" data-c="">KAPAT</button>';
    trTree(cpk);
  }
  cpk.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    JN.open = false;
    cpk.hidden = true;
    if (b.dataset.c) reroute(b.dataset.c);
  };
  function x14Update(dt) {
    if (!play || foot || fy || G.dataset.s || !route) {
      if (!jn.hidden) hideJn();
      return;
    }
    const L = jList();
    let cur = null;
    for (const j of L) {
      if (j.done) continue;
      const d = j.z - pos;
      if (pos > j.z + SL * 12) {
        j.done = true;
        continue;
      }
      if (d < SL * 380) {
        cur = j;
        break;
      }
    }
    if (cur !== JN.cur) {
      JN.cur = cur;
      if (cur) {
        jn.innerHTML = jnHtml(cur, ((cur.z - pos) / UPK).toFixed(0));
        trTree(jn);
        jn.hidden = false;
        toast("🔀 Kavşak yaklaşıyor");
      } else hideJn();
    } else if (cur) {
      JN.tm -= dt;
      if (JN.tm <= 0) {
        JN.tm = 0.4;
        const t = jn.querySelector(".jt");
        if (t) t.textContent = "KAVŞAK · " + Math.max(0, (cur.z - pos) / UPK).toFixed(0) + " km";
      }
    }
  }

  /* --- v25: 81 il, şehir girişi, mimari/takım temaları, Türkiye haritası, 32-bit navigasyon --- */
  const PREG = {};
  {
    const R = {
      mar: [34, 39, 59, 22, 17, 10, 16, 11, 41, 54, 77, 81],
      ege: [35, 45, 9, 20, 48, 64, 43, 3],
      akd: [7, 33, 1, 31, 80, 46, 32, 15, 79],
      kar: [61, 53, 28, 52, 55, 57, 37, 74, 67, 78, 14, 8, 29, 69, 60, 5, 19, 18],
      ic: [6, 42, 38, 40, 51, 68, 66, 70, 71, 26],
      dog: [25, 36, 4, 76, 75, 12, 13, 49, 65, 30, 62, 24, 23, 44, 58],
      gdo: [21, 63, 47, 56, 72, 73, 27, 2],
      kap: [50],
    };
    for (const k in R) for (const p of R[k]) PREG[p] = k;
  }
  const ZTH = { a: "mar", t: null };
  const ZARCH = {
    mar: {
      w: [
        [235, 232, 220],
        [220, 200, 170],
        [200, 210, 222],
      ],
      r: "#8d3b2f",
      k: "tile",
    },
    ege: {
      w: [
        [250, 250, 246],
        [238, 243, 250],
      ],
      r: "#c76a3a",
      k: "flat",
      acc: "#2f6fd0",
    },
    akd: {
      w: [
        [244, 238, 222],
        [250, 246, 236],
      ],
      r: "#b9552f",
      k: "flat",
      acc: "#1e88a8",
    },
    kar: {
      w: [
        [120, 84, 52],
        [96, 70, 48],
        [140, 110, 70],
      ],
      r: "#2e5d34",
      k: "steep",
    },
    ic: {
      w: [
        [196, 170, 128],
        [182, 152, 110],
      ],
      r: "#8a6a45",
      k: "flat",
    },
    dog: {
      w: [
        [130, 134, 140],
        [112, 116, 124],
      ],
      r: "#555a62",
      k: "flat",
    },
    gdo: {
      w: [
        [214, 182, 118],
        [226, 196, 132],
      ],
      r: "#b08c52",
      k: "dome",
    },
    kap: {
      w: [
        [216, 180, 132],
        [204, 164, 118],
      ],
      r: "#c89a66",
      k: "cone",
    },
  };
  let AKT = 0;
  const akHex = (c) => (typeof c === "string" ? c : "#" + c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join(""));
  function houseA(X, Yg, w, i, sd, nf) {
    {
      const A = ZARCH[ZTH.a] || ZARCH.mar;
      if (A.k !== "cone" && akProp("house", Math.floor(hs(i + sd * 11) * 6), X + sd * w * 0.35, Yg, w * 0.72, { w: hs(i + sd * 9) < 0.45 && A.k !== "steep" && A.k !== "dome" ? ["#d9b48a", "#c9d2c4", "#e6cfa6", "#c98f74", "#b9c6cf"][Math.floor(hs(i + sd * 5) * 5)] : akHex(A.w[Math.floor(hs(i + sd * 3) * A.w.length)]), r: akHex(A.r), k: A.k === "flat" && hs(i + sd * 7) < 0.6 ? "tile" : A.k, lit: NF > 0.45 && hs(i + 77) > 0.3 ? 1 : 0 })) { if (akSmoke && w > 40 && hs(i + 21) < 0.4) akSmoke(i, X + sd * w * 0.35, Yg, w * 0.144); return; }
    }
    const A = ZARCH[ZTH.a] || ZARCH.mar,
      wl = A.w[Math.floor(hs(i + sd * 3) * A.w.length)],
      m = (c) => mix(c, [20, 25, 30], nf * 0.8),
      k = A.k;
    if (k === "cone") {
      const cw = w * 0.2,
        ch = w * 0.62;
      cx.fillStyle = m(wl);
      cx.beginPath();
      cx.moveTo(X - cw, Yg);
      cx.lineTo(X - cw * 0.18, Yg - ch);
      cx.lineTo(X + cw * 0.18, Yg - ch);
      cx.lineTo(X + cw, Yg);
      cx.fill();
      cx.fillStyle = A.r;
      cx.fillRect(X - cw * 0.18, Yg - ch - w * 0.03, cw * 0.36, w * 0.05);
      cx.fillStyle = "#2a1a10";
      cx.fillRect(X - w * 0.02, Yg - ch * 0.55, w * 0.04, w * 0.07);
      cx.fillRect(X - w * 0.03, Yg - w * 0.09, w * 0.06, w * 0.09);
      return;
    }
    const bw = w * 0.42,
      bh = k === "steep" ? w * 0.3 : w * 0.27;
    cx.fillStyle = m(wl);
    cx.fillRect(X - bw / 2, Yg - bh, bw, bh);
    if (k === "tile") {
      cx.fillStyle = A.r;
      cx.beginPath();
      cx.moveTo(X - bw * 0.62, Yg - bh);
      cx.lineTo(X, Yg - bh - w * 0.17);
      cx.lineTo(X + bw * 0.62, Yg - bh);
      cx.fill();
    } else if (k === "steep") {
      cx.fillStyle = A.r;
      cx.beginPath();
      cx.moveTo(X - bw * 0.6, Yg - bh);
      cx.lineTo(X, Yg - bh - w * 0.3);
      cx.lineTo(X + bw * 0.6, Yg - bh);
      cx.fill();
      cx.fillStyle = "#d8c9a0";
      cx.fillRect(X - w * 0.03, Yg - bh * 0.7, w * 0.06, w * 0.06);
    } else {
      cx.fillStyle = A.r;
      cx.fillRect(X - bw * 0.56, Yg - bh - w * 0.035, bw * 1.12, w * 0.04);
      if (k === "dome") {
        cx.beginPath();
        cx.arc(X, Yg - bh - w * 0.035, bw * 0.2, Math.PI, 0);
        cx.fill();
      }
    }
    if (A.acc) {
      cx.fillStyle = A.acc;
      cx.fillRect(X - w * 0.03, Yg - bh * 0.62, w * 0.06, bh * 0.62);
      cx.fillRect(X + bw * 0.22, Yg - bh * 0.7, w * 0.05, w * 0.07);
    } else if (k === "dome") {
      cx.fillStyle = "#3a2a18";
      cx.fillRect(X - w * 0.03, Yg - bh * 0.55, w * 0.06, bh * 0.55);
      cx.beginPath();
      cx.arc(X, Yg - bh * 0.55, w * 0.03, Math.PI, 0);
      cx.fill();
    }
  }
  const ZTEAMS = {
    fb: { d: "KADIKÖY", n: "FENERBAHÇE", c: ["#fdd835", "#0d2b6b"], k: "v" },
    gs: { d: "ŞİŞLİ", n: "GALATASARAY", c: ["#c62828", "#fdd835"], k: "h" },
    bjk: { d: "BEŞİKTAŞ", n: "BEŞİKTAŞ", c: ["#111", "#f5f5f5"], k: "v" },
    ts: { n: "TRABZONSPOR", c: ["#7b1e3a", "#4fc3f7"], k: "v" },
    bs: { d: "BAŞAKŞEHİR", n: "BAŞAKŞEHİR", c: ["#f57c00", "#0d2b6b"], k: "v" },
    ksk: { d: "KARŞIYAKA", n: "KARŞIYAKA", c: ["#1b8a3a", "#111"], k: "v" },
    gz: { d: "GÖZTEPE", n: "GÖZTEPE", c: ["#fdd835", "#c62828"], k: "v" },
    ss: { n: "SİVASSPOR", c: ["#d32f2f", "#f5f5f0"], k: "v" },
  };
  function teamFlag(X, Yg, w, Ztm, i) {
    const T = ZTEAMS[Ztm],
      fw = w * 0.5,
      fh = w * 0.3,
      ph = w * 0.8,
      wv = Math.sin(tt * 3 + i) * w * 0.015;
    cx.fillStyle = "#c9ced2";
    cx.fillRect(X - w * 0.012, Yg - ph, w * 0.024, ph);
    for (let s = 0; s < 4; s++) {
      const sx = X + w * 0.012 + (s * fw) / 4;
      cx.fillStyle = T.k === "v" ? T.c[s & 1] : T.c[0];
      cx.fillRect(sx, Yg - ph + wv * (s % 2 ? 1 : -1), fw / 4 + 1, T.k === "v" ? fh : fh / 2);
      if (T.k === "h") {
        cx.fillStyle = T.c[1];
        cx.fillRect(sx, Yg - ph + fh / 2 + wv * (s % 2 ? 1 : -1), fw / 4 + 1, fh / 2);
      }
    }
  }
  function teamBoard(X, Yg, w, Ztm) {
    const T = ZTEAMS[Ztm];
    cx.fillStyle = "#777";
    cx.fillRect(X - w * 0.35, Yg - w * 0.3, w * 0.03, w * 0.3);
    cx.fillRect(X + w * 0.32, Yg - w * 0.3, w * 0.03, w * 0.3);
    cx.fillStyle = T.c[0];
    cx.fillRect(X - w * 0.42, Yg - w * 0.62, w * 0.84, w * 0.32);
    cx.fillStyle = T.c[1];
    cx.fillRect(X - w * 0.42, Yg - w * 0.34, w * 0.84, w * 0.04);
    cx.fillStyle = Ztm === "fb" || Ztm === "gs" ? (Ztm === "fb" ? "#0d2b6b" : "#fdd835") : T.c[1];
    cx.font = "900 " + Math.max(6, w * 0.07) + 'px AK,"Roboto Condensed",system-ui,sans-serif';
    cx.textAlign = "center";
    cx.textBaseline = "middle";
    cx.fillText(T.n, X, Yg - w * 0.48, w * 0.8);
  }
  const ZDM = { ist: ["fb", "bjk", "gs", "bs"], izm: ["ksk", "gz"] };
  function distAt(i) {
    const L = ZDM[ZTH.t];
    if (!L) return ZTH.t;
    return i % 110 < 45 ? L[Math.floor(i / 110) % L.length] : null;
  }
  {
    const x0 = x3Seg;
    x3Seg = function (i, a, Yg, w) {
      x0(i, a, Yg, w);
      if (false && ZTH.t && w > 8 && !G.dataset.s) {
        const mu = !!ZDM[ZTH.t],
          tm = distAt(i);
        if (!tm) return;
        const S = mu ? 1.8 : 1.3;
        if (i % (mu ? 5 : 11) === (mu ? 2 : 4)) {
          const k = Math.floor(i / 5),
            sd = k % 2 ? 1 : -1;
          teamFlag(a.sx + sd * (1.3 + (mu ? 0.15 : 0)) * w, Yg, w * S, tm, i);
        }
        if (i % (mu ? 35 : 47) === (mu ? 30 : 20)) {
          const k = Math.floor(i / 35);
          teamBoard(a.sx + (k % 2 ? -1 : 1) * (mu ? 2.6 : 2.4) * w, Yg, w * (mu ? 1.5 : 1), tm);
        }
        if (mu && i % 110 === 3) {
          const T = ZTEAMS[tm],
            X = a.sx - 1.9 * w;
          cx.fillStyle = "#777";
          cx.fillRect(X - w * 0.02, Yg - w * 0.9, w * 0.04, w * 0.9);
          cx.fillStyle = T.c[0];
          cx.fillRect(X - w * 0.55, Yg - w * 1.35, w * 1.1, w * 0.5);
          cx.fillStyle = T.c[1];
          cx.fillRect(X - w * 0.55, Yg - w * 0.95, w * 1.1, w * 0.06);
          cx.fillStyle = tm === "fb" || tm === "bs" || tm === "gz" ? "#fff" : T.c[1];
          cx.font = "900 " + Math.max(7, w * 0.1) + 'px AK,"Roboto Condensed",system-ui,sans-serif';
          cx.textAlign = "center";
          cx.textBaseline = "middle";
          cx.fillText(T.d, X, Yg - w * 1.15, w * 1.05);
        }
      }
    };
  }
  let ZDI = "",
    ZCUR = "",
    ZCB = { n: "", p: "", t0: -9, s: null };
  function cityTick() {
    try {
      if (!play || !route || G.dataset.s) return;
      if (ZDM[ZTH.t]) {
        const d = distAt(Math.floor(pos / SL));
        if (d !== ZDI) {
          ZDI = d;
          if (d) {
            const T = ZTEAMS[d];
            ZCB = { n: T.d, p: ZTH.t === "ist" ? "34" : "35", t0: tt, s: ZTH.t, cs: T.c };
          }
        }
      } else ZDI = "";
      const [la, lo] = locNow(),
        n = nearCity(la, lo);
      if (n === ZCUR) return;
      ZCUR = n;
      const c = CT.find((q) => q[0] === n);
      if (!c) return;
      const p = c[4];
      ZTH.a = PREG[p] || "mar";
      ZTH.t = p === 34 ? "ist" : p === 35 ? "izm" : p === 61 ? "ts" : p === 58 ? "ss" : null;
      ZCB = { n: n.toLocaleUpperCase("tr-TR"), p: String(p).padStart(2, "0"), t0: tt, s: ZTH.t };
      if (!cities.has(n)) {
        cities.add(n);
        sx2();
      }
    } catch (e) {}
  }
  setInterval(cityTick, 350);
  function cityBanner() {}
  {
    const h3 = hud;
    hud = function () {
      h3();
      full3(cityBanner);
    };
  }
  function full3(fn) {
    const c0 = cx;
    cx = cxH;
    try {
      fn();
    } finally {
      cx = c0;
    }
  }
  /* --- Türkiye çizimi --- */
  const ZTRP = [
    [
      [26.05, 40.73],
      [26.25, 41.0],
      [26.35, 41.55],
      [26.6, 41.95],
      [27.4, 42.0],
      [28.0, 41.98],
      [28.5, 41.55],
      [29.05, 41.25],
      [29.0, 41.0],
      [28.2, 41.0],
      [27.5, 40.95],
      [27.0, 40.6],
      [26.6, 40.35],
      [26.2, 40.05],
      [26.2, 40.4],
    ],
    [
      [29.1, 41.2],
      [29.6, 41.15],
      [30.6, 41.2],
      [31.4, 41.12],
      [31.9, 41.5],
      [32.3, 41.75],
      [33.0, 42.0],
      [33.8, 42.0],
      [34.8, 42.1],
      [35.2, 42.0],
      [35.5, 41.65],
      [36.0, 41.7],
      [36.4, 41.3],
      [37.0, 41.25],
      [37.9, 41.05],
      [38.4, 40.95],
      [39.7, 41.1],
      [40.5, 41.05],
      [41.0, 41.3],
      [41.55, 41.52],
      [42.5, 41.55],
      [43.3, 41.15],
      [43.75, 40.7],
      [43.7, 40.1],
      [44.4, 40.05],
      [44.8, 39.65],
      [44.4, 39.4],
      [44.0, 39.4],
      [44.25, 38.3],
      [44.3, 37.8],
      [44.8, 37.15],
      [44.2, 37.05],
      [42.4, 37.1],
      [41.2, 37.08],
      [40.0, 36.9],
      [38.9, 36.7],
      [38.0, 36.85],
      [37.1, 36.65],
      [36.6, 36.8],
      [36.6, 36.25],
      [36.2, 35.95],
      [35.9, 36.05],
      [36.1, 36.55],
      [36.2, 36.75],
      [35.8, 36.8],
      [35.4, 36.7],
      [34.6, 36.55],
      [33.8, 36.15],
      [32.9, 36.05],
      [32.1, 36.3],
      [31.4, 36.7],
      [30.7, 36.85],
      [30.55, 36.3],
      [29.9, 36.15],
      [29.1, 36.2],
      [28.8, 36.8],
      [28.2, 36.7],
      [27.5, 37.0],
      [27.35, 37.5],
      [27.25, 37.85],
      [26.9, 38.2],
      [26.3, 38.3],
      [26.75, 38.7],
      [26.85, 39.1],
      [26.45, 39.5],
      [26.05, 39.55],
      [26.2, 39.95],
      [26.7, 40.4],
      [27.5, 40.3],
      [28.2, 40.4],
      [28.9, 40.35],
      [29.3, 40.7],
      [29.9, 40.75],
      [29.45, 40.9],
      [29.0, 41.0],
    ],
  ];
  function trPath(c2, P) {
    for (const poly of ZTRP) {
      c2.beginPath();
      poly.forEach((p, k) => {
        const q = P(p[1], p[0]);
        k ? c2.lineTo(q[0], q[1]) : c2.moveTo(q[0], q[1]);
      });
      c2.closePath();
      c2.fill();
    }
  }
  /* --- Türkiye haritası: il seç --- */
  const Ztm = document.createElement("div");
  Ztm.id = "tm";
  Ztm.hidden = true;
  Ztm.innerHTML =
    '<canvas></canvas><div class="tmt">TÜRKİYE · 81 İL</div><div class="tmi"><span class="tmn">Bir il seç</span><button class="tmg" disabled>GİT ▶</button><button class="tmx">✕</button></div>';
  G.appendChild(Ztm);
  const Ztmc = Ztm.querySelector("canvas"),
    Ztcx = Ztmc.getContext("2d"),
    Ztmn = Ztm.querySelector(".tmn"),
    Ztmg = Ztm.querySelector(".tmg");
  let ZSEL = -1,
    ZtmI = 0,
    ZtmP = null,
    ZtmLand = null;
  function ZtmLay() {
    const w = (Ztmc.width = G.clientWidth),
      h = (Ztmc.height = G.clientHeight),
      co = Math.cos((39 * Math.PI) / 180),
      top = 34,
      bot = 58,
      s = Math.min((w - 24) / ((44.9 - 25.8) * co), (h - top - bot) / (42.3 - 35.7)),
      mw = (44.9 - 25.8) * co * s,
      ox = (w - mw) / 2 - 0,
      oy = top + (h - top - bot - (42.3 - 35.7) * s) / 2;
    ZtmP = (la, lo) => [ox + (lo - 25.8) * co * s, oy + (42.3 - la) * s];
    const q = 1,
      l = document.createElement("canvas");
    l.width = Math.ceil(w / q);
    l.height = Math.ceil(h / q);
    const lc = l.getContext("2d");
    lc.scale(1 / q, 1 / q);
    lc.fillStyle = "#46574a";
    trPath(lc, ZtmP);
    lc.globalCompositeOperation = "source-atop";
    ZtmLand = l;
  }
  function ZtmDraw() {
    if (Ztm.hidden || !ZtmP) return;
    const w = Ztmc.width,
      h = Ztmc.height,
      c = Ztcx;
    c.fillStyle = "#1d2b33";
    c.fillRect(0, 0, w, h);
    c.imageSmoothingEnabled = false;
    c.drawImage(ZtmLand, 0, 0, w, h);
    c.imageSmoothingEnabled = true;
    const [la, lo] = locNow();
    let L = ZtmP(la, lo);
    if (ZSEL >= 0) {
      const T = ZtmP(CT[ZSEL][1], CT[ZSEL][2]);
      c.strokeStyle = "#ff5252";
      c.lineWidth = 3;
      c.setLineDash([8, 6]);
      c.beginPath();
      c.moveTo(L[0], L[1]);
      c.lineTo(T[0], T[1]);
      c.stroke();
      c.setLineDash([]);
    }
    c.font = '700 9px AK,"Roboto Condensed",system-ui,sans-serif';
    c.textBaseline = "middle";
    c.textAlign = "left";
    CT.forEach((ct, k) => {
      const p = ZtmP(ct[1], ct[2]),
        vis = X2.disc && X2.disc[ct[0]];
      const me = ct[0] === route.to;
      c.beginPath();
      c.arc(p[0], p[1], k === ZSEL || me ? 7 : 4.5, 0, 6.3);
      c.fillStyle = k === ZSEL ? "#ffffff" : me ? "#2fbf7b" : vis ? "#ffc20e" : "#93a196";
      c.fill();
      if (me && k !== ZSEL) {
        c.font = "700 15px AK,system-ui,sans-serif";
        c.fillStyle = "#fff";
        c.fillText(ct[0], p[0] + 11, p[1]);
      }
    });
    {
      c.fillStyle = "#15181b";
      c.beginPath();
      c.arc(L[0], L[1], 9, 0, 6.3);
      c.fill();
      c.fillStyle = "#e5383b";
      c.beginPath();
      c.arc(L[0], L[1], 6, 0, 6.3);
      c.fill();
    }
    if (ZSEL >= 0) {
      const ct = CT[ZSEL],
        p = ZtmP(ct[1], ct[2]),
        t = ct[0];
      c.font = '900 13px AK,"Roboto Condensed",system-ui,sans-serif';
      const tw = c.measureText(t).width + 14,
        bx = Math.max(4, Math.min(w - tw - 4, p[0] - tw / 2)),
        by = Math.max(40, p[1] - 34);
      c.fillStyle = "#15181b";
      c.fillRect(bx, by, tw, 22);
      c.fillStyle = "#f5f5f0";
      c.fillRect(bx + 2, by + 2, tw - 4, 18);
      c.fillStyle = "#111";
      c.textAlign = "left";
      c.fillText(t, bx + 7, by + 11);
    }
  }
  function openTm() {
    ZtmLay();
    ZSEL = -1;
    Ztmn.textContent = "Bir il seç";
    Ztmg.disabled = true;
    Ztm.hidden = false;
    JN.open = true;
    clearInterval(openTm.iv);
    openTm.iv = setInterval(ZtmDraw, 120);
    ZtmDraw();
    trTree(Ztm);
  }
  function closeTm() {
    Ztm.hidden = true;
    JN.open = false;
    clearInterval(openTm.iv);
  }
  function tmGo() {
    if (ZSEL < 0) return;
    const n = CT[ZSEL][0];
    closeTm();
    reroute(n);
  }
  Ztmc.addEventListener("pointerdown", (e) => {
    const r = Ztmc.getBoundingClientRect(),
      x = ((e.clientX - r.left) * Ztmc.width) / r.width,
      y = ((e.clientY - r.top) * Ztmc.height) / r.height;
    let b = -1,
      bd = 26 * 26;
    CT.forEach((ct, k) => {
      const p = ZtmP(ct[1], ct[2]),
        d = (p[0] - x) ** 2 + (p[1] - y) ** 2;
      if (d < bd) {
        bd = d;
        b = k;
      }
    });
    if (b < 0) return;
    if (b === ZSEL) {
      tmGo();
      return;
    }
    ZSEL = b;
    const [la, lo] = locNow(),
      ct = CT[b];
    Ztmn.textContent = ct[0] + ", " + Math.round(dist(["", la, lo], ct)) + " km";
    Ztmg.disabled = false;
    ZtmDraw();
  });
  Ztmg.onclick = tmGo;
  Ztm.querySelector(".tmx").onclick = closeTm;
  $("#tg-mp").onclick = () => {
    if (Ztm.hidden) openTm();
    else closeTm();
  };
  openCp = openTm;
  /* --- 32-bit navigasyon (tam çözünürlük, pürüzsüz) --- */
  let NAVR = null;
  function phoneGeo() {
    const nh = Math.round(H * 0.19),
      nw = Math.round(nh * 0.6),
      sh = Math.round(nh * 0.17);
    return akGeo();
  }
  function navDraw3() {
    const { nw, nh, sh, x, y } = phoneGeo(),
      ni = navInfo(),
      left = Math.max(0, route.km * (1 - Math.min(1, (pos - route.start) / route.len))),
      pg = Math.min(1, Math.max(0, (pos - route.start) / route.len)),
      mono = 'AK,"Roboto Condensed",system-ui,sans-serif',
      J = JN.cur,
      fs = Math.max(6, nw * 0.105);
    NAVR = { x, y, nw, nh, sh };
    cx.fillStyle = "#062a34";
    cx.fillRect(x, y, nw, nh);
    cx.textBaseline = "middle";
    if (J) {
      const d = Math.max(0, (J.z - pos) / UPK);
      cx.textAlign = "left";
      cx.fillStyle = "#ffe082";
      cx.font = "900 " + fs + "px " + mono;
      cx.fillText("KAVSAK " + d.toFixed(0) + "km", x + 5, y + nh * 0.06, nw * 0.62);
      cx.textAlign = "right";
      cx.fillStyle = "#ce93d8";
      cx.fillText("MAP", x + nw - 5, y + nh * 0.06);
      const bh = nh * 0.2,
        by0 = y + nh * 0.13,
        bw = nw - 10,
        row = (k, c, t) => {
          const by = by0 + k * (bh + 4);
          cx.fillStyle = c;
          cx.fillRect(x + 5, by, bw, bh);
          cx.fillStyle = "rgba(255,255,255,.35)";
          cx.fillRect(x + 5, by, bw, 2);
          cx.fillStyle = "#fff";
          cx.textAlign = "center";
          cx.font = "900 " + fs * 0.95 + "px " + mono;
          cx.fillText(t, x + nw / 2, by + bh / 2 + 1, bw - 4);
          return by;
        };
      const b0 = row(0, J.L ? "#1f2327" : "#222a44", J.L ? "< " + J.L + " " + J.Lk + "km" : "<  -"),
        b1 = row(1, "#1f8a3c", "^ DEVAM " + route.to.slice(0, 7)),
        b2 = row(2, J.R ? "#1f2327" : "#222a44", J.R ? J.R + " " + J.Rk + "km >" : "-  >");
      NAVR.z = [
        [x + 5, b0, bw, bh, J.L ? "L" : ""],
        [x + 5, b1, bw, bh, "S"],
        [x + 5, b2, bw, bh, J.R ? "R" : ""],
        [x + nw * 0.5, y, nw * 0.5, nh * 0.12, "O"],
      ];
    } else {
      NAVR.z = null;
      const mw = nw - 10,
        mh = nh * 0.4,
        mx = x + 5,
        my = y + nh * 0.17,
        co = Math.cos((39 * Math.PI) / 180),
        sc = Math.min(mw / ((44.9 - 25.8) * co), mh / (42.3 - 35.7)),
        P = (la, lo) => [Math.round(mx + (lo - 25.8) * co * sc), Math.round(my + (42.3 - la) * sc)];
      cx.fillStyle = "#2f9a58";
      trPath(cx, P);
      const A = CT.find((c) => c[0] === route.from) || CT[0],
        B = CT.find((c) => c[0] === route.to) || CT[1],
        pa = P(A[1], A[2]),
        pb = P(B[1], B[2]),
        [la, lo] = locNow(),
        pc = P(la, lo);
      cx.strokeStyle = "#ffe082";
      cx.lineWidth = 1.2;
      cx.beginPath();
      cx.moveTo(pa[0], pa[1]);
      cx.lineTo(pb[0], pb[1]);
      cx.stroke();
      cx.fillStyle = "#ff5252";
      cx.fillRect(pb[0] - 2, pb[1] - 2, 4, 4);
      if (Math.floor(tt * 3) % 2) {
        cx.fillStyle = "#fff";
        cx.fillRect(pc[0] - 2, pc[1] - 2, 4, 4);
      }
      cx.textAlign = "left";
      cx.fillStyle = "#69f0ae";
      cx.font = "900 " + fs * 1.5 + "px " + mono;
      cx.fillText(ni.dir > 0 ? ">" : ni.dir < 0 ? "<" : "^", x + 5, y + nh * 0.07);
      cx.fillStyle = "#fff";
      cx.font = "900 " + fs + "px " + mono;
      cx.fillText(ni.d != null ? ni.d.toFixed(1) + "km" : "DUZ", x + 5 + fs * 1.6, y + nh * 0.07, nw - fs * 1.6 - 8);
      cx.fillStyle = "#8ee8ff";
      cx.font = "900 " + fs * 0.95 + "px " + mono;
      cx.fillText(String(B[4]).padStart(2, "0") + " " + B[0].toLocaleUpperCase("tr-TR"), x + 5, y + nh * 0.65, nw - 10);
      cx.fillStyle = "#ffe082";
      cx.fillText(Math.round(left) + " km", x + 5, y + nh * 0.78, nw - 10);
      cx.fillText(etaTxt(etaMin()), x + 5, y + nh * 0.89, nw - 10);
    }
    cx.fillStyle = "#10394a";
    cx.fillRect(x + 4, y + nh - 5, nw - 8, 3);
    cx.fillStyle = "#69f0ae";
    cx.fillRect(x + 4, y + nh - 5, (nw - 8) * pg, 3);
    {
      const on = engOn || crankT > 0,
        bxh = true,
        by2 = y + nh + 3,
        bh2 = sh - 4,
        w1 = (nw - 10) * 0.6,
        w2 = (nw - 10) * 0.4 - 4,
        fs2 = Math.max(6, sh * 0.38);
      cx.textBaseline = "middle";
      cx.textAlign = "center";
      cx.font = "900 " + fs2 + "px " + mono;
      cx.fillStyle = "#062a34";
      cx.fillRect(x, y + nh, nw, sh + 1);
      cx.fillStyle = on ? "#c62828" : "#1f8a3c";
      cx.fillRect(x + 5, by2, w1, bh2);
      cx.fillStyle = "rgba(255,255,255,.35)";
      cx.fillRect(x + 5, by2, w1, 2);
      cx.fillStyle = "#fff";
      cx.fillText(on ? "DURDUR" : "CALISTIR", x + 5 + w1 / 2, by2 + bh2 / 2 + 1, w1 - 3);
      cx.fillStyle = bxh ? "#222a44" : "#7b3fa0";
      cx.fillRect(x + 9 + w1, by2, w2, bh2);
      {
        const c0 = bxh ? "#4a5a7a" : "#fff",
          dx = x + 9 + w1 + w2 / 2,
          dy = by2 + bh2 / 2,
          dw = bh2 * 0.42,
          dh = bh2 * 0.62;
        cx.fillStyle = c0;
        cx.fillRect(dx - dw - 3, dy - dh / 2, dw, dh);
        cx.fillStyle = bxh ? "#222a44" : "#7b3fa0";
        cx.fillRect(dx - dw - 1, dy - dh / 2 + 2, dw - 4, dh - 4);
        cx.fillStyle = c0;
        cx.fillRect(dx - dw + dw * 0.55, dy, 2, 2);
        cx.beginPath();
        cx.moveTo(dx + 3, dy - dh * 0.3);
        cx.lineTo(dx + 3 + dh * 0.45, dy);
        cx.lineTo(dx + 3, dy + dh * 0.3);
        cx.fill();
      }
      NAVR.s = [
        [x + 5, by2, w1, bh2],
        [x + 9 + w1, by2, w2, bh2],
      ];
    }
  }
  function glassFx() {
    const nf = NF;
    cx.save();
    cx.beginPath();
    cx.moveTo(W * 0.1, H * 0.05);
    cx.lineTo(W * 0.9, H * 0.05);
    cx.lineTo(W * 0.965, H * 0.8);
    cx.lineTo(W * 0.035, H * 0.8);
    cx.closePath();
    cx.clip();
    let g = cx.createLinearGradient(0, 0, 0, H * 0.8);
    g.addColorStop(0, "rgba(30,80,110," + (0.4 - nf * 0.12) + ")");
    g.addColorStop(0.22, "rgba(110,165,195,.08)");
    g.addColorStop(0.8, "rgba(110,165,195,.1)");
    g.addColorStop(1, "rgba(0,0,0,.28)");
    cx.fillStyle = g;
    cx.fillRect(0, 0, W, H);
    cx.fillStyle = "rgba(255,255,255," + 0.08 * (1 - nf * 0.6) + ")";
    cx.beginPath();
    cx.moveTo(W * 0.18, H * 0.05);
    cx.lineTo(W * 0.3, H * 0.05);
    cx.lineTo(W * 0.13, H * 0.8);
    cx.lineTo(W * 0.06, H * 0.8);
    cx.fill();
    cx.beginPath();
    cx.moveTo(W * 0.36, H * 0.05);
    cx.lineTo(W * 0.4, H * 0.05);
    cx.lineTo(W * 0.27, H * 0.8);
    cx.lineTo(W * 0.24, H * 0.8);
    cx.fill();
    cx.restore();
    cx.strokeStyle = "rgba(190,225,245,.35)";
    cx.lineWidth = 2;
    cx.beginPath();
    cx.moveTo(W * 0.1, H * 0.05);
    cx.lineTo(W * 0.035, H * 0.8);
    cx.moveTo(W * 0.9, H * 0.05);
    cx.lineTo(W * 0.965, H * 0.8);
    cx.stroke();
    cx.fillStyle = "rgba(0,0,0,.45)";
    cx.fillRect(W * 0.1, H * 0.05, W * 0.8, 3);
  }
  let DASHR = null;
  function dashDraw() {}
  const dz = document.createElement("div");
  dz.id = "dz";
  G.appendChild(dz);
  for (let k = 0; k < 2; k++) {
    const b = document.createElement("button");
    b.dataset.k = k;
    dz.appendChild(b);
  }
  dz.onclick = (e) => {
    const b = e.target.closest("button");
    if (b) setRev(b.dataset.k === "1");
  };
  setInterval(() => {
    const cp = camMode === 1 && !foot && !G.dataset.s && play,
      r = $("#tg-rv");
    dz.style.display = cp && DASHR ? "block" : "none";
    if (r) r.style.visibility = cp ? "hidden" : "";
    if (cp && DASHR) {
      const bx = DASHR.x + DASHR.pw * 0.4,
        bw = DASHR.pw * 0.16;
      [...dz.children].forEach((b, k) => {
        b.style.cssText = "left:" + (bx + k * (bw + 3) - 4) + "px;top:" + (DASHR.y - 2) + "px;width:" + (bw + 8) + "px;height:" + (DASHR.ph + 4) + "px";
      });
    }
  }, 120);
  const znz = document.createElement("div");
  znz.id = "nz";
  G.appendChild(znz);
  for (let k = 0; k < 2; k++) {
    const b = document.createElement("button");
    b.dataset.k = k;
    znz.appendChild(b);
  }
  znz.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.k === "0") $("#tg-ig").click();
    else if (!$("#tg-bx").hidden) $("#tg-bx").click();
  };
  setInterval(() => {
    const cp = camMode === 1 && !foot && !G.dataset.s && play;
    znz.style.display = cp && NAVR && NAVR.s ? "block" : "none";
    for (const id of ["#tg-ig"]) {
      const e = $(id);
      if (e) e.style.visibility = cp ? "hidden" : "";
    }
    if (cp && NAVR && NAVR.s)
      [...znz.children].forEach((b, k) => {
        const z = NAVR.s[k];
        b.style.cssText = "left:" + (z[0] - 2) + "px;top:" + (z[1] - 9) + "px;width:" + (z[2] + 4) + "px;height:" + (z[3] + 18) + "px";
      });
  }, 120);
  const EXP = [];
  {
    const b0 = board;
    board = function (p) {
      const f0 = foot,
        z0 = (p && p.z) || pos,
        x0 = p && p.x != null ? p.x : px;
      b0(p);
      if (f0 && !foot) {
        const d = x0 < 0 ? -1 : 1;
        EXP.length = 0;
        EXP.push({ z: z0, x: x0 + d * 0.3, d, g: Math.random() < 0.5 ? "m" : "f", t0: tt });
        try {
          toast("🚪 Sürücü araçtan fırladı!");
        } catch (e) {}
      }
    };
  }
  {
    const x1 = x3Seg;
    x3Seg = function (i, a, Yg, w) {
      x1(i, a, Yg, w);
      if (EXP.length && w > 6 && !G.dataset.s)
        for (const e of EXP) {
          const q = tt - e.t0;
          if (q < 0 || q > 9) continue;
          if (Math.floor((e.z + q * SL * 1.4) / SL) !== i) continue;
          person(a.sx + (e.x + e.d * Math.min(0.6, q * 0.5)) * w, Yg, w, e.g, i, false);
        }
    };
  }
  const jz = document.createElement("div");
  jz.id = "jz";
  G.appendChild(jz);
  for (let k = 0; k < 4; k++) {
    const b = document.createElement("button");
    b.dataset.k = k;
    jz.appendChild(b);
  }
  jz.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b || !NAVR || !NAVR.z) return;
    const a = NAVR.z[+b.dataset.k][4];
    if (!a || !JN.cur) return;
    jn.onclick({ target: { closest: () => ({ dataset: { a } }) } });
  };
  setInterval(() => {
    const cp = camMode === 1 && !foot && !G.dataset.s,
      show = cp && JN.cur && NAVR && NAVR.z;
    jn.style.visibility = cp ? "hidden" : "";
    jz.style.display = show ? "block" : "none";
    if (show)
      [...jz.children].forEach((b, k) => {
        const z = NAVR.z[k];
        b.style.cssText = "left:" + z[0] + "px;top:" + (z[1] - 2) + "px;width:" + z[2] + "px;height:" + (z[3] + 4) + "px";
      });
  }, 120);
  {
    const w3 = walker;
    walker = function () {
      w3();
      if (foot && keys.dn && !keys.up) {
        const u = Math.max(W * 0.05, H * 0.075),
          mv = true,
          bp = Math.abs(Math.cos(walkT * 9)) * u * 0.06;
        cx.save();
        cx.translate(0, -bp);
        cx.fillStyle = ZCH.skin;
        cx.beginPath();
        cx.arc(0, -u * 1.46, u * 0.2, 0, 6.2832);
        cx.fill();
        if (ZCH.hs !== "b") {
          cx.fillStyle = ZCH.hair;
          cx.beginPath();
          cx.arc(0, -u * 1.5, u * 0.21, Math.PI, 6.2832);
          cx.fill();
        }
        cx.fillStyle = "#111";
        cx.fillRect(-u * 0.09, -u * 1.46, u * 0.05, u * 0.05);
        cx.fillRect(u * 0.04, -u * 1.46, u * 0.05, u * 0.05);
        cx.restore();
      }
    };
  }
  document.querySelectorAll("#gp,#m,#tut").forEach((e) => e.classList.add("scrl"));

  setInterval(() => {
    const w = foot || G.dataset.s === "main" || X2.cam !== 1 ? 0 : 1;
    if (camMode !== w) camMode = w;
  }, 40);
  /* --- v26: hız ve benzin çalma kovalamacası, Full HD, şehir anıtları, lezzet tabelaları --- */
  let spT = 0;
  function x16Update(dt) {
    if (!play || foot || fy || G.dataset.s || !route) return;
    const kmh = (speed / MS) * 120;
    if (wantedT > 0) {
      spT = 0;
      return;
    }
    if (kmh > 165) {
      spT += dt;
      if (spT > 3.5) {
        spT = 0;
        startWanted();
        toast("🚨 Aşırı hız! Polis peşinde");
      }
    } else spT = Math.max(0, spT - dt * 0.6);
  }
  {
    const lab = document.createElement("label");
    lab.className = "ck";
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = !!X2.gfx;
    lab.appendChild(cb);
    lab.appendChild(document.createTextNode(" 🖥 128 BIT grafik (Full HD + ışık efektleri, güçlü telefon)"));
    const a = $("#tg-lw");
    if (a && a.parentNode) a.parentNode.parentNode.insertBefore(lab, a.parentNode);
    cb.onchange = () => {
      X2.gfx = cb.checked ? 1 : 0;
      sx2();
      rs();
    };
  }
  const ZFOOD = {
    1: "ADANA KEBAP",
    27: "ANTEP BAKLAVA",
    31: "HATAY KUNEFE",
    53: "RIZE CAYI",
    61: "HAMSI TAVA",
    42: "ETLI EKMEK",
    16: "ISKENDER",
    38: "KAYSERI MANTI",
    3: "AFYON KAYMAK",
    63: "URFA CIGKOFTE",
    58: "SIVAS KOFTE",
    35: "IZMIR BOYOZ",
    55: "SAMSUN PIDE",
    6: "ANKARA TAVA",
    33: "MERSIN TANTUNI",
    25: "CAG KEBABI",
    65: "VAN KAHVALTI",
    22: "EDIRNE CIGER",
    60: "TOKAT KEBABI",
    21: "KABURGA DOLMA",
    34: "BALIK EKMEK",
    7: "PIYAZ",
    9: "AYDIN INCIR",
    45: "MANISA MESIR",
    48: "MUGLA BAL",
  };
  const ZLM = { 6: "anit", 50: "balon", 42: "mevlana", 34: "galata", 35: "saat", 17: "kule" };
  let ZPL = 0;
  function zLandmark(X, Yg, w, k) {
    const m = (c) => c;
    if (k === "anit") {
      cx.fillStyle = "#d9cfb8";
      cx.fillRect(X - w * 0.9, Yg - w * 0.5, w * 1.8, w * 0.5);
      cx.fillStyle = "#efe7d2";
      for (let q = 0; q < 7; q++) cx.fillRect(X - w * 0.85 + q * w * 0.27, Yg - w * 0.95, w * 0.1, w * 0.5);
      cx.fillStyle = "#c9bea4";
      cx.fillRect(X - w * 0.95, Yg - w * 1.05, w * 1.9, w * 0.1);
    } else if (k === "balon") {
      for (let q = 0; q < 3; q++) {
        const bx = X + (q - 1) * w * 0.9,
          by = Yg - w * (2.2 + (q % 2) * 0.5);
        cx.fillStyle = ["#e53935", "#fdd835", "#1e88e5"][q];
        cx.beginPath();
        cx.arc(bx, by, w * 0.35, 0, 6.3);
        cx.fill();
        cx.fillStyle = "#5d4037";
        cx.fillRect(bx - w * 0.07, by + w * 0.4, w * 0.14, w * 0.1);
      }
    } else if (k === "mevlana") {
      cx.fillStyle = "#e8e0c8";
      cx.fillRect(X - w * 0.35, Yg - w * 0.6, w * 0.7, w * 0.6);
      cx.fillStyle = "#1b8a7a";
      cx.fillRect(X - w * 0.14, Yg - w * 1.5, w * 0.28, w * 0.9);
      cx.beginPath();
      cx.moveTo(X - w * 0.17, Yg - w * 1.5);
      cx.lineTo(X, Yg - w * 2.05);
      cx.lineTo(X + w * 0.17, Yg - w * 1.5);
      cx.fill();
    } else if (k === "galata") {
      cx.fillStyle = "#b8a888";
      cx.fillRect(X - w * 0.3, Yg - w * 1.4, w * 0.6, w * 1.4);
      cx.fillStyle = "#8a4a3a";
      cx.beginPath();
      cx.moveTo(X - w * 0.4, Yg - w * 1.4);
      cx.lineTo(X, Yg - w * 2.1);
      cx.lineTo(X + w * 0.4, Yg - w * 1.4);
      cx.fill();
    } else if (k === "saat") {
      cx.fillStyle = "#d8c9a0";
      cx.fillRect(X - w * 0.25, Yg - w * 1.6, w * 0.5, w * 1.6);
      cx.fillStyle = "#fff";
      cx.beginPath();
      cx.arc(X, Yg - w * 1.25, w * 0.16, 0, 6.3);
      cx.fill();
      cx.fillStyle = "#8a4a3a";
      cx.beginPath();
      cx.moveTo(X - w * 0.3, Yg - w * 1.6);
      cx.lineTo(X, Yg - w * 2);
      cx.lineTo(X + w * 0.3, Yg - w * 1.6);
      cx.fill();
    } else if (k === "kule") {
      for (const sd of [-1, 1]) {
        cx.fillStyle = "#c62828";
        cx.fillRect(X + sd * w * 0.8 - w * 0.12, Yg - w * 2.2, w * 0.24, w * 2.2);
      }
      cx.strokeStyle = "#cfd8dc";
      cx.lineWidth = Math.max(1, w * 0.03);
      cx.beginPath();
      cx.moveTo(X - w * 0.8, Yg - w * 1.9);
      cx.quadraticCurveTo(X, Yg - w * 1.1, X + w * 0.8, Yg - w * 1.9);
      cx.stroke();
    }
  }
  {
    const x2 = x3Seg;
    x3Seg = function (i, a, Yg, w) {
      x2(i, a, Yg, w);
      if (w < 8 || G.dataset.s || !ZCUR) return;
      const c = CT.find((q) => q[0] === ZCUR);
      if (!c) return;
      const pl = c[4],
        lm = ZLM[pl],
        fd = ZFOOD[pl];
      if (lm && i % 260 === 120) zLandmark(a.sx + (i % 2 ? -1 : 1) * 3.4 * w, Yg, w, lm);
      if (fd && i % 330 === 200) {
        const X = a.sx + 1.3 * w;
        cx.fillStyle = "#888";
        cx.fillRect(X - w * 0.015, Yg - w * 0.4, w * 0.03, w * 0.4);
        cx.fillStyle = "#8a4a1a";
        cx.fillRect(X - w * 0.38, Yg - w * 0.68, w * 0.76, w * 0.28);
        cx.fillStyle = "#ffe082";
        cx.font = "900 " + Math.max(6, w * 0.065) + 'px AK,"Roboto Condensed",system-ui,sans-serif';
        cx.textAlign = "center";
        cx.textBaseline = "middle";
        cx.fillText("LEZZET DURAGI", X, Yg - w * 0.6, w * 0.7);
        cx.fillStyle = "#fff";
        cx.fillText(fd, X, Yg - w * 0.5, w * 0.7);
      }
    };
  }
  let ZMS = new Set();
  setInterval(() => {
    try {
      const n = cities.size;
      for (const m of [10, 25, 50, 81])
        if (n >= m && !ZMS.has(m) && !(X2.ach || []).includes(m)) {
          ZMS.add(m);
          X2.ach = (X2.ach || []).concat(m);
          sx2();
          toast("🏅 " + m + " ili gezdin!");
        }
    } catch (e) {}
  }, 2000);

  /* --- v27: 128 BIT görünüm: yumuşak ışık, vinyet, güneş parlaması, yol parlaklığı --- */
  {
    const r0 = render;
    render = function () {
      r0();
      if (!X2.gfx || G.dataset.s || (typeof fy !== "undefined" && fy)) return;
      try {
        const g = cx.createRadialGradient(W / 2, H * 0.55, H * 0.35, W / 2, H * 0.55, Math.max(W, H) * 0.75);
        g.addColorStop(0, "rgba(0,0,0,0)");
        g.addColorStop(1, "rgba(0,0,20,.42)");
        cx.fillStyle = g;
        cx.fillRect(0, 0, W, H);
        const s = cx.createLinearGradient(0, 0, 0, H * 0.5);
        s.addColorStop(0, "rgba(255,230,170,.10)");
        s.addColorStop(1, "rgba(255,230,170,0)");
        cx.fillStyle = s;
        cx.fillRect(0, 0, W, H * 0.5);
        const hz = cx.createLinearGradient(0, H * 0.36, 0, H * 0.55);
        hz.addColorStop(0, "rgba(255,240,210,0)");
        hz.addColorStop(0.5, "rgba(255,240,210,.12)");
        hz.addColorStop(1, "rgba(255,240,210,0)");
        cx.fillStyle = hz;
        cx.fillRect(0, H * 0.36, W, H * 0.19);
        const sp = Math.min(1, speed / MS);
        if (sp > 0.5) {
          cx.fillStyle = "rgba(255,255,255," + (sp - 0.5) * 0.08 + ")";
          for (let i = 0; i < 8; i++) {
            const a = (i / 8) * 6.28 + ((pos / SL) % 1) * 0.3;
            cx.fillRect(W / 2 + Math.cos(a) * W * 0.5 - 1, H * 0.5 + Math.sin(a) * H * 0.5 - 1, 2, 2);
          }
        }
      } catch (e) {}
    };
  }

  /* --- v28: iPhone navigasyon + çantadaki parçayı arabaya takma --- */
  {
    const n0 = navDraw3;
    navDraw3 = function () {
      const { nw, nh, sh, x, y } = phoneGeo(),
        sm = Math.max(3, Math.round(nw * 0.07)),
        tm = Math.max(7, Math.round(nw * 0.17)),
        bm = Math.max(5, Math.round(nw * 0.1)),
        px0 = x - sm,
        py0 = y - tm,
        pw0 = nw + 2 * sm,
        ph0 = nh + sh + tm + bm,
        r = Math.min(10, pw0 * 0.2),
        rr = (X, Y, w, h, q) => {
          cx.beginPath();
          cx.roundRect ? cx.roundRect(X, Y, w, h, q) : cx.rect(X, Y, w, h);
        };
      cx.fillStyle = "#2a2d33";
      cx.fillRect(x + nw / 2 - 2, py0 + ph0 - 2, 4, Math.max(0, H * 0.86 - (py0 + ph0)) + 2);
      let g = cx.createLinearGradient(px0, 0, px0 + pw0, 0);
      g.addColorStop(0, "#ff5a5f");
      g.addColorStop(0.5, "#c4151f");
      g.addColorStop(1, "#7d0a12");
      cx.fillStyle = g;
      rr(px0 - 1.5, py0 - 1.5, pw0 + 3, ph0 + 3, r + 1.5);
      cx.fill();
      cx.fillStyle = "#ff8a8f";
      cx.fillRect(px0 + pw0 + 1, py0 + ph0 * 0.2, 1.5, 8);
      cx.fillRect(px0 - 2.5, py0 + ph0 * 0.18, 1.5, 5);
      cx.fillRect(px0 - 2.5, py0 + ph0 * 0.3, 1.5, 8);
      cx.fillStyle = "#050608";
      rr(px0 + 0.5, py0 + 0.5, pw0 - 1, ph0 - 1, r);
      cx.fill();
      cx.fillStyle = "#000";
      rr(x + nw / 2 - nw * 0.17, py0 + 2, nw * 0.34, Math.max(3, tm * 0.38), 2);
      cx.fill();
      cx.fillStyle = "#f2f2f5";
      rr(x + nw / 2 - nw * 0.17, py0 + ph0 - 4, nw * 0.34, 2, 1);
      cx.fill();
      n0();
    };
  }
  {
    const b = document.createElement("button");
    b.id = "fitb";
    b.hidden = true;
    b.style.cssText =
      'position:absolute;left:50%;bottom:30%;transform:translateX(-50%);z-index:40;padding:8px 14px;border:2px solid #fff;background:#1f8a3c;color:#fff;font:900 14px AK,"Roboto Condensed",system-ui,sans-serif;border-radius:6px;display:none';
    G.appendChild(b);
    b.onclick = () => {
      const f = bag.filter((k) => lost.includes(k));
      if (!f.length) return;
      for (const k of f) {
        bag.splice(bag.indexOf(k), 1);
        lost = lost.filter((x) => x !== k);
      }
      toast("🔩 " + f.map((k) => PARTS[k][0]).join(", ") + " arabaya takıldı");
      try {
        save();
      } catch (e) {}
    };
    setInterval(() => {
      try {
        const f = bag.filter((k) => lost.includes(k)),
          ok = f.length && play && !G.dataset.s && !fy && (foot || speed < MS * 0.05);
        b.style.display = ok ? "block" : "none";
        if (ok) b.textContent = "🔩 Arabaya tak (" + f.length + ")";
      } catch (e) {}
    }, 250);
  }

  /* --- v29: rastgele hava durumu (internet yok) --- */
  const ZRW = { rn: 0, sn: 0, fg: 0, t: 20, n: "" };
  const RWL = [
    ["Hava açık", 0, 0, 0, 28],
    ["Parçalı bulutlu", 0, 0, 0, 14],
    ["Çiseleyen yağmur", 0.3, 0, 0, 12],
    ["Yağmurlu", 0.6, 0, 0, 12],
    ["Sağanak yağış", 0.9, 0, 0, 8],
    ["Sisli", 0, 0, 0.85, 9],
    ["Karlı", 0, 0.8, 0, 9],
    ["Gök gürültülü fırtına", 1, 0, 0, 8],
  ];
  function rwTick(dt) {
    ZRW.t -= dt;
    if (ZRW.t > 0) return;
    ZRW.t = 70 + Math.random() * 110;
    let r = Math.random() * 100,
      w = RWL[0];
    for (const q of RWL) {
      r -= q[4];
      if (r <= 0) {
        w = q;
        break;
      }
    }
    if (ZRW.n !== w[0]) {
      ZRW.n = w[0];
      ZRW.rn = w[1];
      ZRW.sn = w[2];
      ZRW.fg = w[3];
      if (w[1] || w[2] || w[3])
        try {
          toast((w[2] ? "❄️ " : w[1] ? "🌧 " : "🌫 ") + w[0]);
        } catch (e) {}
    }
  }
  {
    const l = $("#tg-lw");
    if (l && l.closest("label")) l.closest("label").style.display = "none";
  }

  /* --- v30: kokpit düzen, kızgın sürücü kavgası, Pocket Pal panoları --- */
  {
    const st = document.createElement("style");
    st.textContent =
      ":is(#g,#tg-g).ck :is(#act,#tg-act){left:calc(50% - 25%);transform:none;align-items:flex-start;bottom:calc(3% + 30px);max-width:22%}:is(#g,#tg-g).ck :is(#act,#tg-act) button{max-width:150px;font-size:10px!important;padding:6px 8px!important;white-space:normal!important;text-align:left;line-height:1.15}";
    document.head.appendChild(st);
  }
  setInterval(() => {
    try {
      G.classList.toggle("ck", camMode === 1 && !foot && !G.dataset.s);
    } catch (e) {}
  }, 200);
  {
    const w0 = wiper;
    wiper = function () {
      if (!NAVR || !(camMode === 1 && !foot)) return w0();
      cx.save();
      cx.beginPath();
      cx.rect(0, 0, W, H);
      const q = NAVR;
      cx.rect(q.x - 6, q.y - 11, q.nw + 12, q.nh + q.sh + 22);
      cx.clip("evenodd");
      w0();
      cx.restore();
    };
  }
  const BR = { on: false, z: 0, x: 0, t0: 0, g: "m", done: false, warn: false };
  {
    const h0 = carHit;
    carHit = function (c) {
      const reg = !(c.chase || c.rb || c.wreck || c.em);
      const z = c.z,
        x = c.x;
      h0(c);
      if (reg && !BR.on && Math.random() < 0.65) {
        BR.on = true;
        BR.z = z;
        BR.x = x;
        BR.t0 = tt;
        BR.g = Math.random() < 0.5 ? "m" : "f";
        BR.done = false;
        BR.warn = false;
        try {
          toast("😡 Sürücü kızdı, arabadan indi!");
        } catch (e) {}
      }
    };
  }
  function brUpdate() {
    if (!BR.on || !play || fy) return;
    const q = tt - BR.t0,
      dz = Math.abs(BR.z - pos) / SL;
    if (q > 25 || pos - BR.z > SL * 40) {
      BR.on = false;
      return;
    }
    if (!BR.done && dz < 3.5 && (foot || speed < MS * 0.12) && q > 1.5) {
      BR.done = true;
      const l = Math.min(money, 150 + Math.floor(Math.random() * 150));
      money -= l;
      shake = 1;
      try {
        toast("🥊 Kavga çıktı! Sürücü sana vurdu (−" + l + " ₺)");
      } catch (e) {}
    } else if (!BR.warn && !BR.done && pos - BR.z > SL * 6) {
      BR.warn = true;
      try {
        toast("😡 Sürücü arkandan küfrediyor!");
      } catch (e) {}
    }
  }
  setInterval(() => brUpdate(), 100);
  {
    const x1 = x3Seg;
    x3Seg = function (i, a, Yg, w) {
      x1(i, a, Yg, w);
      if (BR.on && w > 6 && !G.dataset.s && Math.floor(BR.z / SL) === i) {
        const d = BR.x < 0 ? -1 : 1,
          X = a.sx + (BR.x + d * 0.28) * w,
          sh = Math.sin(tt * 18) * w * 0.03;
        person(X + sh, Yg, w, BR.g, i, false);
        if (BR.done) {
          person(X - d * w * 0.12 - sh, Yg, w, BR.g === "m" ? "f" : "m", i + 3, false);
          cx.fillStyle = "rgba(230,230,230,.55)";
          for (let k = 0; k < 4; k++) {
            cx.beginPath();
            cx.arc(X - d * w * 0.06 + Math.sin(tt * 9 + k * 1.7) * w * 0.08, Yg - w * (0.12 + 0.04 * k), w * 0.05, 0, 6.3);
            cx.fill();
          }
        }
        cx.font = Math.max(8, w * 0.13) + "px sans-serif";
        cx.textAlign = "center";
        cx.textBaseline = "middle";
        cx.fillText(BR.done ? "💥" : "😡", X, Yg - w * 0.34 + Math.sin(tt * 10) * 2);
      }
    };
  }
  {
    const x2 = x3Seg;
    x3Seg = function (i, a, Yg, w) {
      x2(i, a, Yg, w);
      if (w < 10 || i % 210 !== 90) return;
      if (akBoard) return akBoard(i, a, Yg, w);
      const sd = ((i / 210) | 0) % 2 ? -1 : 1,
        X = a.sx + sd * 2.5 * w,
        bw = w * 0.95,
        bh = w * 0.5,
        top = Yg - w * 1.0;
      cx.fillStyle = "#555";
      cx.fillRect(X - w * 0.35, Yg - w * 0.55, w * 0.04, w * 0.55);
      cx.fillRect(X + w * 0.31, Yg - w * 0.55, w * 0.04, w * 0.55);
      cx.fillStyle = "#14123a";
      cx.fillRect(X - bw / 2 - w * 0.02, top - w * 0.02, bw + w * 0.04, bh + w * 0.04);
      cx.fillStyle = "#2b1d6e";
      cx.fillRect(X - bw / 2, top, bw, bh);
      const u = bh / 10,
        px0 = X - bw / 2 + bw * 0.08,
        py0 = top + bh * 0.2;
      const c = ["#ffd54f", "#ff8a65"][((i / 210) | 0) % 2];
      cx.fillStyle = c;
      cx.fillRect(px0 + u * 1, py0, u * 4, u * 5);
      cx.fillRect(px0, py0 + u, u * 6, u * 3);
      cx.fillStyle = "#000";
      cx.fillRect(px0 + u * 1.4, py0 + u * 1.6, u * 0.8, u * 0.8);
      cx.fillRect(px0 + u * 3.8, py0 + u * 1.6, u * 0.8, u * 0.8);
      cx.fillStyle = "#e53935";
      cx.fillRect(px0 + u * 2.5, py0 + u * 3.2, u, u * 0.5);
      cx.textAlign = "left";
      cx.textBaseline = "middle";
      cx.fillStyle = "#ffe082";
      cx.font = "900 " + Math.max(6, bh * 0.2) + 'px AK,"Roboto Condensed",system-ui,sans-serif';
      cx.fillText("POCKET PAL", X - bw / 2 + bw * 0.36, top + bh * 0.24, bw * 0.6);
      cx.fillStyle = "#fff";
      cx.font = "700 " + Math.max(5, bh * 0.12) + 'px AK,"Roboto Condensed",system-ui,sans-serif';
      cx.fillText("EVCIL HAYVANINI BESLE", X - bw / 2 + bw * 0.36, top + bh * 0.5, bw * 0.6);
      cx.fillText("QULVARIS STUDIOS", X - bw / 2 + bw * 0.36, top + bh * 0.72, bw * 0.6);
    };
  }

  /* --- v31: kendin tamir et (kablo ve teker mini oyunları) --- */
  {
    const st = document.createElement("style");
    st.textContent =
      ".zsr{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(92%,430px);max-height:92%;overflow:auto;z-index:70;background:#15181b;border:3px solid #565d64;padding:12px;color:#fff;font:700 13px AK,'Roboto Condensed',system-ui,sans-serif;text-align:center}.zsr h4{margin:0 0 8px;font-size:15px;color:#ffe082}.zsr button{font:900 13px AK,'Roboto Condensed',system-ui,sans-serif;color:#fff;background:#1f2327;border:2px solid #565d64;padding:9px 12px;margin:4px;touch-action:manipulation}.zsr .zw{display:flex;justify-content:space-between;gap:10px;margin:8px 0}.zsr .zw div{display:flex;flex-direction:column;gap:8px;flex:1}.zsr .on{outline:3px solid #fff}.zsr .ok{opacity:.45}.zsr .bolt{position:absolute;width:44px;height:44px;border-radius:50%;margin:-22px;background:#9aa0aa;border:3px solid #444;color:#111;font-size:18px;padding:0}.zsr .tire{position:relative;width:190px;height:190px;margin:10px auto;border-radius:50%;background:#1a1a1a;border:10px solid #333}.zsr .man{background:#1f2327;border:1px dashed #565d64;padding:6px;margin:6px 0;font-size:12px}.zfl{position:absolute;inset:0;z-index:80;background:radial-gradient(circle,#fff 0,#ffb300 30%,#d84315 70%,#300 100%);font-size:90px;display:flex;align-items:center;justify-content:center;pointer-events:none;animation:zfo 1.4s forwards}@keyframes zfo{0%{opacity:1}100%{opacity:0}}";
    document.head.appendChild(st);
  }
  let srOpen = false;
  const srp = document.createElement("div");
  srp.className = "zsr";
  srp.hidden = true;
  srp.style.display = "none";
  G.appendChild(srp);
  const srb = document.createElement("button");
  srb.textContent = "🔧 Kendin tamir et";
  srb.hidden = true;
  $("#tg-act").appendChild(srb);
  function srShow(h) {
    srp.innerHTML = h;
    srp.hidden = false;
    srp.style.display = "block";
    srOpen = true;
  }
  function srClose() {
    srp.hidden = true;
    srp.style.display = "none";
    srOpen = false;
  }
  function srBoom(msg) {
    srClose();
    const f = document.createElement("div");
    f.className = "zfl";
    f.textContent = "💥";
    G.appendChild(f);
    setTimeout(() => f.remove(), 1500);
    dmg = 100;
    lost = Object.keys(PARTS);
    flat = true;
    speed = 0;
    shake = 1;
    const l = Math.min(money, 500);
    money -= l;
    try {
      toast(msg + (l ? " (−" + l + " ₺)" : ""));
    } catch (e) {}
    try {
      save();
    } catch (e) {}
  }
  function srMenu() {
    let h = "<h4>🔧 KENDİN TAMİR ET</h4><div>Dikkat: yanlış bağlantı aracı patlatır!</div>";
    if (dmg > 3) h += '<button data-a="w">⚡ Elektrik / kablo onarımı (hasar %' + Math.round(dmg) + ")</button><br>";
    if (flat) h += '<button data-a="t">🛞 Teker değiştir</button><br>';
    if (dmg <= 3 && !flat) h += "<div>✅ Araç sağlam</div>";
    h += '<button data-a="x">Kapat</button>';
    srShow(h);
  }
  function srWires() {
    const W3 = [
        ["Kırmızı", "#e53935"],
        ["Siyah", "#333"],
        ["Sarı", "#fdd835"],
      ],
      T3 = ["+ AKÜ", "− GÖVDE", "MARŞ"],
      pm = [0, 1, 2].sort(() => Math.random() - 0.5);
    let sel = -1,
      done = 0;
    const dn = [false, false, false];
    const draw = () => {
      let h =
        '<h4>⚡ KABLO BAĞLA</h4><div class="man">Servis kılavuzu:<br>' +
        W3.map((w, i) => w[0] + " → " + T3[pm[i]]).join("<br>") +
        '</div><div class="zw"><div>' +
        W3.map(
          (w, i) =>
            '<button data-w="' +
            i +
            '" class="' +
            (sel === i ? "on" : "") +
            (dn[i] ? " ok" : "") +
            '" style="background:' +
            w[1] +
            ";color:" +
            (i === 1 ? "#fff" : "#000") +
            '">' +
            w[0] +
            "</button>",
        ).join("") +
        "</div><div>" +
        T3.map((t, k) => '<button data-t="' + k + '">' + t + "</button>").join("") +
        '</div></div><div>Önce kabloya, sonra yuvaya dokun.</div><button data-a="x">İptal</button>';
      srShow(h);
    };
    srp.onclick = (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.a === "x") {
        srClose();
        return;
      }
      if (b.dataset.w != null) {
        const i = +b.dataset.w;
        if (!dn[i]) {
          sel = i;
          draw();
        }
        return;
      }
      if (b.dataset.t != null && sel >= 0) {
        const k = +b.dataset.t;
        if (pm[sel] !== k) {
          srBoom("💥 Yanlış bağlantı! Kıvılcım çıktı, araç patladı");
          return;
        }
        dn[sel] = true;
        sel = -1;
        done++;
        if (done === 3) {
          srClose();
          srAnim("w");
        } else draw();
      }
    };
    draw();
  }
  function srTire() {
    const ord = [1, 2, 3, 4, 5].sort(() => Math.random() - 0.5);
    let n = 0;
    const pos5 = (k) => {
      const a = -Math.PI / 2 + (k * 2 * Math.PI) / 5;
      return [95 + Math.cos(a) * 68, 95 + Math.sin(a) * 68];
    };
    const draw = () => {
      let h =
        '<h4>🛞 TEKER DEĞİŞTİR</h4><div class="man">Cıvataları şu sırayla sık:<br><b style="color:#ffe082;font-size:16px">' +
        ord.join(" → ") +
        '</b><br>Yanlış sıra: teker patlar!</div><div class="tire">' +
        [1, 2, 3, 4, 5]
          .map((k) => {
            const q = pos5(k - 1);
            return '<button class="bolt' + (ord.indexOf(k) < n ? " ok" : "") + '" data-b="' + k + '" style="left:' + q[0] + "px;top:" + q[1] + 'px">' + k + "</button>";
          })
          .join("") +
        '</div><button data-a="x">İptal</button>';
      srShow(h);
    };
    srp.onclick = (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.a === "x") {
        srClose();
        return;
      }
      if (b.dataset.b) {
        const k = +b.dataset.b;
        if (ord.indexOf(k) < n) return;
        if (ord[n] !== k) {
          srClose();
          dmg = Math.min(100, dmg + 25);
          shake = 1;
          try {
            toast("💥 Teker patladı! Cıvata sırası yanlıştı (+%25 hasar)");
            save();
          } catch (e) {}
          return;
        }
        n++;
        if (n === 5) {
          srClose();
          srAnim("t");
        } else draw();
      }
    };
    draw();
  }
  srb.onclick = () => {
    srMenu();
    srp.onclick = (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      const a = b.dataset.a;
      if (a === "x") srClose();
      else if (a === "w") srWires();
      else if (a === "t") srTire();
    };
  };
  setInterval(() => {
    try {
      const ok = play && !fy && !G.dataset.s && speed < MS * 0.05 && (dmg > 3 || flat) && !srOpen && !mkF;
      if (srb.hidden !== !ok) srb.hidden = !ok;
    } catch (e) {}
  }, 250);

  /* --- v32: tek korna (FREN üstünde), Hey! çağırma --- */
  {
    const st = document.createElement("style");
    st.textContent = ":is(#ah,#tg-ah){display:none!important}";
    document.head.appendChild(st);
  }
  setInterval(() => {
    try {
      const d = $("#tg-dn"),
        h = $("#tg-hn");
      if (!d || !h) return;
      const a = d.getBoundingClientRect(),
        g = G.getBoundingClientRect();
      if (!a.width) return;
      h.style.right = "auto";
      h.style.bottom = "auto";
      h.style.left = Math.round(a.left - g.left + a.width / 2 - 23) + "px";
      h.style.top = Math.round(a.top - g.top - 56) + "px";
    } catch (e) {}
  }, 300);
  let heyT = 0;
  function heyCall() {
    if (!foot || tt - heyT < 1.6) return;
    heyT = tt;
    try {
      if (window.speechSynthesis) {
        const u = new SpeechSynthesisUtterance("Hey!");
        u.volume = 0.7;
        u.rate = 1.1;
        speechSynthesis.cancel();
        speechSynthesis.speak(u);
      }
    } catch (e) {}
    toast("📣 Hey!");
    if (Math.random() < 0.3) {
      setTimeout(() => {
        try {
          toast("🚗 Bir sürücü seni duydu, duruyor!");
        } catch (e) {}
        hitch();
      }, 500);
    } else
      setTimeout(() => {
        try {
          toast(["Kimse duymadı...", "Araçlar sana bakmadı", "Sesin trafikte kayboldu"][Math.floor(Math.random() * 3)]);
        } catch (e) {}
      }, 700);
  }
  {
    const ht = $("#tg-ht");
    ht.onclick = heyCall;
    ht.textContent = "📣 Hey! (araç çağır)";
  }

  /* --- v33: sinyal kaldırıldı, tuvalet molası (20 sn), karakter tasarımı --- */
  function hexRgb(h) {
    h = String(h || "#888888").replace("#", "");
    return [parseInt(h.slice(0, 2), 16) || 0, parseInt(h.slice(2, 4), 16) || 0, parseInt(h.slice(4, 6), 16) || 0];
  }
  var ZCH = Object.assign({ g: "m", skin: "#f0c8a0", hair: "#2e211a", hs: "s", shirt: "#3a6fb0", name: "" }, (X2 && X2.ch) || {});
  function zHair(u) {
    if (ZCH.hs === "b") return;
    cx.fillStyle = ZCH.hair;
    cx.beginPath();
    cx.arc(0, -u * 1.5, u * 0.21, Math.PI * 0.82, Math.PI * 2.18);
    cx.fill();
    if (ZCH.hs === "l") {
      cx.fillRect(-u * 0.22, -u * 1.5, u * 0.07, u * 0.5);
      cx.fillRect(u * 0.15, -u * 1.5, u * 0.07, u * 0.5);
    }
  }
  {
    const st = document.createElement("style");
    st.textContent =
      ":is(#sgl,#tg-sgl,#sgr,#tg-sgr){display:none!important}:is(#hz,#tg-hz){left:2%!important}.zch{position:absolute;inset:0;z-index:95;background:linear-gradient(180deg,#15181b,#15181b);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:#fff;font:700 13px AK,'Roboto Condensed',system-ui,sans-serif;overflow:auto;padding:8px}.zch h3{margin:0;color:#ffe082;font-size:16px}.zch .zr{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}.zch .zr span{min-width:54px;text-align:right;color:#9fb3ff}.zch .sw{width:26px;height:26px;border:2px solid #fff;padding:0;box-sizing:border-box}.zch .sw.on{outline:3px solid #ffe082}.zch button.cb{font:900 12px AK,'Roboto Condensed',system-ui,sans-serif;color:#fff;background:#1f2327;border:2px solid #565d64;padding:6px 10px}.zch button.cb.on{background:#1f8a3c}.zch .go{background:#1f8a3c;border:3px solid #fff;font:900 15px AK,'Roboto Condensed',system-ui,sans-serif;color:#fff;padding:10px 22px}.zch input{font:700 13px AK,'Roboto Condensed',system-ui,sans-serif;padding:5px;width:130px;text-align:center}.zch .zm{display:flex;gap:14px;align-items:center;flex-wrap:wrap;justify-content:center}";
    document.head.appendChild(st);
  }
  function chPrev(cv) {
    const c = cv.getContext("2d"),
      W0 = cv.width,
      H0 = cv.height;
    c.clearRect(0, 0, W0, H0);
    const X = W0 / 2,
      u = H0 / 160,
      r = (col, x, y, w, h) => {
        c.fillStyle = col;
        c.fillRect(Math.round(X + x * u), Math.round(y * u), Math.round(w * u), Math.round(h * u));
      };
    r("#263238", -14, 100, 12, 44);
    r("#263238", 2, 100, 12, 44);
    r("#17171b", -15, 142, 14, 8);
    r("#17171b", 1, 142, 14, 8);
    r(ZCH.shirt, -20, 58, 40, 46);
    r(ZCH.skin, -28, 60, 8, 40);
    r(ZCH.skin, 20, 60, 8, 40);
    if (ZCH.g === "f") r(ZCH.shirt, -22, 98, 44, 10);
    r(ZCH.skin, -4, 48, 8, 10);
    r(ZCH.skin, -13, 22, 26, 28);
    if (ZCH.hs !== "b") {
      r(ZCH.hair, -15, 17, 30, 10);
      r(ZCH.hair, -15, 22, 5, 12);
      r(ZCH.hair, 10, 22, 5, 12);
      if (ZCH.hs === "l") {
        r(ZCH.hair, -16, 22, 5, 36);
        r(ZCH.hair, 11, 22, 5, 36);
      }
    }
    r("#111", -8, 34, 3, 3);
    r("#111", 5, 34, 3, 3);
    r("#a33", -4, 43, 8, 2);
  }
  function chShow() {
    if (document.querySelector(".zch")) return;
    const d = document.createElement("div");
    d.className = "zch scrl";
    const SK = ["#f6d5b5", "#f0c8a0", "#d9a273", "#a8734a", "#6b4630"],
      HC = ["#2e211a", "#6b3a1a", "#c9a040", "#b33a1a", "#222222", "#d0d0d0"],
      SH = ["#c62828", "#3a6fb0", "#2e7d32", "#f9a825", "#6a1b9a", "#eeeeee", "#222222"];
    d.innerHTML =
      '<h3>🧑 KARAKTERİNİ TASARLA</h3><div class="zm"><canvas width="96" height="150" style="image-rendering:pixelated;background:#14214a;border:2px solid #565d64"></canvas><div style="display:flex;flex-direction:column;gap:6px"><div class="zr"><span>İsim</span><input maxlength="12" placeholder="Adın"></div><div class="zr"><span>Cinsiyet</span><button class="cb" data-g="m">Erkek</button><button class="cb" data-g="f">Kadın</button></div><div class="zr"><span>Ten</span>' +
      SK.map((c) => '<button class="sw" data-s="' + c + '" style="background:' + c + '"></button>').join("") +
      '</div><div class="zr"><span>Saç</span><button class="cb" data-h="s">Kısa</button><button class="cb" data-h="l">Uzun</button><button class="cb" data-h="b">Kel</button></div><div class="zr"><span>Saç rengi</span>' +
      HC.map((c) => '<button class="sw" data-c="' + c + '" style="background:' + c + '"></button>').join("") +
      '</div><div class="zr"><span>Tişört</span>' +
      SH.map((c) => '<button class="sw" data-t="' + c + '" style="background:' + c + '"></button>').join("") +
      '</div></div></div><button class="go">BAŞLA ▶</button>';
    G.appendChild(d);
    const cv = d.querySelector("canvas"),
      inp = d.querySelector("input");
    inp.value = ZCH.name || "";
    const sync = () => {
      chPrev(cv);
      d.querySelectorAll("[data-g]").forEach((b) => b.classList.toggle("on", b.dataset.g === ZCH.g));
      d.querySelectorAll("[data-h]").forEach((b) => b.classList.toggle("on", b.dataset.h === ZCH.hs));
      d.querySelectorAll("[data-s]").forEach((b) => b.classList.toggle("on", b.dataset.s === ZCH.skin));
      d.querySelectorAll("[data-c]").forEach((b) => b.classList.toggle("on", b.dataset.c === ZCH.hair));
      d.querySelectorAll("[data-t]").forEach((b) => b.classList.toggle("on", b.dataset.t === ZCH.shirt));
    };
    d.onclick = (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.g) {
        ZCH.g = b.dataset.g;
        if (ZCH.g === "f" && ZCH.hs === "s") ZCH.hs = "l";
        if (ZCH.g === "m" && ZCH.hs === "l") ZCH.hs = "s";
      }
      if (b.dataset.h) ZCH.hs = b.dataset.h;
      if (b.dataset.s) ZCH.skin = b.dataset.s;
      if (b.dataset.c) ZCH.hair = b.dataset.c;
      if (b.dataset.t) ZCH.shirt = b.dataset.t;
      if (b.classList.contains("go")) {
        ZCH.name = inp.value.trim().slice(0, 12);
        X2.ch = Object.assign({}, ZCH);
        X2.char = 1;
        sx2();
        d.remove();
        try {
          toast("👋 Hoş geldin" + (ZCH.name ? " " + ZCH.name : "") + "!");
        } catch (e) {}
        return;
      }
      sync();
    };
    sync();
  }
  setInterval(() => {
    try {
      if (!X2.char && !X2.starter && G.dataset.s === "main" && !document.querySelector(".zch")) chShow();
    } catch (e) {}
  }, 300);
  /* tuvalet molası */
  const wcb = document.createElement("button");
  wcb.textContent = "🚻 Tuvalete çık (10 sn)";
  wcb.hidden = true;
  $("#tg-act").appendChild(wcb);
  wcb.onclick = () => {
    if (fy || !play) return;
    if (!foot && speed > MS * 0.1) {
      toast("Önce yavaşla / dur");
      return;
    }
    speed = 0;
    fy = { t: 0, dur: 10, F: { wc: true } };
  };
  setInterval(() => {
    try {
      
    } catch (e) {}
  }, 300);
  function renderWc() {
    const p = fy.t / fy.dur,
      nf = NF,
      u = Math.min(W, H * 1.4) / 12,
      gy = H * 0.84,
      X = W / 2;
    let g = cx.createLinearGradient(0, 0, 0, gy);
    g.addColorStop(0, nf > 0.5 ? "#101a38" : "#7fb8ee");
    g.addColorStop(1, nf > 0.5 ? "#26365e" : "#d4ebff");
    cx.fillStyle = g;
    cx.fillRect(0, 0, W, H);
    cx.fillStyle = nf > 0.5 ? "#1c3a22" : "#4c7a3a";
    cx.fillRect(0, gy, W, H - gy);
    cx.fillStyle = "rgba(0,0,0,.25)";
    cx.beginPath();
    cx.ellipse(X, gy + u * 0.1, u * 1.9, u * 0.25, 0, 0, 6.3);
    cx.fill();
    const cw = u * 3.2,
      ch = u * 5.4,
      cl = X - cw / 2,
      ct = gy - ch;
    cx.fillStyle = "#8d6e63";
    cx.fillRect(cl, ct, cw, ch);
    cx.fillStyle = "rgba(0,0,0,.18)";
    for (let k = 1; k < 8; k++) cx.fillRect(cl + (k * cw) / 8, ct, 2, ch);
    cx.fillStyle = "#5d4037";
    cx.beginPath();
    cx.moveTo(cl - u * 0.2, ct);
    cx.lineTo(X, ct - u * 0.8);
    cx.lineTo(cl + cw + u * 0.2, ct);
    cx.fill();
    const ox = cl + cw * 0.12,
      ow = cw * 0.76,
      oy = ct + ch * 0.2,
      oh = ch * 0.4;
    cx.fillStyle = "#2b2118";
    cx.fillRect(ox, oy, ow, oh);
    const sw = Math.sin(fy.t * 2.4) * u * 0.06,
      hx = X + sw,
      hy = oy + oh * 0.42;
    cx.fillStyle = ZCH.shirt;
    cx.fillRect(hx - u * 0.55, hy + u * 0.35, u * 1.1, oh);
    cx.fillStyle = ZCH.skin;
    cx.beginPath();
    cx.arc(hx, hy, u * 0.38, 0, 6.3);
    cx.fill();
    if (ZCH.hs !== "b") {
      cx.fillStyle = ZCH.hair;
      cx.beginPath();
      cx.arc(hx, hy - u * 0.04, u * 0.4, Math.PI * 0.85, Math.PI * 2.15);
      cx.fill();
      if (ZCH.hs === "l") {
        cx.fillRect(hx - u * 0.4, hy - u * 0.04, u * 0.1, u * 0.6);
        cx.fillRect(hx + u * 0.3, hy - u * 0.04, u * 0.1, u * 0.6);
      }
    }
    cx.fillStyle = "#111";
    cx.fillRect(hx - u * 0.17, hy - u * 0.04, u * 0.07, u * 0.07);
    cx.fillRect(hx + u * 0.1, hy - u * 0.04, u * 0.07, u * 0.07);
    cx.fillStyle = "#a33";
    cx.fillRect(hx - u * 0.08, hy + u * 0.15, u * 0.16, u * 0.04);
    cx.fillStyle = "#a1887f";
    cx.fillRect(ox, oy + oh, ow, ch * 0.34);
    cx.fillStyle = "rgba(0,0,0,.2)";
    cx.fillRect(ox, oy + oh, ow, 3);
    cx.fillStyle = "#ffd54f";
    cx.fillRect(ox + ow * 0.78, oy + oh + ch * 0.12, u * 0.12, u * 0.12);
    const tap = Math.floor(fy.t * 3) % 2;
    cx.fillStyle = "#17171b";
    cx.fillRect(ox + ow * 0.2, gy - u * 0.18, u * 0.5, u * 0.18);
    cx.fillRect(ox + ow * 0.55, gy - u * 0.18 - (tap ? u * 0.08 : 0), u * 0.5, u * 0.18 + (tap ? u * 0.08 : 0));
    cx.fillStyle = "#fff";
    cx.fillRect(X - u * 0.6, ct + ch * 0.06, u * 1.2, u * 0.55);
    cx.fillStyle = "#1565c0";
    cx.font = "900 " + u * 0.42 + 'px AK,"Roboto Condensed",system-ui,sans-serif';
    cx.textAlign = "center";
    cx.textBaseline = "middle";
    cx.fillText("WC", X, ct + ch * 0.06 + u * 0.28);
    cx.fillStyle = "rgba(255,255,255,.7)";
    for (let k = 0; k < 4; k++) {
      const q = (fy.t * 0.5 + k * 0.25) % 1;
      cx.beginPath();
      cx.arc(X + cw * 0.5 + u * 0.3 + Math.sin(q * 6 + k) * u * 0.2, ct - q * u * 1.6, u * (0.1 + q * 0.15), 0, 6.3);
      cx.fill();
    }
    cx.font = "700 " + Math.max(10, u * 0.5) + 'px AK,"Roboto Condensed",system-ui,sans-serif';
    cx.fillStyle = "#fff";
    cx.fillText(p < 0.9 ? "🚻 Rahatlanıyor... " + Math.ceil(fy.dur - fy.t) + " sn" : "🚽 Sifon çekildi!", W / 2, H * 0.885);
    const bw = Math.min(W * 0.6, u * 8),
      bx = W / 2 - bw / 2,
      by = H * 0.93;
    cx.fillStyle = "rgba(0,0,0,.5)";
    cx.fillRect(bx - 2, by - 2, bw + 4, u * 0.4 + 4);
    cx.fillStyle = "#69f0ae";
    cx.fillRect(bx, by, bw * p, u * 0.4);
  }
  {
    const r0 = renderFerry;
    renderFerry = function () {
      if (fy && fy.F && fy.F.wc) return renderWc();
      r0();
    };
  }
  {
    const e0 = endFerry;
    endFerry = function () {
      if (fy && fy.F && fy.F.wc) {
        bladder = 0;
        blW = false;
        fy = null;
        try {
          toast("🚻 Rahatladın!");
          save();
        } catch (e) {}
        return;
      }
      e0();
    };
  }

  /* --- v34: kopyalama kapalı, basılı kalma düzeltmesi, tamir animasyonu --- */
  {
    const st = document.createElement("style");
    st.textContent =
      "*{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}input,textarea{-webkit-user-select:text;user-select:text}";
    document.head.appendChild(st);
  }
  ["selectstart", "copy", "cut", "dragstart", "contextmenu"].forEach((ev) =>
    document.addEventListener(
      ev,
      (e) => {
        const t = e.target;
        if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
        e.preventDefault();
      },
      true,
    ),
  );
  const ZP = new Set(),
    ZKB = new Set();
  function zRelease() {
    for (const b of document.querySelectorAll("[data-k]")) {
      const k = b.dataset.k;
      if (keys[k] && !ZKB.size) keys[k] = 0;
      b.classList.remove("on");
    }
    try {
      if (typeof whId !== "undefined" && whId != null && !ZP.size) {
        whId = null;
        whS = 0;
        wh.style.transform = "rotate(0deg)";
      }
    } catch (e) {}
  }
  document.addEventListener("pointerdown", (e) => ZP.add(e.pointerId), true);
  ["pointerup", "pointercancel", "lostpointercapture"].forEach((ev) =>
    document.addEventListener(
      ev,
      (e) => {
        ZP.delete(e.pointerId);
        if (!ZP.size) setTimeout(zRelease, 30);
      },
      true,
    ),
  );
  ["touchend", "touchcancel"].forEach((ev) =>
    document.addEventListener(
      ev,
      (e) => {
        if (!e.touches || !e.touches.length) {
          ZP.clear();
          setTimeout(zRelease, 30);
        }
      },
      true,
    ),
  );
  document.addEventListener("keydown", (e) => ZKB.add(e.code), true);
  document.addEventListener(
    "keyup",
    (e) => {
      ZKB.delete(e.code);
    },
    true,
  );
  addEventListener("blur", () => {
    ZP.clear();
    ZKB.clear();
    zRelease();
  });
  document.addEventListener("visibilitychange", () => {
    ZP.clear();
    ZKB.clear();
    zRelease();
  });
  setInterval(() => {
    if (!ZP.size && !ZKB.size) zRelease();
  }, 250);
  /* tamir animasyonu */
  function srAnim(k) {
    fy = { t: 0, dur: 4.5, F: { rep: k } };
  }
  function renderRep() {
    const p = fy.t / fy.dur,
      k = fy.F.rep,
      nf = NF,
      u = Math.min(W, H * 1.4) / 12,
      gy = H * 0.8,
      X = W / 2,
      t = fy.t;
    let g = cx.createLinearGradient(0, 0, 0, gy);
    g.addColorStop(0, nf > 0.5 ? "#101a38" : "#7fb8ee");
    g.addColorStop(1, nf > 0.5 ? "#26365e" : "#d4ebff");
    cx.fillStyle = g;
    cx.fillRect(0, 0, W, H);
    cx.fillStyle = "#555a63";
    cx.fillRect(0, gy, W, H - gy);
    cx.fillStyle = "#ffd54f";
    for (let q = 0; q < 8; q++) cx.fillRect((q * W) / 7, gy + (H - gy) * 0.5, W / 14, 3);
    const cw = u * 6.4,
      chh = u * 1.5,
      cl = X - cw / 2,
      lift = k === "t" ? Math.min(1, t * 1.4) * u * 0.35 * (p > 0.85 ? (1 - p) / 0.15 : 1) : 0,
      by = gy - u * 0.7 - lift;
    cx.fillStyle = "rgba(0,0,0,.3)";
    cx.beginPath();
    cx.ellipse(X, gy + u * 0.05, cw * 0.55, u * 0.18, 0, 0, 6.3);
    cx.fill();
    cx.fillStyle = vcol;
    cx.fillRect(cl, by - chh, cw, chh);
    cx.fillRect(cl + cw * 0.2, by - chh * 1.6, cw * 0.5, chh * 0.65);
    cx.fillStyle = "#9fd3f0";
    cx.fillRect(cl + cw * 0.25, by - chh * 1.52, cw * 0.18, chh * 0.5);
    cx.fillRect(cl + cw * 0.5, by - chh * 1.52, cw * 0.17, chh * 0.5);
    const hoodUp = k === "w" ? Math.min(1, t * 2) * (p > 0.9 ? (1 - p) / 0.1 : 1) : 0;
    cx.save();
    cx.translate(cl + cw * 0.78, by - chh);
    cx.rotate(-hoodUp * 0.9);
    cx.fillStyle = vcol;
    cx.fillRect(0, -u * 0.14, cw * 0.22, u * 0.14);
    cx.restore();
    const wr = u * 0.5;
    for (const wx of [cl + cw * 0.2, cl + cw * 0.8]) {
      const front = wx > X,
        wy = gy - wr + (front || k !== "t" ? 0 : 0) - (k === "t" && front ? lift : 0) * 0;
      cx.fillStyle = "#111";
      cx.beginPath();
      cx.arc(wx, gy - wr - (k === "t" ? lift : 0), wr, 0, 6.3);
      cx.fill();
      cx.fillStyle = "#9aa0aa";
      cx.beginPath();
      cx.arc(wx, gy - wr - (k === "t" ? lift : 0), wr * 0.5, 0, 6.3);
      cx.fill();
    }
    const hx = cl + cw * 0.8,
      hy = gy - wr - (k === "t" ? lift : 0);
    if (k === "t") {
      cx.fillStyle = "#e0a030";
      cx.fillRect(hx - u * 0.1, gy - u * 0.1, u * 0.2, u * 0.1 + 0);
      cx.fillRect(hx - u * 0.06, hy + wr * 0.6, u * 0.12, gy - (hy + wr * 0.6));
      for (let q = 0; q < 5; q++) {
        const a = q * 1.2566 + t * (p < 0.85 ? 5 : 0);
        cx.fillStyle = "#222";
        cx.fillRect(hx + Math.cos(a) * wr * 0.32 - 2, hy + Math.sin(a) * wr * 0.32 - 2, 4, 4);
      }
      cx.save();
      cx.translate(hx + wr * 0.55, hy - wr * 0.45);
      cx.rotate(Math.sin(t * 9) * 0.5 - 0.4);
      cx.fillStyle = "#b0b6c0";
      cx.fillRect(0, -u * 0.05, u * 0.9, u * 0.1);
      cx.fillStyle = "#e53935";
      cx.fillRect(u * 0.9, -u * 0.12, u * 0.18, u * 0.24);
      cx.restore();
    } else {
      const ex = cl + cw * 0.82,
        ey = by - chh * 1.1;
      cx.fillStyle = "#222";
      cx.fillRect(ex - u * 0.35, ey, u * 0.7, u * 0.35);
      for (let q = 0; q < 6; q++) {
        const f = Math.sin(t * 22 + q * 2) > 0.2;
        cx.fillStyle = f ? "#fff59d" : "#ffb300";
        cx.beginPath();
        cx.arc(ex - u * 0.3 + q * u * 0.12 + Math.sin(t * 7 + q) * u * 0.05, ey - (q % 2) * u * 0.08 - f * u * 0.1, u * 0.05 + f * u * 0.03, 0, 6.3);
        cx.fill();
      }
      cx.save();
      cx.translate(ex + u * 0.3, ey - u * 0.5);
      cx.rotate(Math.sin(t * 8) * 0.6);
      cx.fillStyle = "#b0b6c0";
      cx.fillRect(0, 0, u * 0.1, u * 0.9);
      cx.fillStyle = "#e53935";
      cx.fillRect(-u * 0.08, u * 0.8, u * 0.26, u * 0.2);
      cx.restore();
    }
    cx.font = "700 " + Math.max(10, u * 0.5) + 'px AK,"Roboto Condensed",system-ui,sans-serif';
    cx.fillStyle = "#fff";
    cx.textAlign = "center";
    cx.textBaseline = "middle";
    cx.fillText("🔧 Tamir ediliyor... " + Math.ceil(fy.dur - t) + " sn", W / 2, H * 0.24);
    const bw = Math.min(W * 0.6, u * 8),
      bx = W / 2 - bw / 2,
      bY = H * 0.92;
    cx.fillStyle = "rgba(0,0,0,.5)";
    cx.fillRect(bx - 2, bY - 2, bw + 4, u * 0.4 + 4);
    cx.fillStyle = "#ffd54f";
    cx.fillRect(bx, bY, bw * p, u * 0.4);
  }
  {
    const r1 = renderFerry;
    renderFerry = function () {
      if (fy && fy.F && fy.F.rep) return renderRep();
      r1();
    };
  }
  {
    const e1 = endFerry;
    endFerry = function () {
      if (fy && fy.F && fy.F.rep) {
        const k = fy.F.rep;
        fy = null;
        if (k === "w") {
          dmg = 0;
          toast("🔧 Kablolar doğru bağlandı, hasar giderildi");
        } else {
          flat = false;
          toast("🛞 Teker doğru takıldı");
        }
        try {
          save();
        } catch (e) {}
        return;
      }
      e1();
    };
  }

  /* --- v34b: intro sesi, geçme yok --- */
  {
    const st = document.createElement("style");
    st.textContent = ":is(#isk,#tg-isk){display:none!important}";
    document.head.appendChild(st);
  }
  /* --- v35: dörtlü kalktı, D/R gaz üstünde, temizlik görevi, bozulunca araç değiştir, telefonda yol yardımı --- */
  {
    const st = document.createElement("style");
    st.textContent =
      ":is(#hz,#tg-hz,#sp,#tg-sp,#tow,#tg-tow,#rv,#tg-rv,#dz,#tg-dz){display:none!important}.zdr button{font:900 14px AK,'Roboto Condensed',system-ui,sans-serif;width:34px;height:28px;color:#fff;background:#1f2327;border:2px solid #565d64;padding:0;margin:0 2px;touch-action:manipulation}.zdr button.on{background:#1f8a3c;border-color:#fff}.zdr button.r.on{background:#c62828}";
    document.head.appendChild(st);
  }
  const zdr = document.createElement("div");
  zdr.className = "zdr";
  zdr.style.cssText = "position:absolute;z-index:40;display:none";
  zdr.innerHTML = '<button data-r="0">D</button><button data-r="1" class="r">R</button>';
  G.appendChild(zdr);
  zdr.onclick = (e) => {
    const b = e.target.closest("button");
    if (b) setRev(b.dataset.r === "1");
  };
  setInterval(() => {
    try {
      const d = $("#tg-up");
      if (!d) return;
      const a = d.getBoundingClientRect(),
        g = G.getBoundingClientRect();
      if (!a.width || G.dataset.s || !play) {
        zdr.style.display = "none";
        return;
      }
      zdr.style.left = Math.round(a.left - g.left + a.width / 2 - 38) + "px";
      zdr.style.top = Math.round(a.top - g.top - 34) + "px";
      const sh = play && !foot && !fy && !G.dataset.s;
      zdr.style.display = sh ? "block" : "none";
      [...zdr.children].forEach((b, k) => b.classList.toggle("on", k ? rev : !rev));
    } catch (e) {}
  }, 200);
  /* araba bozulunca in, başka araca kendin bin */
  let zBrk = false;
  setInterval(() => {
    try {
      if (!play || fy) return;
      if (dmg >= 100 && !foot && !zBrk) {
        zBrk = true;
        engOn = false;
        speed = 0;
        akBreak && akBreak();
      }
      if (dmg < 100) zBrk = false;
    } catch (e) {}
  }, 300);
  {
    const b1 = board;
    board = function (p) {
      if (p && p.dm >= 100) {
        toast("🚫 Bu araç bozuk, başka araca bin");
        return;
      }
      return b1(p);
    };
  }
  {
    const se = startEngine;
    startEngine = function () {
      if (dmg >= 100) {
        toast("🚫 Araç bozuk");
        return;
      }
      return se();
    };
  }
  /* temizlik görevi */
  const clb = document.createElement("button");
  clb.textContent = "🧽 Arabayı temizle";
  clb.hidden = true;
  $("#tg-act").appendChild(clb);
  setInterval(() => {
    try {
      const ok = soil && play && !fy && !G.dataset.s && !srOpen && (foot || speed < MS * 0.12);
      if (clb.hidden !== !ok) clb.hidden = !ok;
    } catch (e) {}
  }, 300);
  clb.onclick = () => {
    if (fy) return;
    if (!foot && speed > MS * 0.1) {
      toast("Önce dur");
      return;
    }
    speed = 0;
    const N = 6,
      hp = [];
    for (let i = 0; i < N; i++) hp.push(3);
    const pos6 = [];
    for (let i = 0; i < N; i++) pos6.push([8 + Math.random() * 76, 10 + Math.random() * 62]);
    const draw = () => {
      srShow(
        '<h4>🧽 TEMİZLİK GÖREVİ</h4><div>😳 Kimse görmeden! Her lekeye 3 kez dokun.</div><div style="position:relative;height:190px;margin:8px 0;background:#2b2f3a;border:2px solid #565d64">' +
          pos6
            .map((q, i) =>
              hp[i] > 0
                ? '<button data-i="' +
                  i +
                  '" style="position:absolute;left:' +
                  q[0] +
                  "%;top:" +
                  q[1] +
                  "%;width:44px;height:44px;border-radius:50%;background:rgba(110,70,20," +
                  (0.4 + hp[i] * 0.2) +
                  ');border:2px solid #8a5a20;font-size:18px;padding:0">' +
                  (hp[i] < 3 ? "🫧" : "") +
                  "</button>"
                : "",
            )
            .join("") +
          "</div><div>Kalan leke: " +
          hp.filter((v) => v > 0).length +
          '</div><button data-a="x">İptal</button>',
      );
    };
    srp.onclick = (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.a === "x") {
        srClose();
        return;
      }
      if (b.dataset.i != null) {
        const i = +b.dataset.i;
        if (hp[i] > 0) hp[i]--;
        if (hp.every((v) => v <= 0)) {
          srClose();
          fy = { t: 0, dur: 5, F: { clean: true } };
        } else draw();
      }
    };
    draw();
  };
  function renderClean() {
    const p = fy.t / fy.dur,
      t = fy.t,
      nf = NF,
      u = Math.min(W, H * 1.4) / 12,
      gy = H * 0.8,
      X = W / 2;
    let g = cx.createLinearGradient(0, 0, 0, gy);
    g.addColorStop(0, nf > 0.5 ? "#101a38" : "#7fb8ee");
    g.addColorStop(1, nf > 0.5 ? "#26365e" : "#d4ebff");
    cx.fillStyle = g;
    cx.fillRect(0, 0, W, H);
    cx.fillStyle = "#555a63";
    cx.fillRect(0, gy, W, H - gy);
    const cw = u * 6.4,
      chh = u * 1.5,
      cl = X - cw / 2 + u * 1.2,
      by = gy - u * 0.7;
    cx.fillStyle = vcol;
    cx.fillRect(cl, by - chh, cw, chh);
    cx.fillRect(cl + cw * 0.2, by - chh * 1.6, cw * 0.5, chh * 0.65);
    cx.fillStyle = "#9fd3f0";
    cx.fillRect(cl + cw * 0.25, by - chh * 1.52, cw * 0.18, chh * 0.5);
    cx.fillRect(cl + cw * 0.5, by - chh * 1.52, cw * 0.17, chh * 0.5);
    cx.fillStyle = "#6d4c20";
    for (let k = 0; k < 6; k++) {
      const a = Math.max(0, 1 - p * 1.3 - k * 0.04);
      cx.globalAlpha = a;
      cx.fillRect(cl + cw * 0.25 + k * cw * 0.1, by - chh * 1.5 + (k % 2) * chh * 0.5, u * 0.3, u * 0.22);
    }
    cx.globalAlpha = 1;
    const wr = u * 0.5;
    for (const wx of [cl + cw * 0.2, cl + cw * 0.8]) {
      cx.fillStyle = "#111";
      cx.beginPath();
      cx.arc(wx, gy - wr, wr, 0, 6.3);
      cx.fill();
      cx.fillStyle = "#9aa0aa";
      cx.beginPath();
      cx.arc(wx, gy - wr, wr * 0.5, 0, 6.3);
      cx.fill();
    }
    const px0 = cl - u * 0.9,
      sw = Math.sin(t * 7);
    cx.fillStyle = "#263238";
    cx.fillRect(px0 - u * 0.25, gy - u * 1.3, u * 0.2, u * 1.3);
    cx.fillRect(px0 + u * 0.05, gy - u * 1.3, u * 0.2, u * 1.3);
    cx.fillStyle = ZCH.shirt;
    cx.fillRect(px0 - u * 0.32, gy - u * 2.4, u * 0.64, u * 1.2);
    cx.fillStyle = ZCH.skin;
    cx.beginPath();
    cx.arc(px0, gy - u * 2.75, u * 0.34, 0, 6.3);
    cx.fill();
    if (ZCH.hs !== "b") {
      cx.fillStyle = ZCH.hair;
      cx.beginPath();
      cx.arc(px0, gy - u * 2.8, u * 0.36, Math.PI * 0.85, Math.PI * 2.15);
      cx.fill();
    }
    cx.fillStyle = "rgba(255,70,90,.6)";
    cx.beginPath();
    cx.arc(px0 - u * 0.2, gy - u * 2.66, u * 0.09, 0, 6.3);
    cx.arc(px0 + u * 0.2, gy - u * 2.66, u * 0.09, 0, 6.3);
    cx.fill();
    cx.fillStyle = "#111";
    cx.fillRect(px0 - u * 0.15, gy - u * 2.8, u * 0.06, u * 0.06);
    cx.fillRect(px0 + u * 0.09, gy - u * 2.8, u * 0.06, u * 0.06);
    cx.strokeStyle = ZCH.skin;
    cx.lineWidth = u * 0.2;
    cx.lineCap = "round";
    cx.beginPath();
    cx.moveTo(px0 + u * 0.25, gy - u * 2.2);
    cx.lineTo(px0 + u * 0.9 + sw * u * 0.3, gy - u * 2.0 + Math.sin(t * 14) * u * 0.15);
    cx.stroke();
    cx.fillStyle = "#ffd54f";
    cx.fillRect(px0 + u * 0.8 + sw * u * 0.3, gy - u * 2.1 + Math.sin(t * 14) * u * 0.15, u * 0.35, u * 0.25);
    cx.fillStyle = "rgba(255,255,255,.8)";
    for (let k = 0; k < 6; k++) {
      const q = (t * 0.7 + k * 0.17) % 1;
      cx.beginPath();
      cx.arc(px0 + u * 1.2 + k * u * 0.7, by - chh * 0.6 - q * u * 1.4, u * (0.08 + q * 0.12), 0, 6.3);
      cx.fill();
    }
    cx.font = Math.round(u * 0.7) + "px sans-serif";
    cx.textAlign = "center";
    cx.fillText("😳", px0, gy - u * 3.45 + Math.sin(t * 5) * 3);
    cx.font = "700 " + Math.max(10, u * 0.5) + 'px AK,"Roboto Condensed",system-ui,sans-serif';
    cx.fillStyle = "#fff";
    cx.fillText("🧽 Utanarak temizleniyor... " + Math.ceil(fy.dur - t) + " sn", W / 2, H * 0.24);
    const bw = Math.min(W * 0.6, u * 8),
      bx = W / 2 - bw / 2,
      bY = H * 0.92;
    cx.fillStyle = "rgba(0,0,0,.5)";
    cx.fillRect(bx - 2, bY - 2, bw + 4, u * 0.4 + 4);
    cx.fillStyle = "#69f0ae";
    cx.fillRect(bx, bY, bw * p, u * 0.4);
  }
  {
    const r2 = renderFerry;
    renderFerry = function () {
      if (fy && fy.F && fy.F.clean) return renderClean();
      r2();
    };
  }
  {
    const e2 = endFerry;
    endFerry = function () {
      if (fy && fy.F && fy.F.clean) {
        fy = null;
        soil = false;
        toast("✨ Araç tertemiz oldu");
        try {
          save();
        } catch (e) {}
        return;
      }
      e2();
    };
  }
  /* telefonda yol yardımı */
  const ZTW = { on: false, t: 0, k: "f" };
  function zNeed() {
    return play && !foot && !fy && !G.dataset.s && camMode === 1 && (fuel <= 0.3 || flat) && dmg < 100;
  }
  {
    const n1 = navDraw3;
    navDraw3 = function () {
      n1();
      if (!ZTW.on && !zNeed()) return;
      const { nw, nh, sh, x, y } = phoneGeo(),
        mono = 'AK,"Roboto Condensed",system-ui,sans-serif',
        fs = Math.max(6, nw * 0.11),
        T = tt;
      cx.fillStyle = "#07182c";
      cx.fillRect(x, y, nw, nh + sh);
      cx.textBaseline = "middle";
      cx.textAlign = "center";
      cx.fillStyle = "#ffe082";
      cx.font = "900 " + fs + "px " + mono;
      cx.fillText("YOL YARDIM", x + nw / 2, y + nh * 0.08, nw - 4);
      const k = ZTW.on ? ZTW.k : fuel <= 0.3 ? "f" : "l";
      cx.fillStyle = "#fff";
      cx.font = "700 " + fs * 0.9 + "px " + mono;
      cx.fillText(k === "f" ? "YAKIT BITTI" : "LASTIK PATLAK", x + nw / 2, y + nh * 0.2, nw - 4);
      const ty = y + nh * 0.5,
        prog = ZTW.on ? Math.min(1, ZTW.t / 6) : (T * 0.35) % 1,
        tx = x + (prog * 1.1 - 0.05) * nw;
      cx.fillStyle = "#555";
      cx.fillRect(x, ty + nh * 0.12, nw, 2);
      cx.fillStyle = "#ffca28";
      cx.fillRect(tx - nw * 0.18, ty - nh * 0.06, nw * 0.22, nh * 0.12);
      cx.fillRect(tx - nw * 0.02, ty - nh * 0.12, nw * 0.1, nh * 0.18);
      cx.fillStyle = "#222";
      cx.beginPath();
      cx.arc(tx - nw * 0.12, ty + nh * 0.07, nh * 0.04, 0, 6.3);
      cx.arc(tx + nw * 0.04, ty + nh * 0.07, nh * 0.04, 0, 6.3);
      cx.fill();
      if (Math.floor(T * 4) % 2) {
        cx.fillStyle = "#ff5252";
        cx.fillRect(tx, ty - nh * 0.15, 3, 3);
      }
      if (ZTW.on) {
        cx.fillStyle = "#10394a";
        cx.fillRect(x + 4, y + nh * 0.8, nw - 8, 5);
        cx.fillStyle = "#69f0ae";
        cx.fillRect(x + 4, y + nh * 0.8, (nw - 8) * prog, 5);
        cx.fillStyle = "#fff";
        cx.fillText("Yolda... " + Math.ceil(6 - ZTW.t) + " sn", x + nw / 2, y + nh * 0.72, nw - 4);
      } else {
        cx.fillStyle = "#1f8a3c";
        cx.fillRect(x + 4, y + nh * 0.74, nw - 8, nh * 0.2);
        cx.fillStyle = "#fff";
        cx.font = "900 " + fs + "px " + mono;
        cx.fillText("CAGIR -" + (k === "f" ? 250 : 200) + " TL", x + nw / 2, y + nh * 0.84, nw - 10);
      }
    };
  }
  const zty = document.createElement("button");
  zty.style.cssText = "position:absolute;z-index:50;display:none;background:transparent;border:0;padding:0";
  G.appendChild(zty);
  zty.onclick = () => {
    if (ZTW.on || !zNeed()) return;
    ZTW.on = true;
    ZTW.t = 0;
    ZTW.k = fuel <= 0.3 ? "f" : "l";
  };
  setInterval(() => {
    try {
      if (ZTW.on) {
        ZTW.t += 0.1;
        if (ZTW.t >= 6) {
          ZTW.on = false;
          const c = ZTW.k === "f" ? 250 : 200;
          money = Math.max(0, money - c);
          if (ZTW.k === "f") {
            fuel = Math.min(TANK, 30);
            toast("⛽ Yol yardımı geldi: +30 L (−" + c + " ₺)");
          } else {
            flat = false;
            toast("🛞 Lastik değişti (−" + c + " ₺)");
          }
          try {
            save();
          } catch (e) {}
        }
      }
      const show = (zNeed() || ZTW.on) && NAVR;
      if (show) {
        const q = phoneGeo();
        zty.style.cssText =
          "position:absolute;z-index:50;display:block;background:transparent;border:0;padding:0;left:" +
          q.x +
          "px;top:" +
          q.y +
          "px;width:" +
          q.nw +
          "px;height:" +
          (q.nh + q.sh) +
          "px";
      } else zty.style.display = "none";
    } catch (e) {}
  }, 100);

  /* --- v36: yakıt ödeme/kaçma, hemzemin geçit + tren, akıllı trafik, hasar sistemi, öğretici, animasyonlar --- */
  var fBill = 0,
    zDbl = 0,
    zLastFuel = -9;
  {
    const st = document.createElement("style");
    st.textContent =
      "@keyframes zfade{from{opacity:0}to{opacity:1}}@keyframes zup{0%{opacity:1;transform:translate(-50%,0)}100%{opacity:0;transform:translate(-50%,-90px)}}.zsr,.zch,:is(#mkp,#tg-mkp,#m,#tg-m,#tm,#sc,#tg-sc,#mm,#tg-mm){animation:zfade .3s ease-out}button{transition:filter .12s}button:active{filter:brightness(1.4)}.zfl2{position:absolute;left:50%;top:38%;z-index:90;font:900 20px AK,'Roboto Condensed',system-ui,sans-serif;color:#ffe082;text-shadow:0 2px 4px #000;pointer-events:none;animation:zup 1.3s ease-out forwards}.zfl2.neg{color:#ff8a80}.ztut{position:absolute;left:50%;top:100px;transform:translateX(-50%);z-index:46;width:min(70%,360px);background:rgba(14,22,54,.9);border:2px solid #ffe082;color:#fff;font:700 11px AK,'Roboto Condensed',system-ui,sans-serif;padding:5px 8px;text-align:center;animation:zfade .3s}.ztut b{color:#ffe082}.ztut button{font:900 11px AK,'Roboto Condensed',system-ui,sans-serif;color:#fff;background:#1f2327;border:2px solid #565d64;padding:4px 8px;margin:4px 2px 0}";
    document.head.appendChild(st);
  }
  function zFloat(t, neg) {
    const d = document.createElement("div");
    d.className = "zfl2" + (neg ? " neg" : "");
    d.textContent = t;
    G.appendChild(d);
    setTimeout(() => d.remove(), 1400);
  }
  let zLm = money;
  setInterval(() => {
    try {
      if (!play) {
        zLm = money;
        return;
      }
      const d = 0;
      if (d > 4) zFloat("💰 +" + Math.round(d));
      else if (d < -4) zFloat("💸 " + Math.round(d), 1);
      zLm = money;
    } catch (e) {}
  }, 400);
  /* spin yok, hasar sistemi */
  startSpin = function (k) {
    if (foot || fy) return;
    shake = 1;
    dmg = Math.min(100, dmg + 4);
    try {
      screech();
    } catch (e) {}
  };
  const HBW = { truck: 0.3, tanker: 0.31, minibus: 0.29, van: 0.28, pickup: 0.26 };
  function zHb(c) {
    return (HBW[c.t] || 0.23) + (VT[vt] && VT[vt].cls === 1 ? 0.04 : 0);
  }
  function zDark(col, f) {
    if (typeof col !== "string" || col[0] !== "#" || col.length < 7) return col;
    const r = hexRgb(col).map((v) => Math.round(v * f));
    return "#" + r.map((v) => v.toString(16).padStart(2, "0")).join("");
  }
  {
    const hb = carHit;
    carHit = function (c) {
      if (c.chase || c.rb || c.wreck || c.em) return hb(c);
      if (tt - (c.hw2 || 0) < 0.6) return;
      c.hw2 = tt;
      if (c.hp == null) c.hp = 100;
      const rel = Math.abs(speed - c.v) / MS,
        d = Math.round(10 + rel * 130);
      c.hp -= d;
      shake = 0.5 + rel;
      speed = Math.min(speed, Math.max(c.v, 0) * 0.7 + MS * 0.03);
      px += (px >= c.x ? 1 : -1) * 0.07;
      c.v = Math.max(c.v, speed * 0.9);
      dmg = Math.min(100, dmg + d * 0.22 * DIF.dm);
      if (Math.random() < 0.25) dropPart();
      c.col = zDark(c.col, 0.85);
      try {
        thump();
      } catch (e) {}
      if (c.hp <= 0) {
        c.wreck = true;
        c.wt = 0;
        c.v0 = 0;
        c.sg = 0;
        c.ch = null;
        toast("🚗 Araç hurda oldu (−" + d + " hasar)");
      } else toast("🚗 Çarpışma! Karşı araç hasar aldı (%" + Math.max(0, Math.round(c.hp)) + " kaldı)");
      if (!BR.on && c.hp > 0 && rel > 0.35 && Math.random() < 0.2) {
        BR.on = true;
        BR.z = c.z;
        BR.x = c.x;
        BR.t0 = tt;
        BR.g = Math.random() < 0.5 ? "m" : "f";
        BR.done = false;
        BR.warn = false;
        try {
          toast("😡 Sürücü kızdı, arabadan indi!");
        } catch (e) {}
      }
    };
  }
  /* akıllı trafik */
  function zTraffic(dt) {
    for (const c of cars) {
      if (c.chase || c.rb || c.wreck || c.em) continue;
      for (const a of cars) {
        if (a === c || a.z <= c.z || Math.abs(a.x - c.x) > 0.22) continue;
        const gap = a.z - c.z;
        if (gap < SL * 8) {
          const lim = a.wreck ? 0 : a.v;
          if (gap < SL * 2.2) {
            c.v = Math.min(c.v, Math.max(0, lim * 0.8));
            c.br = true;
          } else if (c.v > lim) c.v = Math.max(lim, c.v - dt * MS * 0.5);
        }
      }
    }
  }
  /* hemzemin geçit + tren */
  const ZXM = 1500,
    ZXA = 700;
  let zbmp = 0,
    ztHit = -9,
    zwarn = -9;
  function zxState(i) {
    const ph = (tt + ((i * 13) % 36)) % 36,
      down = ph < 18 ? 0 : ph < 20 ? (ph - 18) / 2 : ph < 32 ? 1 : ph < 34 ? 1 - (ph - 32) / 2 : 0;
    return { ph, down, closed: down >= 0.9, warn: ph >= 17 && ph < 34, train: ph >= 24 && ph < 28 ? (ph - 24) / 4 : -1 };
  }
  function zxList() {
    const i0 = Math.floor(pos / SL),
      r = (((i0 - ZXA) % ZXM) + ZXM) % ZXM,
      o = [];
    for (let k = -1; k < 3; k++) o.push(i0 - r + k * ZXM);
    return o;
  }
  function zCross(dt) {
    if (!route || G.dataset.s) return;
    for (const idx of zxList()) {
      const s = zxState(idx),
        cz = idx * SL + SL / 2;
      if (!foot && !fy) {
        if ((s.closed || s.train >= 0) && pos > cz - SL * 0.9 && pos < cz - SL * 0.2) {
          pos = cz - SL * 0.9;
          if (speed > MS * 0.06) {
            shake = 0.7;
            dmg = Math.min(100, dmg + 4);
            if (tt - zbmp > 1.5) {
              zbmp = tt;
              toast("🚧 Bariyer kapalı! Tren geçene kadar bekle");
            }
          }
          speed = 0;
        }
        if (s.train > 0.02 && s.train < 0.98 && Math.abs(pos - cz) < SL * 0.5 && tt - ztHit > 6) {
          ztHit = tt;
          dmg = Math.min(100, dmg + 55);
          money = Math.max(0, money - 500);
          speed = 0;
          shake = 1.5;
          pos += SL * 0.8;
          toast("🚆 Tren çarptı! −500 ₺");
        }
        if (s.warn && pos < cz && cz - pos < SL * 30 && tt - zwarn > 8) {
          zwarn = tt;
          toast("🚆 Hemzemin geçit! Tren geliyor, dur");
        }
      }
      for (const c of cars) {
        if (c.chase || c.em) continue;
        if (c.z < cz - SL * 0.5 && cz - c.z < SL * 28 && ((s.warn && s.down > 0.05) || s.closed)) {
          const gap = cz - SL * 1.6 - c.z;
          if (gap < 0) c.v = 0;
          else c.v = Math.min(c.v, Math.max(0, (gap / SL) * MS * 0.25));
        }
      }
    }
  }
  {
    const x3 = x3Seg;
    x3Seg = function (i, a, Yg, w) {
      x3(i, a, Yg, w);
      if (w < 4 || G.dataset.s || (((i - ZXA) % ZXM) + ZXM) % ZXM !== 0) return;
      const s = zxState(i),
        X = a.sx;
      cx.fillStyle = "#4a3a2a";
      for (let q = -12; q <= 12; q++) cx.fillRect(X + q * w * 0.16 - w * 0.03, Yg - w * 0.05, w * 0.06, w * 0.07);
      cx.fillStyle = "#8a8f98";
      cx.fillRect(X - w * 2, Yg - w * 0.045, w * 4, Math.max(1, w * 0.012));
      cx.fillRect(X - w * 2, Yg - w * 0.015, w * 4, Math.max(1, w * 0.012));
      for (const sd of [-1, 1]) {
        const px0 = X + sd * 1.32 * w,
          py = Yg;
        cx.fillStyle = "#ddd";
        cx.fillRect(px0 - w * 0.02, py - w * 0.5, w * 0.04, w * 0.5);
        cx.fillStyle = "#fff";
        cx.fillRect(px0 - w * 0.12, py - w * 0.5, w * 0.24, w * 0.07);
        cx.fillStyle = "#d32f2f";
        cx.fillRect(px0 - w * 0.12, py - w * 0.48, w * 0.24, w * 0.03);
        const on = s.warn && Math.floor(tt * 3) % 2 === (sd > 0 ? 0 : 1);
        cx.fillStyle = on ? "#ff1744" : "#4a1a1a";
        cx.beginPath();
        cx.arc(px0, py - w * 0.58, w * 0.045, 0, 6.3);
        cx.fill();
        cx.save();
        cx.translate(px0, py - w * 0.3);
        cx.scale(-sd, 1);
        cx.rotate(-(1 - s.down) * 1.35);
        for (let q = 0; q < 6; q++) {
          cx.fillStyle = q % 2 ? "#fff" : "#d32f2f";
          cx.fillRect(q * w * 0.2, -w * 0.02, w * 0.2, w * 0.045);
        }
        cx.restore();
      }
      if (s.train >= 0) {
        const hx = X + (-9 + s.train * 18) * w;
        for (let q = 0; q < 7; q++) {
          const x0 = hx - q * w * 1.55;
          cx.fillStyle = q ? "#6d7a88" : "#c62828";
          cx.fillRect(x0 - w * 1.45, Yg - w * 0.9, w * 1.4, w * 0.82);
          cx.fillStyle = "#263238";
          cx.fillRect(x0 - w * 1.3, Yg - w * 0.75, w * 0.25, w * 0.25);
          cx.fillRect(x0 - w * 0.95, Yg - w * 0.75, w * 0.25, w * 0.25);
          cx.fillRect(x0 - w * 0.6, Yg - w * 0.75, w * 0.25, w * 0.25);
          cx.fillStyle = "#111";
          cx.fillRect(x0 - w * 1.35, Yg - w * 0.1, w * 0.3, w * 0.1);
          cx.fillRect(x0 - w * 0.5, Yg - w * 0.1, w * 0.3, w * 0.1);
        }
      }
    };
  }
  /* x16 zinciri */
  {
    const xo = x16Update;
    x16Update = function (dt) {
      xo(dt);
      zTraffic(dt);
      zCross(dt);
    };
  }
  /* yakıt: öde ya da kaç */
  const zpb = document.createElement("button");
  zpb.hidden = true;
  $("#tg-act").appendChild(zpb);
  zpb.onclick = () => {
    const p = Math.round(fBill);
    if (p <= 0) return;
    if (money < p) {
      toast("Para yetersiz! Ya yeterli para getir, ya kaç...");
      return;
    }
    money -= p;
    fBill = 0;
    zDbl = 0;
    zFloat("💳 −" + p, 1);
    toast("✅ Yakıt ödendi (−" + p + " ₺)");
  };
  setInterval(() => {
    try {
      if (fuelling) zLastFuel = tt;
      const need = fBill > 0.5 && play && !fy && !G.dataset.s && !foot;
      if (zpb.hidden !== !need) zpb.hidden = !need;
      if (need) zpb.textContent = "💳 Yakıt öde (" + Math.round(fBill) + " ₺)";
      if (fBill > 0.5 && !fuelling && speed > MS * 0.25 && tt - zLastFuel > 1.2) {
        const b = fBill;
        fBill = 0;
        if (Math.random() < 0.75) {
          zDbl = b;
          startWanted();
          toast("⛽ Ödemeden kaçtın! Polis peşinde (yakalanırsan 2 kat)");
        } else toast("😏 Kimse fark etmedi, ödemeden kaçtın");
      }
      if (zDbl > 0 && wantedT <= 0) zDbl = 0;
    } catch (e) {}
  }, 150);
  {
    const bu = bust;
    bust = function () {
      bu();
      if (zDbl > 0) {
        const c = Math.round(zDbl * 2);
        money = Math.max(0, money - c);
        toast("⛽ Yakıt borcu 2 kat: −" + c + " ₺");
        zDbl = 0;
      }
    };
  }
  {
    const r3 = render;
    render = function () {
      r3();
      if (!fuelling || G.dataset.s || fy) return;
      try {
        const x = W * 0.2,
          y = H * 0.62,
          u = Math.min(W, H * 1.4) / 14;
        cx.fillStyle = "#b71c1c";
        cx.fillRect(x - u * 0.5, y - u * 2, u, u * 2);
        cx.fillStyle = "#ffd54f";
        cx.fillRect(x - u * 0.4, y - u * 1.8, u * 0.8, u * 0.6);
        cx.fillStyle = "#111";
        cx.font = "900 " + u * 0.4 + 'px AK,"Roboto Condensed",system-ui,sans-serif';
        cx.textAlign = "center";
        cx.textBaseline = "middle";
        cx.fillText(Math.round(fuel) + "L", x, y - u * 1.5);
        cx.strokeStyle = "#222";
        cx.lineWidth = Math.max(2, u * 0.12);
        cx.beginPath();
        cx.moveTo(x + u * 0.5, y - u * 1.4);
        cx.quadraticCurveTo(x + u * 1.6, y - u * 0.4 + Math.sin(tt * 6) * u * 0.1, x + u * 2.4, y - u * 1.0);
        cx.stroke();
        for (let k = 0; k < 5; k++) {
          const q = (tt * 1.6 + k * 0.2) % 1;
          cx.fillStyle = "#ffd54f";
          cx.beginPath();
          cx.arc(x + u * 2.4, y - u * 1.0 + q * u * 1.1, u * 0.07, 0, 6.3);
          cx.fill();
        }
        cx.fillStyle = "#fff";
        cx.fillText("⛽ " + Math.round(fBill) + " ₺", x, y + u * 0.5);
      } catch (e) {}
    };
  }
  /* öğretici + yeni oyun */
  const ZTS = [
    ["Kontağı çevir: sağdaki <b>anahtara</b> motor çalışana kadar basılı tut", () => engOn || crankT > 0],
    ["Gaza basılı tut ve <b>ilerle</b>. D = ileri, R = geri vites (gazın üstünde)", () => speed > MS * 0.18],
    ["<b>Direksiyonu</b> sola/sağa çevir (alttaki oklar)", () => Math.abs(st) > 0.25],
    ["<b>FREN</b> pedalıyla yavaşla", () => keys.dn],
    ["<b>Korna</b>: FREN pedalının üstündeki düğme", () => keys.hn],
    ["Telefondaki <b>harita</b> rotanı gösterir. Kavşakta yönü telefondan seç", null, 6],
    ["Yakıt azalınca istasyona gir. <b>Ödemeyi unutma</b>: kaçarsan polis gelebilir!", null, 7],
    ["Araç bozulursa yol yardım gelir. Tuvalet gelince 🚻 düğmesi çıkar. İyi yolculuklar!", null, 7],
  ];
  let ztI = 0,
    ztT = 0,
    ztEl = null;
  function ztShow() {
    if (!ztEl) {
      ztEl = document.createElement("div");
      ztEl.className = "ztut";
      G.appendChild(ztEl);
      ztEl.onclick = (e) => {
        const b = e.target.closest("button");
        if (!b) return;
        if (b.dataset.a === "skip") {
          ztDone();
        }
      };
    }
    ztEl.innerHTML = "🎓 <b>ÖĞRETİCİ " + (ztI + 1) + "/" + ZTS.length + "</b><br>" + ZTS[ztI][0] + '<br><button data-a="skip">Öğreticiyi atla</button>';
  }
  function ztDone() {
    X2.tutDone = 1;
    sx2();
    if (ztEl) {
      ztEl.remove();
      ztEl = null;
    }
  }
  setInterval(() => {
    try {
      if (X2.tutDone || !play || G.dataset.s || fy || !X2.starter) {
        if (ztEl && X2.tutDone) ztDone();
        return;
      }
      if (!ztEl) {
        ztT = 0;
        ztShow();
      }
      const s = ZTS[ztI];
      ztT += 0.3;
      if ((s[1] && s[1]()) || (s[2] && ztT > s[2])) {
        ztI++;
        ztT = 0;
        if (ztI >= ZTS.length) {
          ztDone();
          toast("🎓 Öğretici tamamlandı!");
          return;
        }
        ztShow();
      }
    } catch (e) {}
  }, 300);
  {
    const mm = $("#tg-mm");
    if (mm) {
      const mk = (t, f) => {
        const b = document.createElement("button");
        b.textContent = t;
        b.style.cssText = 'margin:6px auto 0;display:block;font:900 12px AK,"Roboto Condensed",system-ui,sans-serif;color:#fff;background:#1f2327;border:2px solid #565d64;padding:7px 12px';
        b.onclick = () => f(b);
        b.style.cssText += ";display:inline-block;margin:6px 6px 0 0;padding:5px 9px;font-size:11px;touch-action:manipulation";
        (mm.querySelector(".ml") || mm).appendChild(b);
        return b;
      };
      mk("🎓 Öğreticiyi tekrar oynat", () => {
        X2.tutDone = 0;
        ztI = 0;
        ztT = 0;
        sx2();
        toast("🎓 Öğretici sürüşte başlar");
      });
      let arm = false;
      mk("🔄 Yeni oyun (baştan başla)", (b) => {
        if (!arm) {
          arm = true;
          b.textContent = "⚠ Emin misin? Tekrar bas";
          setTimeout(() => {
            arm = false;
            b.textContent = "🔄 Yeni oyun (baştan başla)";
          }, 4000);
          return;
        }
        noSave = true;
        try {
          localStorage.removeItem("tir2");
          localStorage.removeItem("tir2x");
          localStorage.removeItem("tir");
        } catch (e) {}
        location.reload();
      });
    }
  }

  /* --- v37: çeviri, tuş temizliği --- */
  setInterval(() => {
    sig = 0;
    keys.ah = 0;
  }, 100);
  {
    const pr = [
      ["🚨 Aşırı hız! Polis peşinde", "🚨 Speeding! Police are after you"],
      [" ili gezdin!", " provinces visited!"],
      [" arabaya takıldı", " fitted to the car"],
      ["🔩 Arabaya tak (", "🔩 Fit to car ("],
      ["😡 Sürücü kızdı, arabadan indi!", "😡 The driver got angry and stepped out!"],
      ["🥊 Kavga çıktı! Sürücü sana vurdu (−", "🥊 A fight broke out! The driver hit you (−"],
      ["😡 Sürücü arkandan küfrediyor!", "😡 The driver is cursing at you from behind!"],
      ["🔧 Kendin tamir et", "🔧 Repair it yourself"],
      ["KENDİN TAMİR ET", "SELF REPAIR"],
      ["Dikkat: yanlış bağlantı aracı patlatır!", "Careful: a wrong connection blows up the car!"],
      ["⚡ Elektrik / kablo onarımı (hasar %", "⚡ Electrical / wiring repair (damage %"],
      ["🛞 Teker değiştir", "🛞 Change tire"],
      ["⚡ KABLO BAĞLA", "⚡ CONNECT WIRES"],
      ["Servis kılavuzu:", "Service manual:"],
      ["Önce kabloya, sonra yuvaya dokun.", "Tap the wire first, then the socket."],
      ["🛞 TEKER DEĞİŞTİR", "🛞 CHANGE TIRE"],
      ["Cıvataları şu sırayla sık:", "Tighten the bolts in this order:"],
      ["Yanlış sıra: teker patlar!", "Wrong order: the tire blows!"],
      ["✅ Araç sağlam", "✅ The car is fine"],
      ["🧽 TEMİZLİK GÖREVİ", "🧽 CLEANING TASK"],
      ["😳 Kimse görmeden! Her lekeye 3 kez dokun.", "😳 Before anyone sees! Tap each stain 3 times."],
      ["Kalan leke: ", "Stains left: "],
      ["💥 Yanlış bağlantı! Kıvılcım çıktı, araç patladı", "💥 Wrong connection! Sparks flew, the car exploded"],
      ["💥 Teker patladı! Cıvata sırası yanlıştı (+%25 hasar)", "💥 The tire blew! Wrong bolt order (+25% damage)"],
      ["🚗 Bir sürücü seni duydu, duruyor!", "🚗 A driver heard you and is stopping!"],
      ["Kimse duymadı...", "Nobody heard you..."],
      ["Araçlar sana bakmadı", "The cars ignored you"],
      ["Sesin trafikte kayboldu", "Your voice got lost in traffic"],
      ["📣 Hey! (araç çağır)", "📣 Hey! (hail a car)"],
      ["👋 Hoş geldin", "👋 Welcome"],
      ["🚻 Tuvalete çık (10 sn)", "🚻 Go to the toilet (10 s)"],
      ["Önce yavaşla / dur", "Slow down / stop first"],
      ["🚻 Rahatlanıyor... ", "🚻 Relieving... "],
      ["🚽 Sifon çekildi!", "🚽 Flushed!"],
      ["🚻 Rahatladın!", "🚻 Relieved!"],
      ["🔧 Tamir ediliyor... ", "🔧 Repairing... "],
      ["🔧 Kablolar doğru bağlandı, hasar giderildi", "🔧 Wires connected correctly, damage fixed"],
      ["🛞 Teker doğru takıldı", "🛞 Tire fitted correctly"],
      ["💥 Araç bozuldu! Başka araca kendin bin (Hey! diye çağırabilirsin)", "💥 The car broke down! Board another one yourself (you can shout Hey!)"],
      ["🚫 Bu araç bozuk, başka araca bin", "🚫 This car is broken, board another"],
      ["🚫 Araç bozuk", "🚫 The car is broken"],
      ["🧽 Arabayı temizle", "🧽 Clean the car"],
      ["Önce dur", "Stop first"],
      ["🧽 Utanarak temizleniyor... ", "🧽 Cleaning, embarrassed... "],
      ["✨ Araç tertemiz oldu", "✨ The car is spotless"],
      ["⛽ Yol yardımı geldi: +30 L (−", "⛽ Roadside help arrived: +30 L (−"],
      ["🛞 Lastik değişti (−", "🛞 Tire changed (−"],
      ["🚗 Araç hurda oldu (−", "🚗 The car is scrap (−"],
      ["🚗 Çarpışma! Karşı araç hasar aldı (%", "🚗 Collision! The other car took damage ("],
      [" kaldı)", "% left)"],
      ["🚧 Bariyer kapalı! Tren geçene kadar bekle", "🚧 Barrier closed! Wait for the train"],
      ["🚆 Tren çarptı! −500 ₺", "🚆 The train hit you! −500 ₺"],
      ["🚆 Hemzemin geçit! Tren geliyor, dur", "🚆 Level crossing! Train coming, stop"],
      ["Para yetersiz! Ya yeterli para getir, ya kaç...", "Not enough money! Bring enough cash or run..."],
      ["✅ Yakıt ödendi (−", "✅ Fuel paid (−"],
      ["💳 Yakıt öde (", "💳 Pay for fuel ("],
      ["⛽ Ödemeden kaçtın! Polis peşinde (yakalanırsan 2 kat)", "⛽ You fled without paying! Police are after you (double if caught)"],
      ["😏 Kimse fark etmedi, ödemeden kaçtın", "😏 Nobody noticed, you left without paying"],
      ["⛽ Yakıt borcu 2 kat: −", "⛽ Fuel debt doubled: −"],
      ["Kontağı çevir: sağdaki ", "Turn the ignition: press and hold the "],
      ["anahtara", "key"],
      [" motor çalışana kadar basılı tut", " on the right until the engine starts"],
      [" pedalına bas", " pedal at the bottom right"],
      ["Gaza basılı tut ve ", "Hold the gas and "],
      ["ilerle", "move"],
      [". D = ileri, R = geri vites (gazın üstünde)", ". D = forward, R = reverse (above the gas)"],
      [" ÖĞRETİCİ ", " TUTORIAL "],
      ["Direksiyonu", " Steer"],
      [" sola/sağa çevir (alttaki oklar)", " left/right (arrows at the bottom)"],
      [" pedalıyla yavaşla", " pedal to slow down"],
      ["Korna", "Horn"],
      [": FREN pedalının üstündeki düğme", ": the button above the BRAKE pedal"],
      ["Telefondaki ", "The "],
      [" rotanı gösterir. Kavşakta yönü telefondan seç", " on the phone shows your route. Pick the direction on the phone at junctions"],
      ["Yakıt azalınca istasyona gir. ", "When fuel runs low, enter a station. "],
      ["Ödemeyi unutma", "Don't forget to pay"],
      [": kaçarsan polis gelebilir!", ": if you flee, police may come!"],
      [
        "Araç bozulursa yol yardım gelir. Tuvalet gelince 🚻 düğmesi çıkar. İyi yolculuklar!",
        "If the car breaks down, get out and board another. A 🚻 button appears when you need the toilet. Safe travels!",
      ],
      ["Öğreticiyi atla", "Skip tutorial"],
      ["🎓 Öğretici tamamlandı!", "🎓 Tutorial complete!"],
      ["🎓 Öğreticiyi tekrar oynat", "🎓 Replay tutorial"],
      ["🎓 Öğretici sürüşte başlar", "🎓 The tutorial starts while driving"],
      ["🔄 Yeni oyun (baştan başla)", "🔄 New game (start over)"],
      ["🧑 KARAKTERİNİ TASARLA", "🧑 DESIGN YOUR CHARACTER"],
      ["BAŞLA ▶", "START ▶"],
      ["YOL YARDIM", "ROADSIDE HELP"],
      ["YAKIT BITTI", "OUT OF FUEL"],
      ["LASTIK PATLAK", "FLAT TIRE"],
      ["CAGIR -", "CALL -"],
      ["Yolda... ", "On the way... "],
      ["EVCIL HAYVANINI BESLE", "FEED YOUR PET"],
      ["LEZZET DURAGI", "FOOD STOP"],
      ["🚪 Sürücü araçtan fırladı!", "🚪 The driver jumped out!"],
    ];
    pr.sort((a, b) => b[0].length - a[0].length);
    PR.unshift(...pr);
    Object.assign(EX, {
      İsim: "Name",
      Cinsiyet: "Gender",
      Erkek: "Male",
      Ten: "Skin",
      Saç: "Hair",
      "Saç rengi": "Hair color",
      Tişört: "Shirt",
      Kısa: "Short",
      Uzun: "Long",
      Kel: "Bald",
      Kapat: "Close",
      İptal: "Cancel",
      Kırmızı: "Red",
      Siyah: "Black",
      Sarı: "Yellow",
      "+ AKÜ": "+ BATTERY",
      "− GÖVDE": "− BODY",
      MARŞ: "STARTER",
    });
    TC.clear();
  }
  setInterval(() => {
    if (LANG === "en")
      try {
        trTree(G);
      } catch (e) {}
  }, 700);

  /* --- v38: Isparta, Minecraft sohbet yazıları, dengeli trafik olayları --- */
  const ZMC = document.createElement("div");
  ZMC.id = "mcchat";
  ZMC.style.cssText =
    'position:absolute;left:6px;top:30%;z-index:30;pointer-events:none;user-select:none;-webkit-user-select:none;font:700 11px AK,"Roboto Condensed",system-ui,sans-serif;max-width:38%;display:flex;flex-direction:column;align-items:flex-start';
  G.appendChild(ZMC);
  function zmcSay(nm, tr, en, col) {
    return;
    try {
      const en_ = typeof LANG !== "undefined" && LANG === "en";
      const d = document.createElement("div");
      d.style.cssText =
        "background:rgba(0,0,0,.5);color:#fff;padding:1px 6px;margin-top:2px;text-shadow:1px 1px 0 #3f3f3f;transition:opacity 1.2s;line-height:1.35;border-left:3px solid " +
        (col || "#55ff55");
      if (nm) {
        const b = document.createElement("span");
        b.textContent = "<" + nm + "> ";
        b.style.color = col || "#55ff55";
        d.appendChild(b);
      }
      d.appendChild(document.createTextNode(en_ ? en || tr : tr));
      ZMC.appendChild(d);
      while (ZMC.children.length > 4) ZMC.removeChild(ZMC.firstChild);
      setTimeout(() => {
        d.style.opacity = "0";
      }, 7500);
      setTimeout(() => {
        try {
          ZMC.removeChild(d);
        } catch (e) {}
      }, 8900);
    } catch (e) {}
  }
  {
    const t0 = toast;
    toast = function (s) {
      t0(s);
      try {
        if (typeof s === "string" && s.indexOf("🏅") === 0) zmcSay("", "Başarım kazanıldı: " + s.slice(2).trim(), "Advancement made: " + s.slice(2).trim(), "#ffff55");
      } catch (e) {}
    };
  }
  const ZAMB = [
    ["Hasan", "Abi gaz ver gaz, yarın bayram!", "Bro hit the gas, it is a holiday tomorrow!"],
    ["Tırcı Mehmet", "Çay molası verelim mi?", "Shall we take a tea break?"],
    ["Navigasyon", "200 metre sonra... zaten düz gidiyorsun.", "In 200 meters... you are going straight anyway."],
    ["Server", "Yakıt bitmeden istasyona uğra!", "Stop at a station before the fuel runs out!"],
    ["Amca", "Benim zamanımda yollar böyle değildi!", "Roads were not like this in my day!"],
    ["Ayşe Teyze", "Evladım emniyet kemerini taktın mı?", "Dear, did you fasten your seat belt?"],
    ["Bilinmeyen", "Direksiyon sende, yol bende :)", "The wheel is yours, the road is mine :)"],
    ["Kamyoncu", "Selektör yapmayın, gözüm kör oldu!", "Stop flashing, you blinded me!"],
    ["Radyo", "Bu şarkıyı duyan kaç kişi var?", "Who else is hearing this song?"],
    ["Lastik", "Basıncıma bakmayı unutma...", "Do not forget to check my pressure..."],
  ];
  const ZISP = [
    ["Gül", "Dikenlerime dikkat et, Isparta'dayız!", "Watch my thorns, we are in Isparta!"],
    ["Teyze", "Gül reçeli ister misin evladım?", "Would you like some rose jam, dear?"],
    ["Eğirdir", "Göl manzarası solunda, gözünü yoldan ayırma!", "Lake view on your left, keep your eyes on the road!"],
    ["Davraz", "Kayak sezonu açık, zirve beyaz!", "Ski season is open, the peak is white!"],
    ["Halıcı", "Isparta halısı gibi yol: sapasağlam!", "A road as solid as an Isparta carpet!"],
    ["Gül Satıcısı", "Gül suyu, gül yağı, gül lokumu!", "Rose water, rose oil, rose delight!"],
    ["Isparta", "Burası gülün başkenti, derin bir nefes al.", "This is the rose capital, take a deep breath."],
  ];
  let zmcNext = 18,
    zIsp = "",
    zIspNext = 0,
    zEvNext = 50,
    zSheep = 0,
    zTax = null,
    zRad = 0;
  function zEvFree() {
    return X2.traf !== 2 && play && !foot && !fy && route && !G.dataset.s && wantedT <= 0 && speed > MS * 0.12 && !cars.some((c) => c.em || c.chase) && cars.length < 22;
  }
  function zLane() {
    return Math.abs(px - 0.36) < Math.abs(px - 0.72) ? 0.72 : 0.36;
  }
  const ZEVS = [
    () => {
      const x = zLane();
      cars.push({ x, z: pos + SL * 85, v: MS * 0.1, v0: MS * 0.1, t: "pickup", col: "#2e7d32" });
      zmcSay("Köylü", "Traktör çıktı yola, sabret abi!", "A tractor is on the road, be patient!", "#ffaa00");
    },
    () => {
      cars.push({
        x: Math.abs(px - 0.36) < Math.abs(px - 0.72) ? 0.36 : 0.72,
        z: pos - SL * 40,
        v: Math.max(speed * 1.25, MS * 0.7),
        v0: MS * 0.85,
        t: "sport",
        col: "#ff1744",
      });
      zmcSay("Amca", "Selektör yaptım, sağa geç evladım!", "I flashed my lights, move over, kid!", "#ff5555");
    },
    () => {
      zSheep = tt + 7;
      zmcSay("Çoban", "Koyunlar yolu geçiyor, yavaş!", "Sheep are crossing the road, slow down!", "#ffffff");
    },
    () => {
      const x = zLane();
      const c = { x, z: pos + SL * 95, v: 0, v0: 0, t: "taxi", col: "#ffd600", zt: tt + 4 };
      cars.push(c);
      zTax = c;
      zmcSay("Taksici", "Yolcu var, aniden durdum kusura bakma!", "I have a passenger, sorry for stopping suddenly!", "#ffff55");
    },
    () => {
      const x = zLane();
      for (let k = 0; k < 3; k++) cars.push({ x, z: pos + SL * (80 + k * 9), v: MS * 0.2, v0: MS * 0.2, t: "sedan", col: ["#ffffff", "#f8bbd0", "#ffffff"][k] });
      zmcSay("Damat", "Düğün konvoyu! Pı pı pıııı!", "Wedding convoy! Beep beep beeep!", "#ff77ff");
    },
    () => {
      zRad = tt + 6;
      zmcSay("Radar", "Radar var! Hızını düşür.", "Speed camera ahead! Slow down.", "#55ffff");
    },
  ];
  function zEvTick(dt) {
    if (tt > zEvNext && zEvFree()) {
      zEvNext = tt + 55 + Math.random() * 50;
      try {
        ZEVS[Math.floor(Math.random() * ZEVS.length)]();
      } catch (e) {}
    }
    if (zRad && tt >= zRad) {
      zRad = 0;
      const k = (speed / MS) * 120;
      if (k > lim + 25 && !foot) {
        money = Math.max(0, money - 250);
        zmcSay("Radar", "Hızını ölçtüm: ceza −250 ₺", "Speed measured: fine −250 ₺", "#ff5555");
      } else zmcSay("Radar", "Teşekkürler, kurallara uydun.", "Thanks, you obeyed the rules.", "#55ff55");
    }
    if (zSheep > tt) {
      for (const c of cars) {
        if (c.em || c.chase || c.z < pos || c.z - pos > SL * 100) continue;
        c.v = Math.min(c.v, MS * 0.08);
      }
    }
    if (zTax && tt >= zTax.zt) {
      zTax.v0 = MS * 0.3;
      zTax.v = MS * 0.05;
      zTax = null;
    }
    if (tt > zmcNext && play && !G.dataset.s) {
      zmcNext = tt + 22 + Math.random() * 25;
      const L = zCurIsp() && Math.random() < 0.6 ? ZISP : ZAMB,
        m = L[Math.floor(Math.random() * L.length)];
      zmcSay(m[0], m[1], m[2], zCurIsp() ? "#ff80ab" : "#55ff55");
    }
    const ip = zCurIsp();
    if (ip && zIsp !== "Isparta" && play && tt - (window.zIspT || -999) > 150) {
      window.zIspT = tt;
      zmcSay("Isparta", "Gülün şehrine hoş geldin!", "Welcome to the city of roses!", "#ff80ab");
      toast("🌹 Isparta - Gülün şehri");
    }
    zIsp = ip ? "Isparta" : "";
  }
  function zCurIsp() {
    return ZCUR === "Isparta";
  }
  ZFOOD[32] = "GUL LOKUMU";
  function zIspaDraw() {}
  function zIspaDraw0(i, a, Yg, w) {
    if (i % 9 === 0) {
      for (const sd of [-1, 1]) {
        const X = a.sx + sd * (2.0 + ((i * 7) % 5) * 0.18) * w;
        cx.fillStyle = "#2e7d32";
        cx.beginPath();
        cx.arc(X, Yg - w * 0.12, w * 0.16, 0, 6.3);
        cx.fill();
        for (let q = 0; q < 5; q++) {
          cx.fillStyle = q % 2 ? "#ff4081" : "#f50057";
          cx.beginPath();
          cx.arc(X + (q - 2) * w * 0.06, Yg - w * (0.12 + ((q * 3) % 3) * 0.05), w * 0.04, 0, 6.3);
          cx.fill();
        }
      }
    }
    if (i % 700 === 300) {
      const X = a.sx - 7.5 * w;
      cx.fillStyle = "#2a8fd0";
      cx.beginPath();
      cx.ellipse(X, Yg - w * 0.06, w * 3.4, w * 0.4, 0, 0, 6.3);
      cx.fill();
      cx.fillStyle = "#8fd3ff";
      cx.beginPath();
      cx.ellipse(X - w * 0.6, Yg - w * 0.12, w * 1.3, w * 0.1, 0, 0, 6.3);
      cx.fill();
      cx.fillStyle = "#fff";
      cx.beginPath();
      cx.moveTo(X + w * 0.8, Yg - w * 0.08);
      cx.lineTo(X + w * 0.8, Yg - w * 0.7);
      cx.lineTo(X + w * 1.2, Yg - w * 0.08);
      cx.fill();
      cx.fillStyle = "#fff";
      cx.font = "900 " + Math.max(6, w * 0.14) + 'px AK,"Roboto Condensed",system-ui,sans-serif';
      cx.textAlign = "center";
      cx.textBaseline = "middle";
      cx.fillText("EGIRDIR GOLU", X - w * 0.4, Yg - w * 0.9);
    }
    if (i % 900 === 520) {
      const X = a.sx + 10 * w;
      cx.fillStyle = "#78909c";
      cx.beginPath();
      cx.moveTo(X - w * 4, Yg);
      cx.lineTo(X, Yg - w * 4.2);
      cx.lineTo(X + w * 4, Yg);
      cx.fill();
      cx.fillStyle = "#fff";
      cx.beginPath();
      cx.moveTo(X - w * 1.2, Yg - w * 3);
      cx.lineTo(X, Yg - w * 4.2);
      cx.lineTo(X + w * 1.2, Yg - w * 3);
      cx.fill();
      cx.fillStyle = "#fff";
      cx.font = "900 " + Math.max(6, w * 0.2) + 'px AK,"Roboto Condensed",system-ui,sans-serif';
      cx.textAlign = "center";
      cx.textBaseline = "middle";
      cx.fillText("DAVRAZ KAYAK", X, Yg - w * 0.5);
    }
    if (i % 420 === 200) {
      const X = a.sx - 2.8 * w;
      cx.fillStyle = "#8d6e63";
      cx.fillRect(X - w * 0.03, Yg - w * 0.9, w * 0.06, w * 0.9);
      cx.fillStyle = "#fce4ec";
      cx.fillRect(X - w * 0.7, Yg - w * 1.5, w * 1.4, w * 0.6);
      cx.strokeStyle = "#d81b60";
      cx.lineWidth = Math.max(1, w * 0.03);
      cx.strokeRect(X - w * 0.7, Yg - w * 1.5, w * 1.4, w * 0.6);
      cx.fillStyle = "#d81b60";
      cx.font = "900 " + Math.max(6, w * 0.14) + 'px AK,"Roboto Condensed",system-ui,sans-serif';
      cx.textAlign = "center";
      cx.textBaseline = "middle";
      cx.fillText("ISPARTA", X, Yg - w * 1.3, w * 1.3);
      cx.fillText("GUL VADISI", X, Yg - w * 1.1, w * 1.3);
    }
    if (i % 560 === 90) {
      const X = a.sx + 2.6 * w;
      cx.fillStyle = "#d7ccc8";
      cx.fillRect(X - w * 0.5, Yg - w * 0.6, w, w * 0.6);
      cx.fillStyle = "#b71c1c";
      for (let q = 0; q < 4; q++) cx.fillRect(X - w * 0.5 + q * w * 0.25, Yg - w * 0.5, w * 0.12, w * 0.4);
      cx.fillStyle = "#fff";
      cx.font = "900 " + Math.max(6, w * 0.1) + 'px AK,"Roboto Condensed",system-ui,sans-serif';
      cx.textAlign = "center";
      cx.textBaseline = "middle";
      cx.fillText("ISPARTA HALISI", X, Yg - w * 0.72, w * 1.2);
    }
  }
  {
    const x4 = x3Seg;
    x3Seg = function (i, a, Yg, w) {
      x4(i, a, Yg, w);
      if (w < 8 || G.dataset.s || ZCUR !== "Isparta") return;
      try {
        zIspaDraw(i, a, Yg, w);
      } catch (e) {}
    };
  }
  {
    const xo = x16Update;
    x16Update = function (dt) {
      xo(dt);
      zEvTick(dt);
    };
  }

  /* --- v39: şehir giriş tabelası: yol üstü büyük yeşil tabela --- */
  let zLastC = "",
    zSignI = -1,
    zSignN = "",
    zSignP = "",
    zSignC = "";
  /* il nüfusu ve rakımı: turkiye-api veri seti (MIT, Ubeyde Emir Özdemir) */
  const AKPN = {1:[2283609,25],2:[617821,701],3:[751808,1012],4:[491489,1630],5:[342242,400],6:[5910320,905],7:[2777677,62],8:[167531,530],9:[1172107,92],10:[1284517,145],11:[228995,513],12:[282299,1159],13:[360423,1637],14:[327173,741],15:[277226,963],16:[3263011,238],17:[573976,11],18:[200549,730],19:[519590,822],20:[1060975,392],21:[1852356,674],22:[422438,50],23:[605678,1041],24:[239625,1216],25:[736877,1923],26:[927956,796],27:[2222415,838],28:[455074,14],29:[138807,1174],30:[279681,1756],31:[1577531,89],32:[445303,1058],33:[1956428,18],34:[15754053,25],35:[4504185,9],36:[268991,1756],37:[379934,814],38:[1458991,1060],39:[379595,231],40:[242777,991],41:[2161171,4],42:[2343409,1023],43:[570478,958],44:[755854,970],45:[1477756,79],46:[1146278,562],47:[903576,938],48:[1099547,659],49:[389127,1334],50:[320150,1197],51:[374492,1239],52:[768087,25],53:[346947,11],54:[1123693,41],55:[1392403,10],56:[332369,887],57:[225848,27],58:[631401,1313],59:[1208441,28],60:[614141,630],61:[823323,36],62:[85083,922],63:[2265800,527],64:[374405,915],65:[1112013,1728],66:[413208,1317],67:[585203,10],68:[441136,1228],69:[82836,1555],70:[262355,1063],71:[282830,746],72:[662626,570],73:[573666,1343],74:[206663,12],75:[90392,1799],76:[205071,860],77:[311635,8],78:[249614,264],79:[157363,660],80:[564123,121],81:[415622,149]};
  function akPanel(X, y, bw, bh, col, w) {
    const r = Math.max(2, w * 0.05),
      b = Math.max(1, w * 0.022);
    cx.fillStyle = col;
    rr(X - bw / 2, y, bw, bh, r);
    cx.fill();
    cx.strokeStyle = "#fff";
    cx.lineWidth = b;
    rr(X - bw / 2 + b * 1.3, y + b * 1.3, bw - b * 2.6, bh - b * 2.6, r * 0.75);
    cx.stroke();
  }
  function akPosts(X, y, Yg, bw, w) {
    cx.fillStyle = "#8b9196";
    cx.fillRect(X - bw * 0.34, y, Math.max(1, w * 0.045), Yg - y);
    cx.fillRect(X + bw * 0.31, y, Math.max(1, w * 0.045), Yg - y);
  }
  /* yerleşim yeri levhası (B-9 giriş, B-10 çıkış) */
  function akCity(X, Yg, w, n, out) {
    const c = CT.find((q) => q[0] === n),
      d = c && AKPN[c[4]],
      nk = !out && akNick(n),
      bw = w * 1.62,
      bh = w * (d && !out ? 0.74 : 0.46),
      y = Yg - w * 0.62 - bh - (nk ? w * 0.27 : 0);
    akPosts(X, y, Yg, bw, w);
    akPanel(X, y, bw, bh, "#0b4ea2", w);
    cx.textAlign = "center";
    cx.textBaseline = "middle";
    cx.fillStyle = "#fff";
    cx.font = "700 " + Math.max(6, w * 0.27) + "px AK,system-ui,sans-serif";
    cx.fillText(n.toLocaleUpperCase("tr-TR"), X, y + (d && !out ? w * 0.25 : bh * 0.54), bw * 0.88);
    if (d && !out) {
      cx.font = "500 " + Math.max(5, w * 0.125) + "px AK,system-ui,sans-serif";
      cx.fillText("Nüfus " + d[0].toLocaleString("tr-TR") + "   Rakım " + d[1].toLocaleString("tr-TR") + " m", X, y + w * 0.55, bw * 0.88);
    }
    if (out) {
      cx.strokeStyle = "#d8232a";
      cx.lineWidth = Math.max(1.5, w * 0.055);
      cx.beginPath();
      cx.moveTo(X - bw * 0.46, y + bh * 0.88);
      cx.lineTo(X + bw * 0.46, y + bh * 0.12);
      cx.stroke();
    } else if (nk) {
      akPanel(X, y + bh + w * 0.03, bw, w * 0.24, "#6b3f1d", w * 0.7);
      cx.fillStyle = "#fff";
      cx.font = "500 " + Math.max(5, w * 0.13) + "px AK,system-ui,sans-serif";
      cx.fillText(nk, X, y + bh + w * 0.155, bw * 0.86);
    }
  }
  {
    const xo = x16Update;
    x16Update = function (dt) {
      xo(dt);
      if (ZCUR && ZCUR !== zLastC && play && route) {
        zLastC = ZCUR;
        const c = CT.find((q) => q[0] === ZCUR);
        zSignN = ZCUR.toLocaleUpperCase("tr-TR");
        zSignP = c ? String(c[4]).padStart(2, "0") : "";
        zSignC = ZCUR;
        zSignI = Math.floor(pos / SL) + 50;
      }
    };
  }
  {
    const x5 = x3Seg;
    x3Seg = function (i, a, Yg, w) {
      x5(i, a, Yg, w);
      if (i !== zSignI || w < 3 || G.dataset.s || !zSignN) return;
      try {
        akCity(a.sx + 1.95 * w, Yg, w, zSignC, 0);
      } catch (e) {}
    };
  }

  /* --- v40: gerçek şehir adlarıyla mesafe tabelaları (kaç km kaldı) --- */
  const ZDS = new Map();
  let ZDSr = null;
  function zKmTo(la, lo, c) {
    const co = Math.cos((la * Math.PI) / 180);
    return 1.28 * 111.2 * Math.sqrt((c[1] - la) ** 2 + ((c[2] - lo) * co) ** 2);
  }
  function zDistList(i) {
    if (ZDSr !== route) {
      ZDS.clear();
      ZDSr = route;
    }
    if (ZDS.has(i)) return ZDS.get(i);
    const A = CT.find((c) => c[0] === route.from),
      B = CT.find((c) => c[0] === route.to);
    if (!A || !B) {
      ZDS.set(i, null);
      return null;
    }
    const t = Math.max(0, Math.min(1, (i * SL - route.start) / route.len)),
      la = A[1] + (B[1] - A[1]) * t,
      lo = A[2] + (B[2] - A[2]) * t,
      co = Math.cos((la * Math.PI) / 180);
    const dx = (B[2] - A[2]) * co,
      dy = B[1] - A[1],
      dl = Math.hypot(dx, dy) || 1,
      ux = dx / dl,
      uy = dy / dl,
      L = [];
    for (const c of CT) {
      if (c[0] === route.to || c[0] === route.from) continue;
      const vx = (c[2] - lo) * co,
        vy = c[1] - la,
        ah = (vx * ux + vy * uy) * 111.2,
        lat = Math.abs(vx * uy - vy * ux) * 111.2;
      if (ah > 8 && lat < 45 && ah < route.km * (1 - t) - 8) L.push([c[0], Math.round(zKmTo(la, lo, c)), ah]);
    }
    L.sort((p, q) => p[2] - q[2]);
    const out = L.slice(0, 2).map((q) => [q[0], q[1]]);
    const rem = Math.round(route.km * (1 - t));
    if (rem > 3) out.push([route.to, rem]);
    const r = out.length ? out : null;
    ZDS.set(i, r);
    return r;
  }
  {
    const x6 = x3Seg;
    x3Seg = function (i, a, Yg, w) {
      x6(i, a, Yg, w);
      if (w < 6 || G.dataset.s || !route || fy || i % 800 !== 330) return;
      try {
        const L = zDistList(i);
        if (!L) return;
        const X = a.sx + 2.0 * w,
          bw = w * 1.6,
          bh = w * (0.14 + 0.25 * L.length),
          by = Yg - w * 0.62 - bh;
        akPosts(X, by, Yg, bw, w);
        akPanel(X, by, bw, bh, "#0b4ea2", w);
        cx.textBaseline = "middle";
        const fs = Math.max(6, w * 0.14);
        cx.font = "700 " + w * 0.2 + "px AK,system-ui,sans-serif";
        L.forEach((q, k) => {
          const y = by + w * 0.07 + ((bh - w * 0.14) * (k + 0.54)) / L.length;
          cx.fillStyle = "#fff";
          cx.textAlign = "left";
          cx.fillText(q[0], X - bw / 2 + w * 0.12, y, bw * 0.62);
          cx.textAlign = "right";
          cx.fillText(q[1], X + bw / 2 - w * 0.12, y, bw * 0.3);
        });
      } catch (e) {}
    };
  }

  /* --- v41: silecek torpido/direksiyon arkasından çıksın (alt kısım kırpılır) --- */
  {
    const w1 = wiper;
    wiper = function () {
      if (!(camMode === 1 && !foot)) return w1();
      cx.save();
      cx.beginPath();
      cx.rect(0, 0, W, H * 0.735);
      cx.clip();
      w1();
      cx.restore();
    };
  }

  /* --- v42: tamir düğmesi R düğmesinin üstünde --- */
  G.appendChild(srb);
  srb.style.cssText =
    "position:absolute;z-index:41;padding:5px 9px;font:800 11px system-ui,sans-serif;color:#fff;background:rgba(183,28,28,.94);border:1.5px solid rgba(255,255,255,.6);border-radius:10px;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,.5)";

  /* --- v43: tamir (anahtar) ve temizlik (sünger) sadece simge, R üstünde --- */
  srb.textContent = "🔧";
  srb.title = "Tamir";
  clb.textContent = "🧽";
  clb.title = "Temizle";
  G.appendChild(clb);
  for (const b of [srb, clb])
    b.style.cssText =
      "position:absolute;z-index:41;width:36px;height:34px;padding:0;font-size:19px;line-height:32px;text-align:center;color:#fff;background:rgba(183,28,28,.94);border:1.5px solid rgba(255,255,255,.6);border-radius:10px;box-shadow:0 2px 8px rgba(0,0,0,.5)";
  clb.style.background = "rgba(0,121,107,.94)";
  const bx = $("#tg-bx");
  setInterval(() => {
    try {
      const L = parseFloat(zdr.style.left),
        T = parseFloat(zdr.style.top);
      if (isNaN(L) || isNaN(T)) return;
      let x = L + 74 - 36 - 52;
      for (const b of [bx, srb, clb]) {
        if (b.hidden) continue;
        b.style.left = Math.round(x) + "px";
        b.style.top = Math.round(T - 34 - 5) + "px";
        x -= 40;
      }
    } catch (e) {}
  }, 150);

  /* --- v44: KKTC şehirleri --- */
  {
    const K = [
      ["Lefkoşa", 35.18, 33.36, "KK", 90],
      ["Girne", 35.34, 33.32, "KK", 91],
      ["Gazimağusa", 35.12, 33.94, "KK", 92],
      ["Güzelyurt", 35.2, 32.99, "KK", 93],
      ["İskele", 35.29, 33.89, "KK", 94],
      ["Lefke", 35.11, 32.85, "KK", 95],
    ];
    for (const k of K)
      if (!CT.some((c) => c[0] === k[0])) {
        CT.push(k);
        ALL.push(k[0]);
        PREG[k[4]] = "akd";
      }
    Object.assign(ZFOOD, { 91: "GIRNE BALIK", 90: "KIBRIS HELLIMI", 93: "GUZELYURT PORTAKAL" });
  }

  /* --- v45: belirgin otostopçular, gerçekçi sürüş, mantıklı trafik --- */
  {
    const x7 = x3Seg;
    x3Seg = function (i, a, Yg, w) {
      x7(i, a, Yg, w);
      if (w < 4 || G.dataset.s || fy) return;
      const m = ((i % 1200) + 1200) % 1200;
      if (m === 60 && !hgone.has(i)) {
        try {
          cx.save();
          cx.translate(a.sx + 1.25 * w, Yg);
          cx.scale(1.6, 1.6);
          cx.translate(-(a.sx + 1.25 * w), -Yg);
          const X = a.sx + 1.25 * w,
            bob = Math.sin(tt * 5 + i) * w * 0.025;
          cx.fillStyle = "#8d6e63";
          cx.fillRect(X - w * 0.01, Yg - w * 1.35 + bob, w * 0.02, w * 0.45);
          cx.fillStyle = "#e0c28a";
          cx.fillRect(X - w * 0.3, Yg - w * 1.62 + bob, w * 0.6, w * 0.3);
          cx.strokeStyle = "#6d4c41";
          cx.lineWidth = Math.max(1, w * 0.015);
          cx.strokeRect(X - w * 0.3, Yg - w * 1.62 + bob, w * 0.6, w * 0.3);
          cx.fillStyle = "#222";
          cx.font = "900 " + Math.max(6, w * 0.11) + "px system-ui,sans-serif";
          cx.textAlign = "center";
          cx.textBaseline = "middle";
          cx.fillText("OTOSTOP", X, Yg - w * 1.47 + bob, w * 0.56);
          cx.font = Math.max(8, w * 0.2) + "px system-ui,sans-serif";
          cx.fillText("👍", X + w * 0.42, Yg - w * 1.3 + bob + Math.sin(tt * 7) * w * 0.03);
          cx.restore();
        } catch (e) {
          cx.restore();
        }
      }
      if (m === 0 && !hgone.has(i + 60)) {
        try {
          const X = a.sx + 2.1 * w;
          cx.fillStyle = "#9aa0a6";
          cx.fillRect(X - w * 0.02, Yg - w * 0.8, w * 0.04, w * 0.8);
          cx.fillStyle = "#fff";
          cx.fillRect(X - w * 0.34, Yg - w * 1.3, w * 0.68, w * 0.5);
          cx.fillStyle = "#1565c0";
          cx.fillRect(X - w * 0.31, Yg - w * 1.27, w * 0.62, w * 0.44);
          cx.fillStyle = "#fff";
          cx.font = "900 " + Math.max(6, w * 0.085) + "px system-ui,sans-serif";
          cx.textAlign = "center";
          cx.textBaseline = "middle";
          cx.fillText("OTOSTOPÇU", X, Yg - w * 1.12, w * 0.58);
          cx.fillText("300 m", X, Yg - w * 0.95, w * 0.58);
        } catch (e) {}
      }
    };
  }
  function zClear(c, tx) {
    if (cars.some((d) => d !== c && Math.abs(d.x - tx) < 0.3 && Math.abs(d.z - c.z) < SL * 14)) return false;
    if (left.some((q) => Math.abs(q.x - tx) < 0.4 && Math.abs(q.z - c.z) < SL * 12)) return false;
    if (!foot && Math.abs(px - tx) < 0.45 && Math.abs(c.z - pos) < SL * (14 + (speed / MS) * 10)) return false;
    if (cars.some((d) => d !== c && d.ch != null && Math.abs(d.ch - tx) < 0.3 && Math.abs(d.z - c.z) < SL * 16)) return false;
    return true;
  }
  let zAiT = 0;
  {
    const xo = x16Update;
    x16Update = function (dt) {
      xo(dt);
      if (!play || G.dataset.s || !route) return;
      zAiT += dt;
      for (const c of cars) {
        if (c.chase || c.em || c.rb || c.wreck || c.stopZ != null) continue;
        const cu = Math.abs(curve(Math.floor(c.z / SL)));
        if (cu > 1.2) {
          const lv = MS * Math.max(0.35, 1 - 0.09 * cu);
          if (c.v > lv) c.v += (lv - c.v) * Math.min(1, dt * 1.2);
        }
        if (
          zAiT > 0.8 &&
          c.ch == null &&
          c.x < 0.5 &&
          c.v0 < MS * 0.4 &&
          zClear(c, 0.72) &&
          !cars.some((d) => d !== c && d.x < 0.5 && d.z < c.z && c.z - d.z < SL * 22 && d.v0 > c.v0 * 1.15)
        ) {
          c.ch = 0.72;
          c.sg = 1;
          c.sT = 1.4;
        }
      }
      if (zAiT > 0.8) zAiT = 0;
    };
  }

  let zHkAn = -1;
  setInterval(() => {
    try {
      if (!play || foot || fy || G.dataset.s || pax) return;
      const bs = Math.floor(pos / SL);
      for (let k = bs + 2; k <= bs + 14; k++)
        if (mod(k, 1200) === 60 && !hgone.has(k) && zHkAn !== k) {
          zHkAn = k;
          zmcSay("Otostopçu", "Abi beni de al, yolum uzun! 👍", "Bro take me too, I have a long way to go! 👍", "#55ffff");
          toast("🧍 Yol kenarında otostopçu var - sağa çekip dur");
          break;
        }
    } catch (e) {}
  }, 400);

  /* --- v46: kavşakta şeride göre yön: sağa yanaşırsan sağ, sola yanaşırsan sol --- */
  {
    const x14 = x14Update;
    x14Update = function (dt) {
      x14(dt);
      try {
        if (!play || foot || fy || G.dataset.s || !route || speed < MS * 0.03) return;
        for (const j of jList()) {
          if (j.done || j.dec) continue;
          const d = j.z - pos;
          if (d < SL * 14 && d > 0 && !j.hint) {
            j.hint = true;
            zmcSay(
              "Tabela",
              "Kavşak: sola ◀ " + (j.L || "—") + " · sağa ▶ " + (j.R || "—"),
              "Junction: left ◀ " + (j.L || "—") + " · right ▶ " + (j.R || "—"),
              "#ffff55",
            );
          }
          if (d <= SL * 1.2 && d > -SL * 8) {
            if (px > 0.82 && j.R) {
              j.dec = true;
              j.done = true;
              zmcSay("Sürücü", "Sağa döndüm: " + j.R, "Turning right: " + j.R, "#55ff55");
              reroute(j.R);
            } else if (px < -0.82 && j.L) {
              j.dec = true;
              j.done = true;
              zmcSay("Sürücü", "Sola döndüm: " + j.L, "Turning left: " + j.L, "#55ff55");
              reroute(j.L);
            }
          }
        }
      } catch (e) {}
    };
  }

  G.appendChild(bx);
  bx.title = "In / Bin";
  bx.style.cssText =
    "position:absolute;z-index:41;width:36px;height:34px;min-width:0;padding:0;margin:0;text-align:center;color:#fff;background:rgba(106,27,154,.95);border:1.5px solid rgba(255,255,255,.6);border-radius:10px;box-shadow:0 2px 8px rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;gap:0";
  {
    const st = document.createElement("style");
    st.textContent =
      ":is(#bx,#tg-bx) .bxt{display:none!important}:is(#bx,#tg-bx) #bxi,:is(#bx,#tg-bx) #tg-bxi{display:block!important;font-size:19px!important;line-height:1}:is(#bx,#tg-bx)[hidden]{display:none!important}";
    document.head.appendChild(st);
  }

  /* --- v47: 32/128/256 BIT grafik seçimi, karakter değiştirme, tamirhane animasyonu, tren sesi --- */
  {
    // grafik seçici (X2.gfx: 0=32 bit hafif, 1=128 bit, 2=256 bit)
    const old = [...document.querySelectorAll("label.ck")].find((l) => l.textContent.includes("128 BIT"));
    const mk = document.createElement("label");
    mk.className = "ck";
    mk.style.cssText = "display:flex;gap:8px;align-items:center;flex-wrap:wrap";
    mk.appendChild(document.createTextNode(" 🖥 Grafik: "));
    const sel = document.createElement("select");
    sel.style.cssText = 'font:700 12px AK,"Roboto Condensed",system-ui,sans-serif;background:#1f2327;color:#fff;border:2px solid #565d64;padding:4px 6px';
    [
      ["0", "32 BIT (hafif, eski telefon)"],
      ["1", "128 BIT (Full HD)"],
      ["2", "256 BIT (Ultra, güçlü telefon)"],
    ].forEach(([v, t]) => {
      const o = document.createElement("option");
      o.value = v;
      o.textContent = t;
      sel.appendChild(o);
    });
    sel.value = String(X2.gfx === 2 ? 2 : X2.gfx ? 1 : 0);
    mk.appendChild(sel);
    if (old && old.parentNode) {
      old.parentNode.insertBefore(mk, old);
      old.remove();
    }
    sel.onchange = () => {
      X2.gfx = +sel.value;
      sx2();
      rs();
      toast("🖥 Grafik: " + sel.options[sel.selectedIndex].text);
    };
  }
  Object.assign(EX, { "🖥 Grafik: ": "🖥 Graphics: " });
  PR.unshift(
    ["32 BIT (hafif, eski telefon)", "32 BIT (light, older phones)"],
    ["128 BIT (Full HD)", "128 BIT (Full HD)"],
    ["256 BIT (Ultra, güçlü telefon)", "256 BIT (Ultra, powerful phone)"],
    ["🧑 Karakteri değiştir", "🧑 Change character"],
    ["🔧 Usta tamir ediyor...", "🔧 The mechanic is repairing..."],
    ["🛞 Usta lastiği değiştiriyor...", "🛞 The mechanic is changing the tire..."],
    ["🔩 Usta parçayı takıyor...", "🔩 The mechanic is fitting the part..."],
  );
  TC.clear();
  function zEns() {
    try {
      const d = Math.min(devicePixelRatio || 1, 3),
        k = W / Math.min(1600, Math.max(W, W * d)),
        nw = Math.max(1, Math.round(W / k)),
        nh = Math.max(1, Math.round(H / k));
      if (cv.width !== nw || cv.height !== nh) {
        cv.width = nw;
        cv.height = nh;
      }
      cx.setTransform(cv.width / W, 0, 0, cv.height / H, 0, 0);
    } catch (e) {}
  }
  const ZBL = document.createElement("canvas"),
    zbx = ZBL.getContext("2d");
  {
    const r2 = render;
    render = function () {
      if (X2.gfx === 2 && !G.dataset.s) zEns();
      r2();
      if (X2.gfx !== 2 || G.dataset.s || fy) return;
      try {
        const bw = Math.max(64, Math.round(W / 7)),
          bh = Math.max(36, Math.round(H / 7));
        if (ZBL.width !== bw) {
          ZBL.width = bw;
          ZBL.height = bh;
        }
        if ((window.__bf = (window.__bf || 0) + 1) % 3 === 0 || !window.__bok) {
          zbx.setTransform(1, 0, 0, 1, 0, 0);
          zbx.clearRect(0, 0, bw, bh);
          zbx.drawImage(cv, 0, 0, bw, bh);
          window.__bok = 1;
        }
        cx.save();
        cx.globalCompositeOperation = "lighter";
        cx.globalAlpha = 0.22 + (NF || 0) * 0.18;
        cx.imageSmoothingEnabled = true;
        cx.drawImage(ZBL, 0, 0, W, H);
        cx.restore();
        const g = cx.createLinearGradient(0, H * 0.3, 0, H * 0.62);
        g.addColorStop(0, "rgba(190,210,235,0)");
        g.addColorStop(0.5, "rgba(190,210,235," + (0.08 + rn * 0.05) + ")");
        g.addColorStop(1, "rgba(190,210,235,0)");
        cx.fillStyle = g;
        cx.fillRect(0, H * 0.3, W, H * 0.32);
        if (!(NF > 0.5)) {
          cx.save();
          cx.globalCompositeOperation = "lighter";
          const sx = W * 0.74,
            sy = H * 0.16;
          for (let k = 0; k < 7; k++) {
            const a = -0.9 + k * 0.3 + Math.sin(tt * 0.2 + k) * 0.04;
            cx.fillStyle = "rgba(255,236,180,.035)";
            cx.beginPath();
            cx.moveTo(sx, sy);
            cx.lineTo(sx + Math.cos(a + 1.2) * W * 1.2 - W * 0.04, sy + Math.sin(a + 1.2) * H * 1.4);
            cx.lineTo(sx + Math.cos(a + 1.2) * W * 1.2 + W * 0.04, sy + Math.sin(a + 1.2) * H * 1.4);
            cx.fill();
          }
          cx.restore();
        }
      } catch (e) {}
    };
  }
  {
    // menüye karakter değiştir
    const mm = $("#tg-mm");
    if (mm) {
      const b = document.createElement("button");
      b.textContent = "🧑 Karakteri değiştir";
      b.style.cssText = 'margin:6px auto 0;display:block;font:900 12px AK,"Roboto Condensed",system-ui,sans-serif;color:#fff;background:#1f2327;border:2px solid #565d64;padding:7px 12px';
      b.style.cssText += ";display:inline-block;margin:6px 6px 0 0;padding:5px 9px;font-size:11px;touch-action:manipulation";
      b.onclick = () => {
        try {
          chShow();
        } catch (e) {}
      };
      (mm.querySelector(".ml") || mm).appendChild(b);
    }
  }
  // tamirhane animasyonu
  {
    const st = document.createElement("style");
    st.textContent =
      '.zga{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:60;background:rgba(10,16,40,.94);border:3px solid #565d64;padding:14px 22px;text-align:center;color:#fff;font:900 13px AK,"Roboto Condensed",system-ui,sans-serif;pointer-events:none;min-width:220px}.zga .e{font-size:44px;display:inline-block;animation:zgs .25s infinite alternate}.zga .w{font-size:34px;display:inline-block;animation:zgw .5s infinite linear;margin-left:6px}.zga .p{height:10px;background:#1b2766;margin-top:10px;border:1px solid #565d64}.zga .p i{display:block;height:100%;width:0;background:#43a047;animation:zgp 2.2s linear forwards}@keyframes zgs{from{transform:translateY(-2px) rotate(-3deg)}to{transform:translateY(2px) rotate(3deg)}}@keyframes zgw{to{transform:rotate(360deg)}}@keyframes zgp{to{width:100%}}';
    document.head.appendChild(st);
  }
  function zGarAnim(txt, em) {
    if (document.querySelector(".zga")) return;
    const d = document.createElement("div");
    d.className = "zga";
    d.innerHTML = '<span class="e">' + em + '</span><span class="w">🔧</span><br><span class="t"></span><div class="p"><i></i></div>';
    d.querySelector(".t").textContent = txt;
    G.appendChild(d);
    if (LANG === "en")
      try {
        trTree(d);
      } catch (e) {}
    setTimeout(() => d.remove(), 2300);
  }
  {
    const t1 = toast;
    toast = function (s) {
      t1(s);
      try {
        if (typeof s !== "string") return;
        if (s === "🔧 Gövde onarıldı") zGarAnim("🔧 Usta tamir ediyor...", "🚗");
        else if (s === "🛞 Lastik değişti") zGarAnim("🛞 Usta lastiği değiştiriyor...", "🛞");
        else if (s.indexOf("🔩 Parça") === 0) zGarAnim("🔩 Usta parçayı takıyor...", "🚗");
      } catch (e) {}
    };
  }
  // tren sesi: korna + ray gürültüsü
  const zTrF = {};
  let zClk = 0;
  function zHorn(vol) {
    if (!au || muted) return;
    try {
      const t = au.currentTime,
        g = au.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(vol * 0.2, t + 0.08);
      g.gain.setValueAtTime(vol * 0.2, t + 0.9);
      g.gain.linearRampToValueAtTime(0, t + 1.3);
      g.connect(au.destination);
      for (const f of [311, 370]) {
        const o = au.createOscillator();
        o.type = "sawtooth";
        o.frequency.value = f;
        o.connect(g);
        o.start(t);
        o.stop(t + 1.35);
      }
    } catch (e) {}
  }
  function zClick(vol) {
    if (!au || muted) return;
    try {
      const t = au.currentTime,
        o = au.createOscillator(),
        g = au.createGain();
      o.type = "square";
      o.frequency.value = 90 + Math.random() * 30;
      g.gain.setValueAtTime(vol * 0.07, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
      o.connect(g);
      g.connect(au.destination);
      o.start(t);
      o.stop(t + 0.06);
    } catch (e) {}
  }
  {
    const xo = x16Update;
    x16Update = function (dt) {
      xo(dt);
      try {
        if (!route || G.dataset.s || !play) return;
        zClk -= dt;
        for (const idx of zxList()) {
          const s = zxState(idx),
            dd = Math.abs(idx * SL - pos);
          if (s.train >= 0 && dd < SL * 70) {
            const v = 1 - dd / (SL * 70);
            if (!zTrF[idx]) {
              zTrF[idx] = 1;
              zHorn(Math.max(0.3, v));
            }
            if (zClk <= 0) {
              zClk = 0.13;
              zClick(v);
            }
          } else if (s.train < 0) zTrF[idx] = 0;
        }
      } catch (e) {}
    };
  }

  /* v48: menü akıcılığı */
  {
    const st = document.createElement("style");
    st.textContent =
      ":is(#mm,#tg-mm) button,:is(#mm,#tg-mm) select,:is(#mm,#tg-mm) label{touch-action:manipulation;-webkit-tap-highlight-color:transparent}:is(#mm,#tg-mm) .ml{flex:1 1 auto;min-width:0}:is(#mm,#tg-mm) #mq{display:block;max-width:100%;white-space:normal;background:rgba(5,8,30,.85);font-size:12px;line-height:1.35;padding:5px 8px;color:#fff}";
    document.head.appendChild(st);
  }
  {
    const r0 = render;
    render = function () {
      r0();
    };
  }

  /* v49: yorgunluk + km başarımları */
  let zTir = 0,
    zRest = 0,
    zTW = 0,
    zMile = Math.floor((ST.km || 0) / 50);
  {
    const xo = x16Update;
    x16Update = function (dt) {
      xo(dt);
      try {
        if (!play || foot || G.dataset.s) return;
        const kmh = (speed / MS) * 120;
        if (kmh > 8) {
          zRest = 0;
          zTir = Math.min(1, zTir + (dt * kmh) / 120 / 420);
        } else {
          zRest += dt;
          if (zRest > 4) zTir = Math.max(0, zTir - dt / 25);
        }
        if (zTir > 0.55 && !zTW) {
          zTW = 1;
          zmcSay("Sürücü", "Gözlerim kapanıyor... mola vermeliyim ☕", "My eyes are closing... I need a break ☕", "#ffd54f");
        }
        if (zTir > 0.9 && Math.random() < dt * 0.35) {
          px += (Math.random() < 0.5 ? -1 : 1) * 0.12;
          zmcSay("Sürücü", "Az kalsın dalıyordum!", "I almost dozed off!", "#ff5555");
        }
        if (zTir < 0.25) zTW = 0;
        const m = Math.floor((ST.km || 0) / 50);
        if (m > zMile) {
          zMile = m;
          const b = m * 50 >= 500 ? 500 : 200;
          money += b;
          zmcSay("Başarım", "Yeni başarım: " + m * 50 + " km yol yaptın! +" + b + " ₺", "Achievement: " + m * 50 + " km driven! +" + b + " ₺", "#ffaa00");
        }
      } catch (e) {}
    };
  }
  {
    const r0 = render;
    render = function () {
      r0();
      try {
        if (zTir > 0.55 && play && !G.dataset.s) {
          const a = Math.min(0.7, (zTir - 0.55) * 1.6) * (0.6 + 0.4 * Math.sin(tt * 3));
          const g = cx.createRadialGradient(W / 2, H / 2, H * 0.25, W / 2, H / 2, H * 0.8);
          g.addColorStop(0, "rgba(0,0,0,0)");
          g.addColorStop(1, "rgba(0,0,0," + a + ")");
          cx.fillStyle = g;
          cx.fillRect(0, 0, W, H);
        }
      } catch (e) {}
    };
  }

  /* v49: sürüm + güncelleme denetimi */
  {
    const ZVER = "v76 · 30 Ara 2026",
      mm = $("#tg-mm");
    if (mm) {
      const v = document.createElement("div");
      v.textContent = "Asphalt King " + ZVER;
      v.style.cssText =
        'position:absolute;right:10px;bottom:6px;z-index:6;font:700 10px AK,"Roboto Condensed",system-ui,sans-serif;color:#9be7ff;text-shadow:1px 1px 0 #000;pointer-events:none;opacity:.9';
      mm.appendChild(v);
      const b = document.createElement("button");
      b.textContent = "🔄 Güncellemeyi denetle";
      b.style.cssText =
        'display:inline-block;margin:6px 6px 0 0;padding:5px 9px;font:900 11px AK,"Roboto Condensed",system-ui,sans-serif;color:#fff;background:#1f2327;border:2px solid #565d64;touch-action:manipulation';
      b.onclick = async () => {
        b.textContent = "⏳ Denetleniyor...";
        try {
          save();
        } catch (e) {}
        try {
          if (self.caches) {
            for (const k of await caches.keys()) await caches.delete(k);
          }
          if (navigator.serviceWorker) {
            for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister();
          }
        } catch (e) {}
        b.textContent = "✅ " + ZVER + " · yenileniyor";
        setTimeout(() => {
          try {
            const u = new URL(location.href);
            u.searchParams.set("u", Date.now());
            location.href = u.toString();
          } catch (e) {
            location.reload();
          }
        }, 700);
      };
      (mm.querySelector(".ml") || mm).appendChild(b);
    }
  }

  PR.unshift(["🔄 Güncellemeyi denetle", "🔄 Check for updates"], ["⏳ Denetleniyor...", "⏳ Checking..."], ["yenileniyor", "reloading"]);
  TC.clear();

  /* v49: yatay uyarısı yalnız dikey algılanırsa */
  {
    const st = document.createElement("style");
    st.textContent = "#rot{display:none!important}#rot.on{display:flex!important}";
    document.head.appendChild(st);
    const r = document.getElementById("rot");
    const chk = () => {
      try {
        const por = innerHeight > innerWidth * 1.05;
        if (r) r.classList.toggle("on", por);
      } catch (e) {}
    };
    addEventListener("resize", chk);
    addEventListener("orientationchange", () => setTimeout(chk, 150));
    setInterval(chk, 1000);
    chk();
  }

  /* v50: START/STOP düğmesi (göstergenin yanında), trafik seçeneği, uzun mesafeler */
  {
    const b = document.createElement("button");
    b.id = "zss";
    b.style.cssText =
      'position:fixed;z-index:42;display:none;min-width:0;padding:0 10px;height:30px;font:900 12px AK,"Roboto Condensed",system-ui,sans-serif;letter-spacing:1px;color:#fff;border:2px solid rgba(255,255,255,.7);border-radius:15px;box-shadow:0 2px 8px rgba(0,0,0,.6);touch-action:manipulation';
    G.appendChild(b);
    b.onclick = () => {
      try {
        if (foot || !play) return;
        if (engOn) {
          engOn = false;
          crankT = 0;
          speed = Math.min(speed, speed);
          toast("⏻ Motor kapatıldı");
        } else startEngine();
      } catch (e) {}
    };
    setInterval(() => {
      try {
        const show = play && !foot && !G.dataset.s;
        b.style.display = show ? "block" : "none";
        if (!show) return;
        const r = cv.getBoundingClientRect(),
          sc = r.height;
        const on = engOn || crankT > 0;
        {
          const zd = document.querySelector(".zdr");
          if (zd && zd.style.left) {
            const g = G.getBoundingClientRect();
            b.style.left = Math.round(g.left + parseFloat(zd.style.left) + 37 - 22 + 14) + "px";
            b.style.top = Math.round(g.top + parseFloat(zd.style.top) - 48) + "px";
          } else {
            b.style.left = Math.round(r.left + r.width * 0.34 + sc * 0.13) + "px";
            b.style.top = Math.round(r.top + sc * 0.88 - 22) + "px";
          }
        }
      } catch (e) {}
    }, 200);
  }
  {
    const old = [...document.querySelectorAll("label.ck")].find((l) => l.textContent.includes("Grafik"));
    const mk = document.createElement("label");
    mk.className = "ck";
    mk.style.cssText = "display:flex;gap:8px;align-items:center;flex-wrap:wrap";
    mk.appendChild(document.createTextNode(" 🚗 Trafik: "));
    const sel = document.createElement("select");
    sel.style.cssText = 'font:700 12px AK,"Roboto Condensed",system-ui,sans-serif;background:#1f2327;color:#fff;border:2px solid #565d64;padding:4px 6px';
    [
      ["0", "Normal"],
      ["1", "Az"],
      ["2", "Boş yol"],
    ].forEach(([v, t]) => {
      const o = document.createElement("option");
      o.value = v;
      o.textContent = t;
      sel.appendChild(o);
    });
    sel.value = String(X2.traf || 0);
    mk.appendChild(sel);
    if (old && old.parentNode) old.parentNode.insertBefore(mk, old.nextSibling);
    sel.onchange = () => {
      X2.traf = +sel.value;
      sx2();
      toast("🚗 Trafik: " + sel.options[sel.selectedIndex].text);
    };
  }
  {
    const xo = x16Update;
    x16Update = function (dt) {
      xo(dt);
      if ((X2.traf === 2 || X2.free) && cars.length) cars = cars.filter((c) => c.chase || c.em || c.rb || c.tag || c.wreck);
    };
  }
  Object.assign(EX, { "🚗 Trafik: ": "🚗 Traffic: " });
  PR.unshift(["Boş yol", "Empty road"], ["⏻ Motor kapatıldı", "⏻ Engine off"]);
  TC.clear();

  /* v51: parça satışı, performans parçaları, diğer araçlardan düşen parçalar */
  let zPD = 30;
  {
    const xo = x16Update;
    x16Update = function (dt) {
      xo(dt);
      try {
        if (!play || foot || fy || G.dataset.s || X2.traf === 2 || X2.free) return;
        zPD -= dt;
        if (zPD > 0) return;
        zPD = 45 + Math.random() * 50;
        const c = cars.find((c) => !c.chase && !c.em && !c.rb && !c.wreck && c.z > pos + SL * 25 && c.z < pos + SL * 90);
        if (!c) return;
        const k = pick(Object.keys(PARTS)),
          z = c.z - SL * 3;
        deb.push({ k, z, i: Math.floor(z / SL), x: c.x });
        toast("🔩 Öndeki araçtan " + PARTS[k][0] + " düştü! Alıp satabilirsin");
      } catch (e) {}
    };
  }
  {
    const r0 = mkR;
    mkR = function () {
      r0();
      try {
        const p = $("#tg-mkp");
        if (!p) return;
        let h = "";
        const SELL = 45;
        if (bag.length) {
          h += '<div class="mks">💰 Parça sat (her biri ' + SELL + " ₺)</div>";
          bag.forEach((k, i) => {
            h += '<div class="rw"><span>' + PARTS[k][1] + " " + PARTS[k][0] + '</span><button data-zs="' + i + '">Sat +' + SELL + " ₺</button></div>";
          });
        }
        h += '<div class="mks">⚙ Performans parçaları</div>';
        [
          ["🌀 Turbo kiti (hız +%8)", 0],
          ["🛢 Büyük depo (+%15)", 1],
          ["🧪 Eko çip (−%7 yakıt)", 2],
        ].forEach(([n, k]) => {
          if (!own[vt]) return;
          const lv = lvl(vt, k);
          h +=
            '<div class="rw"><span>' +
            n +
            " · Sv " +
            lv +
            "/5</span>" +
            (lv >= 5
              ? "<button disabled>MAX</button>"
              : '<button data-zu="' + k + '"' + (money < upCost(vt, k) ? " disabled" : "") + ">" + upCost(vt, k) + " ₺</button>") +
            "</div>";
        });
        p.insertAdjacentHTML("beforeend", h);
        p.querySelectorAll("[data-zs]").forEach(
          (b) =>
            (b.onclick = (e) => {
              e.stopPropagation();
              const i = +b.dataset.zs;
              if (i < bag.length) {
                bag.splice(i, 1);
                money += SELL;
                toast("💰 Parça satıldı +" + SELL + " ₺");
                save();
                mkR();
              }
            }),
        );
        p.querySelectorAll("[data-zu]").forEach(
          (b) =>
            (b.onclick = (e) => {
              e.stopPropagation();
              const k = +b.dataset.zu,
                c = upCost(vt, k);
              if (!own[vt] || money < c || lvl(vt, k) >= 5) return;
              money -= c;
              own[vt].u[k]++;
              TANK = vtank(vt);
              toast("⚙ Parça takıldı: seviye " + lvl(vt, k));
              save();
              mkR();
            }),
        );
      } catch (e) {}
    };
  }
  PR.unshift(
    ["Parça sat", "Sell parts"],
    ["💰 Parça satıldı", "💰 Part sold"],
    ["⚙ Performans parçaları", "⚙ Performance parts"],
    ["🌀 Turbo kiti (hız +%8)", "🌀 Turbo kit (speed +8%)"],
    ["🛢 Büyük depo (+%15)", "🛢 Big tank (+15%)"],
    ["🧪 Eko çip (−%7 yakıt)", "🧪 Eco chip (−7% fuel)"],
    ["Öndeki araçtan ", "From the car ahead: "],
    [" düştü! Alıp satabilirsin", " fell off! Pick it up and sell it"],
  );
  TC.clear();

  /* v52: dokunmatik kaydırma, plaka varsayılanı, START/STOP düğmesi tasarımı, yatay kilit */
  {
    let el = null,
      y0 = 0,
      s0 = 0,
      ly = 0,
      lt = 0,
      vel = 0,
      raf = 0;
    const sc = (t) => (t && t.closest ? t.closest(".scrl") : null);
    document.addEventListener(
      "touchstart",
      (e) => {
        const q = sc(e.target);
        cancelAnimationFrame(raf);
        if (!q || e.touches.length !== 1) {
          el = null;
          return;
        }
        el = q;
        y0 = ly = e.touches[0].clientY;
        s0 = q.scrollTop;
        lt = performance.now();
        vel = 0;
      },
      { passive: true, capture: true },
    );
    document.addEventListener(
      "touchmove",
      (e) => {
        if (!el) return;
        const y = e.touches[0].clientY,
          now = performance.now();
        el.scrollTop = s0 - (y - y0);
        vel = (ly - y) / Math.max(1, now - lt);
        ly = y;
        lt = now;
        e.preventDefault();
      },
      { passive: false, capture: true },
    );
    const end = () => {
      if (!el) return;
      const q = el;
      el = null;
      let v = vel * 16;
      const f = () => {
        if (Math.abs(v) < 0.4) return;
        q.scrollTop += v;
        v *= 0.95;
        raf = requestAnimationFrame(f);
      };
      if (Math.abs(vel) > 0.15) raf = requestAnimationFrame(f);
    };
    document.addEventListener("touchend", end, { capture: true });
    document.addEventListener("touchcancel", end, { capture: true });
  }
  {
    const lk = () => {
      try {
        const o = screen.orientation;
        if (o && o.lock) o.lock("landscape").catch(() => {});
      } catch (e) {}
    };
    document.addEventListener("pointerdown", lk, { capture: true });
    document.addEventListener("fullscreenchange", lk);
    addEventListener("orientationchange", () => setTimeout(lk, 100));
    lk();
  }
  {
    const b = document.getElementById("zss");
    if (b) {
      b.style.cssText +=
        ";width:44px;height:44px;min-width:0;padding:0;border-radius:50%;font-size:9px;line-height:1.05;letter-spacing:0;background:radial-gradient(circle at 35% 30%,#3a3f4a,#12151b)!important;border:3px solid #c62828;box-shadow:0 0 0 2px #0a0c10,0 0 10px rgba(255,60,60,.55),inset 0 0 6px rgba(0,0,0,.8);text-shadow:0 0 5px currentColor";
      setInterval(() => {
        try {
          const on = engOn || crankT > 0;
          b.innerHTML = on ? "MOTOR<br>DUR" : "MOTOR<br>AÇ";
          b.style.color = on ? "#ff6b6b" : "#76ff7a";
          b.style.borderColor = on ? "#c62828" : "#2e9e3a";
          b.style.boxShadow = "0 0 0 2px #0a0c10,0 0 10px " + (on ? "rgba(255,60,60,.55)" : "rgba(70,255,100,.55)") + ",inset 0 0 6px rgba(0,0,0,.8)";
        } catch (e) {}
      }, 200);
    }
  }

  /* v53: özgür sürüş modu */
  {
    const go = $("#tg-go");
    if (go) {
      const b = document.createElement("button");
      b.className = go.className;
      b.id = "zfree";
      b.textContent = "🛣 Özgür sürüş modu";
      b.style.cssText = "background:linear-gradient(180deg,#2e7d32,#1b5e20);border-color:#76ff7a;touch-action:manipulation";
      go.parentNode.insertBefore(b, go.nextSibling);
      b.onclick = () => {
        X2.free = 1;
        sx2();
        go.click();
        setTimeout(() => toast("🛣 Özgür sürüş: yakıt, süre, ceza ve hasar yok. Keyfine bak!"), 400);
      };
      go.addEventListener(
        "click",
        () => {
          if (!b._f) {
            X2.free = 0;
            sx2();
          }
          b._f = 0;
        },
        true,
      );
      const o = b.onclick;
      b.onclick = () => {
        b._f = 1;
        o();
      };
    }
    const xo = x16Update;
    x16Update = function (dt) {
      xo(dt);
      try {
        if (!X2.free || !play) return;
        fuel = TANK;
        dmg = 0;
        lost = [];
        flat = false;
        bladder = 0;
        fatigue = 0;
        zTir = 0;
        soil = false;
        if (route) route.limit = 0;
        wantedT = 0;
        wl = 0;
        chaseAge = 0;
        if (cars.some((c) => c.chase || c.rb)) cars = cars.filter((c) => !c.chase && !c.rb);
        rbOn = false;
      } catch (e) {}
    };
  }
  Object.assign(EX, { "🛣 Özgür sürüş modu": "🛣 Free drive mode" });
  PR.unshift(["🛣 Özgür sürüş: yakıt, süre, ceza ve hasar yok. Keyfine bak!", "🛣 Free drive: no fuel, time limit, fines or damage. Enjoy!"]);
  TC.clear();

  /* v56: sürüş ve araç fiziği paketi (ilk 25 madde) */
  const ZQ = {
    gear: 1,
    cl: 0,
    cr: 0,
    crV: 0,
    ac: 0,
    belt: 1,
    hb: 0,
    temp: 0.25,
    eco: 100,
    ecoD: 0,
    wT: 30,
    wV: 0,
    ab: 0,
    dmgP: 0,
    bT: 0,
    tw: 0,
    msg: {},
    rpm: 0.3,
    sl: 0,
    wetN: 0,
    sT: 0,
  };
  for (const [k, v] of [
    ["man", 0],
    ["rwd", 0],
    ["wint", 0],
    ["abs", 1],
    ["ss", 1],
    ["gs", 1],
    ["tw", 0],
    ["pw", 0],
    ["chain", 0],
  ])
    if (X2[k] == null) X2[k] = v;
  const zWarn = (t) => {
    if (!/kemer/i.test(t)) toast(t);
  };
  const zOnce = (k, fn, gap) => {
    const n = tt;
    if (!ZQ.msg[k] || n - ZQ.msg[k] > (gap || 12)) {
      ZQ.msg[k] = n;
      fn();
    }
  };
  {
    const u0 = update;
    update = function (dt) {
      const s0 = speed,
        p0 = px,
        sg = Math.sign(st);
      u0(dt);
      try {
        if (!play || foot || G.dataset.s || fy) return;
        const vmax = Math.max(1, MS * vms()),
          kmh = (speed / MS) * 120,
          f = Math.min(1, speed / vmax),
          acc = speed > s0,
          brk = keys.dn,
          i0 = Math.floor(pos / SL);
        /* gaz hassasiyeti + yük */
        if (acc) {
          const k = (X2.gs || 1) * (cargo || TRL ? 0.82 : 1);
          speed = s0 + (speed - s0) * k;
        }
        /* direksiyon hassasiyeti */
        if (X2.ss && X2.ss !== 1) px = p0 + (px - p0) * X2.ss;
        /* vites ve devir */
        if (X2.man) {
          const cap = Z_cap();
          if (speed > cap) {
            speed = Math.max(cap, speed - MS * 0.5 * dt);
            ZQ.rpm = 1;
            zOnce("lim", () => zWarn("⚙ Devir sınırı! Vitesi büyüt (E)"), 6);
          } else ZQ.rpm = 0.25 + 0.7 * Math.min(1, speed / cap);
          if (ZQ.cl > 0) {
            ZQ.cl -= dt;
            speed = Math.min(speed, s0);
          }
          if (ZQ.gear >= 3 && acc && speed < (ZQ.gear - 1) * 0.22 * vmax * 0.45) {
            speed = s0 + (speed - s0) * 0.55;
            zOnce("lug", () => zWarn("⚙ Motor zorlanıyor, vitesi küçült (Q)"), 8);
          }
        } else {
          let g = Math.max(1, Math.min(5, ZQ.gear || 1));
          const up = g / 5 + 0.015,
            dn = (g - 1) / 5 - 0.05;
          if (f > up && g < 5 && speed > MS * 0.03) {
            g++;
            ZQ.cl = 0.12;
          } else if (f < dn && g > 1) g--;
          ZQ.gear = g;
          ZQ.rpm = 0.25 + 0.7 * Math.max(0, Math.min(1, (f - (g - 1) / 5) * 5));
          if (ZQ.cl > 0) {
            ZQ.cl -= dt;
            if (acc) speed = s0 + (speed - s0) * 0.35;
          }
        }
        /* motor freni: gazı bırakınca düşük viteste daha çok yavaşlar */
        if (!keys.up && !brk && !ZQ.cr && speed > 0 && engOn) {
          const eb = X2.man ? [0, 0.075, 0.055, 0.04, 0.03, 0.02][ZQ.gear] : 0.03;
          speed = Math.max(0, speed - MS * eb * dt * f);
        }
        /* manuel: gazı vitese göre ver, çok yüksek viteste durmada motor stop eder */
        if (X2.man && acc) {
          const kg = Math.max(0.7, 1.22 - ZQ.gear * 0.1);
          speed = Math.min(vmax, s0 + (speed - s0) * kg);
        }
        if (X2.man && engOn && ZQ.gear >= 4 && speed < (ZQ.gear - 1) * 0.22 * vmax * 0.25 && keys.up && ZQ.cl <= 0) {
          ZQ.stT = (ZQ.stT || 0) + dt;
          if (ZQ.stT > 1.2) {
            ZQ.stT = 0;
            engOn = false;
            crankT = 0;
            speed = 0;
            zWarn("⚙ Motor stop etti! 1. viteste al (Q) ve tekrar çalıştır");
          }
        } else ZQ.stT = 0;
        /* yüksek devirde fazla yakıt */
        if (ZQ.rpm > 0.6) fuel = Math.max(0, fuel - speed * dt * 0.000015 * vcons() * (ZQ.rpm - 0.6) * 0.5 * DIF.fu);
        /* yokuş */
        const sl = (Y(i0 + 4) - Y(i0)) / (4 * SL);
        ZQ.sl = sl;
        if (sl > 0.085 && acc) {
          speed = s0 + (speed - s0) * Math.max(0.45, 1 - (sl - 0.085) * 8);
          if (ZQ.gear >= 4) zOnce("hill", () => zWarn("⛰ Yokuşta motor zorlanıyor, vites küçült"), 14);
        }
        /* motor ısısı */
        {
          const tg = 0.22 + 0.55 * Math.min(1, kmh / 150) + (ZQ.ac ? 0.05 : 0) + (ZQ.rpm > 0.92 ? 0.18 : 0) + (sl > 0.085 ? 0.12 : 0) - (speed < MS * 0.02 ? 0.1 : 0);
          ZQ.temp += (tg - ZQ.temp) * dt * 0.07;
          ZQ.temp = Math.max(0.1, Math.min(1, ZQ.temp));
          if (ZQ.temp > 0.8) zOnce("hot", () => zWarn("🌡 Motor ısınıyor, yavaşla"), 15);
          if (ZQ.temp > 0.93) {
            speed = s0 + (speed - s0) * 0.2;
            zOnce("boil", () => zWarn("🌡 Motor kaynıyor! Dur, radyatöre su ekle"), 10);
          }
        }
        if (ZQ.ac) fuel = Math.max(0, fuel - speed * dt * 0.000015 * vcons() * 0.09 * DIF.fu);
        /* lastik, balata */
        X2.tw = Math.min(1, (X2.tw || 0) + ((speed * dt) / UPK) * 0.0003);
        if (brk && speed < s0) {
          X2.pw = Math.min(1, (X2.pw || 0) + dt * 0.0008 * Math.max(0.3, kmh / 100));
          if (X2.pw > 0.6) speed = s0 - (s0 - speed) * (1 - 0.55 * Math.min(1, (X2.pw - 0.6) / 0.4));
          if (X2.pw > 0.85) zOnce("pad", () => zWarn("🛑 Fren balatası bitti! Tamirciye git"), 25);
        }
        /* yol tutuş */
        {
          const win = X2.wint ? 0.35 : 1,
            chn = X2.chain ? 0.4 : 1,
            wetF = rn * (0.7 + 0.6 * (X2.tw || 0)) + sn * win * chn * 1.2,
            gr = Math.max(0.35, 1 - 0.35 * Math.min(1, wetF) - 0.25 * Math.max(0, (X2.tw || 0) - 0.5) * 2);
          ZQ.grip = gr;
          if (X2.chain && sn > 0) speed = Math.min(speed, vmax * 0.6);
          if (gr < 0.9 && Math.abs(st) > 0.25 && kmh > 50) {
            const sg2 = Math.sign(st),
              sl2 = (1 - gr) * (kmh / 120) * dt;
            px += sg2 * sl2 * (X2.rwd ? 1.4 : -0.9);
            if (X2.rwd) speed -= speed * sl2 * 0.15;
            zOnce("slip", () => zWarn("💧 Yol kaygan! Yavaşla" + (X2.rwd ? " (arkadan itiş savurur)" : "")), 9);
          }
          if (brk && speed < s0 && gr < 0.85 && !X2.abs && kmh > 60) {
            speed = s0 - (s0 - speed) * 0.55;
            shake = Math.max(shake, 0.3);
            zOnce("lock", () => zWarn("🛞 Lastikler kilitlendi (ABS kapalı)"), 8);
          }
        }
        /* el freni (drift) */
        if (ZQ.hb && kmh > 15) {
          speed = Math.max(0, speed - MS * 0.55 * dt);
          const d = Math.abs(st) > 0.1 ? sg || Math.sign(st) : ZQ.hbD || (ZQ.hbD = Math.random() < 0.5 ? -1 : 1);
          px += d * dt * (kmh / 120) * 0.75;
          shake = Math.max(shake, 0.25);
          zOnce(
            "hbs",
            () => {
              try {
                screech();
              } catch (e) {}
            },
            0.6,
          );
        } else ZQ.hbD = 0;
        /* hız sabitleyici */
        if (ZQ.cr) {
          if (brk || !engOn || fuel <= 0 || kmh < 25) ZQ.cr = 0;
          else if (!keys.up && speed < ZQ.crV) speed = Math.min(ZQ.crV, speed + MS * 0.18 * dt);
        }
        /* ekonomik sürüş */
        {
          const a = acc ? (speed - s0) / Math.max(dt, 0.001) / MS : 0;
          if (a > 0.26 || (brk && kmh > 90)) ZQ.eco = Math.max(0, ZQ.eco - dt * 16);
          else ZQ.eco = Math.min(100, ZQ.eco + dt * 2.5);
          ZQ.ecoD += (speed * dt) / UPK;
          if (ZQ.ecoD >= 25) {
            ZQ.ecoD = 0;
            if (ZQ.eco >= 85) {
              money += 20;
              toast("🌿 Ekonomik sürüş +20 ₺");
            }
          }
        }
        /* şerit takip */
        if (px < -0.1 && kmh > 45 && !sig && !hazard) {
          ZQ.lT = (ZQ.lT || 0) - dt;
          if (ZQ.lT <= 0) {
            ZQ.lT = 2.5;
            zOnce("lane", () => zWarn("⚠ Şerit ihlali: karşı şerittesin"), 6);
          }
        } else ZQ.lT = 0;
        /* kemer */
        if (!ZQ.belt && kmh > 20) {
          ZQ.bT -= dt;
          if (ZQ.bT <= 0) {
            ZQ.bT = 1.6;
            zOnce("belt", () => zWarn("🔒 Emniyet kemerini tak (B)"), 20);
          }
        }
        /* hava yastığı + kemersiz hasar */
        if (dmg - ZQ.dmgP > 10 && kmh > 25) {
          ZQ.ab = 1;
          if (!ZQ.belt) dmg = Math.min(100, dmg + 6);
          zOnce("ab", () => zWarn("💨 Hava yastığı açıldı" + (ZQ.belt ? "" : " (kemersiz: ek hasar)")), 4);
        }
        ZQ.dmgP = dmg;
        ZQ.ab = Math.max(0, ZQ.ab - dt * 1.1);
        /* yan rüzgâr */
        ZQ.wT -= dt;
        if (ZQ.wT <= 0) {
          if (kmh > 40 && Math.random() < 0.6) {
            ZQ.wV = Math.random() < 0.5 ? -1 : 1;
            ZQ.wD = 3;
            zWarn("🌬 Yan rüzgâr! Direksiyonu tut");
          }
          ZQ.wT = 100 + Math.random() * 90;
        }
        if (ZQ.wD > 0) {
          ZQ.wD -= dt;
          px += ZQ.wV * dt * 0.22 * Math.min(1.2, kmh / 110);
        }
        /* dorse geri park */
        if (TRL && rev) zOnce("park", () => zWarn("🅿 Dorsulu geri park: yavaş ve ince direksiyon"), 20);
      } catch (e) {}
    };
  }
  function Z_cap() {
    return Math.max(1, ZQ.gear) * 0.22 * MS * vms() * (ZQ.gear >= 5 ? 1.2 : 1);
  }
  const zShift = (d) => {
    if (!X2.man || !play || foot) return;
    const g = Math.max(1, Math.min(5, ZQ.gear + d));
    if (g !== ZQ.gear) {
      ZQ.gear = g;
      ZQ.cl = 0.28;
    }
  };
  {
    const r0 = render;
    render = function () {
      r0();
      try {
        if (ZQ.ab > 0 && play && !G.dataset.s) {
          const a = Math.min(1, ZQ.ab * 1.2);
          cx.save();
          cx.globalAlpha = a * 0.85;
          const g = cx.createRadialGradient(W / 2, H * 0.72, H * 0.05, W / 2, H * 0.72, H * 0.55);
          g.addColorStop(0, "#fff");
          g.addColorStop(1, "rgba(240,240,240,0)");
          cx.fillStyle = g;
          cx.fillRect(0, 0, W, H);
          cx.globalAlpha = a;
          cx.fillStyle = "#f4f4f4";
          cx.strokeStyle = "#555";
          cx.lineWidth = 3;
          cx.beginPath();
          cx.ellipse(W / 2, H * 0.78, W * 0.16, H * 0.2, 0, 0, 6.3);
          cx.fill();
          cx.stroke();
          cx.fillStyle = "#222";
          cx.font = "900 " + H * 0.07 + "px system-ui";
          cx.textAlign = "center";
          cx.fillText("AIRBAG", W / 2, H * 0.8);
          cx.restore();
        }
      } catch (e) {}
    };
  }
  /* ayar paneli + hızlı düğmeler */
  {
    const row = document.createElement("div");
    row.id = "zdx";
    row.style.cssText = 'position:fixed;z-index:41;display:none;gap:5px;align-items:center;font:700 10px AK,"Roboto Condensed",system-ui,sans-serif;color:#fff;text-shadow:1px 1px 0 #000';
    G.appendChild(row);
    const mkb = (t, ti, f, hold) => {
      const b = document.createElement("button");
      b.textContent = t;
      b.title = ti;
      b.style.cssText =
        'width:30px;height:30px;padding:0;min-width:0;border-radius:8px;font:900 11px AK,"Roboto Condensed",system-ui,sans-serif;color:#fff;background:rgba(21,24,27,.8);border:2px solid #565d64;touch-action:manipulation';
      if (hold) {
        b.addEventListener("pointerdown", (e) => {
          e.preventDefault();
          hold(1);
          b.style.background = "#c62828";
        });
        ["pointerup", "pointercancel", "pointerleave"].forEach((n) =>
          b.addEventListener(n, () => {
            hold(0);
            b.style.background = "rgba(21,24,27,.8)";
          }),
        );
      } else b.onclick = f;
      row.appendChild(b);
      return b;
    };
    const bC = mkb("CRZ", "Hız sabitleyici (C)", () => togC()),
      bA = mkb("❄", "Klima (N)", () => togA()),
      bB = mkb("🔒", "Emniyet kemeri (B)", () => togB()),
      bH = mkb("✋", "El freni (X, basılı tut)", null, (v) => {
        ZQ.hb = v;
      }),
      bU = mkb("+", "Vites büyüt (E)", () => zShift(1)),
      bD = mkb("−", "Vites küçült (Q)", () => zShift(-1));
    const info = document.createElement("span");
    info.style.cssText = "margin-left:4px;white-space:nowrap;background:rgba(0,0,0,.5);padding:2px 5px;border-radius:5px";
    row.appendChild(info);
    const togC = () => {
        if (!play || foot) return;
        if (ZQ.cr) {
          ZQ.cr = 0;
          zWarn("CRZ kapalı");
        } else if (speed > MS * 0.2 && engOn) {
          ZQ.cr = 1;
          ZQ.crV = speed;
          zWarn("CRZ " + Math.round((speed / MS) * 120) + " km/s");
        } else zWarn("CRZ için en az 25 km/s");
      },
      togA = () => {
        ZQ.ac = ZQ.ac ? 0 : 1;
        zWarn(ZQ.ac ? "❄ Klima açık (yakıt +%9)" : "❄ Klima kapalı");
      },
      togB = () => {
        ZQ.belt = ZQ.belt ? 0 : 1;
        ZQ.bT = 0;
        zWarn(ZQ.belt ? "🔒 Emniyet kemeri takıldı" : "🔓 Kemer çıkarıldı");
      };
    addEventListener("keydown", (e) => {
      if (!play || foot || G.dataset.s || /INPUT|SELECT|TEXTAREA/.test((e.target || {}).tagName || "")) return;
      if (e.code === "KeyC") togC();
      else if (e.code === "KeyN") togA();
      else if (e.code === "KeyB") togB();
      else if (e.code === "KeyX") ZQ.hb = 1;
      else if (e.code === "KeyE") zShift(1);
      else if (e.code === "KeyQ") zShift(-1);
    });
    addEventListener("keyup", (e) => {
      if (e.code === "KeyX") ZQ.hb = 0;
    });
    setInterval(() => {
      try {
        const show = play && !foot && !G.dataset.s;
        row.style.display = show ? "flex" : "none";
        if (!show) return;
        const r = cv.getBoundingClientRect();
        row.style.left = Math.round(r.left + r.width * 0.02) + "px";
        row.style.top = Math.round(r.top + r.height * 0.64) + "px";
        bC.style.background = ZQ.cr ? "#2e7d32" : "rgba(21,24,27,.8)";
        bA.style.background = ZQ.ac ? "#0288d1" : "rgba(21,24,27,.8)";
        bB.style.background = ZQ.belt ? "#2e7d32" : "#b71c1c";
        bU.style.display = bD.style.display = X2.man ? "block" : "none";
        if (ZQ.wu > tt) {
          info.textContent = T(ZQ.wt);
          info.style.background = "rgba(183,28,28,.85)";
          return;
        }
        info.style.background = "rgba(0,0,0,.5)";
        info.textContent =
          "G" + ZQ.gear + (X2.man ? "M" : "A") + " · " + Math.round(ZQ.rpm * 60) / 10 + "k · 🌡" + Math.round(40 + ZQ.temp * 70) + "° · ECO " + Math.round(ZQ.eco);
      } catch (e) {}
    }, 200);
    /* ayarlar */
    const lab = [...document.querySelectorAll("label")].find((l) => l.textContent.includes("Trafik:"));
    if (lab) {
      const box = document.createElement("div");
      box.style.cssText =
        "display:flex;flex-direction:column;gap:6px;margin:6px 0;padding:6px;border:2px solid #3a4aa0;border-radius:6px;background:rgba(10,20,60,.5);font-size:12px";
      box.innerHTML = "<b>🔧 Sürüş ayarları</b>";
      const sel = (t, k, opts) => {
        const l = document.createElement("label");
        l.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:8px";
        l.appendChild(document.createTextNode(t));
        const s = document.createElement("select");
        s.style.cssText = 'font:700 12px AK,"Roboto Condensed",system-ui,sans-serif;background:#1f2327;color:#fff;border:2px solid #565d64;padding:3px 5px';
        opts.forEach((o, i) => {
          const e = document.createElement("option");
          e.value = i;
          e.textContent = o;
          s.appendChild(e);
        });
        s.value = X2[k] | 0;
        s.onchange = () => {
          X2[k] = +s.value;
          sx2();
          if (k === "man") {
            ZQ.gear = 1;
          }
        };
        l.appendChild(s);
        box.appendChild(l);
      };
      const chk = (t, k) => {
        const l = document.createElement("label");
        l.style.cssText = "display:flex;align-items:center;gap:8px";
        const c = document.createElement("input");
        c.type = "checkbox";
        c.checked = !!X2[k];
        c.onchange = () => {
          X2[k] = c.checked ? 1 : 0;
          sx2();
        };
        l.appendChild(c);
        l.appendChild(document.createTextNode(t));
        box.appendChild(l);
      };
      const rng = (t, k) => {
        const l = document.createElement("label");
        l.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:8px";
        l.appendChild(document.createTextNode(t));
        const r = document.createElement("input");
        r.type = "range";
        r.min = 0.5;
        r.max = 1.5;
        r.step = 0.05;
        r.value = X2[k] || 1;
        r.oninput = () => {
          X2[k] = +r.value;
          sx2();
        };
        l.appendChild(r);
        box.appendChild(l);
      };
      sel("⚙ Vites", "man", ["Otomatik", "Manuel (Q/E)"]);
      sel("🛞 Çekiş", "rwd", ["Önden çekiş", "Arkadan itiş"]);
      sel("❄ Lastik", "wint", ["Yaz lastiği", "Kış lastiği"]);
      chk("🛑 ABS fren", "abs");
      chk("⛓ Kar zinciri (hız −%40)", "chain");
      rng("↔ Direksiyon hassasiyeti", "ss");
      rng("⬆ Gaz hassasiyeti", "gs");
      lab.parentNode.insertBefore(box, lab.nextSibling);
    }
  }
  /* tamirhane: lastik, balata, radyatör */
  {
    const r0 = mkR;
    mkR = function () {
      r0();
      try {
        const p = $("#tg-mkp");
        if (!p) return;
        const tw = X2.tw || 0,
          pw = X2.pw || 0,
          C1 = Math.round(80 + tw * 120),
          C2 = Math.round(60 + pw * 90);
        let h = '<div class="mks">🔩 Bakım</div>';
        h +=
          '<div class="rw"><span>🛞 Lastik dişi %' +
          Math.round((1 - tw) * 100) +
          '</span><button data-zm="t"' +
          (tw < 0.05 || money < C1 ? " disabled" : "") +
          ">Yenile " +
          C1 +
          " ₺</button></div>";
        h +=
          '<div class="rw"><span>🛑 Balata %' +
          Math.round((1 - pw) * 100) +
          '</span><button data-zm="p"' +
          (pw < 0.05 || money < C2 ? " disabled" : "") +
          ">Değiştir " +
          C2 +
          " ₺</button></div>";
        h +=
          '<div class="rw"><span>🌡 Motor ' +
          Math.round(40 + ZQ.temp * 70) +
          '°</span><button data-zm="r"' +
          (ZQ.temp < 0.45 || money < 25 ? " disabled" : "") +
          ">Su ekle 25 ₺</button></div>";
        p.insertAdjacentHTML("beforeend", h);
        p.querySelectorAll("[data-zm]").forEach(
          (b) =>
            (b.onclick = (e) => {
              e.stopPropagation();
              const k = b.dataset.zm;
              if (k === "t" && money >= C1) {
                money -= C1;
                X2.tw = 0;
              } else if (k === "p" && money >= C2) {
                money -= C2;
                X2.pw = 0;
              } else if (k === "r" && money >= 25) {
                money -= 25;
                ZQ.temp = 0.25;
              } else return;
              sx2();
              save();
              zWarn("🔩 Bakım tamamlandı");
              mkR();
            }),
        );
      } catch (e) {}
    };
  }
  /* menüdeki arabada okunaklı plaka (DOM) */
  {
    const d = document.createElement("div");
    d.id = "zmp";
    d.style.cssText =
      'position:fixed;z-index:2147483000;display:none;background:#f7f7f2;border:2px solid #222;border-radius:3px;color:#111;font:900 13px AK,"Roboto Condensed",system-ui,sans-serif;text-align:center;box-sizing:border-box;overflow:hidden;white-space:nowrap;pointer-events:none;box-shadow:0 1px 4px rgba(0,0,0,.6);padding-left:9px';
    const st0 = document.createElement("i");
    st0.style.cssText = "position:absolute;left:0;top:0;bottom:0;width:8px;background:#1565c0";
    d.appendChild(st0);
    const tx = document.createElement("span");
    d.appendChild(tx);
    document.body.appendChild(d);
    setInterval(() => {
      try {
        const c = document.getElementById("pxc"),
          q = window.__pl,
          mm = $("#tg-mm");
        d.style.display = "none";
        return;
        if (!c || !q || !mm || G.dataset.s !== "main") {
          d.style.display = "none";
          return;
        }
        const r = c.getBoundingClientRect(),
          k = r.width / c.width,
          w = 20 * k,
          h = 7 * k;
        d.style.display = "block";
        d.style.left = Math.round(r.left + (q.x - 10) * k) + "px";
        d.style.top = Math.round(r.top + (q.y - 3.6) * k) + "px";
        d.style.width = Math.round(w) + "px";
        d.style.height = Math.round(h) + "px";
        d.style.lineHeight = Math.round(h) + "px";
        const t = String(X2.pl || "34 AK 001").slice(0, 10);
        tx.textContent = t;
        d.style.fontSize = Math.max(8, Math.min(h * 0.7, ((w - 14) / t.length) * 1.45)) + "px";
      } catch (e) {}
    }, 150);
  }

  /* v57: ekstralar paketi (istatistik, radar, eko bonus, sürpriz olaylar, şaka sohbeti, günlük bonus, bayram, fotoğraf modu) */
  {
    const ZX = (X2.zx = X2.zx || {}),
      S = (X2.st = X2.st || { km: 0, t: 0, mx: 0, rad: 0, fine: 0, days: 0, eco: 0 }),
      on = (k) => ZX[k] !== 0;
    let radD = 0,
      ecoD = 0,
      bad = 0,
      tot = 0,
      ls = 0,
      evT = 60 + Math.random() * 60,
      jkT = 45,
      gT = 0,
      greeted = 0;
    const free = () => !!X2.free,
      live = () => play && !foot && !fy && !G.dataset.s;
    const JK = [
        ["Otostopçu", "Abi şu radyoyu biraz aç, türkü lazım 🎶"],
        ["Tırcı Mehmet", "Abi dorse arkada, ben hâlâ önde 😅"],
        ["Çaycı Hasan", "Mola ver, taze demli var ☕"],
        ["Otostopçu", 'Navigasyon "yakınsın" diyor, 400 km kaldı 😂'],
        ["Tamirci Rıza", "Bu ses motordan değil, bagajdaki karpuz 🍉"],
        ["Teyze", "Evladım yavaş git, ekmek arası bekliyor 🥪"],
        ["Dolmuşçu", "Şoför bey, inecek var! 🚐"],
        ["Otostopçu", "Pazarlık yok, ben bedavaya bineyim 😎"],
        ["Polis", "Selametle, emniyet kemeri takılı mı? 🚓"],
        ["Çocuk", "Baba daha çok kaldı mı? 👶"],
        ["Kamyoncu", "Selam çaktım, görmedin mi? 🚛"],
        ["Benzinci", "Depo dolsun, cüzdan yansın ⛽"],
        ["Çoban", "Koyunlar geçiyor, korna basma 🐑"],
        ["Otostopçu", "Ben arka koltukta uyuyayım, ayık ol 😴"],
        ["Seyyar satıcı", "Simit, çay, misket limonu! 🥯"],
        ["Turist", "Is this Hatay? Wow, kebab! 🍢"],
        ["Yaşlı amca", "Eskiden bu yol toprak yoldu 👴"],
        ["Tırcı", "Dingil sesi var, aldırma 🔩"],
        ["Otostopçu", "Bagajda piknik tüpü var, merak etme 🔥"],
        ["Radyocu", "Şimdi sevilen bir parça geliyor 📻"],
        ["Gezgin", "Bu manzara resim gibi 🏞"],
        ["Lastikçi", "Basınç kontrolü bedava, bir uğra 🛞"],
        ["Köylü", "Traktör yolu kapattı, bekle 🚜"],
        ["Otostopçu", "Yol uzun, muhabbet bol 🗣"],
        ["Kasap", "Kıymalı pide kokusu geliyor, hissediyor musun? 🥩"],
      ],
      EV = [
        ["🐈 Yolun ortasından bir kedi geçti. Ona selam ver!", 0],
        ["🪙 Banliyöde yolda para buldun! +40 ₺", 40],
        ["🦅 Üstünden bir kartal geçti. Güzel manzara!", 0],
        ["🎁 Bir sürücü sana poşet uzattı: +60 ₺", 60],
        ["🌈 Gökkuşağı çıktı. Moral +100!", 0],
        ["🍉 Yol kenarı karpuzcu: tazecik ikramı +25 ₺", 25],
        ['🛰 Navigasyon güncellendi: "Düz git."', 0],
        ["🐦 Bir kuş sürüsü camın önünden uçtu", 0],
      ];
    const HD = {
      "1-1": "🎆 Yeni yılın kutlu olsun!",
      "23-4": "🇹🇷 23 Nisan Ulusal Egemenlik ve Çocuk Bayramı kutlu olsun!",
      "1-5": "🛠 1 Mayıs: Emekçilerin günü kutlu olsun!",
      "19-5": "🇹🇷 19 Mayıs Atatürk'ü Anma, Gençlik ve Spor Bayramı kutlu olsun!",
      "30-8": "🇹🇷 30 Ağustos Zafer Bayramı kutlu olsun!",
      "29-10": "🇹🇷 29 Ekim Cumhuriyet Bayramı kutlu olsun!",
      "10-11": "🕊 10 Kasım: Saygıyla anıyoruz",
      "31-12": "🎄 Yılbaşı gecesi, iyi yolculuklar!",
    };
    const save2 = () => {
      try {
        sx2();
      } catch (e) {}
    };
    /* günlük bonus + bayram */
    const greet = () => {
      try {
        const d = new Date(),
          key = d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
        if (ZX.d !== key) {
          const y = new Date(d.getTime() - 864e5),
            yk = y.getFullYear() + "-" + (y.getMonth() + 1) + "-" + y.getDate();
          ZX.s = ZX.d === yk ? Math.min(7, (ZX.s || 0) + 1) : 1;
          ZX.d = key;
          S.days++;
          const b = 50 * ZX.s;
          money += b;
          toast("📅 Günlük giriş bonusu +" + b + " ₺ (seri " + ZX.s + " gün)");
          save2();
          const h = HD[d.getDate() + "-" + (d.getMonth() + 1)];
          if (h)
            setTimeout(() => {
              try {
                toast(h + " +100 ₺");
                money += 100;
              } catch (e) {}
            }, 3500);
        }
      } catch (e) {}
    };
    {
      const u0 = update;
      update = function (dt) {
        const p0 = pos,
          v0 = speed;
        u0(dt);
        try {
          if (!greeted && live()) {
            greeted = 1;
            greet();
          }
          if (!live() || dt <= 0 || dt > 0.2) return;
          const d = (pos - p0) / UPK;
          if (d > 0 && d < 1) {
            S.km += d;
            radD += d;
            ecoD += d;
          }
          S.t += dt;
          const k = (speed / MS) * 120;
          if (k > S.mx) S.mx = k;
          tot++;
          if (Math.abs(speed - v0) > MS * 0.22 * dt) bad++;
          /* radar */
          if (on("rad") && !free() && radD >= 25) {
            radD = 0;
            const L = (route && route.limit) || 0;
            if (L > 0) {
              if (k > L + 12) {
                const f = Math.min(400, 100 + Math.round((k - L) * 4));
                money = Math.max(0, money - f);
                S.fine += f;
                S.rad++;
                toast("📸 Radar! " + Math.round(k) + " km/sa hız, ceza −" + f + " ₺");
              } else toast("📸 Radar temiz, hız sınırına uydun ✔");
            }
          }
          /* eko bonus */
          if (on("eco") && !free() && ecoD >= 10) {
            const sc = Math.round(100 * (1 - Math.min(1, (bad / Math.max(1, tot)) * 7)));
            S.eco = sc;
            if (sc >= 80) {
              money += 40;
              toast("🌿 Ekonomik sürüş " + sc + "/100 · +40 ₺");
            } else toast("🌿 Ekonomik sürüş puanı " + sc + "/100");
            ecoD = 0;
            bad = 0;
            tot = 0;
          }
          /* sürpriz olay & şaka sohbet */
          gT += dt;
          if (on("ev")) {
            evT -= dt;
            if (evT <= 0) {
              evT = 110 + Math.random() * 120;
              const e = EV[Math.floor(Math.random() * EV.length)];
              toast(e[0]);
              if (e[1] && !free()) money += e[1];
            }
          }
          if (on("jk")) {
            jkT -= dt;
            if (jkT <= 0) {
              jkT = 55 + Math.random() * 70;
              const j = JK[Math.floor(Math.random() * JK.length)];
              try {
                zmcSay(j[0], j[1], j[1], "#55ffff");
              } catch (e) {}
            }
          }
        } catch (e) {}
      };
    }
    setInterval(() => {
      try {
        if (play && live() && gT > 5 && Math.floor(gT) % 20 === 0) save2();
      } catch (e) {}
    }, 4000);
    /* istatistik paneli */
    {
      const mm = $("#tg-mm"),
        ML = mm && mm.querySelector(".ml");
      if (ML) {
        const b = document.createElement("button");
        b.textContent = "📊 İstatistikler";
        b.style.cssText =
          'display:inline-block;margin:6px 6px 0 0;padding:5px 9px;font:900 11px AK,"Roboto Condensed",system-ui,sans-serif;color:#fff;background:#1f2327;border:2px solid #565d64;touch-action:manipulation';
        b.onclick = () => {
          const o = document.createElement("div");
          o.style.cssText =
            'position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.82);display:flex;align-items:center;justify-content:center;font:700 13px AK,"Roboto Condensed",system-ui,sans-serif;color:#fff';
          const h = Math.floor(S.t / 3600),
            m = Math.floor(S.t / 60) % 60;
          o.innerHTML =
            '<div style="background:#15181b;border:3px solid #565d64;padding:14px 20px;max-width:90%;line-height:1.7;text-align:left"><b style="color:#ffd54f">📊 SÜRÜŞ İSTATİSTİKLERİ</b><br>🛣 Toplam yol: ' +
            S.km.toFixed(1) +
            " km<br>⏱ Direksiyon başında: " +
            h +
            " sa " +
            m +
            " dk<br>🏎 En yüksek hız: " +
            Math.round(S.mx) +
            " km/sa<br>📸 Radar cezası: " +
            S.rad +
            " kez (−" +
            S.fine +
            " ₺)<br>🌿 Son eko puanı: " +
            S.eco +
            "/100<br>📅 Oynanan gün: " +
            S.days +
            " · seri " +
            (ZX.s || 0) +
            '<br><br><button style="padding:6px 14px;font:900 12px monospace;background:#2e7d32;color:#fff;border:2px solid #fff">KAPAT</button></div>';
          o.onclick = () => o.remove();
          document.body.appendChild(o);
        };
        ML.appendChild(b);
      }
    }
    /* ayarlar kutusu */
    {
      const gl = [...document.querySelectorAll("label.ck")].find((l) => l.textContent.includes("Grafik")),
        P = gl && gl.parentNode;
      if (P) {
        const bx2 = document.createElement("div");
        bx2.style.cssText = "margin:8px 0;padding:8px;border:2px solid #565d64;background:rgba(20,30,90,.55)";
        bx2.innerHTML = "<b>🎛 Ekstralar</b>";
        [
          ["rad", "📸 Radar kontrolü (her 25 km)"],
          ["eco", "🌿 Ekonomik sürüş bonusu"],
          ["ev", "🎁 Sürpriz yol olayları"],
          ["jk", "💬 Şaka sohbetleri"],
        ].forEach(([k, t]) => {
          const l = document.createElement("label");
          l.style.cssText = "display:flex;gap:8px;align-items:center;margin:4px 0";
          const c = document.createElement("input");
          c.type = "checkbox";
          c.checked = on(k);
          c.onchange = () => {
            ZX[k] = c.checked ? 1 : 0;
            save2();
          };
          l.appendChild(c);
          l.appendChild(document.createTextNode(t));
          bx2.appendChild(l);
        });
        P.appendChild(bx2);
      }
    }
    /* fotoğraf modu */
    {
      const st = document.createElement("style");
      st.textContent = "body.zph #tg-g>*:not(#tg-c):not(#zphx){display:none!important}body.zph .zdr,body.zph #zss,body.zph #zdx,body.zph #zmc{display:none!important}";
      document.head.appendChild(st);
      const x = document.createElement("button");
      x.id = "zphx";
      x.textContent = "📷";
      x.style.cssText =
        "position:fixed;right:4px;top:42%;z-index:41;width:30px;height:30px;border-radius:50%;border:2px solid rgba(255,255,255,.6);background:rgba(0,0,0,.45);color:#fff;font-size:14px;padding:0;display:none;touch-action:manipulation";
      document.body.appendChild(x);
      const tg = () => {
        const v = document.body.classList.toggle("zph");
        if (v) toast("📷 Fotoğraf modu: kapatmak için sağdaki 📷");
      };
      x.onclick = tg;
      addEventListener("keydown", (e) => {
        if (e.code === "KeyP" && live()) tg();
      });
      setInterval(() => {
        try {
          x.style.display = live() || document.body.classList.contains("zph") ? "block" : "none";
          if (!live() && document.body.classList.contains("zph") && G.dataset.s) document.body.classList.remove("zph");
        } catch (e) {}
      }, 400);
    }
  }

  /* v59: menü düzeni toparlama */
  {
    const ML = document.querySelector("#mm .ml");
    if (ML) {
      const bar = document.createElement("div");
      bar.id = "zbar";
      bar.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;width:min(330px,100%);align-items:stretch";
      const st = ML.querySelector("#tg-mst");
      if (st) {
        st.style.display = "block";
        st.style.width = "fit-content";
        st.style.maxWidth = "100%";
        st.style.marginBottom = "2px";
      }
      const kids = [...ML.children].filter((e) => e.tagName === "BUTTON" || e.id === "zad");
      kids.forEach((e) => {
        e.style.margin = "0";
        if (e.tagName === "BUTTON") {
          e.style.display = "inline-flex";
          e.style.alignItems = "center";
          e.style.padding = "4px 7px";
          e.style.fontSize = "10px";
        }
        bar.appendChild(e);
      });
      const ad = bar.querySelector("#zad");
      if (ad) {
        ad.style.maxWidth = "100%";
        ad.style.flex = "1 1 100%";
        ad.style.padding = "3px 8px 3px 3px";
      }
      ML.appendChild(bar);
    }
  }

  {
    const st = document.createElement("style");
    st.textContent = ':is(#g,#tg-g)[data-s]:not([data-s=""]) :is(#bx,#tg-bx,#srb,#clb,#zss,.zdr,#zdx){display:none!important}';
    document.head.appendChild(st);
  }

  /* v62: polis kontrol noktası */
  {
    const free = () => !!X2.free,
      live = () => play && !foot && !fy && !G.dataset.s;
    let d = 0,
      nxt = 14 + Math.random() * 10,
      st = 0,
      wt = 0,
      ov = null,
      stopped = 0;
    const show = (t, c) => {
      try {
        if (!ov) {
          ov = document.createElement("div");
          ov.style.cssText =
            'position:fixed;left:50%;top:22%;transform:translateX(-50%);z-index:2147483000;padding:8px 16px;font:900 14px AK,"Roboto Condensed",system-ui,sans-serif;color:#fff;border:3px solid #fff;border-radius:8px;text-align:center;pointer-events:none;box-shadow:0 4px 14px rgba(0,0,0,.6);max-width:80%';
          document.body.appendChild(ov);
        }
        ov.style.background = c || "#0a6b41";
        ov.innerHTML = T(t);
        ov.style.display = "block";
        clearTimeout(ov._t);
        ov._t = setTimeout(() => {
          ov.style.display = "none";
        }, 4200);
      } catch (e) {}
    };
    const verdict = () => {
      const f = [];
      let c = 0;
      if (!stopped) {
        f.push("Dur ihtarına uymadın −200 ₺");
        c += 200;
      }
      if (!ZQ.belt) {
        f.push("Emniyet kemeri −150 ₺");
        c += 150;
      }
      if (dmg > 60) {
        f.push("Hasarlı araç −100 ₺");
        c += 100;
      }
      if (c) {
        money = Math.max(0, money - c);
        show("🚓 KONTROL: CEZA −" + c + " ₺<br><small>" + f.join(" · ") + "</small>", "#b71c1c");
      } else show("🚓 Kontrol temiz ✔<br><small>İyi yolculuklar</small>", "#2e7d32");
      st = 0;
      d = 0;
      nxt = 14 + Math.random() * 10;
      stopped = 0;
    };
    {
      const u0 = update;
      update = function (dt) {
        const p0 = pos;
        u0(dt);
        try {
          if (!live() || dt <= 0 || dt > 0.2 || free()) {
            if (!live() && st) {
              st = 0;
              d = 0;
            }
            return;
          }
          if (st === 0) {
            d += (pos - p0) / UPK;
            if (d >= nxt) {
              st = 1;
              wt = 8;
              stopped = 0;
              show("🚓 POLİS KONTROL NOKTASI<br><small>Yavaşla ve dur!</small>", "#0a6b41");
              try {
                zWarn("🚓 Polis kontrolü: dur!");
              } catch (e) {}
            }
          } else if (st === 1) {
            wt -= dt;
            if (speed < MS * 0.02) {
              stopped = 1;
              st = 2;
              wt = 2.2;
              show("🚓 Evrak kontrolü...", "#0a6b41");
            } else if (wt <= 0) verdict();
          } else if (st === 2) {
            wt -= dt;
            if (wt <= 0) verdict();
          }
        } catch (e) {}
      };
    }
  }

  /* v63: İngilizce çeviriler (yeni mesajlar) */
  PR.unshift(
    ...[
      ["YAKIT ÖDE", "PAY FOR FUEL"],
      ["YAKIT", "FUEL"],
      ["🔒 Emniyet kemerini tak (B)", "🔒 Fasten your seatbelt (B)"],
      ["🔒 Emniyet kemeri takıldı", "🔒 Seatbelt on"],
      ["🔓 Kemer çıkarıldı", "🔓 Seatbelt off"],
      ["Emniyet kemeri −", "Seatbelt −"],
      ["Dur ihtarına uymadın", "You ignored the stop order"],
      ["Hasarlı araç −", "Damaged vehicle −"],
      ["🚓 POLİS KONTROL NOKTASI", "🚓 POLICE CHECKPOINT"],
      ["Yavaşla ve dur!", "Slow down and stop!"],
      ["🚓 Evrak kontrolü...", "🚓 Checking papers..."],
      ["🚓 KONTROL: CEZA −", "🚓 CHECK: FINE −"],
      ["🚓 Kontrol temiz ✔", "🚓 Check clear ✔"],
      ["İyi yolculuklar", "Safe travels"],
      ["🚓 Polis kontrolü: dur!", "🚓 Police checkpoint: stop!"],
      ["⚙ Devir sınırı! Vitesi büyüt (E)", "⚙ Rev limit! Shift up (E)"],
      ["⚙ Motor zorlanıyor, vitesi küçült (Q)", "⚙ Engine struggling, shift down (Q)"],
      ["⛰ Yokuşta motor zorlanıyor, vites küçült", "⛰ Engine struggling uphill, shift down"],
      ["🌡 Motor ısınıyor, yavaşla", "🌡 Engine heating up, slow down"],
      ["🌡 Motor kaynıyor! Dur, radyatöre su ekle", "🌡 Engine boiling! Stop and add coolant"],
      ["🛑 Fren balatası bitti! Tamirciye git", "🛑 Brake pads worn out! See a mechanic"],
      [" (arkadan itiş savurur)", " (rear-wheel drive can swing out)"],
      ["💧 Yol kaygan! Yavaşla", "💧 Slippery road! Slow down"],
      ["🛞 Lastikler kilitlendi (ABS kapalı)", "🛞 Wheels locked (ABS off)"],
      ["⚠ Şerit ihlali: karşı şerittesin", "⚠ Lane violation: oncoming lane"],
      [" (kemersiz: ek hasar)", " (no seatbelt: extra damage)"],
      ["💨 Hava yastığı açıldı", "💨 Airbag deployed"],
      ["🌬 Yan rüzgâr! Direksiyonu tut", "🌬 Crosswind! Hold the wheel"],
      ["🅿 Dorsulu geri park: yavaş ve ince direksiyon", "🅿 Trailer reverse parking: slow, gentle steering"],
      ["⚙ Motor stop etti! 1. viteste al (Q) ve tekrar çalıştır", "⚙ Engine stalled! Shift to 1st (Q) and restart"],
      ["CRZ kapalı", "CRZ off"],
      ["CRZ için en az 25 km/s", "CRZ needs at least 25 km/h"],
      ["❄ Klima açık (yakıt +%9)", "❄ A/C on (fuel +9%)"],
      ["❄ Klima kapalı", "❄ A/C off"],
      ["🌿 Ekonomik sürüş puanı ", "🌿 Eco driving score "],
      ["🌿 Ekonomik sürüş ", "🌿 Eco driving "],
      ["📸 Radar temiz, hız sınırına uydun ✔", "📸 Speed camera clear ✔"],
      ["📸 Radar! ", "📸 Speed camera! "],
      [" km/sa hız, ceza −", " km/h, fine −"],
      ["📅 Günlük giriş bonusu +", "📅 Daily login bonus +"],
      [" ₺ (seri ", " ₺ (streak "],
      ["🐈 Yolun ortasından bir kedi geçti. Ona selam ver!", "🐈 A cat crossed the road. Say hi!"],
      ["🪙 Banliyöde yolda para buldun! +40 ₺", "🪙 You found money on the road! +40 ₺"],
      ["🦅 Üstünden bir kartal geçti. Güzel manzara!", "🦅 An eagle flew over. Nice view!"],
      ["🎁 Bir sürücü sana poşet uzattı: +60 ₺", "🎁 A driver handed you a bag: +60 ₺"],
      ["🌈 Gökkuşağı çıktı. Moral +100!", "🌈 A rainbow! Morale +100!"],
      ["🍉 Yol kenarı karpuzcu: tazecik ikramı +25 ₺", "🍉 Roadside melon seller treats you: +25 ₺"],
      ['🛰 Navigasyon güncellendi: "Düz git."', '🛰 Navigation updated: "Go straight."'],
      ["🐦 Bir kuş sürüsü camın önünden uçtu", "🐦 A flock of birds flew past"],
    ],
  );
  TC.clear();

  /* v64: günlük görevler, tamirci/çekici, uzak far + sis, köprü ücreti + tabelalar, yük sözleşmeleri, rekorlar, radyo spiker, kişiselleştirme, rozetler */
  {
    const Z4 = (X2.v64 = X2.v64 || {}),
      Lz = (a, b) => (LANG === "en" ? b : a),
      free = () => !!X2.free,
      live = () => play && !foot && !fy && !G.dataset.s;
    const dk = () => {
        const d = new Date();
        return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
      },
      ydk = () => {
        const d = new Date(Date.now() - 864e5);
        return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
      };
    const rnd = (s) => {
      let h = 1779033703 ^ s.length;
      for (let i = 0; i < s.length; i++) {
        h = Math.imul(h ^ s.charCodeAt(i), 3432918353);
        h = (h << 13) | (h >>> 19);
      }
      return () => {
        h = Math.imul(h ^ (h >>> 16), 2246822507);
        h = Math.imul(h ^ (h >>> 13), 3266489909);
        return ((h ^= h >>> 16) >>> 0) / 4294967296;
      };
    };
    const sx = () => {
      try {
        sx2();
      } catch (e) {}
    };
    let hbOn = false,
      fgT = 70 + Math.random() * 60,
      rcT = 20,
      rcLast = "",
      sess = 0,
      lastRk = "",
      arrK = "",
      recT = 0,
      cleanNow = 0,
      sg = null,
      ra = null;
    const sign = (h, c, ms) => {
      try {
        if (!sg) {
          sg = document.createElement("div");
          sg.style.cssText =
            'position:fixed;left:50%;top:17%;transform:translateX(-50%);z-index:2147482990;padding:7px 18px;font:900 13px AK,"Roboto Condensed",system-ui,sans-serif;color:#fff;border:3px solid #fff;border-radius:6px;text-align:center;pointer-events:none;box-shadow:0 4px 14px rgba(0,0,0,.6);max-width:84%;letter-spacing:.5px';
          document.body.appendChild(sg);
        }
        sg.style.background = c || "#0b6b3a";
        sg.innerHTML = h;
        sg.style.display = "block";
        clearTimeout(sg._t);
        sg._t = setTimeout(() => {
          sg.style.display = "none";
        }, ms || 3800);
      } catch (e) {}
    };
    const station = () => {
      const k0 = Math.floor(Math.floor(pos / SL) / STN);
      let t = (k0 * STN + ZS) * SL;
      if (t < pos + SL * 5) t = ((k0 + 1) * STN + ZS) * SL;
      return t;
    };
    /* ---------- günlük görevler ---------- */
    const QP = [
      ["km", (n) => Lz("Bugün " + n + " km sür", "Drive " + n + " km today"), [15, 25, 40], (n) => n * 14],
      ["night", (n) => Lz("Gece " + n + " km sür", "Drive " + n + " km at night"), [5, 10], (n) => n * 30],
      ["rain", (n) => Lz("Yağmurda ya da karda " + n + " km sür", "Drive " + n + " km in rain or snow"), [4, 8], (n) => n * 35],
      ["del", (n) => Lz(n + " şehre ulaş", n + (n > 1 ? " deliveries" : " delivery")), [1, 2], (n) => n * 700],
      ["clean", (n) => Lz("Kazasız ve cezasız " + n + " km sür", "Drive " + n + " km without crashes or fines"), [10, 20], (n) => n * 25],
      ["spd", (n) => Lz(n + " km/sa hıza ulaş", "Reach " + n + " km/h"), [110, 140, 160], (n) => n * 5],
    ];
    const qInit = () => {
      const k = dk();
      if (Z4.dq && Z4.dq.d === k) return;
      const R = rnd(k),
        idx = [0, 1, 2, 3, 4, 5];
      for (let i = 5; i > 0; i--) {
        const j = Math.floor(R() * (i + 1));
        [idx[i], idx[j]] = [idx[j], idx[i]];
      }
      Z4.dq = {
        d: k,
        c: { km: 0, night: 0, rain: 0, del: 0, clean: 0, spd: 0 },
        all: 0,
        q: idx.slice(0, 3).map((i) => {
          const g = QP[i][2][Math.floor(R() * QP[i][2].length)];
          return { i, g, r: QP[i][3](g), d: 0 };
        }),
      };
      sx();
    };
    const qBonus = () => 500 + 250 * Math.min(7, (Z4.qs || 0) + 1);
    const qCheck = () => {
      qInit();
      const q = Z4.dq;
      let n = 0;
      for (const e of q.q) {
        if (!e.d && q.c[QP[e.i][0]] >= e.g) {
          e.d = 1;
          money += e.r;
          toast("📅 " + Lz("Günlük görev tamam: ", "Daily quest done: ") + QP[e.i][1](e.g) + " +" + e.r + " ₺");
          sx();
        }
        if (e.d) n++;
      }
      if (n === 3 && !q.all) {
        q.all = 1;
        Z4.qs = Z4.ql === ydk() ? (Z4.qs || 0) + 1 : 1;
        Z4.ql = dk();
        Z4.qn = (Z4.qn || 0) + 1;
        const b = 500 + 250 * Math.min(7, Z4.qs);
        money += b;
        toast("🎁 " + Lz("Günlük görevlerin hepsi tamam! +", "All daily quests done! +") + b + " ₺ (" + Lz("seri ", "streak ") + Z4.qs + ")");
        sx();
      }
    };
    /* ---------- yük sözleşmeleri ---------- */
    const CT = [
      {
        id: "glass",
        n: () => Lz("🪟 Kırılgan cam", "🪟 Fragile glass"),
        d: () => Lz("Hasar artışı en fazla %8", "Damage increase at most 8%"),
        r: 2200,
        ok: (c) => c.dm <= 8,
      },
      {
        id: "fish",
        n: () => Lz("🐟 Taze balık", "🐟 Fresh fish"),
        d: () => Lz("Süre limitinin %75'inde teslim et", "Deliver within 75% of the time limit"),
        r: 2600,
        ok: (c) => c.el <= c.lim * 0.75,
      },
      {
        id: "haz",
        n: () => Lz("☣ Tehlikeli madde", "☣ Hazardous goods"),
        d: () => Lz("Tüm yolda 90 km/sa altında kal", "Stay under 90 km/h the whole way"),
        r: 3000,
        ok: (c) => c.mx <= 90,
      },
      {
        id: "vip",
        n: () => Lz("🤵 VIP yolcu", "🤵 VIP passenger"),
        d: () => Lz("Hasarsız ve 130 km/sa altında git", "No damage and stay under 130 km/h"),
        r: 3400,
        ok: (c) => c.dm <= 3 && c.mx <= 130,
      },
    ];
    /* ---------- rozetler ---------- */
    if (!window.__z4ac) {
      window.__z4ac = 1;
      const R = Z4;
      AC.push(
        { id: "b1", t: "🌙 Gece kuşu: gecede 20 km", f: () => (R.nk || 0) >= 20 },
        { id: "b2", t: "🌙 Gece kaplanı: gecede 100 km", f: () => (R.nk || 0) >= 100 },
        { id: "b3", t: "🌧 Islak asfalt: 15 km yağmur/kar", f: () => (R.rk || 0) >= 15 },
        { id: "b4", t: "🌧 Fırtına avcısı: 80 km yağmur/kar", f: () => (R.rk || 0) >= 80 },
        { id: "b5", t: "🌫 Sisin içinden geçtin", f: () => (R.fge || 0) >= 1 },
        { id: "b6", t: "🔧 Mobil tamirci çağır", f: () => (R.mc || 0) >= 1 },
        { id: "b7", t: "🚛 Çekici çağır", f: () => (R.tw || 0) >= 1 },
        { id: "b8", t: "📦 İlk yük sözleşmesi", f: () => (R.cd || 0) >= 1 },
        { id: "b9", t: "📦 5 yük sözleşmesi", f: () => (R.cd || 0) >= 5 },
        { id: "b10", t: "📅 Bir günün 3 görevini bitir", f: () => (R.qn || 0) >= 1 },
        { id: "b11", t: "📅 3 gün 3/3 görev", f: () => (R.qn || 0) >= 3 },
        { id: "b12", t: "📅 Üst üste 5 gün 3/3", f: () => (R.qs || 0) >= 5 },
        { id: "b13", t: "🌉 İlk köprü geçişi", f: () => (R.bt || 0) >= 1 },
        { id: "b14", t: "🌉 10 köprü geçişi", f: () => (R.bt || 0) >= 10 },
        { id: "b15", t: "🔆 Uzak farı kullan", f: () => (R.hbu || 0) >= 1 },
        { id: "b16", t: "🎨 Aracını boyat", f: () => (R.pt || 0) >= 1 },
        { id: "b17", t: "🧿 Aksesuar tak", f: () => !!(R.chOwn && R.chOwn.length) },
        { id: "b18", t: "💡 Kabin LED tak", f: () => !!(R.ledOwn && R.ledOwn.length) },
        { id: "b19", t: "🎙 10 radyo anonsu dinle", f: () => (R.rcn || 0) >= 10 },
        { id: "b20", t: "🏆 3 rekor kır", f: () => (R.rb || 0) >= 3 },
        { id: "b21", t: "🏙 10 şehre uğra", f: () => cities.size >= 10 },
        { id: "b22", t: "🏙 40 şehre uğra", f: () => cities.size >= 40 },
        { id: "b23", t: "🏙 81 ilin hepsi", f: () => cities.size >= 81 },
        { id: "b24", t: "🧼 25 km kazasız ve cezasız", f: () => ((R.rec && R.rec.clean) || 0) >= 25 },
        { id: "b25", t: "🚀 180 km/sa hıza ulaş", f: () => ((R.rec && R.rec.top) || 0) >= 180 },
        { id: "b26", t: "🛣 500 km yol", f: () => ST.km >= 500 },
        { id: "b27", t: "💰 50.000 ₺ biriktir", f: () => money >= 50000 },
      );
    }
    /* ---------- güncelleme sarmalayıcısı ---------- */
    {
      const u0 = update;
      update = function (dt) {
        const p0 = pos,
          d0 = dmg,
          n0 = ST.deliv,
          m0 = money,
          f0 = (ST.fines || 0) + ((X2.st && X2.st.rad) || 0),
          pre = { el: route.el, lim: route.limit };
        u0(dt);
        try {
          if (!live() || dt <= 0 || dt > 0.2) {
            return;
          }
          /* tamirci / çekici bekleme */
          if (Z4.busy > 0) {
            speed = 0;
            pos = p0;
            Z4.busy -= dt;
            if (Math.floor(Z4.busy * 2) !== Z4.bs) {
              Z4.bs = Math.floor(Z4.busy * 2);
            }
            if (Z4.busy <= 0) {
              Z4.busy = 0;
              if (Z4.bk === "m") {
                dmg = Math.min(dmg, 10);
                flat = false;
                Z4.mc = (Z4.mc || 0) + 1;
                toast("🔧 " + Lz("Mobil tamirci işi bitirdi: araç onarıldı", "The mobile mechanic finished: car repaired"));
                sign("🔧 " + Lz("Araç onarıldı", "Car repaired"), "#2e7d32", 2800);
              } else {
                let t = station();
                if (t >= route.start + route.len - SL * 8) t = route.start + route.len - SL * 8;
                pos = Math.max(pos, t);
                px = 1.5;
                speed = 0;
                for (let i = cars.length - 1; i >= 0; i--) if (Math.abs(cars[i].z - pos) < SL * 40) cars.splice(i, 1);
                for (let i = opp.length - 1; i >= 0; i--) if (Math.abs(opp[i].z - pos) < SL * 40) opp.splice(i, 1);
                dmg = Math.min(dmg, 15);
                flat = false;
                fuel = Math.max(fuel, TANK * 0.3);
                Z4.tw = (Z4.tw || 0) + 1;
                toast("🚛 " + Lz("Çekici seni dinlenme tesisine bıraktı", "The tow truck dropped you at a service area"));
                sign("🚛 " + Lz("Dinlenme tesisi", "Service area"), "#0b6b3a", 2800);
              }
              sx();
            } else if (Math.abs(Z4.busy - Math.round(Z4.busy)) < dt) {
              sign(
                (Z4.bk === "m"
                  ? "🔧 " + Lz("Mobil tamirci çalışıyor… ", "The mobile mechanic is working… ")
                  : "🚛 " + Lz("Çekici geliyor… ", "The tow truck is coming… ")) +
                  Math.ceil(Z4.busy) +
                  " s",
                "#0a6b41",
                1500,
              );
            }
            return;
          }
          if (free()) return;
          const kmh = (speed / MS) * 120,
            dkm = (pos - p0) / UPK,
            q = (qInit(), Z4.dq.c);
          if (dkm > 0 && dkm < 1) {
            q.km += dkm;
            sess += dkm;
            cleanNow += dkm;
            if (NF > 0.55) {
              q.night += dkm;
              Z4.nk = (Z4.nk || 0) + dkm;
            }
            if (rn > 0.25 || sn > 0.25) {
              q.rain += dkm;
              Z4.rk = (Z4.rk || 0) + dkm;
            }
          }
          if (dmg > d0 + 0.4 || (ST.fines || 0) + ((X2.st && X2.st.rad) || 0) > f0) cleanNow = 0;
          q.clean = Math.max(q.clean, cleanNow);
          if (kmh > q.spd) q.spd = kmh;
          const rec = (Z4.rec = Z4.rec || { top: 0, clean: 0, eco: 0, fast: 0, pay: 0, run: 0 });
          if (cleanNow > rec.clean) rec.clean = cleanNow;
          if (sess > rec.run) rec.run = sess;
          const eco = (X2.st && X2.st.eco) || 0;
          if (eco > rec.eco) rec.eco = eco;
          if (kmh > rec.top + 0.5) {
            const old = rec.top;
            rec.top = kmh;
            recT -= dt;
            if (old > 60 && kmh >= old + 5 && recT <= 0) {
              recT = 60;
              Z4.rb = (Z4.rb || 0) + 1;
              toast("🏆 " + Lz("Yeni rekor: en yüksek hız ", "New record: top speed ") + Math.round(kmh) + " km/h");
            }
          }
          /* teslimat: sözleşme ve rekorlar */
          if (ST.deliv > n0) {
            q.del++;
            const pay = Math.max(0, money - m0),
              ratio = pre.lim > 0 ? Math.round((100 * pre.el) / pre.lim) : 0;
            if (pay > rec.pay) {
              if (rec.pay > 0) {
                Z4.rb = (Z4.rb || 0) + 1;
                toast("🏆 " + Lz("Yeni rekor: en yüksek varış ödülü ", "New record: biggest delivery payout ") + pay + " ₺");
              }
              rec.pay = pay;
            }
            if (ratio > 0 && (!rec.fast || ratio < rec.fast)) {
              if (rec.fast) {
                Z4.rb = (Z4.rb || 0) + 1;
                toast("🏆 " + Lz("Yeni rekor: en hızlı varış %", "New record: fastest delivery ") + ratio + (LANG === "en" ? "% of the limit" : " limit"));
              }
              rec.fast = ratio;
            }
            const c = Z4.ct;
            if (c) {
              const d = CT.find((x) => x.id === c.id);
              if (d) {
                if (d.ok({ dm: c.dm, mx: c.mx, el: pre.el, lim: pre.lim })) {
                  money += d.r;
                  Z4.cd = (Z4.cd || 0) + 1;
                  toast("📦 " + Lz("Sözleşme tamam: ", "Contract complete: ") + d.n() + " +" + d.r + " ₺");
                  sign("📦 " + d.n() + " · +" + d.r + " ₺", "#2e7d32", 3500);
                } else {
                  toast("📦 " + Lz("Sözleşme şartı tutmadı: bonus yok", "Contract terms not met: no bonus"));
                  sign("📦 " + Lz("Sözleşme bozuldu", "Contract failed"), "#b71c1c", 3000);
                }
              }
              Z4.ct = null;
            }
            sx();
          }
          const c = Z4.ct;
          if (c) {
            c.mx = Math.max(c.mx, kmh);
            c.dm = Math.max(c.dm, dmg - c.dm0);
          }
          /* yoğun sis */
          fgT -= dt;
          if (fgT <= 0) {
            fgT = 100 + Math.random() * 120;
            if ((NF > 0.3 || Math.random() < 0.35) && ZRW.fg < 0.3 && rn < 0.4) {
              ZRW.fg = 0.9;
              ZRW.n = "Yoğun sis";
              ZRW.t = 50 + Math.random() * 30;
              Z4.fge = (Z4.fge || 0) + 1;
              toast("🌫 " + Lz("Yoğun sis: hızını düşür, farları yak!", "Dense fog: slow down and turn the headlights on!"));
            }
          }
          /* uzak far ve karşıdan gelen araçlar */
          if (hbOn && lightsOn && NF > 0.12) {
            Z4.hbu = (Z4.hbu || 0) + dt;
            for (const o of opp) {
              if (o.z <= pos) continue;
              const dz = o.z - pos;
              if (!o.zw && dz < SL * 45) {
                o.zw = 1;
                try {
                  zWarn("🔆 Karşıdan araç: uzak farı kıs!");
                } catch (e) {}
              }
              if (!o.zg && dz < SL * 22) {
                o.zg = 1;
                money = Math.max(0, money - 60);
                Z4.gl = (Z4.gl || 0) + 1;
                toast("🔆 " + Lz("Karşıdan gelen sürücüyü kör ettin −60 ₺ (uzak farı kıs)", "You blinded an oncoming driver −60 ₺ (dim your high beams)"));
              }
            }
          }
          /* köprü ücreti ve tabelalar */
          {
            const mi = Math.floor(pos / SL);
            const rr = route.from + " " + route.to, b0 = /İstanbul|Şile/.test(rr) ? (/Yalova|Bursa|İzmir|Balıkesir|Manisa/.test(rr) ? 3 : mi % 3) : /Çanakkale/.test(rr) && /Edirne|Tekirdağ|Kırklareli/.test(rr) ? 4 : /Bolu|Düzce/.test(rr) ? 6 : -1;
            if (b0 >= 0 && mod(mi, 1250) === 700 && Z4.lb !== mi && window.__rm !== "o") {
              Z4.lb = mi;
              const BR = [
                  "15 Temmuz Şehitler Köprüsü",
                  "Fatih Sultan Mehmet Köprüsü",
                  "Yavuz Sultan Selim Köprüsü",
                  "Osmangazi Köprüsü",
                  "Çanakkale 1915 Köprüsü",
                  "Avrasya Tüneli",
                  "Bolu Dağı Tüneli",
                  "Orhan Gazi Köprüsü",
                ],
                nm = BR[b0],
                fee = Math.min(money, 90 + Math.floor(hs(mi) * 170));
              money -= fee;
              ST.tolls = (ST.tolls || 0) + 1;
              Z4.bt = (Z4.bt || 0) + 1;
              sign("🌉 " + nm + "<br><small>HGS · −" + fee + " ₺</small>", "#0b6b3a", 4200);
              toast("🌉 " + nm + " HGS −" + fee + " ₺");
            }
          }
          {
            const rk = route.from + ">" + route.to;
            if (rk !== lastRk) {
              lastRk = rk;
              arrK = "";
              sign("🛣 " + route.from + " → " + route.to + "<br><small>" + Math.round(route.km) + " km</small>", "#0b6b3a", 3800);
            }
            if (arrK !== rk && pos - route.start >= route.len - UPK * 0.4) {
              arrK = rk;
              sign("🏙 " + route.to + "<br><small>" + Lz("Hoş geldiniz", "Welcome") + "</small>", "#0b6b3a", 3800);
            }
          }
          /* radyo spiker */
          if (Z4.rc > 0) {
            rcT -= dt;
            if (rcT <= 0) {
              rcT = 26 + Math.random() * 20;
              radioSay();
            }
          }
        } catch (e) {}
      };
    }
    /* ---------- radyo ---------- */
    const FACTS = [
      ["81 ilin plaka kodu 01 ile 81 arasındadır.", "Turkey's 81 provinces have plate codes from 01 to 81."],
      ["Ankara'nın plaka kodu 06, İzmir'inki 35, Bursa'nınki 16.", "Ankara's plate code is 06, İzmir's is 35 and Bursa's is 16."],
      ["Kapadokya Nevşehir sınırları içindedir.", "Cappadocia lies within Nevşehir province."],
      ["15 Temmuz Şehitler Köprüsü Asya ile Avrupa'yı birbirine bağlar.", "The 15 July Martyrs Bridge links Asia and Europe."],
      ["Çanakkale 1915 Köprüsü, orta açıklığıyla dünyanın en uzun asma köprüsü.", "The Çanakkale 1915 Bridge has the longest main span of any suspension bridge."],
      ["Türkiye'nin üç tarafı denizlerle çevrili.", "Turkey is surrounded by seas on three sides."],
      ["Uzun yolda iki saatte bir mola vermek sürücüyü canlı tutar.", "A break every two hours keeps drivers alert on long trips."],
      ["Yağmurlu havada takip mesafesini iki katına çıkar.", "In the rain, double your following distance."],
    ];
    const radioSay = () => {
      const c = Z4.rc,
        wb = rn > 0.25 || sn > 0.25,
        kn = Math.max(0, Math.round((station() - pos) / UPK)),
        hh = Math.floor(hr),
        mm = Math.floor((hr - hh) * 60),
        tm = String(hh).padStart(2, "0") + ":" + String(mm).padStart(2, "0");
      let tr = "",
        en = "";
      if (c === 1) {
        const o = [];
        if (wb) o.push(["Yağmur ya da kar yolu kaygan yapıyor, hızını düşür.", "Rain or snow is making the road slippery, slow down."]);
        if (fuel < TANK * 0.25)
          o.push(["Yakıtın azalıyor. Sıradaki dinlenme tesisi " + kn + " km ileride.", "You are low on fuel. The next service area is " + kn + " km ahead."]);
        if (ZRW.fg > 0.5) o.push(["Yoğun sis uyarısı: farlarını yak, takip mesafeni aç.", "Dense fog warning: use your headlights and keep your distance."]);
        o.push(["Sıradaki dinlenme tesisi " + kn + " km ileride.", "The next service area is " + kn + " km ahead."]);
        o.push([route.to + " yönünde trafik akıcı.", "Traffic is flowing towards " + route.to + "."]);
        o.push(["Radar ve polis kontrolleri olabilir, hız sınırına uy.", "Radar and police checks may be ahead, obey the speed limit."]);
        const r = o[Math.floor(Math.random() * o.length)];
        tr = r[0];
        en = r[1];
      } else if (c === 2) {
        const w = ZRW.n || "Hava açık",
          t = Math.round(10 + 8 * Math.sin(((hr - 9) / 24) * 6.283) - (sn > 0.3 ? 12 : 0));
        tr = "Saat " + tm + ". " + w + ", sıcaklık yaklaşık " + t + " derece. " + (NF > 0.5 ? "Gece sürüşü, farlarını yak." : "İyi yolculuklar.");
        en =
          "It is " +
          tm +
          ". " +
          (wb ? "Wet roads" : "Fair conditions") +
          ", around " +
          t +
          " degrees. " +
          (NF > 0.5 ? "Night driving, use your headlights." : "Have a safe trip.");
      } else {
        const f = FACTS[Math.floor(Math.random() * FACTS.length)];
        tr = f[0];
        en = f[1];
      }
      const txt = Lz(tr, en),
        nm = [Lz("Kapalı", "Off"), Lz("Trafik FM", "Traffic FM"), Lz("Hava FM", "Weather FM"), Lz("Sohbet FM", "Talk FM")][c];
      try {
        if (!ra) {
          ra = document.createElement("div");
          ra.style.cssText =
            'position:fixed;left:50%;top:27%;transform:translateX(-50%);z-index:2147482980;max-width:72%;padding:5px 12px;font:700 11px AK,"Roboto Condensed",system-ui,sans-serif;color:#fff;background:rgba(10,14,40,.78);border:2px solid #565d64;border-radius:6px;text-align:center;pointer-events:none;display:none';
          document.body.appendChild(ra);
        }
        ra.innerHTML = '<b style="color:#ffd54f">📻 ' + nm + "</b><br>" + txt;
        ra.style.display = "block";
        clearTimeout(ra._t);
        ra._t = setTimeout(() => {
          ra.style.display = "none";
        }, 7000);
      } catch (e) {}
      Z4.rcn = (Z4.rcn || 0) + 1;
      rcLast = txt;
      if (Z4.sp && !muted && window.speechSynthesis) {
        try {
          const u = new SpeechSynthesisUtterance(txt);
          u.lang = LANG === "en" ? "en-US" : "tr-TR";
          speechSynthesis.cancel();
          speechSynthesis.speak(u);
        } catch (e) {}
      }
    };
    /* ---------- düğmeler ---------- */
    const mkb = (id, top) => {
      const b = document.createElement("button");
      b.id = id;
      b.style.cssText =
        "position:fixed;left:4px;top:" +
        top +
        '%;z-index:41;padding:4px 7px;font:900 10px AK,"Roboto Condensed",system-ui,sans-serif;color:#fff;background:rgba(20,30,90,.72);border:2px solid rgba(107,131,240,.9);border-radius:6px;display:none;touch-action:manipulation';
      document.body.appendChild(b);
      return b;
    };
    const bh = mkb("zhb", 30),
      br = mkb("zrc", 38);
    const toggHb = () => {
      if (!lightsOn) {
        toast("💡 " + Lz("Önce farları aç (L)", "Turn the headlights on first (L)"));
        return;
      }
      hbOn = !hbOn;
      toast(hbOn ? "🔆 " + Lz("Uzak far açık", "High beams on") : "💡 " + Lz("Uzak far kapalı", "High beams off"));
    };
    const nextRc = () => {
      Z4.rc = ((Z4.rc || 0) + 1) % 4;
      rcT = 2;
      sx();
      if (!Z4.rc && ra) ra.style.display = "none";
    };
    bh.onclick = toggHb;
    br.onclick = nextRc;
    addEventListener("keydown", (e) => {
      if (!live()) return;
      if (e.code === "KeyK") toggHb();
      else if (e.code === "KeyN") nextRc();
    });
    const rs = document.createElement("div");
    rs.id = "zrs";
    rs.style.cssText = "position:fixed;left:50%;bottom:40%;transform:translateX(-50%);z-index:46;display:none;gap:8px;flex-direction:row";
    const bstyle =
      'padding:7px 10px;font:900 11px AK,"Roboto Condensed",system-ui,sans-serif;color:#fff;background:#1f2327;border:2px solid #565d64;border-radius:6px;touch-action:manipulation';
    rs.innerHTML = '<button id="zrs1" style="' + bstyle + '"></button><button id="zrs2" style="' + bstyle + '"></button>';
    document.body.appendChild(rs);
    const mCost = () => Math.round(50 + dmg * 5 + (flat ? 150 : 0)),
      tCost = () => 300 + Math.round(dmg * 3);
    $("#zrs1").onclick = () => {
      const c = mCost();
      if (money < c) {
        toast(Lz("Para yetersiz", "Not enough money"));
        return;
      }
      money -= c;
      Z4.busy = 5;
      Z4.bk = "m";
      sx();
    };
    $("#zrs2").onclick = () => {
      money = Math.max(0, money - tCost());
      Z4.busy = 4;
      Z4.bk = "t";
      sx();
    };
    setInterval(() => {
      try {
        const lv = live();
        bh.style.display = lv && NF > 0.2 ? "block" : "none";
        br.style.display = lv ? "block" : "none";
        bh.textContent = (hbOn ? "🔆 " : "💡 ") + Lz("Uzak far (K)", "High beam (K)");
        br.textContent = "📻 " + [Lz("Radyo (N)", "Radio (N)"), Lz("Trafik FM", "Traffic FM"), Lz("Hava FM", "Weather FM"), Lz("Sohbet FM", "Talk FM")][Z4.rc || 0];
        const sh = lv && !Z4.busy && speed < MS * 0.03 && (dmg >= 35 || flat) && !free();
        rs.style.display = sh ? "flex" : "none";
        if (sh) {
          $("#zrs1").textContent = "🔧 " + Lz("Mobil tamirci", "Mobile mechanic") + " −" + mCost() + " ₺";
          $("#zrs2").textContent = "🚛 " + Lz("Çekici", "Tow truck") + " −" + tCost() + " ₺";
        }
        if (lv && hbOn && (!lightsOn || NF < 0.12)) hbOn = false;
        qCheck();
        if (lv) sx();
      } catch (e) {}
    }, 1000);
    /* ---------- görsel katman: uzak far, kabin LED, aksesuar ---------- */
    const LEDC = ["#ff2d55", "#00e5ff", "#76ff03", "#ffea00", "#d500f9"],
      CHM = ["🧿", "🎲", "🇹🇷", "🌲", "📿", "⭐"],
      PAINT = ["#e53935", "#1e88e5", "#43a047", "#fdd835", "#8e24aa", "#fb8c00", "#eceff1", "#212121"];
    {
      const r0 = render;
      render = function () {
        r0();
        try {
          if (!live()) return;
          if (hbOn && lightsOn && NF > 0.12) {
            cx.save();
            cx.globalCompositeOperation = "lighter";
            const g = cx.createRadialGradient(W / 2, H * 0.64, 4, W / 2, H * 0.5, H * 0.62);
            g.addColorStop(0, "rgba(255,255,215," + (0.14 + 0.18 * NF) + ")");
            g.addColorStop(1, "rgba(255,255,215,0)");
            cx.fillStyle = g;
            cx.fillRect(0, H * 0.18, W, H * 0.62);
            cx.restore();
          }
          if (Z4.led) {
            const g = cx.createLinearGradient(0, H, 0, H * 0.78);
            g.addColorStop(0, Z4.led + "88");
            g.addColorStop(1, Z4.led + "00");
            cx.save();
            cx.globalCompositeOperation = "lighter";
            cx.globalAlpha = 0.4 + 0.5 * NF;
            cx.fillStyle = g;
            cx.fillRect(0, H * 0.78, W, H * 0.22);
            cx.restore();
          }
          if (Z4.ch && camMode === 1) {
            const sw = Math.sin(tt * 1.8) * H * 0.006 + sR * H * 0.03;
            cx.save();
            cx.strokeStyle = "rgba(230,230,230,.8)";
            cx.lineWidth = Math.max(1, H * 0.004);
            cx.beginPath();
            cx.moveTo(W / 2, H * 0.15);
            cx.lineTo(W / 2 + sw * 3, H * 0.24);
            cx.stroke();
            cx.font = Math.round(H * 0.07) + "px system-ui,sans-serif";
            cx.textAlign = "center";
            cx.textBaseline = "top";
            cx.fillText(Z4.ch, W / 2 + sw * 3, H * 0.24);
            cx.restore();
          }
        } catch (e) {}
      };
    }
    /* ---------- menü panelleri ---------- */
    const qHtml = () => {
      qInit();
      const q = Z4.dq;
      let h = '<div style="margin-top:8px"><b>' + Lz("📅 Günlük görevler", "📅 Daily quests") + "</b></div>";
      q.q.forEach((e) => {
        h +=
          '<div class="rw"><span>' +
          (e.d ? "✅ " : "⬜ ") +
          QP[e.i][1](e.g) +
          "</span><span>" +
          Math.min(e.g, Math.floor(q.c[QP[e.i][0]])) +
          "/" +
          e.g +
          " · +" +
          e.r +
          " ₺</span></div>";
      });
      h +=
        '<div class="rw"><span>' +
        (q.all ? "✅ " : "🎁 ") +
        Lz("3/3 bonusu", "3 of 3 bonus") +
        "</span><span>+" +
        qBonus() +
        " ₺ · " +
        Lz("seri ", "streak ") +
        (Z4.qs || 0) +
        "</span></div>";
      return h;
    };
    const cHtml = () => {
      let h =
        '<div style="margin-top:8px"><b>' +
        Lz("📦 Yük sözleşmeleri", "📦 Cargo contracts") +
        '</b></div><div style="font-size:10px;opacity:.85">' +
        Lz("Bir sözleşme seç, mevcut rotanın teslimatında şartı tutarsan bonus kazan.", "Pick a contract: meet its terms on the current delivery to earn the bonus.") +
        "</div>";
      CT.forEach((d) => {
        const on = Z4.ct && Z4.ct.id === d.id;
        h +=
          '<div class="rw"><span>' +
          d.n() +
          "<br><small>" +
          d.d() +
          "</small></span>" +
          (on
            ? "<span>✅ " + Lz("Aktif", "Active") + "</span>"
            : '<button data-z="ct" data-i="' + d.id + '"' + (Z4.ct ? " disabled" : "") + ">+" + d.r + " ₺ · " + Lz("Kabul", "Accept") + "</button>") +
          "</div>";
      });
      return h;
    };
    const rHtml = () => {
      const r = Z4.rec || {},
        row = (a, b) => '<div class="rw"><span>' + a + "</span><span>" + b + "</span></div>";
      return (
        '<div style="margin-top:8px"><b>' +
        Lz("🏆 Rekorlar", "🏆 Records") +
        "</b></div>" +
        row(Lz("En yüksek hız", "Top speed"), Math.round(r.top || 0) + " km/h") +
        row(Lz("En uzun kazasız/cezasız yol", "Longest crash- and fine-free run"), (r.clean || 0).toFixed(1) + " km") +
        row(Lz("En iyi eko puanı", "Best eco score"), Math.round(r.eco || 0) + "/100") +
        row(Lz("En hızlı varış", "Fastest delivery"), r.fast ? r.fast + "% " + Lz("limit", "of limit") : "-") +
        row(Lz("En yüksek ödeme", "Biggest payout"), (r.pay || 0) + " ₺") +
        row(Lz("Tek oturumda yol", "Longest session"), (r.run || 0).toFixed(1) + " km") +
        row(Lz("Tamamlanan sözleşme", "Contracts done"), Z4.cd || 0) +
        row(Lz("Çekici / tamirci", "Tow / mechanic"), (Z4.tw || 0) + " / " + (Z4.mc || 0)) +
        row(Lz("Köprü geçişi", "Bridge tolls"), Z4.bt || 0) +
        row(Lz("Rozetler", "Badges"), ach.filter((a) => /^b\d+$/.test(a)).length + "/27")
      );
    };
    const zHtml = () => {
      let h =
        '<div style="margin-top:10px"><b>' +
        Lz("🎨 Kişiselleştirme", "🎨 Customize") +
        '</b></div><div style="font-size:10px;opacity:.85">' +
        Lz(
          "Aksesuar 250 ₺ · Kabin LED 600 ₺ (bir kez öde, sonra serbestçe değiştir)",
          "Charm 250 ₺ · Cabin LED 600 ₺ (pay once, then switch freely)",
        ) +
        "<div hidden>";
      [].forEach((c) => {
        h +=
          '<button data-z="paint" data-i="' +
          c +
          '" style="width:24px;height:24px;margin:2px;background:' +
          c +
          ";border:2px solid " +
          (vcol === c ? "#fff" : "#555") +
          ';padding:0"></button>';
      });
      h += '</div><div style="margin:5px 0">' + Lz("Aksesuar: ", "Charm: ") + '<button data-z="charm" data-i="" style="margin:2px">—</button>';
      CHM.forEach((c) => {
        h += '<button data-z="charm" data-i="' + c + '" style="margin:2px;' + (Z4.ch === c ? "outline:2px solid #fff" : "") + '">' + c + "</button>";
      });
      h += '</div><div style="margin:5px 0">' + Lz("Kabin LED: ", "Cabin LED: ") + '<button data-z="led" data-i="" style="margin:2px">—</button>';
      LEDC.forEach((c) => {
        h +=
          '<button data-z="led" data-i="' +
          c +
          '" style="width:24px;height:24px;margin:2px;background:' +
          c +
          ";border:2px solid " +
          (Z4.led === c ? "#fff" : "#555") +
          ';padding:0"></button>';
      });
      return h + "</div>";
    };
    const act = (d) => {
      const t = d.z,
        i = d.i;
      if (t === "ct") {
        if (Z4.ct) return;
        Z4.ct = { id: i, mx: 0, dm: 0, dm0: dmg };
        toast("📦 " + Lz("Sözleşme kabul edildi", "Contract accepted"));
        sx();
      } else if (t === "paint") {
        if (i === vcol) return;
        if (money < 400) {
          toast(Lz("Para yetersiz", "Not enough money"));
          return;
        }
        money -= 400;
        vcol = i;
        if (own[vt]) own[vt].c = i;
        Z4.pt = (Z4.pt || 0) + 1;
        try {
          save();
        } catch (e) {}
        sx();
      } else if (t === "charm") {
        if (!i) {
          Z4.ch = "";
          sx();
          return;
        }
        Z4.chOwn = Z4.chOwn || [];
        if (!Z4.chOwn.includes(i)) {
          if (money < 250) {
            toast(Lz("Para yetersiz", "Not enough money"));
            return;
          }
          money -= 250;
          Z4.chOwn.push(i);
        }
        Z4.ch = i;
        sx();
      } else if (t === "led") {
        if (!i) {
          Z4.led = "";
          sx();
          return;
        }
        Z4.ledOwn = Z4.ledOwn || [];
        if (!Z4.ledOwn.includes(i)) {
          if (money < 600) {
            toast(Lz("Para yetersiz", "Not enough money"));
            return;
          }
          money -= 600;
          Z4.ledOwn.push(i);
        }
        Z4.led = i;
        sx();
      }
      gpRender();
    };
    {
      const g0 = gpRender;
      gpRender = function () {
        g0();
        try {
          const el = $("#tg-gp");
          if (!el) return;
          if (gpTab === "m") {
            const cb = [...el.querySelectorAll("b")].find((b) => /💼|Career|Meslek/.test(b.textContent)),
              pn = cb && cb.parentNode && cb.parentNode !== el ? cb.parentNode : null;
            if (pn) pn.insertAdjacentHTML("beforebegin", qHtml());
            else el.insertAdjacentHTML("beforeend", qHtml());
            el.insertAdjacentHTML("beforeend", rHtml());
          } else if (gpTab === "g") el.insertAdjacentHTML("beforeend", zHtml());
          el.querySelectorAll("[data-z]").forEach((b) => {
            b.onclick = () => act(b.dataset);
          });
        } catch (e) {}
      };
    }
    /* ---------- ayarlar: radyo spiker sesi ---------- */
    {
      const bx = [...document.querySelectorAll("div")].find((d) => d.firstChild && d.firstChild.tagName === "B" && /Ekstralar/.test(d.firstChild.textContent));
      if (bx) {
        const l = document.createElement("label");
        l.style.cssText = "display:flex;gap:8px;align-items:center;margin:4px 0";
        const c = document.createElement("input");
        c.type = "checkbox";
        c.checked = !!Z4.sp;
        c.onchange = () => {
          Z4.sp = c.checked ? 1 : 0;
          sx();
        };
        l.appendChild(c);
        const sp = document.createElement("span");
        sp.textContent = "🎙 Radyo spiker sesi (cihazın sesi, isteğe bağlı)";
        sp._o = sp.textContent;
        l.appendChild(sp);
        bx.appendChild(l);
      }
    }
    PR.unshift(
      ["🎙 Radyo spiker sesi (cihazın sesi, isteğe bağlı)", "🎙 Radio announcer voice (device voice, optional)"],
      ["🔆 Karşıdan araç: uzak farı kıs!", "🔆 Oncoming car: dim your high beams!"],
      ["Yoğun sis", "Dense fog"],
    );
  }

  /* v65: rota seçimi (otoyol/eski yol), mevsimler, nakliye şirketi, kaza görselleri, rozet ödülleri */
  {
    const V5 = (X2.v65 = X2.v65 || {}),
      Lz = (a, b) => (LANG === "en" ? b : a),
      free = () => !!X2.free,
      live = () => play && !foot && !fy && !G.dataset.s,
      sx = () => {
        try {
          sx2();
        } catch (e) {}
      };
    let sg = null,
      pend = false,
      pendT = 0,
      lastKey = "",
      sessMsg = 0,
      coMsg = 0,
      flatKm = 0,
      tr = 0;
    const sign = (h, c, ms) => {
      try {
        if (!sg) {
          sg = document.createElement("div");
          sg.style.cssText =
            'position:fixed;left:50%;top:17%;transform:translateX(-50%);z-index:2147482991;padding:7px 18px;font:900 13px AK,"Roboto Condensed",system-ui,sans-serif;color:#fff;border:3px solid #fff;border-radius:6px;text-align:center;pointer-events:none;box-shadow:0 4px 14px rgba(0,0,0,.6);max-width:84%';
          document.body.appendChild(sg);
        }
        sg.style.background = c || "#0b6b3a";
        sg.innerHTML = h;
        sg.style.display = "block";
        clearTimeout(sg._t);
        sg._t = setTimeout(() => {
          sg.style.display = "none";
        }, ms || 3800);
      } catch (e) {}
    };
    /* ---------- mevsimler ---------- */
    const season = () => {
      const s = V5.ss || "auto";
      if (s === "off") return "n";
      if (s === "w" || s === "s") return s;
      const m = new Date().getMonth();
      return m === 11 || m <= 1 ? "w" : m >= 5 && m <= 7 ? "s" : "n";
    };
    const W0 = { n: [28, 14, 12, 12, 8, 9, 9, 8], w: [12, 10, 8, 8, 4, 12, 38, 4], s: [44, 22, 5, 5, 4, 2, 0, 12] };
    const applyW = () => {
      const w = W0[season()];
      RWL.forEach((r, i) => {
        if (w[i] != null) r[4] = w[i];
      });
    };
    applyW();
    /* ---------- şirket ---------- */
    const HP = [6000, 9000, 13000, 18000, 24000],
      RATE = (l) => 350 + 130 * l,
      CAPH = 8,
      UPC = (l) => 4000 * l;
    const coPend = () => {
      const c = V5.co;
      if (!c) return 0;
      const h = Math.min(CAPH, Math.max(0, (Date.now() - c.t) / 36e5));
      return Math.floor(c.d.reduce((a, l) => a + RATE(l) * h, 0));
    };
    const coHtml = () => {
      const c = V5.co;
      let h = '<div style="margin-top:10px"><b>' + Lz("🏢 Nakliye şirketi", "🏢 Haulage company") + "</b></div>";
      if (!c)
        return (
          h +
          '<div class="rw"><span>' +
          Lz("Şirket kur: şoförler sen yokken de kazanır", "Found a company: drivers keep earning while you are away") +
          '</span><button data-y="found"' +
          (money < 20000 ? " disabled" : "") +
          ">20000 ₺</button></div>"
        );
      h +=
        '<div class="rw"><span>' +
        Lz("Kasada biriken", "In the safe") +
        " (" +
        Lz("en çok ", "max ") +
        CAPH +
        " " +
        Lz("saat", "h") +
        ')</span><button data-y="take"' +
        (coPend() < 1 ? " disabled" : "") +
        ">" +
        coPend() +
        " ₺ · " +
        Lz("Al", "Collect") +
        "</button></div>";
      c.d.forEach((l, i) => {
        h +=
          '<div class="rw"><span>🚚 ' +
          Lz("Şoför ", "Driver ") +
          (i + 1) +
          " · " +
          Lz("Sv ", "Lv ") +
          l +
          "/5 · " +
          RATE(l) +
          " ₺/" +
          Lz("sa", "h") +
          "</span>" +
          (l >= 5 ? "<button disabled>MAX</button>" : '<button data-y="up" data-i="' + i + '"' + (money < UPC(l) ? " disabled" : "") + ">" + UPC(l) + " ₺</button>") +
          "</div>";
      });
      if (c.d.length < 5)
        h +=
          '<div class="rw"><span>' +
          Lz("Yeni şoför tut", "Hire a driver") +
          '</span><button data-y="hire"' +
          (money < HP[c.d.length] ? " disabled" : "") +
          ">" +
          HP[c.d.length] +
          " ₺</button></div>";
      return h;
    };
    const coAct = (t, i) => {
      const c = V5.co;
      if (t === "found") {
        if (c || money < 20000) return;
        money -= 20000;
        V5.co = { t: Date.now(), d: [1] };
        toast("🏢 " + Lz("Şirket kuruldu, ilk şoför işe başladı", "Company founded, your first driver has started"));
      } else if (t === "take") {
        const p = coPend();
        if (!c || p < 1) return;
        money += p;
        c.t = Date.now();
        toast("🏢 " + Lz("Şirket kasasından +", "Company safe: +") + p + " ₺");
      } else if (t === "hire") {
        if (!c || c.d.length >= 5 || money < HP[c.d.length]) return;
        money -= HP[c.d.length];
        const p = coPend();
        if (p > 0) {
          money += p;
          c.t = Date.now();
        }
        c.d.push(1);
        toast("🚚 " + Lz("Yeni şoför işe alındı", "New driver hired"));
      } else if (t === "up") {
        const l = c && c.d[+i];
        if (!l || l >= 5 || money < UPC(l)) return;
        money -= UPC(l);
        const p = coPend();
        if (p > 0) {
          money += p;
          c.t = Date.now();
        }
        c.d[+i] = l + 1;
        toast("🚚 " + Lz("Şoför seviyesi arttı", "Driver level up"));
      }
      sx();
      try {
        save();
      } catch (e) {}
      gpRender();
    };
    /* ---------- rota seçimi paneli ---------- */
    const rp = document.createElement("div");
    rp.style.cssText =
      'position:fixed;left:50%;top:33%;transform:translateX(-50%);z-index:47;display:none;gap:8px;flex-direction:column;align-items:center;font:900 11px AK,"Roboto Condensed",system-ui,sans-serif;color:#fff;text-align:center';
    const bs =
      'padding:7px 11px;font:900 11px AK,"Roboto Condensed",system-ui,sans-serif;color:#fff;background:#1f2327;border:2px solid #565d64;border-radius:6px;touch-action:manipulation;max-width:230px';
    rp.innerHTML =
      '<div id="zrt" style="background:rgba(10,14,40,.82);padding:4px 10px;border-radius:6px"></div><div style="display:flex;gap:8px"><button id="zrh" style="' +
      bs +
      '"></button><button id="zro" style="' +
      bs +
      '"></button></div>';
    document.body.appendChild(rp);
    const choose = (m) => {
      pend = false;
      window.__rm = m;
      V5.rm = m;
      V5.rk = route.from + ">" + route.to;
      route.limit = Math.round(route.limit * (m === "o" ? 1.3 : 0.9));
      rp.style.display = "none";
      sx();
      sign(
        m === "o"
          ? "🌄 " +
              Lz("Eski yol", "Old road") +
              "<br><small>" +
              Lz("Ücretsiz · maks 100 km/sa · süre +%30 · ödül +%12", "Free · max 100 km/h · +30% time · +12% payout") +
              "</small>"
          : "🛣 " + Lz("Otoyol", "Highway") + "<br><small>" + Lz("Köprü ve tünel ücretli · süre −%10", "Bridge and tunnel tolls · −10% time") + "</small>",
        m === "o" ? "#6d4c41" : "#0a6b41",
        4200,
      );
    };
    $("#zrh").onclick = () => choose("h");
    $("#zro").onclick = () => choose("o");
    /* ---------- güncelleme sarmalayıcısı ---------- */
    {
      const u0 = update;
      update = function (dt) {
        const p0 = pos,
          n0 = ST.deliv,
          m0 = money;
        u0(dt);
        try {
          if (!live() || dt <= 0 || dt > 0.2 || free()) return;
          const key = route.from + ">" + route.to;
          if (key !== lastKey) {
            lastKey = key;
            if (V5.rk === key && V5.rm) {
              window.__rm = V5.rm;
            } else {
              window.__rm = "h";
              pend = true;
              pendT = 12;
            }
          }
          if (pend) {
            pendT -= dt;
            if (pendT <= 0) choose("h");
          }
          if (window.__rm === "o" && !pend) {
            const cap = (MS * 100) / 120;
            if (speed > cap) speed = cap;
          }
          if (ST.deliv > n0) {
            if (window.__rm === "o") {
              const pay = Math.max(0, money - m0),
                ex = Math.round(pay * 0.12);
              if (ex > 0) {
                money += ex;
                toast("🌄 " + Lz("Manzaralı yol bonusu +", "Scenic road bonus +") + ex + " ₺");
              }
            }
            pend = true;
            pendT = 12;
            window.__rm = "h";
          }
          const ssn = season(),
            dkm = (pos - p0) / UPK;
          if (!sessMsg) {
            sessMsg = 1;
            if (ssn === "w") toast("❄ " + Lz("Kış sezonu: yollar karlı olabilir, yavaş git", "Winter season: roads may be snowy, drive carefully"));
            else if (ssn === "s") toast("☀ " + Lz("Yaz sezonu: motor ısınır, lastik patlayabilir", "Summer season: the engine runs hot and tyres may burst"));
          }
          if (ssn === "s" && dkm > 0 && dkm < 1) {
            if (typeof ZQ !== "undefined" && ZQ.temp != null && speed > MS * 0.5) ZQ.temp = Math.min(1, ZQ.temp + dt * 0.003);
            flatKm += dkm;
            if (flatKm >= 1) {
              flatKm = 0;
              if (speed > MS * 0.7 && !flat && Math.random() < 0.012) {
                flat = true;
                flatDir = Math.random() < 0.5 ? -1 : 1;
                toast("🛞 " + Lz("Sıcakta lastik patladı! Tamire git", "A tyre burst in the heat! Find a repair shop"));
              }
            }
          }
          if (!coMsg && V5.co) {
            coMsg = 1;
            const p = coPend();
            if (p >= 500)
              setTimeout(() => {
                try {
                  toast("🏢 " + Lz("Şirket kasanda ", "Your company safe holds ") + p + " ₺ — " + Lz("Garaj sekmesinden al", "collect it in the Garage tab"));
                } catch (e) {}
              }, 2500);
          }
        } catch (e) {}
      };
    }
    /* ---------- görsel: çatlak cam ve duman ---------- */
    const CR = [];
    {
      let sd = 7;
      const r = () => (sd = (sd * 9301 + 49297) % 233280) / 233280;
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * 6.283 + r() * 0.5,
          pts = [];
        let x = 0,
          y = 0;
        for (let j = 0; j < 4; j++) {
          x += Math.cos(a + (r() - 0.5) * 0.6) * (0.05 + r() * 0.05);
          y += Math.sin(a + (r() - 0.5) * 0.6) * (0.05 + r() * 0.05);
          pts.push([x, y]);
        }
        CR.push(pts);
      }
    }
    {
      const r0 = render;
      render = function () {
        r0();
        try {
          if (!live() || camMode !== 1 || dmg < 40) return;
          const n = Math.min(9, Math.floor((dmg - 30) / 8)),
            cx0 = W * 0.64,
            cy0 = H * 0.27,
            sc = H;
          cx.save();
          cx.strokeStyle = "rgba(255,255,255,.55)";
          cx.lineWidth = Math.max(1, H * 0.003);
          for (let i = 0; i < n; i++) {
            cx.beginPath();
            cx.moveTo(cx0, cy0);
            for (const p of CR[i]) cx.lineTo(cx0 + p[0] * sc, cy0 + p[1] * sc);
            cx.stroke();
          }
          cx.fillStyle = "rgba(255,255,255,.08)";
          cx.beginPath();
          cx.arc(cx0, cy0, H * 0.02, 0, 6.283);
          cx.fill();
          if (dmg >= 65) {
            const a0 = Math.min(1, (dmg - 60) / 40);
            for (let i = 0; i < 6; i++) {
              const t = (tt * 0.55 + i / 6) % 1,
                yy = H * 0.74 - t * H * 0.24,
                xx = W / 2 + Math.sin(tt * 1.3 + i * 2) * W * 0.025 + (i - 2.5) * W * 0.018,
                rr = H * 0.025 + t * H * 0.055;
              cx.fillStyle = "rgba(150,150,150," + ((1 - t) * 0.3 * a0).toFixed(3) + ")";
              cx.beginPath();
              cx.arc(xx, yy, rr, 0, 6.283);
              cx.fill();
            }
          }
          cx.restore();
        } catch (e) {}
      };
    }
    /* ---------- menü: şirket ---------- */
    {
      const g0 = gpRender;
      gpRender = function () {
        g0();
        try {
          const el = $("#tg-gp");
          if (!el) return;
          if (gpTab === "g") {
            
            el.querySelectorAll("[data-y]").forEach((b) => {
              b.onclick = () => coAct(b.dataset.y, b.dataset.i);
            });
          }
        } catch (e) {}
      };
    }
    /* ---------- rozet ödülleri ---------- */
    {
      const c0 = chk;
      chk = function () {
        c0();
        try {
          const rw = (V5.rw = V5.rw || []),
            Z4 = (X2.v64 = X2.v64 || {}),
            CHM = ["🧿", "🎲", "🇹🇷", "🌲", "📿", "⭐"],
            LEDC = ["#ff2d55", "#00e5ff", "#76ff03", "#ffea00", "#d500f9"];
          let g = 0;
          for (const id of ach) {
            if (g >= 3) break;
            if (/^b\d+$/.test(id) && !rw.includes(id)) {
              rw.push(id);
              g++;
              const n = rw.length;
              money += 250;
              let ex = "";
              if (n % 3 === 1) {
                Z4.chOwn = Z4.chOwn || [];
                const c = CHM.find((x) => !Z4.chOwn.includes(x));
                if (c) {
                  Z4.chOwn.push(c);
                  ex = " + " + c;
                }
              } else if (n % 3 === 2) {
                Z4.ledOwn = Z4.ledOwn || [];
                const c = LEDC.find((x) => !Z4.ledOwn.includes(x));
                if (c) {
                  Z4.ledOwn.push(c);
                  ex = " + " + Lz("kabin LED", "cabin LED");
                }
              }
              toast("🎁 " + Lz("Rozet ödülü: +250 ₺", "Badge reward: +250 ₺") + ex);
              sx();
            }
          }
        } catch (e) {}
      };
    }
    /* ---------- ayarlar: mevsim ---------- */
    {
      const bx = [...document.querySelectorAll("div")].find((d) => d.firstChild && d.firstChild.tagName === "B" && /Ekstralar/.test(d.firstChild.textContent));
      if (bx) {
        const l = document.createElement("label");
        l.style.cssText = "display:flex;gap:8px;align-items:center;margin:4px 0";
        const s = document.createElement("select");
        s.style.cssText = 'font:700 11px AK,"Roboto Condensed",system-ui,sans-serif;max-width:150px';
        const lab = () => [
          ["auto", Lz("Mevsim: gerçek tarih", "Season: real date")],
          ["w", Lz("Mevsim: hep kış", "Season: always winter")],
          ["s", Lz("Mevsim: hep yaz", "Season: always summer")],
          ["off", Lz("Mevsim: kapalı", "Season: off")],
        ];
        const fill = () => {
          s.innerHTML = "";
          lab().forEach(([v, t]) => {
            const o = document.createElement("option");
            o.value = v;
            o.textContent = t;
            s.appendChild(o);
          });
          s.value = V5.ss || "auto";
        };
        fill();
        s.onchange = () => {
          V5.ss = s.value;
          applyW();
          ZRW.t = 0;
          sx();
        };
        l.appendChild(s);
        bx.appendChild(l);
        setInterval(() => {
          try {
            if (s.options[0].textContent !== lab()[0][1]) {
              const v = s.value;
              fill();
              s.value = v;
            }
          } catch (e) {}
        }, 1500);
      }
    }
    /* ---------- rota paneli göstergesi ---------- */
    setInterval(() => {
      try {
        const sh = live() && pend && !free();
        rp.style.display = sh ? "flex" : "none";
        if (sh) {
          $("#zrt").textContent =
            "🧭 " + route.from + " → " + route.to + " · " + Math.round(route.km) + " km · " + Lz("Yol seç", "Choose a road") + " (" + Math.max(0, Math.ceil(pendT)) + ")";
          $("#zrh").innerHTML = "🛣 " + Lz("Otoyol", "Highway") + "<br><small>" + Lz("ücretli · süre −%10", "tolls · −10% time") + "</small>";
          $("#zro").innerHTML = "🌄 " + Lz("Eski yol", "Old road") + "<br><small>" + Lz("ücretsiz · +%12 ödül · yavaş", "free · +12% payout · slow") + "</small>";
        }
      } catch (e) {}
    }, 500);
  }

  /* v66: şehir içi (hız, ışık, yaya geçidi), banka ve kasko, performans ayarı */
  {
    const V6 = (akV6 = X2.v66 = X2.v66 || {}),
      Lz = (a, b) => (LANG === "en" ? b : a),
      free = () => !!X2.free,
      live = () => play && !foot && !fy && !G.dataset.s,
      sx = () => {
        try {
          sx2();
        } catch (e) {}
      };
    let sg = null,
      zin = false,
      ev = null,
      gap = 0,
      spT = 0,
      fineT = 0,
      hud = null;
    const sign = (h, c, ms) => {
      try {
        if (!sg) {
          sg = document.createElement("div");
          sg.style.cssText =
            'position:fixed;left:50%;top:17%;transform:translateX(-50%);z-index:2147482992;padding:7px 18px;font:900 13px AK,"Roboto Condensed",system-ui,sans-serif;color:#fff;border:3px solid #fff;border-radius:6px;text-align:center;pointer-events:none;box-shadow:0 4px 14px rgba(0,0,0,.6);max-width:84%';
          document.body.appendChild(sg);
        }
        sg.style.background = c || "#0b6b3a";
        sg.innerHTML = h;
        sg.style.display = "block";
        clearTimeout(sg._t);
        sg._t = setTimeout(() => {
          sg.style.display = "none";
        }, ms || 3500);
      } catch (e) {}
    };
    const zone = () => {
      const a = pos - route.start,
        b = route.start + route.len - pos;
      return (window.__akCity = !!X2.free ? false : a < 44000 || b < 52000);
    };
    const hudShow = (t, c) => {
      try {
        if (!hud) {
          hud = document.createElement("div");
          hud.style.cssText =
            'position:fixed;left:50%;top:26%;transform:translateX(-50%);z-index:2147482985;padding:6px 14px;font:900 15px AK,"Roboto Condensed",system-ui,sans-serif;color:#fff;border:3px solid #fff;border-radius:8px;text-align:center;pointer-events:none;display:none';
          document.body.appendChild(hud);
        }
        if (!t) {
          if (hud.style.display !== "none") hud.style.display = "none";
          return;
        }
        if (hud._t !== t) {
          hud._t = t;
          hud.innerHTML = t;
        }
        if (hud._c !== c) {
          hud._c = c;
          hud.style.background = c;
        }
        if (hud.style.display !== "block") hud.style.display = "block";
      } catch (e) {}
    };
    const ok = () => {
      V6.cs = (V6.cs || 0) + 1;
      if (V6.cs % 3 === 0) {
        money += 120;
        toast("🏙 " + Lz("Şehir içi sürüş bonusu +120 ₺", "City driving bonus +120 ₺"));
      }
    };
    if (!window.__z6ac) {
      window.__z6ac = 1;
      AC.push(
        { id: "b28", t: "🏙 Şehir içinde 10 ışık/geçit başarıyla geç", f: () => (V6.cs || 0) >= 10 },
        { id: "b29", t: "🏙 Şehir içinde 50 ışık/geçit başarıyla geç", f: () => (V6.cs || 0) >= 50 },
        { id: "b30", t: "🏦 Krediyi tamamen öde", f: () => !!V6.paid },
        { id: "b31", t: "🛡 Kasko hakkını kullan", f: () => (V6.claims || 0) >= 1 },
      );
    }
    /* ---------- güncelleme sarmalayıcısı ---------- */
    {
      const u0 = update;
      update = function (dt) {
        const p0 = pos,
          d0 = dmg,
          n0 = ST.deliv,
          m0 = money,
          dn = keys.dn;
        u0(dt);
        try {
          if (!live() || dt <= 0 || dt > 0.2) return;
          const kmh = (speed / MS) * 120,
            tn = (V6.tn && V6.tn[vt]) || { br: 0, tr: 0, su: 0 };
          /* ayar parçaları */
          if (dn && tn.br > 0) speed = Math.max(0, speed - MS * 0.07 * tn.br * dt);
          if (dn && tn.tr > 0 && (rn > 0.2 || sn > 0.2)) speed = Math.max(0, speed - MS * (rn * 0.5 + sn * 0.8) * 0.2 * tn.tr * dt);
          if (dmg > d0 + 0.3 && tn.su > 0) dmg = d0 + (dmg - d0) * (1 - 0.07 * tn.su);
          if (free()) return;
          /* kasko */
          if (dmg - d0 >= 7 && V6.ins > 0) {
            V6.ins--;
            V6.claims = (V6.claims || 0) + 1;
            dmg = d0 + (dmg - d0) * 0.6;
            money += 400;
            toast("🛡 " + Lz("Kasko devrede: hasar azaldı, +400 ₺ (kalan hak ", "Insurance paid out: less damage, +400 ₺ (claims left ") + V6.ins + ")");
            sx();
          }
          /* kredi geri ödemesi */
          if (ST.deliv > n0 && V6.loan > 0) {
            const pay = Math.max(0, money - m0),
              cut = Math.min(V6.loan, Math.round(pay * 0.25));
            if (cut > 0) {
              money -= cut;
              V6.loan -= cut;
              toast("🏦 " + Lz("Kredi taksiti −", "Loan instalment −") + cut + " ₺ (" + Lz("kalan ", "left ") + V6.loan + ")");
              if (V6.loan <= 0) {
                V6.loan = 0;
                V6.paid = 1;
                toast("🏦 " + Lz("Kredi tamamen ödendi!", "Loan fully repaid!"));
              }
              sx();
            }
          }
          /* şehir içi */
          const zn = zone();
          if (zn !== zin) {
            zin = zn;
            ev = null;
            gap = 0;
            spT = 0;
            sign(
              zn
                ? "🏙 " +
                    Lz("Şehir içi", "City limits") +
                    "<br><small>70 km/" +
                    Lz("sa", "h") +
                    " · " +
                    Lz("ışıklara ve yaya geçidine dikkat", "watch for lights and crossings") +
                    "</small>"
                : "🛣 " + Lz("Şehir dışı", "Out of town"),
              zn ? "#8d6e1c" : "#0b6b3a",
              3500,
            );
          }
          if (fineT > 0) fineT -= dt;
          if (zin) {
            if (kmh > 84) spT += dt;
            else spT = Math.max(0, spT - dt * 0.5);
            if (spT > 4 && fineT <= 0) {
              fineT = 20;
              spT = 0;
              money = Math.max(0, money - 100);
              toast("🚨 " + Lz("Şehir içi hız cezası −100 ₺", "City speeding fine −100 ₺"));
            }
            if (!ev) {
              gap -= dt;
              if (gap <= 0) {
                const z = pos + 30000 + Math.random() * 30000;
                if (z < route.start + route.len - 10000) {
                  ev = { z, kind: Math.random() < 0.6 ? "light" : "ped", red: Math.random() < 0.7, t: 0, left: 0 };
                } else {
                  gap = 5;
                }
              }
            }
            if (ev) {
              const d = ev.z - pos;
              if (d < 22000 && d > -SL * 2) {
                if (ev.kind === "light") {
                  if (ev.red && ev.t < 6) {
                    ev.t += dt;
                    hudShow("🔴 " + Lz("KIRMIZI IŞIK: dur!", "RED LIGHT: stop!") + " " + Math.ceil(6 - ev.t), "rgba(183,28,28,.9)");
                    if (d < SL * 0.9 && kmh > 7 && !ev.f) {
                      ev.f = 1;
                      money = Math.max(0, money - 150);
                      toast("🚦 " + Lz("Kırmızı ışıkta geçtin −150 ₺", "You ran a red light −150 ₺"));
                    }
                  } else hudShow("🟢 " + Lz("YEŞİL: geç", "GREEN: go"), "rgba(46,125,50,.9)");
                } else hudShow("🚶 " + Lz("YAYA GEÇİDİ: yavaşla", "PEDESTRIAN CROSSING: slow down"), "rgba(230,140,0,.92)");
              } else hudShow("");
              if (d <= 0 && !ev.dn) {
                ev.dn = 1;
                if (ev.kind === "ped") {
                  if (kmh > 30) {
                    money = Math.max(0, money - 200);
                    dmg = Math.min(100, dmg + 8);
                    toast("🚶 " + Lz("Yaya geçidinde hızlı geçtin −200 ₺", "You sped through a crossing −200 ₺"));
                  } else ok();
                } else {
                  if (!ev.f) ok();
                }
              }
              if (d < -SL * 3) {
                ev = null;
                gap = 3 + Math.random() * 3;
                hudShow("");
              }
            }
          } else hudShow("");
        } catch (e) {}
      };
    }
    /* ---------- banka ve kasko + ayar arayüzü ---------- */
    const tc = (l) => 2500 * (l + 1),
      NM = [
        ["br", () => Lz("Fren", "Brakes")],
        ["tr", () => Lz("Lastik", "Tyres")],
        ["su", () => Lz("Süspansiyon", "Suspension")],
      ];
    const bHtml = () => {
      let h = '<div style="margin-top:10px"><b>' + Lz("🏦 Banka ve kasko", "🏦 Bank and insurance") + "</b></div>";
      if (V6.loan > 0)
        h +=
          '<div class="rw"><span>' +
          Lz("Kredi borcu", "Loan debt") +
          " · " +
          Lz("her varış ödülünün %25'i kesilir", "25% of each delivery goes to repayment") +
          '</span><button data-x="repay"' +
          (money < V6.loan ? " disabled" : "") +
          ">" +
          V6.loan +
          " ₺ · " +
          Lz("Öde", "Repay") +
          "</button></div>";
      else
        [5000, 10000, 20000].forEach((a) => {
          h +=
            '<div class="rw"><span>' +
            Lz("Kredi çek (geri ödeme %15 faizli)", "Take a loan (repay with 15% interest)") +
            '</span><button data-x="loan" data-i="' +
            a +
            '">+' +
            a +
            " ₺</button></div>";
        });
      h +=
        '<div class="rw"><span>🛡 ' +
        Lz("Kasko: sonraki 3 kazada hasar %40 azalır, +400 ₺", "Insurance: next 3 crashes do 40% less damage, +400 ₺") +
        " (" +
        Lz("kalan hak ", "claims left ") +
        (V6.ins || 0) +
        ')</span><button data-x="ins"' +
        (money < 1800 || V6.ins > 0 ? " disabled" : "") +
        ">1800 ₺</button></div>";
      const tn = (V6.tn && V6.tn[vt]) || { br: 0, tr: 0, su: 0 };
      h += '<div style="margin-top:8px"><b>' + Lz("🔧 Performans ayarı", "🔧 Performance tuning") + " · " + VT[vt].name + "</b></div>";
      NM.forEach(([k, n]) => {
        const l = tn[k];
        h +=
          '<div class="rw"><span>' +
          n() +
          " · " +
          Lz("Sv ", "Lv ") +
          l +
          "/5</span>" +
          (l >= 5 ? "<button disabled>MAX</button>" : '<button data-x="tune" data-i="' + k + '"' + (money < tc(l) ? " disabled" : "") + ">" + tc(l) + " ₺</button>") +
          "</div>";
      });
      return h;
    };
    const act = (t, i) => {
      if (t === "loan" && !(V6.loan > 0)) {
        const a = +i;
        money += a;
        V6.loan = Math.round(a * 1.15);
        V6.paid = 0;
        toast("🏦 " + Lz("Kredi çekildi +", "Loan taken +") + a + " ₺");
      } else if (t === "repay" && V6.loan > 0 && money >= V6.loan) {
        money -= V6.loan;
        V6.loan = 0;
        V6.paid = 1;
        toast("🏦 " + Lz("Kredi tamamen ödendi!", "Loan fully repaid!"));
      } else if (t === "ins" && !(V6.ins > 0) && money >= 1800) {
        money -= 1800;
        V6.ins = 3;
        toast("🛡 " + Lz("Kasko yaptırıldı: 3 kaza hakkı", "Insurance bought: 3 claims"));
      } else if (t === "tune") {
        V6.tn = V6.tn || {};
        const o = (V6.tn[vt] = V6.tn[vt] || { br: 0, tr: 0, su: 0 }),
          l = o[i];
        if (l >= 5 || money < tc(l)) return;
        money -= tc(l);
        o[i] = l + 1;
        toast("🔧 " + Lz("Ayar yükseltildi", "Tuning upgraded"));
      }
      sx();
      try {
        save();
      } catch (e) {}
      gpRender();
    };
    {
      const g0 = gpRender;
      gpRender = function () {
        g0();
        try {
          const el = $("#tg-gp");
          if (!el) return;
          if (gpTab === "g") {
            el.insertAdjacentHTML("beforeend", bHtml());
            el.querySelectorAll("[data-x]").forEach((b) => {
              b.onclick = () => act(b.dataset.x, b.dataset.i);
            });
          }
        } catch (e) {}
      };
    }
    setInterval(() => {
      try {
        if (!live()) hudShow("");
      } catch (e) {}
    }, 800);
  }

  /* v66b: hikâye görevleri, fotoğraf albümü, rakip düellosu, gösterge temaları */
  {
    const V7 = (X2.v67 = X2.v67 || {}),
      Lz = (a, b) => (LANG === "en" ? b : a),
      live = () => play && !foot && !fy && !G.dataset.s,
      sx = () => {
        try {
          sx2();
        } catch (e) {}
      };
    const free = () => !!X2.free;
    /* ---------- gösterge temaları ---------- */
    const TH = [
        ["Standart", "Default", null, null],
        ["Neon", "Neon", "#00e5ff", "rgba(0,229,255,.8)"],
        ["Pembe", "Pink", "#ff4081", "rgba(255,64,129,.8)"],
        ["Altın", "Gold", "#ffd740", "rgba(255,215,64,.85)"],
        ["Zümrüt", "Emerald", "#69f0ae", "rgba(105,240,174,.85)"],
      ],
      TU = [0, 3, 7, 12, 18];
    const bc = () => {
      try {
        return ach.length;
      } catch (e) {
        return 0;
      }
    };
    const setTh = () => {
      const t = TH[V7.th || 0];
      window.__gk = t[2] ? { c: t[2], r: t[3] } : null;
    };
    setTh();
    /* ---------- hikâye ---------- */
    const NPC = { h: "👴 Çaycı Hasan", a: "👩‍⚕️ Hemşire Ayşe", d: "🧑‍🌾 Çiftçi Veli", g: "👰 Düğün sahibi Emine", u: "👷 Usta Kemal" };
    const SS = [
      {
        n: "h",
        tr: "Evlat, yola alışman lazım. 30 km yol yap, sonra çayı ben ısmarlarım.",
        en: "Kid, get used to the road. Drive 30 km and tea is on me.",
        k: 30,
        f: () => true,
      },
      {
        n: "g",
        tr: "Düğün konvoyundayız! 25 km boyunca 80 km/sa'i geçme ve hasar alma.",
        en: "We're in a wedding convoy! Drive 25 km without exceeding 80 km/h or taking damage.",
        k: 25,
        f: (c) => c.kmh <= 80 && !c.hit,
        reset: 1,
      },
      {
        n: "a",
        tr: "Acil hasta var! 90 km/sa üzerinde 25 km git, hızlı ama dikkatli.",
        en: "Emergency patient! Drive 25 km above 90 km/h, fast but careful.",
        k: 25,
        f: (c) => c.kmh >= 90,
      },
      { n: "d", tr: "Hasat zamanı! 1 şehre ulaş, pazarı gör.", en: "Get the harvest to market: complete 1 delivery.", dl: 1 },
      { n: "h", tr: "Gece postası lazım. Karanlıkta 30 km yap.", en: "Night mail run. Drive 30 km in the dark.", k: 30, f: () => NF > 0.5 },
      {
        n: "u",
        tr: "Yağmur ya da kar altında 25 km yol yap, lastikler sınansın.",
        en: "Drive 25 km in rain or snow, test those tyres.",
        k: 25,
        f: () => rn > 0.2 || sn > 0.2,
      },
      { n: "g", tr: "Şehirde 3 ışık veya yaya geçidini kurallara uygun geç.", en: "Pass 3 lights or crossings properly in town.", cs: 3 },
      { n: "u", tr: "Yolda 3 gişeden geç (köprü/otoyol ücreti).", en: "Pass through 3 toll gates (bridge/highway fee).", tl: 3 },
      { n: "d", tr: "Pazar turuna çıkalım: 2 şehre ulaş.", en: "Big shipment: complete 2 deliveries.", dl: 2 },
      {
        n: "h",
        tr: "Son görev! Hasarsız ve cezasız 60 km yap. Usta şoför olduğunu göster.",
        en: "Final job! Drive 60 km clean, no damage or fines. Prove you're a master.",
        k: 60,
        f: (c) => !c.hit && !c.fine,
        reset: 1,
      },
    ];
    const sy = () => (V7.sy = V7.sy || { i: -1 });
    const dlg = (n, t, cb, no) => {
      try {
        const o = document.createElement("div");
        o.style.cssText =
          'position:fixed;left:50%;top:62px;transform:translateX(-50%);z-index:44;width:min(60%,420px);pointer-events:none;font:700 12px AK,"Roboto Condensed",system-ui,sans-serif;color:#fff';
        o.innerHTML =
          '<div style="pointer-events:auto;background:rgba(21,24,27,.95);padding:12px 16px;line-height:1.35;border-radius:11px;font-size:16px"><b style="color:#ffd54f">' +
          NPC[n] +
          "</b><br>" +
          t +
          '<div style="text-align:right;margin-top:6px"><button data-n style="padding:5px 14px;font:900 12px inherit;cursor:pointer;background:#555;color:#fff;border:0;border-radius:5px;margin-right:6px;display:' +
          (no ? "inline-block" : "none") +
          '">' +
          (no || "") +
          '</button><button data-o style="padding:5px 16px;font:900 12px inherit;cursor:pointer;background:#ffd54f;border:0;border-radius:5px">OK</button></div></div>';
        const done = () => {
          try {
            clearTimeout(o._t);
            o.remove();
          } catch (e) {}
        };
        o.querySelector("[data-o]").onclick = () => {
          done();
          cb && cb();
        };
        o.querySelector("[data-n]").onclick = done;
        o._t = setTimeout(done, no ? 14000 : 10000);
        G.appendChild(o);
        o.className = "ak-dlg";
      } catch (e) {}
    };
    const snap = () => ({ d: ST.deliv, t: ST.tolls || 0, f: ST.fines || 0, c: (X2.v66 && X2.v66.cs) || 0, dm: dmg, a: 0, p: pos });
    const begin = () => {
      const s = sy();
      s.i = 0;
      s.b = snap();
      s.a = 0;
      sx();
      dlg(SS[0].n, Lz(SS[0].tr, SS[0].en));
    };
    window.__story = { begin, sy, SS };
    const step = () => {
      const s = sy(),
        d = SS[s.i];
      if (!d) return;
      s.i++;
      s.b = snap();
      s.a = 0;
      const rw = 600 + s.i * 150;
      money += rw;
      toast("📖 " + Lz("Hikâye görevi tamam! +", "Story step done! +") + rw + " ₺");
      if (s.i >= SS.length) {
        money += 8000;
        s.done = 1;
        s.i = SS.length;
        ach.includes("story") || ach.push("story");
        dlg(
          "h",
          Lz(
            'Helal olsun, artık sen bu yolların ustasısın! Ödülün: 8000 ₺ ve "Yolların Ustası" unvanı.',
            'Well done, you\'re now a master of these roads! Reward: 8000 ₺ and the "Master of the Roads" title.',
          ),
        );
        sx();
        return;
      }
      const n = SS[s.i];
      sx();
      dlg(n.n, Lz(n.tr, n.en));
    };
    const prog = () => {
      const s = sy(),
        d = SS[s.i];
      if (!d || !s.b) return "";
      const t = d.k
        ? Math.floor(s.a) + "/" + d.k + " km"
        : d.dl
          ? ST.deliv - s.b.d + "/" + d.dl
          : d.cs
            ? ((X2.v66 && X2.v66.cs) || 0) - s.b.c + "/" + d.cs
            : d.tl
              ? (ST.tolls || 0) - s.b.t + "/" + d.tl
              : "";
      return t;
    };
    /* ---------- fotoğraf albümü ---------- */
    const ph = () => {
      try {
        return JSON.parse(localStorage.getItem("tirph") || "[]");
      } catch (e) {
        return [];
      }
    };
    const phs = (a) => {
      try {
        localStorage.setItem("tirph", JSON.stringify(a));
        return true;
      } catch (e) {
        return false;
      }
    };
    const shot = () => {
      try {
        const w = 480,
          h = Math.round((480 * cv.height) / cv.width),
          t = document.createElement("canvas");
        t.width = w;
        t.height = h;
        t.getContext("2d").drawImage(cv, 0, 0, w, h);
        const a = ph();
        a.push(t.toDataURL("image/jpeg", 0.72));
        while (a.length > 20) a.shift();
        if (!phs(a)) {
          a.splice(0, Math.ceil(a.length / 2));
          phs(a);
        }
        toast("📷 " + Lz("Fotoğraf albüme eklendi", "Photo saved to album") + " (" + a.length + ")");
        try {
          flash = Math.max(flash || 0, 0.5);
        } catch (e) {}
      } catch (e) {
        toast("📷 " + Lz("Fotoğraf alınamadı", "Photo failed"));
      }
    };
    {
      const b = document.createElement("button");
      b.id = "zsh";
      b.textContent = "⚪";
      b.style.cssText =
        "position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:2147483000;width:54px;height:54px;border-radius:50%;border:4px solid #fff;background:rgba(255,255,255,.35);font-size:22px;padding:0;display:none;touch-action:manipulation";
      b.onclick = shot;
      document.body.appendChild(b);
      addEventListener("keydown", (e) => {
        if (e.code === "Enter" && document.body.classList.contains("zph")) shot();
      });
      setInterval(() => {
        try {
          b.style.display = document.body.classList.contains("zph") ? "block" : "none";
        } catch (e) {}
      }, 300);
    }
    const album = () => {
      const a = ph(),
        o = document.createElement("div");
      o.style.cssText =
        'position:fixed;inset:0;z-index:2147483100;background:rgba(0,0,0,.92);overflow:auto;padding:12px;font:700 13px AK,"Roboto Condensed",system-ui,sans-serif;color:#fff';
      const draw = () => {
        const a = ph();
        o.innerHTML =
          '<div style="display:flex;justify-content:space-between"><b>📷 ' +
          Lz("Albüm", "Album") +
          " (" +
          a.length +
          '/20)</b><button id="zax" style="padding:4px 12px">✕</button></div><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">' +
          (a.length
            ? a
                .map(
                  (u, i) =>
                    '<div style="width:46%;max-width:240px"><img src="' +
                    u +
                    '" style="width:100%;border:2px solid #fff"><div><a download="asphalt-king-' +
                    (i + 1) +
                    '.jpg" href="' +
                    u +
                    '" style="color:#ffd54f">⬇ ' +
                    Lz("İndir", "Save") +
                    '</a> <button data-d="' +
                    i +
                    '">🗑</button></div></div>',
                )
                .join("")
            : "<i>" + Lz("Albüm boş. Fotoğraf modunda (P) ⚪ tuşuna bas.", "Empty. In photo mode (P) press ⚪.") + "</i>") +
          "</div>";
        o.querySelector("#zax").onclick = () => o.remove();
        o.querySelectorAll("[data-d]").forEach(
          (b) =>
            (b.onclick = () => {
              const x = ph();
              x.splice(+b.dataset.d, 1);
              phs(x);
              draw();
            }),
        );
      };
      draw();
      document.body.appendChild(o);
    };
    /* ---------- rakip düellosu ---------- */
    let du = null,
      duT = 60 + Math.random() * 120;
    const offer = () => {
      if (du || !live() || free() || route == null || X2.traf === 2) return;
      du = { st: 0, st0: pos, c: null, z: 0, bet: 500 };
      dlg(
        "u",
        Lz(
          "Yoldaki spor araba seni yarışa çağırıyor: 4 km, bahis 500 ₺. Kabul eder misin? (Kabul = OK, önde bitirirsen +1000 ₺)",
          "The sports car on the road challenges you: 4 km, bet 500 ₺. Accept? (OK = accept, finish ahead to win +1000 ₺)",
        ),
        () => {
          if (money < 500) {
            toast("🏁 " + Lz("Yeterli paran yok", "Not enough money"));
            du = null;
            return;
          }
          money -= 500;
          du.st = 1;
          du.st0 = pos;
          du.z = pos + SL * 70;
          const c = { x: 0.5, z: du.z, v: MS * 0.9, v0: MS * 1.0, t: "sport", col: "#ff1744", rival: 1 };
          cars.push(c);
          du.c = c;
          du.last = du.z;
          toast("🏁 " + Lz("Düello başladı!", "Duel started!"));
        },
        Lz("Hayır", "No"),
      );
      setTimeout(() => {
        if (du && du.st === 0) du = null;
      }, 14500);
    };
    /* ---------- ana güncelleme ---------- */
    {
      const u0 = update;
      update = function (dt) {
        const p0 = pos,
          d0 = dmg,
          f0 = ST.fines || 0;
        u0(dt);
        try {
          if (!live() || dt <= 0 || dt > 0.2) return;
          const kmh = (speed / MS) * 120,
            s = sy();
          /* hikâye ilerlemesi */
          if (s.i >= 0 && !s.done && SS[s.i]) {
            const d = SS[s.i],
              b = s.b;
            if (b) {
              const c = { kmh, hit: dmg > b.dm + 0.5 || dmg > d0 + 0.3, fine: (ST.fines || 0) > b.f };
              if (d.k) {
                if (d.reset && (c.hit || (d.n === "g" && kmh > 80) || (c.fine && d.k === 60))) {
                  if (s.a > 0) toast("📖 " + Lz("Görev sıfırlandı: kuralı bozdun", "Step reset: rule broken"));
                  s.a = 0;
                  b.dm = dmg;
                  b.f = ST.fines || 0;
                } else if (d.f(c)) s.a += Math.max(0, pos - p0) / UPK;
                if (s.a >= d.k) step();
              } else if (d.dl) {
                if (ST.deliv - b.d >= d.dl) step();
              } else if (d.cs) {
                if (((X2.v66 && X2.v66.cs) || 0) - b.c >= d.cs) step();
              } else if (d.tl) {
                if ((ST.tolls || 0) - b.t >= d.tl) step();
              }
            }
          }
          /* düello */
          if (!free() && !du) {
            duT -= dt;
            if (duT <= 0) {
              duT = 180 + Math.random() * 180;
              if (kmh > 20) offer();
            }
          }
          if (du && du.st === 1) {
            const c = du.c;
            if (c) {
              c.v0 = MS * 1.0;
              if (cars.includes(c)) {
                c.v = Math.max(c.v, MS * 0.85);
                du.last = c.z;
                const g = c.z - pos;
                if (g > SL * 90) c.v = MS * 0.55;
                if (g < -SL * 40) c.v = MS * 1.25;
              }
            }
            if (!cars.includes(c) && (pos - du.st0) / UPK <= 0.6) {
              du.gone = (du.gone || 0) + dt;
              if (du.gone > 2) {
                money += 500;
                toast("🏁 " + Lz("Düello iptal, bahis iade", "Duel cancelled, bet refunded"));
                du = null;
                return;
              }
            }
            const run = (pos - du.st0) / UPK;
            if (kmh > 150)
              try {
                startWanted();
              } catch (e) {}
            if (run >= 4 || (!cars.includes(c) && run > 0.6)) {
              const win = du.last < pos;
              du.st = 2;
              if (win) {
                money += 1000;
                toast("🏁 " + Lz("Düelloyu kazandın! +1000 ₺", "You won the duel! +1000 ₺"));
              } else toast("🏁 " + Lz("Düelloyu kaybettin", "You lost the duel"));
              try {
                c.dead = true;
              } catch (e) {}
              du = null;
            }
          } else if (du && du.st === 1) du = null;
        } catch (e) {}
      };
    }
    /* ---------- arayüz ---------- */
    const mHtml = () => {
      const s = sy();
      let h = '<div style="margin-top:10px"><b>' + Lz("📖 Yolların Hikâyesi", "📖 Story of the Roads") + "</b></div>";
      if (s.done) h += '<div class="rw"><span>✅ ' + Lz("Tamamlandı: Yolların Ustası", "Completed: Master of the Roads") + "</span></div>";
      else if (s.i < 0)
        h +=
          '<div class="rw"><span>' +
          Lz("10 adımlı hikâye: Çaycı Hasan seni bekliyor.", "10-step story: Hasan the tea maker awaits.") +
          '</span><button data-w="story">' +
          Lz("Başla", "Start") +
          "</button></div>";
      else
        h +=
          '<div class="rw"><span>' +
          Lz("Adım ", "Step ") +
          (s.i + 1) +
          "/" +
          SS.length +
          " · " +
          Lz(SS[s.i].tr, SS[s.i].en) +
          " <b>" +
          prog() +
          '</b></span><button data-w="again">' +
          Lz("Tekrar oku", "Reread") +
          "</button></div>";
      return h;
    };
    const gHtml = () => {
      let h = '<div style="margin-top:10px"><b>' + Lz("🎛 Gösterge teması", "🎛 Gauge theme") + '</b></div><div class="rw" style="flex-wrap:wrap">';
      TH.forEach((t, i) => {
        const open = bc() >= TU[i];
        h +=
          '<button data-w="th" data-i="' +
          i +
          '"' +
          (open ? "" : " disabled") +
          ((V7.th || 0) === i ? ' style="outline:2px solid #ffd54f"' : "") +
          ">" +
          (open ? "" : "🔒 ") +
          Lz(t[0], t[1]) +
          (open ? "" : " (" + TU[i] + ")") +
          "</button>";
      });
      h +=
        '</div><div class="rw"><span>📷 ' +
        Lz("Fotoğraf albümü", "Photo album") +
        " (" +
        ph().length +
        ')</span><button data-w="alb">' +
        Lz("Aç", "Open") +
        "</button></div>";
      return h;
    };
    const wAct = (k, i) => {
      if (k === "story") begin();
      else if (k === "again") {
        const s = sy(),
          d = SS[s.i];
        d && dlg(d.n, Lz(d.tr, d.en));
      } else if (k === "th") {
        if (bc() >= TU[+i]) {
          V7.th = +i;
          setTh();
          sx();
        }
      } else if (k === "alb") {
        album();
        return;
      }
      try {
        gpRender();
      } catch (e) {}
    };
    {
      const g0 = gpRender;
      gpRender = function () {
        g0();
        try {
          const el = $("#tg-gp");
          if (!el) return;
          if (gpTab === "m") el.insertAdjacentHTML("beforeend", mHtml());
          else if (gpTab === "g") el.insertAdjacentHTML("beforeend", gHtml());
          el.querySelectorAll("[data-w]").forEach((b) => {
            b.onclick = () => wAct(b.dataset.w, b.dataset.i);
          });
        } catch (e) {}
      };
    }
    {
      const r0 = render;
      render = function () {
        r0();
        try {
          return;
          cx.save();
          cx.strokeStyle = window.__gk.c;
          cx.shadowColor = window.__gk.c;
          cx.shadowBlur = 10;
          cx.lineWidth = Math.max(3, H * 0.012);
          cx.beginPath();
          cx.arc(W * 0.34, H * 0.9, H * 0.108, 0, 6.2832);
          cx.stroke();
          cx.restore();
        } catch (e) {}
      };
    }
    window.__z7 = { SS, begin, step, shot, album, offer: () => offer(), du: () => du };
  }

  /* v67: kol (gamepad) desteği + kol/klavye varken ekran tuşlarını gizle */
  {
    const st = document.createElement("style");
    st.textContent = "body.zk .pb,body.zk .pd,body.zk #wh{display:none!important}";
    document.head.appendChild(st);
    const hide = () => document.body.classList.add("zk"),
      show = () => document.body.classList.remove("zk");
    addEventListener("keydown", (e) => {
      if (KM[e.code] && !e.metaKey) hide();
    });
    addEventListener(
      "pointerdown",
      (e) => {
        if (e.pointerType === "touch") show();
      },
      true,
    );
    addEventListener("gamepadconnected", (e) => {
      hide();
      try {
        toast("🎮 " + (LANG === "en" ? "Controller connected" : "Kol bağlandı"));
      } catch (x) {}
    });
    addEventListener("gamepaddisconnected", () => {
      try {
        ["l", "r", "up", "dn", "hn"].forEach((k) => {
          if (gpOwn[k]) {
            keys[k] = 0;
            gpOwn[k] = 0;
          }
        });
        show();
        toast("🎮 " + (LANG === "en" ? "Controller disconnected" : "Kol ayrıldı"));
      } catch (x) {}
    });
    const gpOwn = {},
      prev = {},
      DZ = 0.3;
    const setK = (k, v) => {
      if (v) {
        keys[k] = 1;
        gpOwn[k] = 1;
      } else if (gpOwn[k]) {
        keys[k] = 0;
        gpOwn[k] = 0;
      }
    };
    const click = (id) => {
      try {
        const e = document.getElementById('tg-' + id);
        e && !e.hidden && e.click();
      } catch (x) {}
    };
    const edge = (i, b, fn) => {
      const v = !!b;
      if (v && !prev[i]) fn();
      prev[i] = v;
    };
    setInterval(() => {
      try {
        const gs = navigator.getGamepads ? navigator.getGamepads() : [];
        let g = null;
        for (const x of gs)
          if (x && x.connected) {
            g = x;
            break;
          }
        if (!g) return;
        const B = (i) => g.buttons[i] && (g.buttons[i].pressed || g.buttons[i].value > 0.5),
          ax = g.axes[0] || 0;
        const any = g.buttons.some((b) => b.pressed) || Math.abs(ax) > DZ || Math.abs(g.axes[1] || 0) > DZ;
        if (any) hide();
        setK("l", ax < -DZ || B(14));
        setK("r", ax > DZ || B(15));
        setK("up", B(0) || (g.buttons[7] && g.buttons[7].value > 0.15));
        setK("dn", B(1) || (B(6) && g.buttons[6].value > 0.15) || (g.buttons[6] && g.buttons[6].value > 0.15));
        setK("hn", B(2));
        edge("y", B(3), () => {
          if (play)
            try {
              act();
            } catch (x) {}
        });
        edge("lb", B(4), () => click("sgl"));
        edge("rb", B(5), () => click("sgr"));
        edge("sel", B(8), () => click("cm"));
        edge("start", B(9), () => click("mb"));
        window.__key && window.__key(!!B(10));
        edge("r3", B(11), () => click("hz"));
        edge("du", B(12), () => click("lt"));
        edge("dd", B(13), () => click("lm"));
      } catch (e) {}
    }, 16);
    window.__gpk = () => ({ keys: Object.assign({}, keys), zk: document.body.classList.contains("zk") });
  }

  /* v68: grafik paketi - güneş ışınları/flare, altın saat, far ışığı, ıslak yol, toz-duman, yağmur sıçraması, hız çizgileri */
  {
    const Q = () => X2.gfx | 0,
      live = () => play && !G.dataset.s && !(typeof fy !== "undefined" && fy);
    window.__gfxQ = Q;
    const P = [];
    let pT = 0,
      rs = [],
      rsT = 0;
    const ssd = (x, y, r, c0, c1) => {
      const g = cx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, c0);
      g.addColorStop(1, c1);
      return g;
    };
    const lt = (f) => {
      cx.save();
      cx.globalCompositeOperation = "lighter";
      f();
      cx.restore();
    };
    {
      const r0 = render;
      render = function () {
        r0();
        try {
          const q = Q();
          if (q < 1 || !live() || (foot && 0)) return;
          const dt = Math.min(0.05, Math.max(0.001, tt - pT || 0.016));
          pT = tt;
          const nf = NF,
            hh = hr,
            sp = Math.min(1.3, speed / MS),
            day = 1 - Math.min(1, nf * 1.6),
            sunX = W * 0.62,
            sunY = H * 0.17 + nf * H * 0.12;
          /* altın saat / gün batımı renk tonu */
          const gold = Math.max(0, 1 - Math.abs(hh - 7) / 1.6, 1 - Math.abs(hh - 18) / 1.9);
          if (gold > 0 && rn < 0.5) {
            const g = cx.createLinearGradient(0, 0, 0, H * 0.95);
            g.addColorStop(0, "rgba(255,120,60," + gold * 0.1 + ")");
            g.addColorStop(0.5, "rgba(255,190,90," + gold * 0.2 + ")");
            g.addColorStop(1, "rgba(255,190,90,0)");
            cx.fillStyle = g;
            cx.fillRect(0, 0, W, H * 0.95);
            lt(() => {
              cx.fillStyle = ssd(sunX, 0, W * 0.55, "rgba(255,150,60," + gold * 0.3 + ")", "rgba(255,150,60,0)");
              cx.save();
              cx.translate(0, H * 0.5);
              cx.scale(1, (H * 0.42) / (W * 0.55));
              cx.fillRect(sunX - W * 0.55, -W * 0.55, W * 1.1, W * 1.1);
              cx.restore();
            });
          }
          /* güneş parıltısı + ışık huzmeleri + flare */
          if (day > 0.15 && rn < 0.35 && fg < 0.5) {
            const a = day * (1 - rn * 2) * (q > 1 ? 1 : 0.7);
            lt(() => {
              cx.fillStyle = ssd(sunX, sunY, H * 0.5, "rgba(255,240,190," + a * 0.3 + ")", "rgba(255,220,150,0)");
              cx.fillRect(0, 0, W, H * 0.8);
            });
            if (q > 1) {
              lt(() => {
                cx.fillStyle = "rgba(255,235,180," + a * 0.032 + ")";
                const n = 7;
                for (let i = 0; i < n; i++) {
                  const ang = 1.2 + i * 0.22 + Math.sin(tt * 0.2 + i) * 0.03;
                  cx.beginPath();
                  cx.moveTo(sunX, sunY);
                  cx.lineTo(sunX + Math.cos(ang) * H * 1.4 - H * 0.06, sunY + Math.sin(ang) * H * 1.4);
                  cx.lineTo(sunX + Math.cos(ang) * H * 1.4 + H * 0.06, sunY + Math.sin(ang) * H * 1.4);
                  cx.fill();
                }
              });
              lt(() => {
                const dx = W / 2 - sunX,
                  dy = H * 0.5 - sunY;
                [
                  [0.35, 0.025, 0.06],
                  [0.6, 0.05, 0.04],
                  [0.85, 0.035, 0.05],
                  [1.15, 0.07, 0.035],
                ].forEach(([k, r, al]) => {
                  cx.fillStyle = ssd(sunX + dx * k, sunY + dy * k, H * r * 2, "rgba(255,230,170," + a * al + ")", "rgba(255,230,170,0)");
                  cx.beginPath();
                  cx.arc(sunX + dx * k, sunY + dy * k, H * r * 2, 0, 6.3);
                  cx.fill();
                });
              });
            }
          }
          /* ıslak yol yansıması */
          if (rn > 0.15 || (sn > 0.05 && 0)) {
            const a = Math.min(0.35, rn * 0.4);
            const g = cx.createLinearGradient(0, H * 0.5, 0, H);
            g.addColorStop(0, "rgba(210,225,245," + a * 0.55 + ")");
            g.addColorStop(0.5, "rgba(190,205,230," + a * 0.2 + ")");
            g.addColorStop(1, "rgba(190,205,230,0)");
            cx.fillStyle = g;
            cx.fillRect(0, H * 0.5, W, H * 0.5);
            if (nf > 0.4)
              lt(() => {
                cx.fillStyle = ssd(W / 2, H * 0.62, W * 0.45, "rgba(255,230,160," + Math.min(0.18, rn * 0.25) + ")", "rgba(255,230,160,0)");
                cx.fillRect(0, H * 0.5, W, H * 0.5);
              });
          }
          /* gece far ışığı konisi */
          if (false && nf > 0.35 && (typeof lightsOn === "undefined" || lightsOn) && !foot) {
            const a = Math.min(1, (nf - 0.35) * 2) * (1 - fg * 0.4);
            lt(() => {
              const g = cx.createLinearGradient(0, H, 0, H * 0.52);
              g.addColorStop(0, "rgba(255,245,200," + a * 0.38 + ")");
              g.addColorStop(0.6, "rgba(255,245,200," + a * 0.12 + ")");
              g.addColorStop(1, "rgba(255,245,200,0)");
              cx.fillStyle = g;
              cx.beginPath();
              cx.moveTo(W * 0.34, H);
              cx.lineTo(W * 0.66, H);
              cx.lineTo(W * 0.56, H * 0.52);
              cx.lineTo(W * 0.44, H * 0.52);
              cx.fill();
            });
          }
          /* sis katmanı */
          if (false) {
            const g = cx.createLinearGradient(0, H * 0.3, 0, H * 0.75);
            g.addColorStop(0, "rgba(220,228,236,0)");
            g.addColorStop(0.5, "rgba(220,228,236," + Math.min(0.5, fg * 0.5) + ")");
            g.addColorStop(1, "rgba(220,228,236,0)");
            cx.fillStyle = g;
            cx.fillRect(0, H * 0.3, W, H * 0.45);
          }
          /* yağmur sıçraması */
          if (rn > 0.1) {
            rsT -= dt;
            if (rsT <= 0) {
              rsT = 0.03 / Math.max(0.2, rn);
              const n = q > 1 ? 3 : 1;
              for (let i = 0; i < n; i++) rs.push({ x: Math.random() * W, y: H * 0.56 + Math.pow(Math.random(), 0.6) * H * 0.42, t: 0 });
            }
            cx.strokeStyle = "rgba(220,235,255,.55)";
            for (let i = rs.length - 1; i >= 0; i--) {
              const s = rs[i];
              s.t += dt * 3.2;
              if (s.t > 1 || rs.length > 90) {
                rs.splice(i, 1);
                continue;
              }
              const sc = 0.4 + (s.y - H * 0.5) / (H * 0.5);
              cx.globalAlpha = (1 - s.t) * 0.7;
              cx.lineWidth = 1;
              cx.beginPath();
              cx.ellipse(s.x, s.y, (3 + s.t * 12) * sc, (1 + s.t * 3) * sc, 0, 0, 6.3);
              cx.stroke();
            }
            cx.globalAlpha = 1;
          }
          /* tekerlek tozu / duman parçacıkları */
          const kmh = (speed / MS) * 120,
            off = px < -0.03 || px > 1.03,
            brk = keys.dn && kmh > 50,
            burn = typeof nitro !== "undefined" && nitro > 0;
          const cam = camMode === 1 && !foot;
          if (false && ((off && kmh > 15) || (brk && kmh > 70) || (typeof dmg !== "undefined" && dmg > 70 && kmh > 20)) && P.length < (q > 1 ? 70 : 40)) {
            const dust = off,
              k = cam ? 0.5 : 0.62,
              y = cam ? H * 0.8 : H * 0.94;
            for (let s = -1; s <= 1; s += 2) {
              if (Math.random() < 0.55)
                P.push({
                  x: W / 2 + s * W * (cam ? 0.32 : 0.13),
                  y,
                  vx: s * (20 + Math.random() * 40),
                  vy: -20 - Math.random() * 40,
                  r: 6 + Math.random() * 8,
                  t: 0,
                  l: 0.9 + Math.random() * 0.6,
                  c: dust ? (sn > 0.1 ? "235,240,250" : rn > 0.1 ? "90,70,50" : "170,140,100") : dmg > 70 && !brk ? "60,60,60" : "235,235,235",
                });
            }
          }
          if (false && burn && !foot && P.length < 80 && Math.random() < 0.7)
            P.push({
              x: W / 2 + (Math.random() - 0.5) * W * 0.1,
              y: cam ? H * 0.9 : H * 0.92,
              vx: (Math.random() - 0.5) * 80,
              vy: -30,
              r: 5,
              t: 0,
              l: 0.5,
              c: "255,150,60",
              add: 1,
            });
          for (let i = P.length - 1; i >= 0; i--) {
            const p = P[i];
            p.t += dt / p.l;
            if (p.t >= 1) {
              P.splice(i, 1);
              continue;
            }
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.vy -= 10 * dt;
            const r = p.r * (1 + p.t * 2.4),
              a = (1 - p.t) * (p.add ? 0.6 : 0.4);
            if (p.add)
              lt(() => {
                cx.fillStyle = ssd(p.x, p.y, r, "rgba(" + p.c + "," + a + ")", "rgba(" + p.c + ",0)");
                cx.beginPath();
                cx.arc(p.x, p.y, r, 0, 6.3);
                cx.fill();
              });
            else {
              cx.fillStyle = ssd(p.x, p.y, r, "rgba(" + p.c + "," + a + ")", "rgba(" + p.c + ",0)");
              cx.beginPath();
              cx.arc(p.x, p.y, r, 0, 6.3);
              cx.fill();
            }
          }
          /* hız çizgileri (yüksek hızda kenarlardan) */
          if (sp > 0.62 || burn) {
            const a = Math.min(0.35, (sp - 0.5) * 0.5 + (burn ? 0.15 : 0)),
              n = q > 1 ? 18 : 9;
            cx.strokeStyle = "rgba(255,255,255," + a + ")";
            cx.lineWidth = 1.5;
            for (let i = 0; i < n; i++) {
              const ang = hs(i * 3.1 + 1) * 6.283,
                r0 = H * (0.42 + ((tt * 1.8 + hs(i)) % 1) * 0.5),
                r1 = r0 + H * 0.1 * sp;
              const ex = Math.cos(ang),
                ey = Math.sin(ang) * 0.7;
              cx.beginPath();
              cx.moveTo(W / 2 + ex * r0 * 1.5, H * 0.5 + ey * r0);
              cx.lineTo(W / 2 + ex * r1 * 1.5, H * 0.5 + ey * r1);
              cx.stroke();
            }
          }
          /* sıcak hava dalgası (yaz öğle) */
          if (q > 1 && day > 0.8 && rn < 0.05 && typeof season === "function") {
          }
        } catch (e) {}
      };
    }
    /* araba gölgeleri: dv başında yumuşak zemin gölgesi */
    window.__shadow = (X, Y, w) => {
      if (Q() < 1 || !(NF < 0.9)) return;
      const a = 0.38 * (1 - NF * 0.6) * (1 - Math.min(0.5, rn));
      cx.save();
      cx.translate(X, Y);
      cx.scale(1, 0.14);
      const g = cx.createRadialGradient(0, 0, 0, 0, 0, w * 0.62);
      g.addColorStop(0, "rgba(0,0,0," + a + ")");
      g.addColorStop(0.7, "rgba(0,0,0," + a * 0.5 + ")");
      g.addColorStop(1, "rgba(0,0,0,0)");
      cx.fillStyle = g;
      cx.beginPath();
      cx.arc(0, 0, w * 0.62, 0, 6.3);
      cx.fill();
      cx.restore();
    };
  }

  /* v69: ses ve müzik katmanı - dinamik müzik, ortam sesleri, rüzgâr/yağmur/yol, geçiş vuuşu, fren, çarpma, para/başarı sesleri, UI tıklaması */
  {
    const A = (X2.aud = X2.aud || {});
    if (A.mus == null) A.mus = 2;
    if (A.fx == null) A.fx = 1;
    const sv = () => {
      try {
        sx2();
      } catch (e) {}
    };
    let M = null,
      mi = 0,
      nextT = 0,
      beat = 0,
      lastM = money,
      lastD = ST.deliv,
      lastDm = dmg,
      lastG = gear,
      lastAch = ach.length,
      brkT = 0,
      birdT = 3,
      lastC = new Map();
    const R = (a, b) => a + Math.random() * (b - a);
    const init = () => {
      if (M || !au) return;
      try {
        const mg = au.createGain();
        mg.gain.value = 1;
        const cm = au.createDynamicsCompressor();
        cm.threshold.value = -14;
        cm.ratio.value = 4;
        mg.connect(cm);
        cm.connect(au.destination);
        const an = au.createAnalyser();
        an.fftSize = 1024;
        cm.connect(an);
        const mk = (type, f, q) => {
          const s = au.createBufferSource();
          s.buffer = nz();
          s.loop = true;
          const fl = au.createBiquadFilter();
          fl.type = type;
          fl.frequency.value = f;
          if (q) fl.Q.value = q;
          const g = au.createGain();
          g.gain.value = 0;
          s.connect(fl);
          fl.connect(g);
          g.connect(mg);
          s.start();
          return { fl, g };
        };
        const mu = au.createGain();
        mu.gain.value = 0;
        mu.connect(mg);
        const fx = au.createGain();
        fx.gain.value = 1;
        fx.connect(mg);
        const cr = au.createOscillator();
        cr.type = "sine";
        cr.frequency.value = 4300;
        const crg = au.createGain();
        crg.gain.value = 0;
        const lf = au.createOscillator();
        lf.frequency.value = 16;
        const lg = au.createGain();
        lg.gain.value = 0.5;
        lf.connect(lg);
        const gate = au.createGain();
        gate.gain.value = 0.5;
        lg.connect(gate.gain);
        cr.connect(gate);
        gate.connect(crg);
        crg.connect(mg);
        cr.start();
        lf.start();
        M = { mg, an, mu, fx, wind: mk("bandpass", 500, 0.6), road: mk("lowpass", 160), rain: mk("highpass", 2200), crg };
        window.__aud = { M, an };
      } catch (e) {}
    };
    const pan = (x) => {
      try {
        const p = au.createStereoPanner();
        p.pan.value = Math.max(-1, Math.min(1, x));
        p.connect(M.fx);
        return p;
      } catch (e) {
        return M.fx;
      }
    };
    const nb = (t, dur, type, f0, f1, vol, dest) => {
      const s = au.createBufferSource();
      s.buffer = nz();
      const fl = au.createBiquadFilter();
      fl.type = type;
      fl.frequency.setValueAtTime(f0, t);
      fl.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
      const g = au.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(vol, t + Math.min(0.04, dur / 3));
      g.gain.exponentialRampToValueAtTime(0.0005, t + dur);
      s.connect(fl);
      fl.connect(g);
      g.connect(dest || M.fx);
      s.start(t, Math.random());
      s.stop(t + dur + 0.05);
    };
    const tn = (t, f, dur, vol, type, dest, f2) => {
      const o = au.createOscillator();
      o.type = type || "sine";
      o.frequency.setValueAtTime(f, t);
      if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
      const g = au.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0005, t + dur);
      o.connect(g);
      g.connect(dest || M.fx);
      o.start(t);
      o.stop(t + dur + 0.05);
    };
    const sfx = {
      coin() {
        const t = au.currentTime;
        tn(t, 988, 0.12, 0.09, "square");
        tn(t + 0.07, 1319, 0.25, 0.09, "square");
      },
      win() {
        const t = au.currentTime;
        [523, 659, 784, 1047].forEach((f, i) => tn(t + i * 0.09, f, 0.35, 0.1, "triangle"));
      },
      click() {
        const t = au.currentTime;
        tn(t, 1200, 0.03, 0.04, "square");
      },
      shift() {
        nb(au.currentTime, 0.12, "bandpass", 3000, 1500, 0.05);
      },
      whoosh(x, v) {
        const t = au.currentTime,
          p = pan(x);
        nb(t, 0.55, "bandpass", 500 + v * 900, 200, 0.16 * v + 0.05, p);
      },
      skid(v) {
        nb(au.currentTime, 0.45, "bandpass", 1800, 2600, 0.05 + 0.07 * v);
      },
      hit(d) {
        const t = au.currentTime,
          v = Math.min(1, d / 22);
        nb(t, 0.35 + v * 0.4, "lowpass", 900, 60, 0.3 + v * 0.35);
        tn(t, 150, 0.3, 0.35 * v + 0.15, "sine", null, 40);
        if (d > 12) {
          for (let i = 0; i < 5; i++) nb(t + 0.02 + i * R(0.03, 0.08), 0.12, "highpass", 4500, 3000, 0.07);
        }
      },
      bird() {
        const t = au.currentTime,
          b = R(2200, 3400);
        for (let i = 0; i < R(2, 4); i++) tn(t + i * 0.11, b * R(0.9, 1.15), 0.08, 0.035, "sine", null, b * R(1.2, 1.5));
      },
    };
    /* müzik: akor ilerlemesi + bas + arp + (kovalamada) ritim */
    const SC = {
      day: [
        [0, 4, 7],
        [7, 11, 14],
        [9, 12, 16],
        [5, 9, 12],
      ],
      night: [
        [9, 12, 16],
        [5, 9, 12],
        [0, 4, 7],
        [7, 11, 14],
      ],
      rain: [
        [2, 5, 9],
        [7, 11, 14],
        [0, 4, 7],
        [5, 9, 12],
      ],
    };
    const mf = (n) => 110 * Math.pow(2, n / 12);
    const sched = () => {
      if (!M || !au) return;
      const on = A.mus > 0 && play && !muted && !G.dataset.s && (!radio || radio > 3);
      M.mu.gain.setTargetAtTime(on ? (0.13 + 0.06 * A.mus) * (foot ? 0.6 : 1) : 0, au.currentTime, 0.6);
      if (!on) {
        nextT = 0;
        return;
      }
      const sp = Math.min(1, speed / MS),
        chase = wl > 0 || (typeof copNear !== "undefined" && copNear),
        bpm = chase ? 138 : 78 + sp * 40 + (A.mus === 2 ? 8 : 0),
        dur = 60 / bpm / 2;
      const sc = rn > 0.2 ? SC.rain : NF > 0.55 ? SC.night : SC.day;
      if (nextT < au.currentTime) nextT = au.currentTime + 0.05;
      while (nextT < au.currentTime + 0.35) {
        const t = nextT,
          bar = Math.floor(beat / 8) % 4,
          step = beat % 8,
          ch = sc[bar];
        if (step === 0) {
          ch.forEach((n, i) => {
            const o = au.createOscillator(),
              o2 = au.createOscillator(),
              f = au.createBiquadFilter(),
              g = au.createGain();
            o.type = "triangle";
            o2.type = "sawtooth";
            o.frequency.value = mf(n + 12);
            o2.frequency.value = mf(n + 12) * 1.004;
            f.type = "lowpass";
            f.frequency.value = 900;
            g.gain.setValueAtTime(0, t);
            g.gain.linearRampToValueAtTime(0.05, t + 0.5);
            g.gain.linearRampToValueAtTime(0.03, t + dur * 5);
            g.gain.exponentialRampToValueAtTime(0.001, t + dur * 8);
            o.connect(f);
            o2.connect(f);
            f.connect(g);
            g.connect(M.mu);
            o.start(t);
            o2.start(t);
            o.stop(t + dur * 8 + 0.1);
            o2.stop(t + dur * 8 + 0.1);
          });
        }
        if (step % 4 === 0 || (A.mus === 2 && step === 6)) {
          tn(t, mf(ch[0] - 12), dur * 1.8, 0.18, "triangle", M.mu);
        }
        if (A.mus === 2 || step % 2 === 0) {
          const n = ch[(step * 3 + bar) % 3] + (step % 4 === 3 ? 12 : 0) + 12;
          tn(t, mf(n + 12), dur * 0.9, 0.045 + (chase ? 0.02 : 0), "triangle", M.mu);
        }
        if (chase || (A.mus === 2 && sp > 0.5)) {
          if (step % 4 === 0) tn(t, 120, 0.18, 0.28, "sine", M.mu, 40);
          if (step % 2 === 1) nb(t, 0.05, "highpass", 7000, 6000, 0.03, M.mu);
          if (chase && step % 4 === 2) nb(t, 0.12, "bandpass", 1800, 900, 0.06, M.mu);
        }
        nextT += dur;
        beat++;
      }
    };
    /* ana döngü */
    setInterval(() => {
      try {
        if (!au) return;
        init();
        if (!M) return;
        const t = au.currentTime,
          dt = 0.1,
          kmh = (speed / MS) * 120,
          play_ = play && !G.dataset.s && !foot && !fy,
          fxv = A.fx,
          ofs = px < -0.03 || px > 1.03;
        M.fx.gain.value = muted ? 0 : fxv;
        const sp = Math.min(1.2, kmh / 160),
          cab = camMode === 1 ? 1 : 0.8;
        M.wind.g.gain.setTargetAtTime(!window.AKSND && play_ && !muted ? Math.pow(sp, 1.7) * 0.14 * fxv * cab : 0, t, 0.15);
        M.wind.fl.frequency.setTargetAtTime(350 + kmh * 7, t, 0.2);
        M.road.g.gain.setTargetAtTime((ofs || !window.AKSND) && play_ && !muted ? Math.min(1, kmh / 120) * (ofs ? 0.18 : 0.05) * fxv : 0, t, 0.15);
        M.road.fl.frequency.setTargetAtTime(ofs ? 420 : 150 + kmh, t, 0.2);
        M.rain.g.gain.setTargetAtTime(!window.AKSND && !muted && rn > 0.05 && !G.dataset.s ? Math.min(0.12, rn * 0.12) * fxv * (foot ? 1 : 0.75) : 0, t, 0.4);
        M.crg.gain.setTargetAtTime(!muted && NF > 0.55 && rn < 0.1 && kmh < 60 && play && !G.dataset.s ? 0.014 * fxv : 0, t, 0.8);
        if (!muted) {
          /* geçiş vuuşu */
          if (play_ && typeof opp !== "undefined") {
            const cur = new Map();
            for (const c of opp.concat(cars)) {
              const d = c.z - pos;
              cur.set(c, d);
              const p = lastC.get(c);
              if (p != null && ((p > 0 && d <= 0) || (p < 0 && d >= 0)) && Math.abs(c.x - px) < 0.45 && Math.abs(d) < SL * 6) {
                const vl = Math.min(1, (kmh + ((c.v || 0) / MS) * 120 * (opp.includes(c) ? 1 : -0.6)) / 200);
                (window.__rs && __rs("whoosh", vl)) || sfx.whoosh(c.x - px, vl);
              }
            }
            lastC = cur;
          }
          /* fren gıcırtısı */
          brkT -= dt;
          if (play_ && keys.dn && kmh > 80 && brkT <= 0) {
            (window.__rs && __rs("skid", Math.min(1, kmh / 160))) || sfx.skid(Math.min(1, kmh / 160));
            brkT = 0.6;
          }
          /* vites tıslaması */
          if (gear !== lastG) {
            if (play_ && keys.up && gear > lastG) (window.__rs && __rs("shift")) || sfx.shift();
            lastG = gear;
          }
          /* çarpma */
          if (dmg - lastDm > 1.5 && !window.AKSND) sfx.hit(dmg - lastDm);
          lastDm = dmg;
          /* para ve başarı */
          if (money - lastM >= 8 && play && !G.dataset.s) (window.__rs && __rs("coin")) || sfx.coin();
          lastM = money;
          if (ST.deliv > lastD) {
            (window.__rs && __rs("win")) || sfx.win();
            lastD = ST.deliv;
          }
          if (ach.length > lastAch) {
            (window.__rs && __rs("win")) || sfx.win();
            lastAch = ach.length;
          }
          /* kuş */
          birdT -= dt;
          if (birdT <= 0) {
            birdT = R(3, 8);
            if (NF < 0.4 && rn < 0.1 && kmh < 90 && play_ && A.fx > 0 && !window.AKSND) sfx.bird();
          }
        }
        sched();
      } catch (e) {}
    }, 100);
    setInterval(() => {
      try {
        if (au && au.state === "suspended" && play) au.resume();
      } catch (e) {}
    }, 1500);
    addEventListener(
      "pointerdown",
      (e) => {
        try {
          if (au && M && !muted && e.target.closest && e.target.closest("button")) (window.__rs && __rs("click")) || sfx.click();
        } catch (x) {}
      },
      true,
    );
    /* ayarlar */
    {
      const bx = [...document.querySelectorAll("div")].find((d) => d.firstChild && d.firstChild.tagName === "B" && /Ekstralar/.test(d.firstChild.textContent));
      if (bx) {
        const l = document.createElement("label");
        l.style.cssText = "display:flex;gap:8px;align-items:center;margin:4px 0;flex-wrap:wrap";
        const t = document.createElement("span");
        t.textContent = "🎵 Müzik: ";
        const s = document.createElement("select");
        s.style.cssText = 'font:700 12px AK,"Roboto Condensed",system-ui,sans-serif;background:#1f2327;color:#fff;border:2px solid #565d64;padding:3px 5px';
        [
          ["0", "Kapalı"],
          ["1", "Sakin"],
          ["2", "Dinamik"],
        ].forEach(([v, n]) => {
          const o = document.createElement("option");
          o.value = v;
          o.textContent = n;
          s.appendChild(o);
        });
        s.value = String(A.mus);
        s.onchange = () => {
          A.mus = +s.value;
          sv();
        };
        l.appendChild(t);
        l.appendChild(s);
        bx.appendChild(l);
        const l2 = document.createElement("label");
        l2.style.cssText = "display:flex;gap:8px;align-items:center;margin:4px 0";
        const t2 = document.createElement("span");
        t2.textContent = "🔊 Efekt sesi: ";
        const r = document.createElement("input");
        r.type = "range";
        r.min = "0";
        r.max = "1.5";
        r.step = ".1";
        r.value = String(A.fx);
        r.oninput = () => {
          A.fx = +r.value;
          sv();
        };
        l2.appendChild(t2);
        l2.appendChild(r);
        bx.appendChild(l2);
      }
    }
    try {
      PR.unshift(["🎵 Müzik: ", "🎵 Music: "], ["🔊 Efekt sesi: ", "🔊 Effects volume: "], ["Kapalı", "Off"], ["Sakin", "Calm"], ["Dinamik", "Dynamic"]);
    } catch (e) {}
    window.__sfx = sfx;
  }

  /* v70: sürüş hissi ve fizik - yanal atalet, yol tutuşu, yalpa/dalış kamerası, vites kesintisi, çarpma tepmesi */
  {
    const D = (X2.drv = X2.drv == null ? 1 : X2.drv);
    const sv = () => {
      try {
        sx2();
      } catch (e) {}
    };
    let vx = 0,
      pit = 0,
      rol = 0,
      shT = 0,
      lG = gear,
      lD = dmg,
      lSp = 0,
      kick = 0;
    const S = () => [0, 1, 1.6][X2.drv] || 0;
    {
      const u0 = update;
      update = function (dt) {
        const px0 = px,
          sp0 = speed,
          s = S();
        u0(dt);
        try {
          if (foot || fy || G.dataset.s || !play || dt <= 0 || dt > 0.2) {
            vx = 0;
            return;
          }
          const sp = Math.min(1.2, speed / MS),
            base = Math.floor(pos / SL),
            cv = curve(base);
          if (s > 0) {
            const tr = ((X2.v66 && X2.v66.tn && X2.v66.tn[vt]) || {}).tr || 0;
            /* yol tutuşu: ıslak/karlı zeminde düşük, lastik tuning ile yüksek */
            const grip = Math.max(0.3, (1 - 0.4 * rn - 0.5 * sn) * (1 + 0.07 * tr)),
              ofs = px < -1.05 || px > 1.05;
            /* viraj savrulması: yüksek hızda dışa ek itme (düşük tutuşta artar) */
            const slip = Math.max(0, 1.15 - grip) * sp * sp * cv * dt * 0.6 * s;
            let d = px - px0;
            if (Math.abs(d) < 0.3) {
              const k = (((ofs ? 5 : 11) * grip) / s) * (1 - 0.3 * sp),
                tv = d / dt;
              vx += (tv - vx) * Math.min(1, dt * k);
              d = vx * dt;
            } else vx = 0;
            px = Math.max(-2.2, Math.min(2.2, px0 + d - slip + kick * dt));
            kick *= Math.max(0, 1 - dt * 5);
            /* sert fren: ABS titreşimi + yüke binen ön takım */
            if (keys.dn && speed > MS * 0.35 && speed < sp0 + 1) {
              shake = Math.max(shake, 0.05 + 0.04 * sp);
            }
            /* vites kesintisi: kısa süre tork düşer */
            if (gear > lG && keys.up && speed > MS * 0.08) shT = 0.2 * s;
            lG = gear;
            if (shT > 0) {
              shT -= dt;
              if (speed > sp0) speed = sp0 + (speed - sp0) * 0.35;
            }
            /* çarpma tepmesi */
            const dj = dmg - lD;
            if (dj > 2) {
              kick += (Math.random() < 0.5 ? -1 : 1) * Math.min(1.2, dj / 18) * s;
            }
            lD = dmg;
          }
          /* kamera hedefleri */
          const acc = (speed - sp0) / dt / MS,
            pT = Math.max(-1, Math.min(1, (keys.dn ? 0.9 * sp : 0) - acc * 1.2));
          pit += (pT - pit) * Math.min(1, dt * 5);
          const rT = Math.max(-1, Math.min(1, (st * 0.8 + cv * 0.5) * sp));
          rol += (rT - rol) * Math.min(1, dt * (s > 0 ? 4 : 30));
        } catch (e) {}
      };
    }
    {
      const r0 = render;
      render = function () {
        let on = false;
        try {
          on = play && !foot && !fy && !G.dataset.s && S() > 0 && camMode !== 1;
        } catch (e) {}
        if (on) {
          try {
            cx.save();
            const k = S(),
              a = rol * 0.022 * k,
              cxp = W / 2,
              cyp = H * 0.72;
            cx.translate(cxp, cyp + pit * H * 0.012 * k);
            cx.rotate(a);
            cx.scale(1.045, 1.045);
            cx.translate(-cxp, -cyp);
          } catch (e) {
            on = false;
          }
        }
        try {
          r0();
        } finally {
          if (on) {
            try {
              cx.restore();
            } catch (e) {}
          }
        }
      };
    }
    window.__drv = { get: () => ({ vx, pit, rol, shT }) };
    {
      const bx = [...document.querySelectorAll("div")].find((d) => d.firstChild && d.firstChild.tagName === "B" && /Ekstralar/.test(d.firstChild.textContent));
      if (bx) {
        const l = document.createElement("label");
        l.style.cssText = "display:flex;gap:8px;align-items:center;margin:4px 0;flex-wrap:wrap";
        const t = document.createElement("span");
        t.textContent = "🏎 Sürüş hissi: ";
        const s = document.createElement("select");
        s.style.cssText = 'font:700 12px AK,"Roboto Condensed",system-ui,sans-serif;background:#1f2327;color:#fff;border:2px solid #565d64;padding:3px 5px';
        [
          ["0", "Arcade"],
          ["1", "Dengeli"],
          ["2", "Gerçekçi"],
        ].forEach(([v, n]) => {
          const o = document.createElement("option");
          o.value = v;
          o.textContent = n;
          s.appendChild(o);
        });
        s.value = String(X2.drv);
        s.onchange = () => {
          X2.drv = +s.value;
          sv();
        };
        l.appendChild(t);
        l.appendChild(s);
        bx.appendChild(l);
      }
    }
    try {
      PR.unshift(["🏎 Sürüş hissi: ", "🏎 Driving feel: "], ["Dengeli", "Balanced"], ["Gerçekçi", "Realistic"]);
    } catch (e) {}
  }

  /* v71: yeni içerik - 12 turistik şehir, 3 yeni araç, 12 özel sefer */
  {
    const Lz = (a, b) => (LANG === "en" ? b : a),
      sx = () => {
        try {
          sx2();
        } catch (e) {}
      },
      V = (X2.v71 = X2.v71 || { act: null, done: {}, n: 0 });
    /* ---- şehirler ---- */
    {
      const K = [
        ["Ürgüp", 38.63, 34.91, "TR", 200, "ic"],
        ["Pamukkale", 37.92, 29.12, "TR", 201, "ege"],
        ["Çeşme", 38.32, 26.3, "TR", 202, "ege"],
        ["Alanya", 36.54, 32.0, "TR", 203, "akd"],
        ["Marmaris", 36.85, 28.27, "TR", 204, "ege"],
        ["Fethiye", 36.62, 29.12, "TR", 205, "akd"],
        ["Kuşadası", 37.86, 27.26, "TR", 206, "ege"],
        ["Ayvalık", 39.32, 26.69, "TR", 207, "ege"],
        ["Şile", 41.17, 29.61, "TR", 208, "mar"],
        ["Kaş", 36.2, 29.64, "TR", 209, "akd"],
        ["Sapanca", 40.69, 30.27, "TR", 210, "mar"],
        ["Kahta", 37.78, 38.6, "TR", 211, "gdo"],
      ];
      for (const k of K)
        if (!CT.some((c) => c[0] === k[0])) {
          CT.push(k.slice(0, 5));
          ALL.push(k[0]);
          PREG[k[4]] = k[5];
        }
      try {
        Object.assign(ZFOOD, {
          200: "URGUP TESTI KEBABI",
          201: "DENIZLI TANDIR",
          202: "CESME BOYOZ",
          203: "ALANYA TANTUNI",
          204: "MARMARIS BALIK",
          205: "FETHIYE BALIK",
          206: "KUSADASI MIDYE",
          207: "AYVALIK TOST",
          208: "SILE BEZI",
          209: "KAS DENIZ URUNLERI",
          210: "SAPANCA ALABALIK",
          211: "KAHTA KAHVALTI",
        });
      } catch (e) {}
      ALI["Kapadokya"] = "Ürgüp";
      ALI["Ölüdeniz"] = "Fethiye";
      ALI["Alaçatı"] = "Çeşme";
      ALI["Nemrut"] = "Kahta";
    }
    /* ---- araçlar ---- */
    {
      const add = (id, o, price, col, ws, vs, ep, hp, cap) => {
        VT[id] = o;
        PRICE[id] = price;
        SPC[id] = col;
        WS[id] = ws;
        VS[id] = vs;
        EP[id] = ep;
        HP[id] = hp;
        try {
          CAP[id] = cap;
        } catch (e) {}
      };
      add(
        "suv",
        { ms: 1.18, tank: 75, cons: 0.5, name: "SUV (4x4)", cls: 2 },
        58000,
        "#37474f",
        1.04,
        [
          0.74,
          0.5,
          [
            ["B", -0.5, 0.72, 1, 0.52],
            ["B", -0.43, 1, 0.86, 0.46, 0.06],
            ["G", -0.38, 0.96, 0.72, 0.3, 0.06],
            ["K", -0.5, 0.5, 1, 0.08],
            ["K", -0.45, 0.58, 0.08, 0.16],
            ["K", 0.37, 0.58, 0.08, 0.16],
            ["b", -0.5, 0.36, 1, 0.05],
          ],
        ],
        { b: 41, r: 118, c0: 190, c1: 900, g: 0.032, rt: 8, rd: 0.2, cr: 1, w: "sawtooth" },
        { f: [330, 415], w: "square", g: 0.055 },
        3,
      );
      add(
        "cabrio",
        { ms: 1.4, tank: 48, cons: 0.42, name: "Cabrio", cls: 3 },
        88000,
        "#e53935",
        0.95,
        [
          0.4,
          0.36,
          [
            ["B", -0.5, 0.48, 1, 0.32],
            ["B", -0.4, 0.78, 0.74, 0.2, 0.14],
            ["K", -0.36, 0.74, 0.6, 0.1, 0.1],
            ["K", -0.5, 0.56, 1, 0.05],
            ["K", -0.46, 0.6, 0.07, 0.12],
            ["K", 0.39, 0.6, 0.07, 0.12],
          ],
        ],
        { b: 62, r: 250, c0: 440, c1: 2600, g: 0.034, rt: 0, rd: 0, cr: 0.6, w: "sawtooth" },
        { f: [523, 659, 784], w: "sawtooth", g: 0.04 },
        2,
      );
      add(
        "coach",
        { ms: 0.98, tank: 220, cons: 1.15, name: "Turist otobüsü", cls: 1 },
        135000,
        "#1565c0",
        1.12,
        [
          1.1,
          0.46,
          [
            ["B", -0.5, 0.97, 1, 0.7],
            ["G", -0.42, 0.9, 0.9, 0.22],
            ["G", -0.05, 0.9, 0.9, 0.2],
            ["K", -0.5, 0.28, 1, 0.1],
            ["b", -0.5, 0.3, 1, 0.1],
            ["b", -0.02, 0.9, 0.02, 0.55],
          ],
        ],
        EP.bus || EP.truck,
        HP.bus,
        0,
      );
      try {
        const sd = localStorage;
      } catch (e) {}
    }
    /* ---- özel seferler ---- */
    const NEW = [
      { id: "kap", to: "Ürgüp", tr: "Kapadokya balon sabahı", en: "Cappadocia balloon morning", r: 3800, dm: 5, tr2: "Hasar en fazla %5", en2: "Damage at most 5%" },
      { id: "pam", to: "Pamukkale", tr: "Travertenlere tur", en: "Terraces tour", r: 3200, mx: 110, tr2: "110 km/sa altında kal", en2: "Stay under 110 km/h" },
      { id: "ces", to: "Çeşme", tr: "Alaçatı yaz turu", en: "Alaçatı summer trip", r: 3600, tm: 1, tr2: "Süre limitinde varın", en2: "Arrive within the time limit" },
      {
        id: "ala",
        to: "Alanya",
        tr: "Kale ve deniz",
        en: "Castle and sea",
        r: 3500,
        cl: 3,
        tr2: "Sadece otomobil (sedan, spor, cabrio…)",
        en2: "Cars only (sedan, sport, cabrio…)",
      },
      { id: "mar", to: "Marmaris", tr: "Yat limanı gezisi", en: "Marina delivery", r: 3400, dm: 8, tr2: "Hasar en fazla %8", en2: "Damage at most 8%" },
      { id: "fet", to: "Fethiye", tr: "Ölüdeniz yolu", en: "Ölüdeniz road", r: 3300, mx: 120, tr2: "120 km/sa altında kal", en2: "Stay under 120 km/h" },
      {
        id: "kus",
        to: "Kuşadası",
        tr: "Gemi yolcuları",
        en: "Cruise passengers",
        r: 5200,
        cl: 1,
        tm: 1,
        tr2: "Otobüsle, süre limitinde",
        en2: "In a bus/truck, within the time limit",
      },
      {
        id: "ayv",
        to: "Ayvalık",
        tr: "Zeytin hasadı",
        en: "Olive oil shipment",
        r: 5000,
        dm: 6,
        tr2: "Hasar en fazla %6",
        en2: "Truck/tanker, damage at most 6%",
      },
      { id: "sil", to: "Şile", tr: "Fener sahili", en: "Lighthouse coast", r: 2600, tm: 1, tr2: "Süre limitinde varın", en2: "Arrive within the time limit" },
      {
        id: "kas",
        to: "Kaş",
        tr: "Dalgıç tüpleri",
        en: "Diving tanks",
        r: 4200,
        cl: 2,
        dm: 6,
        tr2: "Hasar en fazla %6",
        en2: "Damage at most 6%",
      },
      { id: "sap", to: "Sapanca", tr: "Göl evi ziyareti", en: "Lake house delivery", r: 2800, mx: 100, tr2: "100 km/sa altında kal", en2: "Stay under 100 km/h" },
      { id: "nem", to: "Kahta", tr: "Nemrut gün doğumu", en: "Nemrut sunrise", r: 4500, ni: 1, tr2: "Varışta gece olsun", en2: "Arrive at night" },
    ];
    const prog = () => NEW.filter((m) => V.done[m.id]).length;
    const hHtml = () => {
      let h = '<div style="margin-top:10px"><b>🗺 ' + Lz("Özel seferler", "Special trips") + " (" + prog() + "/" + NEW.length + ")</b></div>";
      NEW.forEach((m) => {
        const on = V.act === m.id,
          dn = V.done[m.id];
        h +=
          '<div class="rw"><span>' +
          (dn ? "✅ " : "") +
          Lz(m.tr, m.en) +
          " → " +
          m.to +
          "<br><small>" +
          Lz(m.tr2, m.en2) +
          "</small></span>" +
          (on
            ? "<span>▶ " + Lz("Aktif", "Active") + "</span>"
            : '<button data-v="' + m.id + '"' + (V.act ? " disabled" : "") + ">+" + Math.round(m.r * (dn ? 0.4 : 1)) + " ₺</button>") +
          "</div>";
      });
      if (V.act)
        h +=
          '<div class="rw"><span><small>' +
          Lz("Sefer iptal edilebilir (ödül yok).", "You can cancel the trip (no reward).") +
          '</small></span><button data-v="cancel">' +
          Lz("İptal", "Cancel") +
          "</button></div>";
      return h;
    };
    const vAct = (id) => {
      if (id === "cancel") {
        V.act = null;
        sx();
        gpRender();
        return;
      }
      const m = NEW.find((x) => x.id === id);
      if (!m || V.act) return;
      const cls = VT[vt].cls;
      if (0 && m.cl && ((m.cl === 3 && cls !== 3) || (m.cl === 1 && cls !== 1) || (m.cl === 2 && cls !== 2))) {
        toast("🚫 " + Lz("Bu sefer için uygun araç değil: ", "Wrong vehicle for this trip: ") + Lz(m.tr2, m.en2));
        return;
      }
      if (route.to === m.to || route.from === m.to) {
        toast("📍 " + Lz("Önce başka bir şehre git", "Go to another city first"));
        return;
      }
      V.act = id;
      V.mx = 0;
      V.dm0 = dmg;
      V.vt = vt;
      try {
        newRoute(route.to, m.to);
      } catch (e) {
        V.act = null;
        return;
      }
      sx();
      toast("🗺 " + Lz("Sefer başladı: ", "Trip started: ") + Lz(m.tr, m.en) + " → " + m.to);
      try {
        save();
      } catch (e) {}
      try {
        gpRender();
      } catch (e) {}
    };
    {
      const g0 = gpRender;
      gpRender = function () {
        g0();
        try {
          const el = $("#tg-gp");
          if (!el || gpTab !== "m") return;
          el.insertAdjacentHTML("beforeend", hHtml());
          el.querySelectorAll("[data-v]").forEach((b) => {
            b.onclick = () => vAct(b.dataset.v);
          });
        } catch (e) {}
      };
    }
    {
      const u0 = update;
      update = function (dt) {
        const n0 = ST.deliv,
          pTo = route.to,
          pre = { el: route.el, lim: route.limit };
        u0(dt);
        try {
          if (V.act && play && !foot && !fy && !G.dataset.s) {
            V.mx = Math.max(V.mx || 0, (speed / MS) * 120);
            V.dm1 = Math.max(V.dm1 || 0, dmg - (V.dm0 || 0));
          }
          if (V.act && ST.deliv > n0) {
            const m = NEW.find((x) => x.id === V.act);
            V.act = null;
            if (m && pTo === m.to) {
              const bad = (m.dm != null && (V.dm1 || 0) > m.dm) || (m.mx != null && V.mx > m.mx) || (m.tm && pre.el > pre.lim) || (m.ni && NF < 0.45);
              if (bad) {
                toast("🗺 " + Lz("Sefer şartı tutmadı: bonus yok", "Trip terms not met: no bonus"));
              } else {
                const first = !V.done[m.id],
                  r = Math.round(m.r * (first ? 1 : 0.4));
                money += r;
                V.done[m.id] = 1;
                V.n = (V.n || 0) + 1;
                toast("🗺 " + Lz("Sefer tamam: ", "Trip complete: ") + Lz(m.tr, m.en) + " +" + r + " ₺");
              }
            }
            V.dm1 = 0;
            sx();
          }
        } catch (e) {}
      };
    }
    try {
      if (!window.__v71ac) {
        window.__v71ac = 1;
        AC.push(
          { id: "b32", t: "🗺 3 özel sefer tamamla", f: () => prog() >= 3 },
          { id: "b33", t: "🗺 12 özel seferin hepsi", f: () => prog() >= 12 },
          {
            id: "b34",
            t: "🚙 Emektar'ın kaportasını yenile",
            f: () => {
              try {
                return !!(X2.modB && X2.modB.w1);
              } catch (e) {
                return false;
              }
            },
          },
        );
      }
    } catch (e) {}
    window.__v71 = { NEW, V, vAct };
    try {
      PR.unshift(["Özel seferler", "Special trips"], ["Sefer şartı tutmadı: bonus yok", "Trip terms not met: no bonus"]);
    } catch (e) {}
  }

  /* v72: yeni ana menü ve ayrı duraklatma ekranı */
  {
    const Lz = (a, b) => (LANG === "en" ? b : a),
      fm = (n) => Math.round(n).toLocaleString("tr-TR");
    const css = document.createElement("style");
    css.textContent = `
#zps{display:none;position:absolute;inset:0;z-index:56;align-items:center;justify-content:center;background:radial-gradient(ellipse at 50% 40%,rgba(10,16,38,.55),rgba(4,6,16,.9)),rgba(0,0,0,.2);backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px);padding:12px;box-sizing:border-box}
#g[data-s=pause] #zps{display:flex}
#zps .pc{width:min(92%,470px);max-height:100%;overflow:auto;border-radius:22px;padding:16px 16px 14px;background:linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,.04)),rgba(12,18,38,.82);border:1px solid rgba(255,255,255,.28);box-shadow:0 18px 60px rgba(0,0,0,.65),inset 0 1px 0 rgba(255,255,255,.3);animation:zin .35s cubic-bezier(.2,.9,.3,1.2) both}
#zps h2{margin:0 0 2px;font-size:clamp(20px,5vw,26px);letter-spacing:.2em;font-weight:900;color:#fff;text-align:center}
#zps .sub{text-align:center;font-size:12px;opacity:.75;margin-bottom:10px;letter-spacing:.04em}
#zps .st{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:10px}
#zps .st div{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);border-radius:12px;padding:6px 2px;text-align:center;font-size:10px;opacity:.95;line-height:1.25}
#zps .st b{display:block;font-size:15px;color:#ffd54f}
#zps .trip{font-size:12px;text-align:center;margin-bottom:10px;padding:6px 8px;border-radius:10px;background:rgba(255,193,7,.12);border:1px dashed rgba(255,213,79,.5)}
#zps .bt{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#zps button{font:inherit;color:#fff;font-weight:800;font-size:14px;padding:12px 8px;border-radius:14px;background:linear-gradient(180deg,rgba(255,255,255,.2),rgba(255,255,255,.05)),rgba(20,30,58,.7);border:1px solid rgba(255,255,255,.28);box-shadow:0 3px 10px rgba(0,0,0,.45)}
#zps button:active{transform:scale(.96)}
#zps .rs{grid-column:1/-1;font-size:17px;padding:14px;background:linear-gradient(180deg,#ffd54f,#ff9800);color:#2a1700;border-color:#ffe082;box-shadow:0 0 22px rgba(255,160,0,.55),0 4px 12px rgba(0,0,0,.5)}
#zps .hm{grid-column:1/-1;opacity:.85;font-size:13px;padding:9px}
@keyframes zin{from{opacity:0;transform:translateY(16px) scale(.96)}to{opacity:1;transform:none}}
@keyframes zsh{0%{background-position:-200% 0}100%{background-position:200% 0}}
@keyframes zgl{0%,100%{box-shadow:0 0 14px rgba(255,160,0,.45),0 4px 14px rgba(0,0,0,.5)}50%{box-shadow:0 0 30px rgba(255,160,0,.85),0 4px 14px rgba(0,0,0,.5)}}
/* ana menü */
#mm .mk{animation:zin .5s both}
#mm .mr{display:grid!important;grid-template-columns:1fr 1fr;gap:7px;align-content:center}
#mm .mr>.mbtn{margin:0;animation:zin .5s both;min-width:0}
#mm #go{grid-column:1/-1;order:-2;animation:zin .5s .05s both,zgl 2.4s 1s infinite}
#mm #hubl{grid-column:1/-1;order:-1}
#mm #ins{grid-column:1/-1}
#mm .mr>#hp,#mm .mr>.lr,#mm .mr>.cp{grid-column:1/-1}
#mm #gb{animation-delay:.12s}#mm #mbn{animation-delay:.18s}#mm #st{animation-delay:.24s}#mm #zfree{animation-delay:.3s}
#zmc{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 6px;animation:zin .6s .15s both}
#zmc span{padding:5px 9px;font:900 11px AK,"Roboto Condensed",system-ui,sans-serif;letter-spacing:.03em;background:rgba(38,53,138,.78);border:2px solid #565d64;color:#fff;white-space:nowrap;box-shadow:0 2px 0 rgba(0,0,0,.5)}
#zmc b{color:#ffd54f}
#mm #mst,#mm .ml #mst{display:none!important}
@media (max-height:430px) and (orientation:landscape){#zps .pc{padding:10px 12px}#zps .st div{padding:3px 2px}#zps button{padding:8px 6px;font-size:13px}#zps .rs{padding:10px}#zps .sub{margin-bottom:6px}#zps .trip{margin-bottom:6px;padding:4px}#zps .st{margin-bottom:6px}#zmc span{padding:4px 7px;font-size:10px}}
`;
    document.head.appendChild(css);
    /* ana menü bilgi kartları */
    const ml = document.querySelector("#mm .ml");
    let mc = null;
    if (ml) {
      mc = document.createElement("div");
      mc.id = "zmc";
      const ms = ml.querySelector("#tg-mst");
      if (ms && ms.nextSibling) ml.insertBefore(mc, ms.nextSibling);
      else ml.appendChild(mc);
    }
    const fill = () => {
      if (!mc) return;
      let dq = "";
      try {
        const q = X2.v64 && X2.v64.dq;
        if (q) dq = "<span>📅 " + Lz("Günlük", "Daily") + " <b>" + q.q.filter((e) => e.d).length + "/3</b></span>";
      } catch (e) {}
      let sp = "";
      try {
        const n = Object.keys(X2.v71.done || {}).length;
        sp = "<span>🗺 " + Lz("Sefer", "Trips") + " <b>" + n + "/12</b></span>";
      } catch (e) {}
      mc.innerHTML =
        "<span>🚚 <b>" +
        VT[vt].name +
        "</b></span><span>🏁 <b>" +
        Math.round(ST.km || 0) +
        "</b> km</span><span>💰 <b>" +
        fm(money) +
        " ₺</b></span><span>📦 <b>" +
        (ST.deliv || 0) +
        "</b> " +
        Lz("teslimat", "deliveries") +
        "</span>" +
        sp +
        dq;
    };
    {
      const mi = mainInfo;
      mainInfo = function () {
        mi();
        try {
          fill();
        } catch (e) {}
      };
    }
    /* duraklatma ekranı */
    const ps = document.createElement("div");
    ps.id = "zps";
    ps.innerHTML =
      '<div class="pc"><h2>⏸ ' +
      Lz("DURAKLATILDI", "PAUSED") +
      '</h2><div class="sub" id="zpr"></div><div class="st" id="zpst"></div><div class="trip" id="zptr" hidden></div><div class="bt"><button class="rs" id="zpgo">▶ ' +
      Lz("Yola devam et", "Resume") +
      '</button><button id="zpg">🏪 ' +
      Lz("Garaj", "Garage") +
      '</button><button id="zpm">🎯 ' +
      Lz("Görevler", "Missions") +
      '</button><button id="zpset">⚙ ' +
      Lz("Ayarlar", "Settings") +
      '</button><button id="zpsn">🔊 ' +
      Lz("Ses", "Sound") +
      '</button><button class="hm" id="zphm">🏠 ' +
      Lz("Ana menü", "Main menu") +
      "</button></div></div>";
    G.appendChild(ps);
    let PB = false;
    const s0 = setScr;
    const pfill = () => {
      try {
        const T = (id, t) => {
          const e = $(id);
          if (e) e.textContent = t;
        };
        T("#zps h2", "⏸ " + Lz("DURAKLATILDI", "PAUSED"));
        T("#zpgo", "▶ " + Lz("Yola devam et", "Resume"));
        T("#zpg", "🏪 " + Lz("Garaj", "Garage"));
        T("#zpm", "🎯 " + Lz("Görevler", "Missions"));
        T("#zpset", "⚙ " + Lz("Ayarlar", "Settings"));
        T("#zphm", "🏠 " + Lz("Ana menü", "Main menu"));
        const left = Math.max(0, Math.round((route.start + route.len - pos) / UPK));
        $("#zpr").textContent = route.from + " → " + route.to + " · " + Lz("kalan ", "left ") + left + " km";
        const fp = Math.round((fuel / TANK) * 100);
        $("#zpst").innerHTML =
          "<div><b>" +
          Math.round((speed / MS) * 120) +
          "</b>km/sa</div><div><b>" +
          fp +
          "%</b>" +
          Lz("yakıt", "fuel") +
          "</div><div><b>" +
          Math.round(dmg) +
          "%</b>" +
          Lz("hasar", "damage") +
          "</div><div><b>" +
          fm(money) +
          "</b>₺</div>";
        const t = $("#zptr"),
          V = X2.v71;
        if (V && V.act) {
          const m = window.__v71 && window.__v71.NEW.find((x) => x.id === V.act);
          t.hidden = false;
          t.textContent = "🗺 " + Lz("Aktif sefer: ", "Active trip: ") + (m ? Lz(m.tr, m.en) + " → " + m.to : "");
        } else t.hidden = true;
        $("#zpsn").textContent = (muted ? "🔇 " : "🔊 ") + Lz("Ses", "Sound");
      } catch (e) {}
    };
    setScr = function (s) {
      s = s || "";
      const prev = G.dataset.s || "";
      if (s === "main" && PB && (prev === "set" || prev === "gar")) {
        PB = false;
        s = "pause";
      } else if ((s === "set" || s === "gar") && prev === "pause") PB = true;
      else if ((s === "set" || s === "gar") && prev === "main") PB = false;
      const r = s0(s);
      if (s === "pause") pfill();
      return r;
    };
    const resume = () => {
      PB = false;
      tBase = null;
      play = true;
      setScr("");
      try {
        startAudio();
      } catch (e) {}
    };
    $("#tg-mb").onclick = () => {
      const s = G.dataset.s;
      if (s === "pause") {
        resume();
        return;
      }
      if (s) return;
      play = false;
      try {
        save();
      } catch (e) {}
      setScr("pause");
    };
    $("#zpgo").onclick = resume;
    $("#zpg").onclick = () => {
      gpTab = "g";
      setScr("gar");
      gpRender();
    };
    $("#zpm").onclick = () => {
      gpTab = "m";
      setScr("gar");
      gpRender();
    };
    $("#zpset").onclick = () => setScr("set");
    $("#zpsn").onclick = () => {
      $("#tg-sb").click();
      pfill();
    };
    $("#zphm").onclick = () => {
      PB = false;
      s0("main");
    };
    let escS = "";
    addEventListener(
      "keydown",
      (e) => {
        escS = G.dataset.s || "";
      },
      true,
    );
    addEventListener("keydown", (e) => {
      if (e.code === "Escape") {
        if (escS === "pause") {
          resume();
        } else if (!escS && !G.dataset.s && play && !foot && !fy && !(document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))) {
          $("#tg-mb").click();
        }
      }
    });
    try {
      mainInfo();
    } catch (e) {}
    try {
      PR.unshift(["DURAKLATILDI", "PAUSED"]);
    } catch (e) {}
  }

  /* v73: ilerleme sistemi - sürücü seviyesi (XP), seviye ödülleri, kuponlar, haftalık hedefler */
  {
    const Lz = (a, b) => (LANG === "en" ? b : a),
      sx = () => {
        try {
          sx2();
        } catch (e) {}
      },
      fm = (n) => Math.round(n).toLocaleString("tr-TR"),
      Z = (X2.v73 = X2.v73 || { lv: -1, cr: 0, cf: 0, w: null }),
      MAXL = 50;
    const TT = [
      ["Çaylak", "Rookie"],
      ["Şoför", "Driver"],
      ["Yolcu", "Wayfarer"],
      ["Kaptan", "Captain"],
      ["Usta", "Master"],
      ["Yol Kurdu", "Road Wolf"],
      ["Efsane", "Legend"],
    ];
    const need = (l) => 120 + 70 * l + 4 * l * l; /* l. seviyeden l+1'e */
    const cum = (l) => {
      let s = 0;
      for (let i = 0; i < l; i++) s += need(i);
      return s;
    };
    const xp = () => {
      let s = Math.floor(ST.km || 0);
      s += (ST.deliv || 0) * 40 + (ach ? ach.length : 0) * 30;
      try {
        s += ((X2.v71 && X2.v71.n) || 0) * 120;
      } catch (e) {}
      try {
        s += ((X2.v64 && X2.v64.qn) || 0) * 100;
      } catch (e) {}
      try {
        s += Math.max(0, ((X2.v67 && X2.v67.sy && X2.v67.sy.i) || -1) + 1) * 80;
      } catch (e) {}
      return s;
    };
    const lvOf = (x) => {
      let l = 0;
      while (l < MAXL && x >= cum(l + 1)) l++;
      return l;
    };
    const title = (l) => TT[Math.min(TT.length - 1, Math.floor(l / 8))];
    const rew = (l) => ({ m: 300 + 100 * l + (l % 10 === 0 ? 5000 : 0), cp: l % 5 === 0 ? (l % 10 === 0 ? "r" : "f") : null });
    const grant = (l) => {
      const r = rew(l);
      money += r.m;
      if (r.cp === "r") Z.cr++;
      else if (r.cp === "f") Z.cf++;
      return r;
    };
    const check = () => {
      const l = lvOf(xp());
      if (Z.lv < 0) {
        /* ilk kez: birikmiş ödüller */ let tot = 0;
        for (let i = 1; i <= l; i++) tot += grant(i).m;
        Z.lv = l;
        sx();
        if (l > 0) toast("⭐ " + Lz("Sürücü seviyesi sistemi: Sv. ", "Driver level system: Lv. ") + l + " · " + Lz("birikmiş ödül +", "back rewards +") + fm(tot) + " ₺");
        return;
      }
      while (Z.lv < l) {
        Z.lv++;
        const r = grant(Z.lv);
        sx();
        toast(
          "⭐ " +
            Lz("SEVİYE ATLADIN! Sv. ", "LEVEL UP! Lv. ") +
            Z.lv +
            " · " +
            Lz(title(Z.lv)[0], title(Z.lv)[1]) +
            " +" +
            fm(r.m) +
            " ₺" +
            (r.cp ? (r.cp === "r" ? " 🔧 +1" : " ⛽ +1") : ""),
        );
      }
    };
    /* haftalık hedefler */
    const wk = () => Math.floor((Date.now() / 864e5 + 3) / 7);
    const WG = [
      { id: "km", tr: "Bu hafta {n} km sür", en: "Drive {n} km this week", g: 150, r: 2500, v: () => Math.floor(ST.km || 0) },
      { id: "dl", tr: "Bu hafta {n} şehre ulaş", en: "Make {n} deliveries this week", g: 5, r: 3000, v: () => ST.deliv || 0 },
      {
        id: "tp",
        tr: "Bu hafta {n} özel sefer tamamla",
        en: "Complete {n} special trips this week",
        g: 2,
        r: 3500,
        v: () => {
          try {
            return X2.v71.n || 0;
          } catch (e) {
            return 0;
          }
        },
      },
    ];
    const wInit = () => {
      const k = wk();
      if (!Z.w || Z.w.k !== k) {
        Z.w = { k, b: { km: Math.floor(ST.km || 0), dl: ST.deliv || 0, tp: (X2.v71 && X2.v71.n) || 0 }, d: {}, all: 0 };
        sx();
      }
    };
    const wCheck = () => {
      wInit();
      let n = 0;
      for (const g of WG) {
        if (!Z.w.d[g.id] && g.v() - Z.w.b[g.id] >= g.g) {
          Z.w.d[g.id] = 1;
          money += g.r;
          toast("🗓 " + Lz("Haftalık hedef tamam: ", "Weekly goal done: ") + Lz(g.tr, g.en).replace("{n}", g.g) + " +" + fm(g.r) + " ₺");
          sx();
        }
        if (Z.w.d[g.id]) n++;
      }
      if (n === WG.length && !Z.w.all) {
        Z.w.all = 1;
        money += 4000;
        Z.cf++;
        Z.cr++;
        toast("🎁 " + Lz("Tüm haftalık hedefler! +4.000 ₺ ve 2 kupon", "All weekly goals! +4,000 ₺ and 2 coupons"));
        sx();
      }
    };
    setInterval(() => {
      try {
        if (!play || G.dataset.s) return;
        check();
        wCheck();
      } catch (e) {}
    }, 2000);
    try {
      setTimeout(() => {
        check();
        wCheck();
      }, 1500);
    } catch (e) {}
    /* kuponlar */
    const useC = (k) => {
      if (k === "r") {
        if (Z.cr < 1) {
          toast("🔧 " + Lz("Tamir kuponun yok", "No repair coupon"));
          return;
        }
        if (dmg < 1 && !flat) {
          toast("🔧 " + Lz("Araç zaten sağlam", "Car is already fine"));
          return;
        }
        Z.cr--;
        dmg = 0;
        flat = false;
        toast("🔧 " + Lz("Tamir kuponu kullanıldı: araç onarıldı", "Repair coupon used: car repaired"));
      } else {
        if (Z.cf < 1) {
          toast("⛽ " + Lz("Yakıt kuponun yok", "No fuel coupon"));
          return;
        }
        if (fuel >= TANK - 1) {
          toast("⛽ " + Lz("Depo zaten dolu", "Tank is already full"));
          return;
        }
        Z.cf--;
        fuel = TANK;
        toast("⛽ " + Lz("Yakıt kuponu kullanıldı: depo doldu", "Fuel coupon used: tank full"));
      }
      sx();
      try {
        save();
      } catch (e) {}
      try {
        if (G.dataset.s === "pause") {
          pf();
        } else gpRender();
      } catch (e) {}
    };
    /* Görevler sekmesi paneli */
    const pHtml = () => {
      const x = xp(),
        l = lvOf(x),
        a = cum(l),
        b = cum(l + 1),
        pc = l >= MAXL ? 100 : Math.round(((x - a) / (b - a)) * 100),
        t = title(l),
        nr = rew(l + 1);
      wInit();
      let h =
        '<div style="margin-top:6px"><b>⭐ ' +
        Lz("Sürücü seviyesi", "Driver level") +
        " " +
        l +
        " · " +
        Lz(t[0], t[1]) +
        '</b></div><div style="height:12px;background:rgba(255,255,255,.12);border:2px solid #565d64;margin:4px 0"><div style="height:100%;width:' +
        pc +
        '%;background:linear-gradient(90deg,#ff9800,#ffd54f)"></div></div><div style="font-size:12px;opacity:.85">' +
        (l >= MAXL
          ? Lz("Maksimum seviye!", "Max level!")
          : fm(x - a) + " / " + fm(b - a) + " XP · " + Lz("sonraki ödül: ", "next reward: ") + fm(nr.m) + " ₺" + (nr.cp ? (nr.cp === "r" ? " 🔧" : " ⛽") : "")) +
        "</div>" +
        '<div style="font-size:11px;opacity:.7">' +
        Lz("XP: km, varış, rozet, sefer, günlük görev ve hikâye", "XP: km, deliveries, badges, trips, daily quests and story") +
        "</div>" +
        '<div class="rw"><span>🎟 ' +
        Lz("Kuponlar", "Coupons") +
        ": 🔧 " +
        Z.cr +
        " · ⛽ " +
        Z.cf +
        '</span><span><button data-q="r">🔧 ' +
        Lz("Tamir", "Repair") +
        '</button> <button data-q="f">⛽ ' +
        Lz("Yakıt", "Fuel") +
        "</button></span></div>" +
        '<div style="margin-top:8px"><b>🗓 ' +
        Lz("Haftalık hedefler", "Weekly goals") +
        "</b></div>";
      for (const g of WG) {
        const v = Math.min(g.g, g.v() - Z.w.b[g.id]),
          d = Z.w.d[g.id];
        h +=
          '<div class="rw"><span>' + (d ? "✅ " : "") + Lz(g.tr, g.en).replace("{n}", g.g) + " <b>" + v + "/" + g.g + "</b></span><span>+" + fm(g.r) + " ₺</span></div>";
      }
      h += '<div style="font-size:11px;opacity:.75">' + Lz("Hepsi tamamlanırsa +4.000 ₺ ve 2 kupon", "Finish all: +4,000 ₺ and 2 coupons") + "</div>";
      return h;
    };
    {
      const g0 = gpRender;
      gpRender = function () {
        g0();
        try {
          const el = $("#tg-gp");
          if (!el || gpTab !== "m") return;
          const d = document.createElement("div");
          d.innerHTML = pHtml();
          const f = el.querySelector(".tabs");
          let ref = f ? f.nextElementSibling : null;
          while (ref && ref.tagName === "B" && false) ref = ref.nextElementSibling;
          el.appendChild(d);
          d.querySelectorAll("[data-q]").forEach((b) => (b.onclick = () => useC(b.dataset.q)));
        } catch (e) {}
      };
    }
    /* menü kartı ve pause */
    const lvChip = () => {
      const x = xp(),
        l = lvOf(x),
        t = title(l);
      return "⭐ <b>" + Lz("Sv.", "Lv.") + " " + l + "</b> " + Lz(t[0], t[1]);
    };
    {
      const mi = mainInfo;
      mainInfo = function () {
        mi();
        try {
          const mc = $("#zmc");
          if (mc && !mc.querySelector(".zlv")) {
            const s = document.createElement("span");
            s.className = "zlv";
            mc.insertBefore(s, mc.firstChild);
          }
          const e = mc && mc.querySelector(".zlv");
          if (e) e.innerHTML = lvChip();
        } catch (e) {}
      };
    }
    let pf = () => {};
    try {
      const ps = $("#zps");
      if (ps) {
        const bt = ps.querySelector(".bt");
        const row = document.createElement("div");
        row.id = "zpcp";
        row.style.cssText = "grid-column:1/-1;display:flex;gap:8px;align-items:center;justify-content:space-between;font-size:12px";
        row.innerHTML =
          '<span id="zplv"></span><span><button id="zpcr" style="padding:6px 10px;font-size:12px"></button> <button id="zpcf" style="padding:6px 10px;font-size:12px"></button></span>';
        bt.insertBefore(row, bt.firstChild);
        pf = () => {
          const x = xp(),
            l = lvOf(x),
            a = cum(l),
            b = cum(l + 1);
          $("#zplv").innerHTML = lvChip() + " <small>(" + (l >= MAXL ? "MAX" : fm(x - a) + "/" + fm(b - a) + " XP") + ")</small>";
          $("#zpcr").textContent = "🔧 " + Z.cr;
          $("#zpcf").textContent = "⛽ " + Z.cf;
          $("#zpcr").title = Lz("Tamir kuponu", "Repair coupon");
          $("#zpcf").title = Lz("Yakıt kuponu", "Fuel coupon");
        };
        $("#zpcr").onclick = () => useC("r");
        $("#zpcf").onclick = () => useC("f");
        new MutationObserver(() => {
          if (G.dataset.s === "pause") pf();
        }).observe(G, { attributes: true, attributeFilter: ["data-s"] });
      }
    } catch (e) {}
    window.__lvl = { xp, lvOf, cum, Z, check, useC, wCheck, WG, rew };
  }

  /* v74: düşük kalite modu + otomatik performans algılama */
  {
    const Lz = (a, b) => (LANG === "en" ? b : a),
      sv = () => {
        try {
          sx2();
        } catch (e) {}
      };
    let low = !!X2.low,
      fc = 0,
      lastR = 0,
      fa = [],
      autoT = 0;
    const apply = () => {
      low = !!X2.low;
      if (low) {
        if (X2.gfxS == null) X2.gfxS = X2.gfx || 0;
        X2.gfx = 0;
        D = 90;
      } else {
        if (X2.gfxS != null) {
          X2.gfx = X2.gfxS;
          X2.gfxS = null;
        }
        D = 140;
      }
      try {
        document.body.classList.toggle("zlow", low);
      } catch (e) {}
      try {
        rs();
      } catch (e) {}
      sv();
    };
    {
      const r0 = rs;
      rs = function () {
        r0();
        try {
          if (low) {
            const k = Math.max(1, H / 480);
            cv.width = Math.max(1, Math.round(W / k));
            cv.height = Math.max(1, Math.round(H / k));
            cx.setTransform(cv.width / W, 0, 0, cv.height / H, 0, 0);
            cvH.width = W;
            cvH.height = H;
            cxH.setTransform(1, 0, 0, 1, 0, 0);
          }
        } catch (e) {}
      };
    }
    /* düşük modda en çok ~30 kare/sn çiz (güncelleme tam hızda sürer) */
    {
      const rd = render;
      render = function () {
        if (low && !G.dataset.s) {
          const n = performance.now();
          if (n - lastR < 30) return;
          lastR = n;
        }
        rd();
      };
    }
    {
      let lh = 0;
      const h0 = hud;
      hud = function () {
        if (low) {
          const n = performance.now();
          if (n - lh < 66) return;
          lh = n;
        }
        h0();
      };
    }
    /* otomatik: 6 sn ortalama 28 fps altındaysa öner/aç */
    {
      let l = performance.now(),
        acc = 0,
        n = 0;
      const tick = (t) => {
        requestAnimationFrame(tick);
        const d = t - l;
        l = t;
        if (!play || G.dataset.s || document.hidden || d > 500) {
          acc = 0;
          n = 0;
          return;
        }
        acc += d;
        n++;
        if (acc > 6000) {
          const f = n / (acc / 1000);
          acc = 0;
          n = 0;
          if (!low && X2.lowA !== 0 && f < 26 && ++autoT >= 2) {
            autoT = 0;
            X2.low = 1;
            apply();
            toast(
              "⚡ " +
                Lz(
                  "Oyun yavaş çalıştığı için Düşük kalite modu açıldı (Ayarlar'dan kapatabilirsin)",
                  "Low quality mode turned on because the game was slow (turn off in Settings)",
                ),
            );
          } else if (f >= 26) autoT = 0;
          window.__fps = Math.round(f);
        }
      };
      requestAnimationFrame(tick);
    }
    const mk = () => {
      const bx = [...document.querySelectorAll("div")].find((d) => d.firstChild && d.firstChild.tagName === "B" && /Ekstralar/.test(d.firstChild.textContent));
      if (!bx) return;
      const l = document.createElement("label");
      l.style.cssText = "display:flex;gap:8px;align-items:center;margin:4px 0;flex-wrap:wrap";
      const t = document.createElement("span");
      t.textContent = "⚡ Düşük kalite: ";
      const s = document.createElement("select");
      s.id = "zlowsel";
      s.style.cssText = 'font:700 12px AK,"Roboto Condensed",system-ui,sans-serif;background:#1f2327;color:#fff;border:2px solid #565d64;padding:3px 5px';
      [
        ["0", "Kapalı"],
        ["1", "Açık (hızlı)"],
        ["a", "Otomatik"],
      ].forEach(([v, n]) => {
        const o = document.createElement("option");
        o.value = v;
        o.textContent = n;
        s.appendChild(o);
      });
      s.value = X2.low ? "1" : X2.lowA === 0 ? "0" : "a";
      if (X2.lowA == null && !X2.low) s.value = "a";
      s.onchange = () => {
        if (s.value === "1") {
          X2.lowA = 0;
          X2.low = 1;
        } else if (s.value === "0") {
          X2.lowA = 0;
          X2.low = 0;
        } else {
          X2.lowA = null;
          X2.low = 0;
        }
        apply();
        toast("⚡ " + Lz("Düşük kalite: ", "Low quality: ") + s.options[s.selectedIndex].text);
      };
      l.appendChild(t);
      l.appendChild(s);
      bx.appendChild(l);
    };
    mk();
    addEventListener("resize", () => {
      if (low)
        setTimeout(() => {
          try {
            rs();
          } catch (e) {}
        }, 80);
    });
    try {
      PR.unshift(["⚡ Düşük kalite: ", "⚡ Low quality: "], ["Açık (hızlı)", "On (fast)"], ["Otomatik", "Auto"]);
    } catch (e) {}
    if (low) apply();
    window.__low = { apply, get: () => low };
  }

  /* v75: eco sürüş etiketi, otostopçu inme baloncuğu, giriş hikâyesi ve bölüm kartları */
  {
    const Lz = (a, b) => (LANG === "en" ? b : a),
      sx = () => {
        try {
          sx2();
        } catch (e) {}
      },
      Y = (X2.v75 = X2.v75 || {}),
      live = () => play && !foot && !fy && !G.dataset.s;
    /* ---------- 12: sürüş stili etiketi ---------- */
    let sty = { t: "", c: "#8bc34a" },
      lSp = 0,
      accS = 0,
      stT = 0;
    const STY = [
      ["🌿", "ECO SÜRÜŞ", "ECO DRIVING", "#8bc34a"],
      ["🐢", "YAVAŞ", "SLOW", "#90a4ae"],
      ["🛑", "SERT FREN", "HARD BRAKE", "#ef5350"],
      ["🔥", "AGRESİF", "AGGRESSIVE", "#ff9800"],
      ["⚡", "HIZLI", "FAST", "#ffd54f"],
      ["💤", "RÖLANTİ", "IDLE", "#78909c"],
      ["🌧", "ISLAK YOL", "WET ROAD", "#4fc3f7"],
    ];
    {
      const u0 = update;
      update = function (dt) {
        const s0 = speed;
        u0(dt);
        try {
          if (!live() || dt <= 0 || dt > 0.2) return;
          const a = (speed - s0) / dt / MS;
          accS += (a - accS) * Math.min(1, dt * 3);
          stT -= dt;
          if (stT > 0) return;
          stT = 0.25;
          const k = (speed / MS) * 120;
          let i;
          if (k < 3) i = 5;
          else if (keys.dn && accS < -0.45 && k > 50) i = 2;
          else if (accS > 0.5 || (Math.abs(st) > 0.8 && k > 90)) i = 3;
          else if (k > 120) i = 4;
          else if (rn > 0.3 && k > 40) i = 6;
          else if (k < 30) i = 1;
          else if (Math.abs(accS) < 0.25) i = 0;
          else i = 1;
          const e = STY[i];
          sty = { t: e[0] + " " + Lz(e[1], e[2]), c: e[3] };
        } catch (e) {}
      };
    }
    {
      const r0 = render;
      render = function () {
        r0();
        try {
          return;
          const r = H * 0.108,
            x = W * 0.34 + r * 1.2,
            y = H * 0.9 - r * 0.55;
          cx.save();
          cx.font = "900 " + Math.max(10, H * 0.034) + 'px AK,"Roboto Condensed",system-ui,sans-serif';
          cx.textBaseline = "middle";
          cx.textAlign = "left";
          const w = cx.measureText(sty.t).width + H * 0.04,
            h = H * 0.062;
          cx.fillStyle = "rgba(8,12,30,.72)";
          cx.fillRect(x, y - h / 2, w, h);
          cx.strokeStyle = sty.c;
          cx.lineWidth = 2;
          cx.strokeRect(x, y - h / 2, w, h);
          cx.fillStyle = sty.c;
          cx.fillText(sty.t, x + H * 0.02, y + 1);
          cx.restore();
        } catch (e) {}
      };
    }
    /* ---------- 11: otostopçu inme baloncuğu ---------- */
    const bub = document.createElement("div");
    bub.id = "zpb";
    bub.style.cssText =
      "position:absolute;z-index:30;pointer-events:none;display:none;padding:7px 11px;max-width:42%;font:800 13px system-ui,sans-serif;color:#222;background:#fff;border:2px solid #222;border-radius:14px;box-shadow:0 3px 10px rgba(0,0,0,.45);transition:opacity .25s";
    bub.innerHTML =
      '<span></span><i style="position:absolute;left:18px;bottom:-9px;width:14px;height:14px;background:#fff;border-right:2px solid #222;border-bottom:2px solid #222;transform:rotate(45deg)"></i>';
    G.appendChild(bub);
    const QS = [
      ["Abi, şurada ineceğim! 🙋", "Here is fine, I get off!"],
      ["Müsait bir yerde bırakır mısın? 🙂", "Could you drop me off here?"],
      ["Burası güzel, ineceğim abi!", "This is my stop, boss!"],
      ["Yaklaştık galiba, yavaşla biraz 👋", "Almost there, slow down a bit 👋"],
    ];
    let near = 0,
      preSp = 0,
      qi = 0;
    {
      const px0 = paxX;
      paxX = function () {
        let b = px0();
        try {
          if (pax && near > 0) {
            const m = Math.min(1, near);
            b += (rhd ? -1 : 1) * W * 0.07 * m * m * (3 - 2 * m);
          }
        } catch (e) {}
        return b;
      };
    }
    {
      const u0 = update;
      update = function (dt) {
        const had = pax,
          sp = speed;
        try {
          if (pax) {
            const rem = pax.until - pos,
              win = UPK * 3;
            if (rem < win && rem > 0) {
              if (near <= 0) {
                qi = Math.floor(Math.random() * QS.length);
                try {
                  beep && beep(880, 0.1);
                } catch (e) {}
              }
              near = Math.min(1.4, near + dt * 1.5);
            } else if (rem >= win) near = 0;
          } else near = Math.max(0, near - dt * 3);
        } catch (e) {}
        const m0 = money;
        u0(dt);
        try {
          if (had && !pax && dt > 0) {
            near = 0;
            if (!had.thief && sp < MS * 0.25 && money > m0) {
              const tip = Math.max(5, Math.round((money - m0) * 0.3));
              money += tip;
              toast("💝 " + Lz("Yavaşlayıp güvenle indirdin: bahşiş +", "You slowed down and let them off safely: tip +") + tip + " ₺");
            }
          }
        } catch (e) {}
      };
    }
    setInterval(() => {
      try {
        const on = pax && near > 0.15 && live() && !pax.thief;
        if (!on) {
          if (bub.style.display !== "none") bub.style.display = "none";
          return;
        }
        const t = Lz(QS[qi][0], QS[qi][1]),
          sp = bub.firstChild;
        if (sp.textContent !== t) sp.textContent = t;
        bub.style.display = "block";
        const gx = (paxX() / W) * 100;
        bub.style.left = Math.max(2, Math.min(56, gx - 12)) + "%";
        bub.style.top = camMode === 1 ? "34%" : "46%";
      } catch (e) {}
    }, 150);
    /* ---------- 8: giriş hikâyesi + bölüm kartları ---------- */
    const css = document.createElement("style");
    css.textContent =
      '#zintro{position:absolute;inset:0;z-index:90;display:none;background:#05070f;color:#fff;align-items:center;justify-content:center;text-align:center;padding:6%;box-sizing:border-box;flex-direction:column;cursor:pointer}#zintro.on{display:flex}#zintro .tx{font:800 clamp(16px,3.4vw,26px)/1.5 AK,"Roboto Condensed",system-ui,sans-serif;max-width:760px;min-height:4.5em;text-shadow:0 0 14px rgba(255,160,0,.5)}#zintro .tt{font:900 clamp(12px,2.4vw,16px) AK,"Roboto Condensed",system-ui,sans-serif;letter-spacing:.35em;color:#ff9800;margin-bottom:14px;opacity:.9}#zintro .sk{position:absolute;right:14px;top:12px;padding:7px 12px;border:2px solid #565d64;background:rgba(21,24,27,.8);color:#fff;font:800 12px AK,"Roboto Condensed",system-ui,sans-serif}#zintro .dots{margin-top:16px;display:flex;gap:7px}#zintro .dots i{width:9px;height:9px;background:#333;border-radius:50%}#zintro .dots i.a{background:#ff9800}#zintro .bar{position:absolute;left:0;right:0;height:11%;background:#000}#zintro .bar.t{top:0}#zintro .bar.b{bottom:0}#g.zi .ztut{display:none!important}#zch3{position:absolute;left:0;right:0;top:20%;z-index:80;text-align:center;pointer-events:none;opacity:0;transition:opacity .6s;background:linear-gradient(90deg,transparent,rgba(0,0,0,.72) 20%,rgba(0,0,0,.72) 80%,transparent);padding:14px 0}#zch3.on{opacity:1}#zch3 b{display:block;font:900 clamp(11px,2.2vw,15px) AK,"Roboto Condensed",system-ui,sans-serif;letter-spacing:.4em;color:#ff9800}#zch3 span{display:block;font:900 clamp(20px,5vw,38px) AK,"Roboto Condensed",system-ui,sans-serif;color:#fff;text-shadow:0 0 20px rgba(255,160,0,.6)}#zch3 small{display:block;font:700 clamp(11px,2vw,14px) AK,"Roboto Condensed",system-ui,sans-serif;opacity:.85;margin-top:4px}';
    document.head.appendChild(css);
    const it = document.createElement("div");
    it.id = "zintro";
    it.innerHTML =
      '<div class="bar t"></div><div class="bar b"></div><button class="sk"></button><div class="tt">ASPHALT KING</div><div class="tx"></div><div class="dots"></div>';
    G.appendChild(it);
    const ch3 = document.createElement("div");
    ch3.id = "zch3";
    ch3.innerHTML = "<b></b><span></span><small></small>";
    G.appendChild(ch3);
    const IP = [
      ["Dedenden kalan eski araba yıllardır garajda bekliyordu. Adı Emektar'dı.", "Your grandfather's old car had waited in the garage for years. Its name was Emektar."],
      ["Torpidosunda bir defter buldun: dedenin yarım kalan Türkiye gezisi.", "In the glovebox you found a notebook: his unfinished journey across Turkey."],
      [
        "Her şehirde görülecek bir şey yazmıştı: Isparta'da gül bahçesi, Aydın'da incir, Van'da bir kedi.",
        "For every city he wrote one thing to see: roses in Isparta, figs in Aydın, a cat in Van.",
      ],
      ["Yolda insanlar seni bekliyor. Kimi memleketine gidecek, kimi bir emanet yollayacak.", "People wait along the way. Some need a ride home, some have a parcel to send."],
      ["Kontağı çevir. Defteri birlikte tamamlayalım.", "Turn the key. Let's finish the notebook together."],
    ];
    let ii = -1,
      ty = null,
      tm = null,
      was = false;
    const stopT = () => {
      clearInterval(ty);
      clearTimeout(tm);
    };
    const show = (i) => {
      stopT();
      ii = i;
      const tx = it.querySelector(".tx"),
        d = it.querySelector(".dots");
      d.innerHTML = IP.map((_, k) => '<i class="' + (k === i ? "a" : "") + '"></i>').join("");
      it.querySelector(".sk").textContent = Lz("Atla ▶▶", "Skip ▶▶");
      if (i >= IP.length) {
        end();
        return;
      }
      const s = Lz(IP[i][0], IP[i][1]);
      let n = 0;
      tx.textContent = "";
      ty = setInterval(() => {
        n += 2;
        tx.textContent = s.slice(0, n);
        if (n >= s.length) {
          clearInterval(ty);
          tm = setTimeout(() => show(i + 1), 2600);
        }
      }, 32);
    };
    const end = () => {
      stopT();
      it.classList.remove("on");
      Y.intro = 1;
      sx();
      if (was) {
        tBase = null;
        play = true;
      }
      was = false;
      G.classList.remove("zi");
      try {
        const S = window.__story;
        if (S && S.sy().i < 0) {
          Y.pend = 1;
          sx();
        }
      } catch (e) {}
    };
    setInterval(() => {
      try {
        if (!Y.pend || !live() || !X2.tutDone || it.classList.contains("on")) return;
        const S = window.__story;
        Y.pend = 0;
        sx();
        if (S && S.sy().i < 0) {
          S.begin();
          setTimeout(() => card(1), 600);
        }
      } catch (e) {}
    }, 1500);
    const intro = () => {
      if (it.classList.contains("on")) return;
      was = play && !G.dataset.s;
      if (was) play = false;
      G.classList.add("zi");
      it.classList.add("on");
      show(0);
    };
    it.onclick = (e) => {
      if (e.target.classList.contains("sk")) {
        end();
        return;
      }
      if (ii < IP.length) {
        stopT();
        show(ii + 1);
      }
    };
    const CH = [
      null,
      [
        "BÖLÜM 1",
        "Yolcu",
        "Emektar çalıştı. Önünde koca bir ülke var.",
        "CHAPTER 1",
        "Apprentice",
        "You took the wheel. Your first deliveries are waiting.",
      ],
      [
        "BÖLÜM 2",
        "Yolların Efendisi",
        "Defterin yaprakları doluyor.",
        "CHAPTER 2",
        "Master of the Roads",
        "Your name is spreading through the cities. So are your rivals.",
      ],
      ["BÖLÜM 3", "Asphalt King", "Dedenin gezisi tamamlanmak üzere.", "CHAPTER 3", "Asphalt King", "The final test: the whole country is watching."],
      ["FİNAL", "Yolların Kralı", "Artık sen Asphalt King'sin. Yollar senindir!", "FINALE", "King of the Roads", "You are the Asphalt King now. The roads are yours!"],
    ];
    let ct = 0;
    const card = (k) => {
      const c = CH[k];
      if (!c) return;
      const o = Lz(0, 3),
        e = ch3;
      e.children[0].textContent = Lz(c[0], c[3]);
      e.children[1].textContent = Lz(c[1], c[4]);
      e.children[2].textContent = Lz(c[2], c[5]);
      e.classList.add("on");
      clearTimeout(ct);
      ct = setTimeout(() => e.classList.remove("on"), 4200);
    };
    let lastI = null;
    setInterval(() => {
      try {
        const s = X2.v67 && X2.v67.sy;
        if (!s) return;
        if (lastI === null) {
          lastI = s.i;
          return;
        }
        if (s.i !== lastI) {
          lastI = s.i;
          if (s.i === 0) card(1);
          else if (s.i === 3) card(2);
          else if (s.i === 6) card(3);
          else if (s.i >= 10) card(4);
        }
      } catch (e) {}
    }, 700);
    /* ilk açılışta bir kez göster */
    setInterval(() => {
      try {
        if (Y.intro || !play || G.dataset.s || foot || fy) return;
        intro();
      } catch (e) {}
    }, 1500);
    /* yeniden izle: Görevler sekmesi */
    {
      const g0 = gpRender;
      gpRender = function () {
        g0();
        try {
          const el = $("#tg-gp");
          if (!el || gpTab !== "m") return;
          const b = document.createElement("div");
          b.className = "rw";
          b.innerHTML = "<span>🎬 " + Lz("Giriş hikâyesi", "Intro story") + '</span><button id="zintrobt">' + Lz("İzle", "Watch") + "</button>";
          el.appendChild(b);
          b.querySelector("button").onclick = () => {
            setScr("");
            tBase = null;
            play = true;
            setTimeout(intro, 200);
          };
        } catch (e) {}
      };
    }
    try {
      PR.unshift(["Giriş hikâyesi", "Intro story"], ["İzle", "Watch"], ["Atla ▶▶", "Skip ▶▶"]);
    } catch (e) {}
    window.__v75 = { intro, card, sty: () => sty, near: () => near, end, Y };
    window.__vtInfo = () => ({ vt, vcol });
  }

  /* ===== v76: otoyol arayüzü + sürüş dinamiği ===== */
  {
    const Lz = (a, b) => (LANG === "en" ? b : a),
      nf0 = (n) => Math.round(n).toLocaleString("tr-TR"),
      I = (p) => '<svg viewBox="0 0 24 24" aria-hidden="true">' + p + "</svg>",
      IC = {
        pause: I('<path d="M14,19H18V5H14M6,19H10V5H6V19Z"/>'),
        cam: I('<path d="M13,15.5V13H7V15.5L3.5,12L7,8.5V11H13V8.5L16.5,12M18,9.5V6A1,1 0 0,0 17,5H3A1,1 0 0,0 2,6V18A1,1 0 0,0 3,19H17A1,1 0 0,0 18,18V14.5L22,18.5V5.5L18,9.5Z"/>'),
        map: I('<path d="M12,2C15.31,2 18,4.66 18,7.95C18,12.41 12,19 12,19C12,19 6,12.41 6,7.95C6,4.66 8.69,2 12,2M12,6A2,2 0 0,0 10,8A2,2 0 0,0 12,10A2,2 0 0,0 14,8A2,2 0 0,0 12,6M20,19C20,21.21 16.42,23 12,23C7.58,23 4,21.21 4,19C4,17.71 5.22,16.56 7.11,15.83L7.75,16.74C6.67,17.19 6,17.81 6,18.5C6,19.88 8.69,21 12,21C15.31,21 18,19.88 18,18.5C18,17.81 17.33,17.19 16.25,16.74L16.89,15.83C18.78,16.56 20,17.71 20,19Z"/>'),
        rad: I('<path d="M20,6A2,2 0 0,1 22,8V20A2,2 0 0,1 20,22H4A2,2 0 0,1 2,20V8C2,7.15 2.53,6.42 3.28,6.13L15.71,1L16.47,2.83L8.83,6H20M20,8H4V12H16V10H18V12H20V8M7,14A3,3 0 0,0 4,17A3,3 0 0,0 7,20A3,3 0 0,0 10,17A3,3 0 0,0 7,14Z"/>'),
        fuel: I('<path d="M18,10A1,1 0 0,1 17,9A1,1 0 0,1 18,8A1,1 0 0,1 19,9A1,1 0 0,1 18,10M12,10H6V5H12M19.77,7.23L19.78,7.22L16.06,3.5L15,4.56L17.11,6.67C16.17,7 15.5,7.93 15.5,9A2.5,2.5 0 0,0 18,11.5C18.36,11.5 18.69,11.42 19,11.29V18.5A1,1 0 0,1 18,19.5A1,1 0 0,1 17,18.5V14C17,12.89 16.1,12 15,12H14V5C14,3.89 13.1,3 12,3H6C4.89,3 4,3.89 4,5V21H14V13.5H15.5V18.5A2.5,2.5 0 0,0 18,21A2.5,2.5 0 0,0 20.5,18.5V9C20.5,8.31 20.22,7.68 19.77,7.23Z"/>'),
      };
    const wc0 = document.createElement("div");
    wc0.id = "ak";
    wc0.innerHTML =
      '<div class="ak-tl"><div class="ak-route"><div class="ak-r1"><b></b><span></span></div><i><u></u></i><div class="ak-r2"><span></span><span></span></div></div><div class="ak-chips"></div></div>' +
      '<div class="ak-tr"><button data-h="rad">' + IC.rad + '</button><button data-h="map">' + IC.map + '</button><button data-h="cam">' + IC.cam + '</button><button data-h="pause">' + IC.pause + "</button></div>" +
      '<div class="ak-toast" role="status"></div><div class="ak-want"></div><div class="ak-combo"></div>' +
      '<div class="ak-spd"><div class="ak-num"><b>0</b><span>km/sa</span><em>D1</em></div><div class="ak-bar f">' + IC.fuel + "<i><u></u></i></div></div>";
    G.appendChild(wc0);
    const q = (s) => wc0.querySelector(s),
      set = (e, t) => {
        if (e.textContent !== t) e.textContent = t;
      };
    q(".ak-tr").onclick = (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      const k = b.dataset.h;
      if (k === "pause") $("#tg-mb").click();
      else if (k === "map") $("#tg-mp").click();
      else if (k === "rad") $("#tg-rd").click();
      else if (k === "cam") $("#tg-cm").onclick();
    };

    /* ---- bildirim: tek satır, tekrar etmez, önemsizleri atlar ---- */
    const TQ = [],
      seen = {};
    let cur = null;
    const strip = (s) =>
      String(s)
        .replace(/[\p{Extended_Pictographic}\uFE0F\u200D\u{1F3FB}-\u{1F3FF}\u{1F1E6}-\u{1F1FF}]/gu, "")
        .replace(/\s{2,}/g, " ")
        .trim();
    const DROP = /Solladın|^💰 \+|HGS geçişi|Kavşak yaklaşıyor|Düz devam|Farlar açık|Farlar kapalı|Karanlık bastı|Lastikler kilitlendi/,
      BAD = /^(💥|🚨|⛽ Yakıt (bitti|azal)|🌡|⚠|🚧|🚑|🚔|🛑|😴|🛞|🚆|🤢|🚽|📸|🛂|🚢 Deniz|🥷)/u,
      GOOD = /(\+\d|tamam|teslim|onarıldı|hediye|ödül|✅|🏆|🏅|⭐|🎁)/iu;
    {
      const t0 = toast;
      toast = function (s) {
        t0(s);
        try {
          if (typeof s !== "string") return;
          if (DROP.test(s)) {
            msg = null;
            return;
          }
          const n = performance.now(),
            k = s.replace(/[\d.,]+/g, "#");
          const m = { at: n, t: strip(T(s)), k, c: BAD.test(s) ? "bad" : GOOD.test(s) ? "ok" : "", d: Math.min(4200, 1700 + s.length * 28) };
          if (cur && cur.k === k) {
            cur.t = m.t;
            cur.e = n + 1400;
            seen[k] = n;
            draw();
            return;
          }
          if (n - (seen[k] || -1e9) < 9000) return;
          seen[k] = n;
          if (m.c === "bad") {
            TQ.unshift(m);
            if (cur && cur.c !== "bad") cur.e = Math.min(cur.e, n + 150);
          } else TQ.push(m);
          if (TQ.length > 3) TQ.length = 3;
        } catch (e) {}
      };
    }
    const te = q(".ak-toast");
    const draw = () => {
      if (!cur) {
        te.className = "ak-toast";
        return;
      }
      set(te, cur.t);
      te.className = "ak-toast on " + cur.c;
    };

    /* ---- seri (kombo) ---- */
    const CB2 = { n: 0, t: 0, best: X2.akBest || 0, ov: ST.over || 0, d: dmg, pop: 0 };
    const combo = (txt, base) => {
      CB2.n++;
      CB2.t = 9;
      const m = Math.min(5, 1 + Math.floor(CB2.n / 3)),
        g = base * m;
      money += g;
      if (CB2.n > CB2.best) {
        CB2.best = CB2.n;
        X2.akBest = CB2.n;
        sx2();
      }
      const e = q(".ak-combo");
      e.innerHTML = "<b>" + txt + "</b><span>+" + g + " ₺" + (m > 1 ? " · " + m + "x" : "") + "</span>";
      e.classList.remove("on");
      void e.offsetWidth;
      e.classList.add("on");
      CB2.pop = 1.8;
    };

    /* ---- sürüş dinamiği ---- */
    let sg0 = 0,
      stGo = 0;
    {
      const u0 = update;
      update = function (dt) {
        const s0 = speed,
          p0x = px,
          d0 = dmg;
        lim = 170;
        u0(dt);
        try {
          if (foot || fy || G.dataset.s || !play || dt <= 0) return;
          const sp = Math.min(1.3, speed / MS),
            vmax = MS * vms() * (rev ? 0.16 : 1),
            steer = (keys.l ? 1 : 0) + (keys.r ? 1 : 0) + Math.abs(whS) + (tiltOn ? Math.abs(tilt) : 0);
          /* tork: kalkış diri, üst viteste yumuşar */
          if (speed > s0 && !rev && keys.up !== 0) {
            const cls = VT[vt].cls,
              k = (cls === 1 ? 1.5 : cls === 2 ? 1.6 : vt === "sport" || vt === "cabrio" ? 2.2 : 1.8) * (1 - 0.35 * Math.min(1, speed / Math.max(1, vmax)));
            speed = Math.min(vmax, s0 + (speed - s0) * Math.max(1, k));
          }
          /* fren: ilk basışta tok */
          if (keys.dn && speed < s0 && speed > 0) speed = Math.max(0, s0 - (s0 - speed) * 1.35);
          /* şerit desteği: el direksiyonda değilken araç şeridini tutar */
          if (steer < 0.05 && Math.abs(p0x) < 1.05 && !flat && !ZQ.hb && dmg <= d0 + 0.5) {
            px = p0x + (px - p0x) * (X2.drv === 2 ? 0.45 : 0.1);
            const ln = p0x > 0 ? (p0x > 0.54 ? 0.75 : 0.32) : p0x;
            if (sp > 0.1) px += (ln - px) * Math.min(1, dt * (X2.drv === 2 ? 0.4 : 0.8));
          }
          
          /* sollama serisi + kıl payı geçiş */
          CB2.t -= dt;
          CB2.pop -= dt;
          if (CB2.t <= 0 && CB2.n) CB2.n = 0;
          if (dmg > CB2.d + 1) CB2.n = 0;
          CB2.d = dmg;
          const ov = ST.over || 0;
          if (ov > CB2.ov) combo(Lz("Sollama", "Overtake"), 5);
          CB2.ov = ov;
          if (speed > MS * 0.45)
            for (const c of opp)
              if (!c.nm && !c.hit && c.z < pos && pos - c.z < SL * 4) {
                c.nm = 1;
                const d = Math.abs(c.x - px);
                if (d > 0.24 && d < 0.42) combo(Lz("Kıl payı", "Close call"), 20);
              }
          /* farlar otomatik */
          if (NF > 0.42 && !lightsOn) lightsOn = true;
          else if (NF < 0.3 && lightsOn) lightsOn = false;
        } catch (e) {}
      };
    }

    /* ---- sürüş göstergesi ---- */
    const chips = q(".ak-chips");
    let chS = "";
    setInterval(() => {
      try {
        const n = performance.now(),
          live = play && !G.dataset.s;
        G.classList.toggle("ak-live", live);
        G.classList.toggle("ak-cab", camMode === 1 && !foot);
        if (cur && n > cur.e) {
          cur = null;
          draw();
        }
        while (TQ.length && n - TQ[0].at > 7000) TQ.shift();
        if (!cur && TQ.length && live) {
          cur = TQ.shift();
          cur.e = n + cur.d;
          draw();
        }
        if (!live || !route) return;
        const pg = Math.min(1, Math.max(0, (pos - route.start) / route.len)),
          left = Math.max(0, Math.round(route.km * (1 - pg)));
        set(q(".ak-r1 b"), T(route.to));
        set(q(".ak-r1 span"), akFlt("nav") ? "? km" : left + " km");
        q(".ak-route u").style.width = pg * 100 + "%";
        const lt = route.limit ? route.limit - route.el : 0;
        set(q(".ak-r2 span"), nf0(money) + " ₺");
        const tm = !!(X2.v71 && X2.v71.act && route.limit);
        set(q(".ak-r2 span:last-child"), tm ? (lt > 0 ? fmt(lt) : Lz("geç kaldın", "late")) : Lz("Keşif ", "Found ") + akCount());
        const L = [];
        if (window.__akCity && !foot) L.push([Lz("Şehir içi 70 km/sa", "City limit 70 km/h"), !akFlt("gauge") && (speed / MS) * 120 > 84 ? "r" : ""]);
        if (akFltName()) L.push([akFltName(), "r"]);
        if (lost.length) L.push([Lz("Eksik parça: ", "Missing: ") + T(PARTS[lost[0]][0]) + (lost.length > 1 ? " +" + (lost.length - 1) : ""), "r"]);
        if (akFuelShow() < 0.2) L.push([Lz("Yakıt az", "Low fuel"), "r"]);
        if (flat) L.push([Lz("Lastik patlak", "Flat tyre"), "r"]);
        else if (dmg > 25) L.push([Lz("Hasar %", "Damage ") + Math.round(dmg) + (LANG === "en" ? "%" : ""), dmg > 60 ? "r" : "y"]);
        if (bladder > 70) L.push([Lz("Tuvalet molası", "Toilet break"), "y"]);
        if (fatigue > 70) L.push([Lz("Uykun geldi", "Tired"), "y"]);
        if (soil) L.push([Lz("Araç kirli", "Dirty car"), "y"]);
        if (akQuest()) L.unshift([akQuest(), "b"]);
        if (pax) L.push([Lz("Yolcu", "Passenger") + " +" + pax.fare + " ₺", ""]);
        if (cargo) L.push([strip(GOODS[cargo.g].n) + " ×" + cargo.q, ""]);
        L.sort((a, b) => (b[1] === "r") - (a[1] === "r"));
        const h = L.slice(0, H < 430 && camMode !== 1 && !foot ? 2 : 4)
          .map((c) => '<span class="' + c[1] + '">' + T(c[0]) + "</span>")
          .join("");
        if (h !== chS) chips.innerHTML = chS = h;
        const w = q(".ak-want");
        w.classList.toggle("on", wantedT > 0);
        if (wantedT > 0) set(w, Lz("Polis peşinde ", "Police chase ") + "★".repeat(Math.max(1, wl)) + "  " + Math.ceil(wantedT));
        if (CB2.pop <= 0) q(".ak-combo").classList.remove("on");
        set(q(".ak-num b"), akFlt("gauge") ? "- -" : String(Math.round((speed / MS) * 120)));
        set(q(".ak-num span"), Lz("km/sa", "km/h"));
        set(q(".ak-num em"), rev ? "R" : "D" + ZQ.gear);
        const fb = q(".ak-bar u");
        fb.style.width = Math.min(100, akFuelShow() * 100) + "%";
        q(".ak-bar").classList.toggle("lo", akFuelShow() < 0.2);
      } catch (e) {}
    }, 100);

    /* ---- ekranlar ---- */
    const scr = (id) => {
      const d = document.createElement("div");
      d.id = id;
      d.className = "ak-scr scrl";
      G.appendChild(d);
      return d;
    };
    const SM = scr("ak-main"),
      SP = scr("ak-pause"),
      SS = scr("ak-set");
    const lvl2 = () => {
      try {
        const L = window.__lvl;
        return L.lvOf(L.xp());
      } catch (e) {
        return 0;
      }
    };
    const rMain = () => {
      const c = ST.km > 1,
        left = Math.max(0, Math.round((route.start + route.len - pos) / UPK));
      SM.innerHTML =
        '<div class="ak-side"><div class="ak-logo"><small>Qulvaris Studios</small><h1>ASPHALT<br>KING</h1></div>' +
        '<button class="ak-go" data-m="go"><span>' +
        (c ? Lz("Yola devam et", "Continue") : Lz("Yola çık", "Start driving")) +
        "</span><b>" +
        T(route.to) +
        "</b><em>" +
        (c ? left : Math.round(route.km)) +
        ' km</em></button><nav><button data-m="free">' +
        Lz("Serbest sürüş", "Free drive") +
        '</button><button data-m="mis">' +
        Lz("Gezi defteri", "Travel log") +
        '</button><button data-m="gar">' +
        Lz("Garaj", "Garage") +
        '</button><button data-m="set">' +
        Lz("Ayarlar", "Settings") +
        '</button></nav></div><div class="ak-foot"><span>' +
        T(VT[vt].name) +
        "</span><span>" +
        nf0(money) +
        " ₺</span><span>" +
        Lz("Keşif ", "Found ") +
        akCount() +
        "</span><span>" +
        nf0(ST.km || 0) +
        " km</span></div>";
    };
    const nav = (m) => {
      if (m === "go") $("#tg-go").click();
      else if (m === "free") $("#zfree").click();
      else if (m === "gar" || m === "mis") {
        gpTab = m === "gar" ? "g" : "m";
        sub[gpTab] = 0;
        setScr("gar");
        gpRender();
      } else if (m === "set") setScr("set");
      else if (m === "res") $("#zpgo").click();
      else if (m === "map") {
        $("#zpgo").click();
        openTm();
      } else if (m === "home") $("#zphm").click();
      else if (m === "back") setScr("main");
    };
    SM.onclick = SP.onclick = (e) => {
      const b = e.target.closest("[data-m]");
      if (b) nav(b.dataset.m);
    };
    const meter = (n, v, p, c) => '<div class="ak-mt"><span>' + n + "</span><b>" + v + '</b><i><u class="' + (c || "") + '" style="width:' + Math.max(0, Math.min(100, p)) + '%"></u></i></div>';
    const rPause = () => {
      const pg = Math.min(1, Math.max(0, (pos - route.start) / route.len)),
        f = (fuel / TANK) * 100;
      SP.innerHTML =
        '<div class="ak-side"><h2>' +
        Lz("Mola", "Paused") +
        '</h2><button class="ak-go" data-m="res"><span>' +
        Lz("Yola devam et", "Resume") +
        "</span><b>" +
        T(route.to) +
        "</b><em>" +
        Math.round(route.km * (1 - pg)) +
        ' km</em></button><nav><button data-m="map">' +
        Lz("Harita", "Map") +
        '</button><button data-m="gar">' +
        Lz("Garaj", "Garage") +
        '</button><button data-m="mis">' +
        Lz("Gezi defteri", "Travel log") +
        '</button><button data-m="set">' +
        Lz("Ayarlar", "Settings") +
        '</button><button data-m="home" class="wide">' +
        Lz("Ana menü", "Main menu") +
        '</button></nav></div><div class="ak-info"><h3>' +
        T(route.from) +
        " – " +
        T(route.to) +
        "</h3>" +
        meter(Lz("Yol", "Route"), Math.round(pg * 100) + "%", pg * 100, "g") +
        meter(Lz("Yakıt", "Fuel"), Math.round(fuel) + " L", f, f < 20 ? "r" : "") +
        meter(Lz("Hasar", "Damage"), Math.round(dmg) + "%", dmg, dmg > 40 ? "r" : "") +
        meter(Lz("Yorgunluk", "Fatigue"), Math.round(fatigue) + "%", fatigue, fatigue > 70 ? "r" : "") +
        '<p><span>' +
        nf0(money) +
        " ₺</span><span>" +
        clkTxt() +
        "</span></p></div>";
    };

    /* ---- ayarlar: yalnız işe yarayanlar, eski denetimlere bağlı ---- */
    const OM = $("#tg-m"),
      F = (re) => {
        const l = [...OM.querySelectorAll("label")].find((x) => re.test(x._o || x.textContent));
        return l && l.querySelector("select,input");
      };
    const ctl = {};
    const fire = (el, v) => {
      if (el.type === "checkbox") el.checked = v;
      else el.value = v;
      if (el.type === "range") el.dispatchEvent(new Event("input"));
      el.dispatchEvent(new Event("change"));
    };
    const fromEl = (el, opts) => el && { get: () => (el.type === "checkbox" ? el.checked : el.value), set: (v) => fire(el, v), opts, el };
    const defs = () => {
      const X = (k, d) => ({
        get: () => String(X2[k] == null ? d : X2[k]),
        set: (v) => {
          X2[k] = +v;
          sx2();
        },
      });
      return [
        [
          Lz("Sürüş", "Driving"),
          [
            [Lz("Zorluk", "Difficulty"), { get: () => String(X2.dif), set: (v) => fire($("#tg-dif"), v), opts: [["0", Lz("Kolay", "Easy")], ["1", "Normal"], ["2", Lz("Zor", "Hard")]] }],
            [Lz("Sürüş hissi", "Handling"), { ...X("drv", 1), opts: [["0", "Arcade"], ["1", Lz("Dengeli", "Balanced")], ["2", Lz("Gerçekçi", "Realistic")]] }],
            [Lz("Vites", "Gearbox"), fromEl(F(/Vites|Gearbox|Gear/), [["0", Lz("Otomatik", "Automatic")], ["1", Lz("Manuel", "Manual")]])],
            [Lz("Trafik", "Traffic"), { ...X("traf", 0), opts: [["0", "Normal"], ["1", Lz("Az", "Light")], ["2", Lz("Boş yol", "Empty")]] }],
          ],
        ],
        [
          Lz("Kontroller", "Controls"),
          [
            [Lz("Direksiyon hassasiyeti", "Steering sensitivity"), { get: () => X2.ss || 1, set: (v) => ((X2.ss = +v), sx2()), rng: [0.5, 1.5, 0.05] }],
            [Lz("Otomatik gaz", "Auto throttle"), fromEl($("#tg-ag"))],
            [Lz("Telefonu eğerek sür", "Tilt to steer"), fromEl($("#tg-tl"))],
            [Lz("Eğimi ters çevir", "Invert tilt"), fromEl($("#tg-ti"))],
            [Lz("Klavye", "Keyboard"), { txt: Lz("Ok tuşları / WASD · Boşluk fren · H korna · V kamera · M harita · F in-bin · X el freni · C hız sabitleyici", "Arrows / WASD · Space brake · H horn · V camera · M map · F exit/enter · X handbrake · C cruise") }],
          ],
        ],
        [
          Lz("Görüntü", "Display"),
          [
            [
              Lz("Grafik", "Graphics"),
              {
                get: () => (X2.low ? "l" : String(X2.gfx || 0)),
                set: (v) => {
                  X2.lowA = v === "l" ? 0 : null;
                  X2.low = v === "l" ? 1 : 0;
                  window.__low.apply();
                  if (v !== "l") {
                    X2.gfx = +v;
                    X2.gfxS = null;
                    sx2();
                    rs();
                  }
                },
                opts: [["l", Lz("Hızlı", "Fast")], ["1", Lz("Yüksek", "High")], ["2", "Ultra"]],
              },
            ],
            [
              Lz("Kamera", "Camera"),
              {
                get: () => (X2.cam === 1 ? "1" : "0"),
                set: (v) => {
                  X2.cam = +v;
                  sx2();
                },
                opts: [["0", Lz("Dışarıdan", "Chase")], ["1", Lz("Araç içi", "Cockpit")]],
              },
            ],
            [Lz("Direksiyon sağda", "Right-hand drive"), fromEl($("#tg-rh"))],
            [Lz("Gerçek hava ve saat", "Real weather and time"), fromEl($("#tg-lw"))],
          ],
        ],
        [
          Lz("Ses", "Sound"),
          [
            [Lz("Ses", "Sound"), { get: () => !muted, set: () => $("#tg-sb").click(), tog: 1 }],
            [Lz("Müzik", "Music"), fromEl(F(/Müzik|Music/), [["0", Lz("Kapalı", "Off")], ["1", Lz("Sakin", "Calm")], ["2", Lz("Dinamik", "Dynamic")]])],
            [Lz("Efektler", "Effects"), fromEl(F(/Efekt sesi|Effect/))],
          ],
        ],
        [
          Lz("Oyun", "Game"),
          [
            [Lz("Dil", "Language"), { get: () => LANG, set: (v) => setLang(v), opts: [["tr", "Türkçe"], ["en", "English"]] }],
            [Lz("Merkez şehir (teslimata +%25)", "Home city (+25% on deliveries)"), { sel: $("#tg-hub") }],
            [Lz("Karakter", "Character"), { btn: Lz("Değiştir", "Change"), do: () => chShow() }],
            [
              Lz("Öğretici", "Tutorial"),
              {
                btn: Lz("Tekrar oynat", "Replay"),
                do: (b) => {
                  X2.tutDone = 0;
                  ztI = 0;
                  ztT = 0;
                  sx2();
                  b.textContent = Lz("Sürüşte başlar", "Starts on the road");
                },
              },
            ],
            [
              Lz("Ana ekrana ekle", "Add to home screen"),
              { txt: Lz("iPhone: Safari’de Paylaş, sonra Ana Ekrana Ekle. Android: Chrome menüsü, sonra Uygulamayı yükle.", "iPhone: Safari Share, then Add to Home Screen. Android: Chrome menu, then Install app.") },
            ],
            [
              Lz("İlerleme", "Progress"),
              {
                btn: Lz("Baştan başla", "Start over"),
                bad: 1,
                do: (b) => {
                  if (!b._a) {
                    b._a = 1;
                    b.textContent = Lz("Her şey silinir, emin misin?", "This erases everything, sure?");
                    setTimeout(() => {
                      b._a = 0;
                      b.textContent = Lz("Baştan başla", "Start over");
                    }, 4000);
                    return;
                  }
                  noSave = true;
                  try {
                    ["tir2", "tir2x", "tir"].forEach((k) => localStorage.removeItem(k));
                  } catch (e) {}
                  location.reload();
                },
              },
            ],
          ],
        ],
      ];
    };
    let tab = 0;
    const rSet = () => {
      const D = defs(),
        rows = D[tab][1].filter((r) => r[1]);
      SS.innerHTML =
        '<div class="ak-pn"><aside><button class="ak-bk" data-b="1">' +
        Lz("Geri", "Back") +
        "</button>" +
        D.map((d, i) => '<button data-t="' + i + '" class="' + (i === tab ? "on" : "") + '">' + d[0] + "</button>").join("") +
        '</aside><section class="scrl"></section></div>';
      const S = SS.querySelector("section");
      rows.forEach(([n, c]) => {
        const r = document.createElement("div");
        r.className = "ak-row";
        const l = document.createElement("span");
        l.textContent = n;
        r.appendChild(l);
        const typ = c.txt ? "txt" : c.btn ? "btn" : c.sel ? "sel" : c.rng || (c.el && c.el.type === "range") ? "rng" : c.tog || (c.el && c.el.type === "checkbox") ? "tog" : "seg";
        if (typ === "txt") {
          const p = document.createElement("p");
          p.textContent = c.txt;
          r.appendChild(p);
        } else if (typ === "btn") {
          const b = document.createElement("button");
          b.className = "ak-b" + (c.bad ? " bad" : "");
          b.textContent = c.btn;
          b.onclick = () => c.do(b);
          r.appendChild(b);
        } else if (typ === "sel") {
          const s = document.createElement("select");
          s.innerHTML = c.sel.innerHTML;
          s.value = c.sel.value;
          s.onchange = () => fire(c.sel, s.value);
          r.appendChild(s);
        } else if (typ === "rng") {
          const s = document.createElement("input");
          s.type = "range";
          const a = c.rng || [c.el.min || 0, c.el.max || 100, c.el.step || 1];
          s.min = a[0];
          s.max = a[1];
          s.step = a[2];
          s.value = c.get();
          s.oninput = () => c.set(s.value);
          r.appendChild(s);
        } else if (typ === "tog") {
          const b = document.createElement("button");
          b.className = "ak-sw";
          b.setAttribute("role", "switch");
          const u = () => {
            b.classList.toggle("on", !!c.get());
            b.setAttribute("aria-checked", !!c.get());
          };
          b.onclick = () => {
            c.set(!c.get());
            u();
          };
          u();
          r.appendChild(b);
        } else {
          const g = document.createElement("div");
          g.className = "ak-seg";
          const u = () => [...g.children].forEach((b) => b.classList.toggle("on", b.dataset.v === String(c.get())));
          c.opts.forEach(([v, t]) => {
            const b = document.createElement("button");
            b.dataset.v = v;
            b.textContent = t;
            b.onclick = () => {
              c.set(v);
              if (n === Lz("Dil", "Language") || v === "en" || v === "tr") rSet();
              else u();
            };
            g.appendChild(b);
          });
          u();
          r.appendChild(g);
        }
        S.appendChild(r);
      });
    };
    SS.onclick = (e) => {
      const b = e.target.closest("aside button");
      if (!b) return;
      if (b.dataset.b) return setScr("main");
      tab = +b.dataset.t;
      rSet();
    };

    /* ---- garaj ve görevler: uzun liste yerine sekmeler ---- */
    const sub = { g: 0, m: 0 };
    const GR = {
      g: [
        [["Modifiye", "Custom"], /^$/],
        [["Motor", "Engine"], /yükseltme|upgrade|Performans|Performance/i],
        [["Ses", "Sound"], /^$/],
        [["Telefon", "Phone"], /^$/],
        [["Sürücü ve kabin", "Driver and cabin"], /Kişisel|Custom|Personal|Gösterge|Gauge|Dash/i],
        [["Banka", "Bank"], /şirket|company|Banka|Bank/i],
      ],
      m: [
        [["Keşifler", "Places"], /^$/],
        [["Görevler", "Missions"], /Görevler$|Missions$|Günlük görev|Daily|Haftalık|Week/i],
        [["Seferler", "Trips"], /sözleşme|contract|sefer|trip|Hikâye|Story/i],
        [["Seviye", "Level"], /Meslek|Job|Career|Sürücü seviyesi|Driver level/i],
        [["Başarımlar", "Awards"], /Başarım|Achiev/i],
        [["Kayıtlar", "Records"], /Rekor|Record|puan/i],
      ],
    };
    {
      const g0 = gpRender;
      gpRender = function () {
        const el = $("#tg-gp"),
          top0 = el.scrollTop;
        g0();
        try {
          const T1 = gpTab,
            KS = Object.keys(VT),
            defsG = GR[T1];
          /* tüm satırları düz listeye aç */
          const flat2 = [];
          const walk = (n) => {
            for (const c of [...n.children]) {
              if (c.classList.contains("tabs")) continue;
              const plain = c.tagName === "DIV" && !c.classList.contains("rw") && !c.className && [...c.children].some((x) => x.classList.contains("rw"));
              if (plain) walk(c);
              else flat2.push(c);
            }
          };
          walk(el);
          let g = T1 === "m" ? 1 : 0;
          const secs = defsG.map(() => []);
          flat2.forEach((n, i) => {
            const tx = n.textContent.trim();
            const head = !n.classList.contains("rw") && (n.tagName === "B" || (n.firstElementChild && n.firstElementChild.tagName === "B" && n.firstChild === n.firstElementChild));
            if (i === 0 && n.tagName === "B") return; /* sayfa başlığı */
            if (/^💰/.test(tx) && i < 3) return;
            if (head) {
              const hx = strip(tx),
                k = defsG.findIndex((d) => d[1].test(hx));
              if (k >= 0) g = k;
              n.classList.add("ak-h");
              if (n.tagName === "B" || n.children.length === 1) n.textContent = hx.replace(/ \(bu cihazda\)| \(this device\)/, "");
            }
            secs[g].push(n);
          });
          const body = document.createElement("section");
          body.className = "scrl";
          let c = sub[T1];
          if (T1 === "g" && c < 4 && akGarage) {
            akGarage(body, c, PLE);
          } else if (T1 === "m" && c === 0 && akAlbum) akAlbum(body);
          else
            secs[c].forEach((n) => {
              body.appendChild(n);
            });
          const hd = document.createElement("aside");
          hd.innerHTML =
            '<button class="ak-bk" data-a="back">' +
            Lz("Geri", "Back") +
            "</button>" +
            defsG.map((d, i) => T1 === "g" && i === 5 && !(akV6 && akV6.loan > 0) ? "" : '<button data-sub="' + i + '" class="' + (i === c ? "on" : "") + '">' + Lz(d[0][0], d[0][1]) + "</button>").join("") +
            '<em>' +
            nf0(money) +
            " ₺</em>";
          hd.addEventListener("click", (e) => {
            const b = e.target.closest("[data-sub]");
            if (!b) return;
            e.stopPropagation();
            sub[T1] = +b.dataset.sub;
            gpRender();
            el.querySelector("section").scrollTop = 0;
          });
          const st0 = el._sc || 0;
          el.innerHTML = "";
          const pn = document.createElement("div");
          pn.className = "ak-pn";
          pn.append(hd, body);
          el.appendChild(pn);
          body.scrollTop = el._k === T1 + c ? st0 : 0;
          el._k = T1 + c;
          body.onscroll = () => (el._sc = body.scrollTop);
          body.querySelectorAll("button[style]").forEach((b) => {
            const v = b.style.background || b.style.backgroundColor;
            if (v && !b.textContent.trim()) {
              b.style.setProperty("background", v, "important");
              b.classList.add("ak-clr");
            }
          });
          /* satırlardaki emojileri sadeleştir */
          const tw = document.createTreeWalker(body, NodeFilter.SHOW_TEXT);
          let tn;
          while ((tn = tw.nextNode())) {
            const o = tn.nodeValue;
            if (tn.parentNode.closest("button") && strip(o) === "") continue;
            const done = /✅/.test(o);
            const v = o.replace(/[⬜✅]/g, "");
            const z = strip(v);
            if (z !== o.trim()) tn.nodeValue = (/^\s/.test(o) ? " " : "") + z + (/\s$/.test(o) ? " " : "");
            if (done) {
              const rw = tn.parentNode.closest(".rw");
              if (rw) rw.classList.add("done");
            }
          }
        } catch (e) {
          console.error("ak-gp", e);
        }
      };
    }
    const PTE = $("#tg-pt"),
      PLE = $("#tg-pl");

    {
      const s0 = setScr;
      setScr = function (s) {
        const r = s0(s);
        try {
          const c = G.dataset.s;
          if (c === "main") rMain();
          else if (c === "pause") rPause();
          else if (c === "set") rSet();
          if (c) {
            cur = null;
            TQ.length = 0;
            draw();
          }
        } catch (e) {
          console.error("ak-scr", e);
        }
        return r;
      };
    }
    {
      const m0 = mainInfo;
      mainInfo = function () {
        m0();
        try {
          if (G.dataset.s === "main") rMain();
        } catch (e) {}
      };
    }
    {
      const l0 = setLang;
      setLang = function (l) {
        l0(l);
        try {
          if (G.dataset.s === "main") rMain();
          else if (G.dataset.s === "pause") rPause();
        } catch (e) {}
      };
    }
    /* ---- çevrimdışı oynama + otomatik güncelleme (GitHub Pages sürümü) ---- */
    const akUp = { st: window.AK_PWA && "serviceWorker" in navigator ? "ok" : "no", check: null };
    {
      /* menünün altında sürüm yazısı: dokununca hemen denetler */
      const b = document.createElement("button"),
        V0 = "v" + (window.AK_VER || "1") + " · " + (window.AK_DATE || "");
      b.className = "ak-ver";
      b.innerHTML = "<b></b><span></span><i></i>";
      G.appendChild(b);
      let tmp = "",
        tT = 0;
      setInterval(() => {
        const m = G.dataset.s;
        b.hidden = m !== "main" && m !== "pause";
        if (b.hidden) return;
        const off = !navigator.onLine,
          s = tmp && performance.now() < tT ? tmp : akUp.st === "no" ? "no" : akUp.st === "ok" && off ? "off" : akUp.st,
          T = { ok: ["Güncel", "Up to date"], off: ["Çevrimdışı", "Offline"], new: ["Yeni sürüm iniyor", "Downloading update"], rdy: ["Yeni sürüm hazır, açılıyor", "Update ready, opening"], chk: ["Denetleniyor", "Checking"], upd: ["Yeni güncellendi", "Just updated"], no: ["", ""] }[s];
        b.dataset.u = s;
        stx(b.children[0], Lz("Sürüm ", "Version ") + V0.slice(1));
        stx(b.children[1], Lz(T[0], T[1]));
      }, 200);
      b.onclick = (e) => {
        e.stopPropagation();
        if (!akUp.check || akUp.st !== "ok") return;
        tmp = "chk";
        tT = performance.now() + 15000;
        const t0 = performance.now();
        akUp.check()
          .catch(() => "off")
          .then((r) =>
            setTimeout(
              () => {
                tmp = r === "off" ? "off" : "";
                tT = performance.now() + 2500;
                if (r === "new") akUp.st = "new";
              },
              Math.max(0, 900 - (performance.now() - t0)),
            ),
          );
      };
      try {
        const k = "akver",
          o = localStorage.getItem(k);
        if (o && o !== window.AK_VER) (tmp = "upd"), (tT = performance.now() + 25000);
        localStorage.setItem(k, window.AK_VER);
      } catch (e) {}
    }
    if (window.AK_PWA && "serviceWorker" in navigator) {
      let need = false,
        had = !!navigator.serviceWorker.controller;
      const go = () => {
        if (need && G.dataset.s && G.dataset.s !== "pause") {
          need = false;
          try {
            save();
          } catch (e) {}
          location.reload();
        }
      };
      navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (!had) {
          had = true;
          return;
        }
        need = true;
        akUp.st = "rdy";
        if (G.dataset.s) go();
        else toast(Lz("Yeni sürüm indi, ana menüye dönünce açılır", "New version downloaded, opens at the main menu"));
      });
      navigator.serviceWorker
        .register("sw.js", { updateViaCache: "none" })
        .then((r) => {
          const u = () => navigator.onLine && r.update().catch(() => {});
          akUp.check = () => (navigator.onLine ? r.update().then(() => (r.installing || r.waiting ? "new" : "ok")) : Promise.resolve("off"));
          const w = () => {
            const n = r.installing;
            if (!n || !had) return;
            akUp.st = "new";
            n.addEventListener("statechange", () => {
              if (n.state === "redundant") akUp.st = "ok";
            });
          };
          r.addEventListener("updatefound", w);
          w();
          addEventListener("online", u);
          document.addEventListener("visibilitychange", () => !document.hidden && u());
          setInterval(u, 3e5);
          setInterval(go, 2000);
        })
        .catch(() => {});
    }
    addEventListener("offline", () => toast(Lz("İnternet yok, oyun çevrimdışı sürüyor", "Offline, the game keeps running")));
    window.__ak = { combo, CB2, TQ };
  }
  /* ===== v77: keşif, yolcular, 3D kabin, gerçek sesler, yeni tuşlar ===== */
  {
    const Lz = (a, b) => (LANG === "en" ? b : a),
      nf0 = (n) => Math.round(n).toLocaleString("tr-TR"),
      esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]),
      D = (X2.disc = X2.disc || {}),
      N = Object.keys(DSC).length,
      cnt = () => Object.keys(D).filter((k) => DSC[k]).length,
      cOf = (n) => CT.find((c) => c[0] === n),
      plOf = (n) => {
        const c = cOf(n);
        return c && c[4] <= 81 ? String(c[4]).padStart(2, "0") : "";
      },
      rgOf = (n) => {
        const c = cOf(n);
        if (!c) return "";
        if (c[3] === "KK") return "Kuzey Kıbrıs";
        const r = DRG.find((q) => q[1].includes(c[4]));
        return r ? r[0] : "Tatil beldesi";
      };
    /* Türkçe ek: Aydın'a, İzmir'de */
    const ek = (n, k) => {
      const v = [...n.toLocaleLowerCase("tr-TR")].filter((c) => "aeıioöuü".includes(c)).pop() || "e",
        back = "aıou".includes(v),
        l = n.slice(-1).toLocaleLowerCase("tr-TR"),
        vw = "aeıioöuü".includes(l),
        hard = "fstkçşhp".includes(l);
      return n + "'" + (k === "e" ? (vw ? "y" : "") + (back ? "a" : "e") : (hard ? "t" : "d") + (back ? "a" : "e"));
    };
    window.__ek = ek;
    const NK = {"Adana": "Kebap şehri", "Adıyaman": "Nemrut'un şehri", "Afyonkarahisar": "Kaymak ve mermer şehri", "Ağrı": "Türkiye'nin çatısı", "Amasya": "Şehzadeler şehri", "Ankara": "Başkent", "Antalya": "Turizmin başkenti", "Artvin": "Doğa cenneti", "Aydın": "İncir diyarı", "Balıkesir": "İki denizin şehri", "Bilecik": "Kuruluş şehri", "Bingöl": "Bin gölün şehri", "Bitlis": "Tarih kokan şehir", "Bolu": "Aşçılar diyarı", "Burdur": "Göller şehri", "Bursa": "Yeşil Bursa", "Çanakkale": "Destanlar şehri", "Çankırı": "Tuz şehri", "Çorum": "Hititlerin şehri", "Denizli": "Horozlar şehri", "Diyarbakır": "Surlar şehri", "Edirne": "Serhat şehri", "Elazığ": "Gakgoşlar diyarı", "Erzincan": "Şelaleler şehri", "Erzurum": "Dadaşlar diyarı", "Eskişehir": "Beyaz altın şehri", "Gaziantep": "Baklava ve gastronomi şehri", "Giresun": "Fındık şehri", "Gümüşhane": "Pestil ve köme şehri", "Hakkari": "Buzullar şehri", "Hatay": "Medeniyetler şehri", "Isparta": "Güller şehri", "Mersin": "Akdeniz'in incisi", "İstanbul": "İki kıtanın şehri", "İzmir": "Ege'nin incisi", "Kars": "Serhat ve kar şehri", "Kastamonu": "Sarımsak diyarı", "Kayseri": "Mantı ve pastırma şehri", "Kırklareli": "Trakya'nın orman şehri", "Kırşehir": "Ozanlar şehri", "Kocaeli": "Pişmaniye şehri", "Konya": "Mevlana şehri", "Kütahya": "Çini şehri", "Malatya": "Kayısı diyarı", "Manisa": "Mesir şehri", "Kahramanmaraş": "Dondurma şehri", "Mardin": "Taşın ve inancın şehri", "Muğla": "Koylar şehri", "Muş": "Lale ovası", "Nevşehir": "Peri bacaları diyarı", "Niğde": "Elma şehri", "Ordu": "Fındık diyarı", "Rize": "Çay diyarı", "Sakarya": "Islama köfte şehri", "Samsun": "Kurtuluşun ilk adımı", "Siirt": "Büryan ve fıstık şehri", "Sinop": "Mutluluk ve kuzey şehri", "Sivas": "Kangal şehri", "Tekirdağ": "Köfte ve bağ şehri", "Tokat": "Yazma şehri", "Trabzon": "Karadeniz'in incisi", "Tunceli": "Munzur'un şehri", "Şanlıurfa": "Tarihin sıfır noktası", "Uşak": "Halı ve kanyon şehri", "Van": "Kedisi ve gölüyle Van", "Yozgat": "İlk millî parkın şehri", "Zonguldak": "Kara elmas şehri", "Aksaray": "Ihlara'nın şehri", "Bayburt": "Kaleli küçük şehir", "Karaman": "Tahıl ambarları şehri", "Kırıkkale": "Kızılırmak'ın şehri", "Batman": "Dicle'nin şehri", "Şırnak": "Nuh'un şehri", "Bartın": "Ahşap evler şehri", "Ardahan": "Donan gölün şehri", "Iğdır": "Üç sınırın şehri", "Yalova": "Kaplıcalar şehri", "Karabük": "Safran şehri", "Kilis": "Zeytin şehri", "Osmaniye": "Yer fıstığı şehri", "Düzce": "81 plakanın sonuncusu", "Alanya": "Selçuklu'nun kışlağı", "Ayvalık": "Zeytin diyarı", "Çeşme": "Rüzgârın beldesi", "Fethiye": "Yamaç paraşütü beldesi", "Kahta": "Roma köprüsünün beldesi", "Kaş": "Turkuaz koyların beldesi", "Kuşadası": "Efes'in kapısı", "Marmaris": "Çam ve deniz beldesi", "Pamukkale": "Beyaz cennet", "Sapanca": "Göl beldesi", "Şile": "Fener beldesi", "Ürgüp": "Kapadokya'nın kalbi", "Lefkoşa": "Kıbrıs'ın başkenti", "Girne": "Liman şehri", "Gazimağusa": "Surlu liman şehri", "Güzelyurt": "Portakal şehri", "İskele": "Kaleli sahil şehri", "Lefke": "Hurma şehri"};
    akNick = (n) => (NK[n] ? NK[n] : "");
    const ekI = (n) => {
      const v = [...n.toLocaleLowerCase("tr-TR")].filter((c) => "aeıioöuü".includes(c)).pop() || "e",
        l = n.slice(-1).toLocaleLowerCase("tr-TR");
      return n + "'" + ("aeıioöuü".includes(l) ? "y" : "") + { a: "ı", ı: "ı", e: "i", i: "i", o: "u", u: "u", ö: "ü", ü: "ü" }[v];
    };

    /* ---------- sesler (Earshot + Kenney kayıtları) ---------- */
    const B = {},
      LP = {};
    let sndT = 0;
    const seam = (b) => {
      const sr = b.sampleRate,
        a = Math.floor(0.06 * sr),
        x = Math.floor(0.3 * sr),
        n = b.length - a - Math.floor(0.05 * sr) - x,
        o = au.createBuffer(1, n, sr),
        s = b.getChannelData(0),
        d = o.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = i < x ? s[a + i] * Math.sqrt(i / x) + s[a + n + i] * Math.sqrt(1 - i / x) : s[a + i];
      return o;
    };
    const load = () => {
      if (sndT || !au || !window.AKSND) return;
      sndT = 1;
      for (const k in AKSND) {
        try {
          const s = atob(AKSND[k]),
            u = new Uint8Array(s.length);
          for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
          au.decodeAudioData(
            u.buffer,
            (b) => {
              B[k] = /^(engine|engine2|siren|crank|rain|wind|birds|city|waves|stream)$/.test(k) ? seam(b) : b;
            },
            () => {},
          );
        } catch (e) {}
      }
    };
    const vol = () => (muted ? 0 : (X2.aud && X2.aud.fx != null ? X2.aud.fx : 1));
    const sfx = (k, v, r) => {
      /* ince tıkırtılar için alet sesi */
      if (k === "impact" && r >= 1.4 && B.tool) {
        k = "tool";
        r = 0.75 + (r - 1.4) * 0.3;
      }
      if (!au || !B[k] || !vol()) return false;
      try {
        const s = au.createBufferSource(),
          g = au.createGain();
        s.buffer = B[k];
        s.playbackRate.value = r || 1;
        g.gain.value = (v == null ? 0.7 : v) * vol();
        s.connect(g);
        g.connect(au.destination);
        s.start();
        return true;
      } catch (e) {
        return false;
      }
    };
    const loop = (k, v, r) => {
      if (!au || !B[k]) return;
      let L = LP[k];
      if (!L) {
        if (v < 0.004) return;
        const s = au.createBufferSource(),
          g = au.createGain();
        s.buffer = B[k];
        s.loop = true;
        g.gain.value = 0;
        s.connect(g);
        g.connect(au.destination);
        s.start();
        L = LP[k] = { s, g };
      }
      L.g.gain.setTargetAtTime(v * vol(), au.currentTime, 0.12);
      if (r) L.s.playbackRate.setTargetAtTime(r, au.currentTime, 0.06);
    };
    /* motor: gerçek kayıt, egzoza göre süzgeç, doyum ve ikinci katman */
    const EX = [
      { r: 0.95, lp: 3000, d: 0.4, f: 150, pk: 3, g: 1.5, s: 0.55, k2: 0.95 },
      { r: 1, lp: 4600, d: 2.2, f: 180, pk: 6, g: 1.15, s: 0.9, k2: 1 },
      { r: 0.95, lp: 7000, d: 6, f: 130, pk: 8, g: 0.85, s: 1.3, k2: 0.9 },
      { r: 0.8, lp: 3000, d: 4, f: 85, pk: 10, g: 0.95, s: 1.9, k2: 0.62 },
    ];
    let EN = null;
    const curve = (d) => {
      const a = new Float32Array(513);
      for (let i = 0; i < 513; i++) {
        const x = i / 256 - 1;
        a[i] = d ? Math.tanh(x * (1 + d)) / Math.tanh(1 + d) : x;
      }
      return a;
    };
    const mkE = () => {
      const s = au.createBufferSource(),
        s2 = au.createBufferSource(),
        g2 = au.createGain(),
        ws = au.createWaveShaper(),
        pk = au.createBiquadFilter(),
        lp = au.createBiquadFilter(),
        g = au.createGain();
      s.buffer = B.engine;
      s2.buffer = B.engine2 || B.engine;
      s.loop = s2.loop = true;
      pk.type = "peaking";
      pk.Q.value = 0.9;
      lp.type = "lowpass";
      g.gain.value = 0;
      s.connect(ws);
      s2.connect(g2);
      g2.connect(ws);
      ws.connect(pk);
      pk.connect(lp);
      lp.connect(g);
      g.connect(au.destination);
      s.start();
      s2.start();
      return { s, s2, g2, ws, pk, lp, g, k: -1 };
    };
    const drv = (r, v, q) => {
      if (!au || !B.engine) return;
      EN = EN || mkE();
      const k = (X2.mod && X2.mod.e) | 0,
        E = EX[k] || EX[0],
        t = au.currentTime;
      if (EN.k !== k) {
        EN.k = k;
        EN.ws.curve = curve(E.d);
        EN.pk.frequency.value = E.f;
        EN.pk.gain.value = E.pk;
        EN.g2.gain.value = E.s;
      }
      EN.g.gain.setTargetAtTime(v * E.g * vol(), t, 0.08);
      const w = E.r * (0.7 + r * 1.1);
      EN.s.playbackRate.setTargetAtTime(w, t, 0.05);
      EN.s2.playbackRate.setTargetAtTime(E.k2 * (0.75 + r * 1.35), t, 0.05);
      EN.lp.frequency.setTargetAtTime(E.lp * (0.45 + r * 0.9) * (q || 1), t, 0.08);
    };
    const pop = () => {
      const n = 2 + ((Math.random() * 3) | 0);
      for (let i = 0; i < n; i++) setTimeout(() => sfx("boom", 0.3 + Math.random() * 0.3, 1.5 + Math.random() * 0.6), i * (70 + Math.random() * 60));
    };
    let demoT = 0;
    const HN = [[1], [0.74], [1, 1.26], [1, 1.26, 1.5, 1.26, 1.5, 2]];
    window.__sfx = {
      B,
      sfx,
      LP,
      demo() {
        load();
        clearInterval(demoT);
        const t0 = performance.now();
        demoT = setInterval(() => {
          const t = (performance.now() - t0) / 1000;
          if (t > 3 || (play && !G.dataset.s)) {
            clearInterval(demoT);
            demoT = 0;
            drv(0, 0);
            return;
          }
          drv(t < 0.5 ? 0.12 : t < 1.1 ? 0.12 + (t - 0.5) * 1.4 : t < 1.5 ? 0.3 : t < 2.2 ? 0.3 + (t - 1.5) : Math.max(0.1, 1 - (t - 2.2) * 1.3), 0.5);
          if (((X2.mod && X2.mod.e) | 0) >= 2 && t > 2.22 && t < 2.28) pop();
        }, 50);
      },
      horn() {
        load();
        horn(1);
        setTimeout(() => horn(0), 650);
      },
    };
    window.__sir = (v, r) => loop("siren", v * 2.6, r);
    window.__rs = (k, v) => {
      if (!B.skid) return false;
      if (k === "skid") sfx("skid", 0.3 + 0.4 * (v || 0.5), 0.95 + Math.random() * 0.1);
      else if (k === "shift") sfx("impact", 0.1, 2.4);
      else if (k === "coin") sfx("coins", 0.55);
      else if (k === "win") sfx("applause", 0.35);
      else if (k === "tick") sfx("tool", 0.1, 1.9);
      else if (k === "click") sfx("impact", 0.09, 3);
      else if (k === "whoosh") {
        const s = au.createBufferSource(),
          g = au.createGain(),
          t = au.currentTime;
        s.buffer = B.wind;
        s.playbackRate.setValueAtTime(2.2, t);
        s.playbackRate.linearRampToValueAtTime(1.2, t + 0.5);
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.5 * vol() * (v || 0.5), t + 0.14);
        g.gain.linearRampToValueAtTime(0, t + 0.55);
        s.connect(g);
        g.connect(au.destination);
        s.start(t, Math.random() * 2);
        s.stop(t + 0.6);
      }
      return true;
    };
    {
      const e0 = engine;
      let wasUp = 0;
      engine = function (dt) {
        e0(dt);
        load();
        if (!B.engine) return;
        gn.gain.value = 0;
        ratG.gain.value = 0;
        if (demoT) return;
        const on = play && !foot && !fy && fuel > 0 && engOn && !G.dataset.s,
          kx = (X2.mod && X2.mod.e) | 0;
        drv(rpm, on ? (0.2 + rpm * 0.22 + (keys.up ? 0.1 : 0)) * (camMode === 1 ? 0.75 : 1) : 0, (camMode === 1 ? 0.7 : 1) * (keys.up ? 1 : 0.72));
        if (on && wasUp && !keys.up && rpm > 0.55 && kx >= 2) pop();
        wasUp = keys.up;
      };
      const i0 = ignSnd;
      ignSnd = function (E) {
        if (!sfx("start", 0.75, VT[vt].cls === 1 ? 0.8 : vt === "emektar" ? 0.92 : 1.05)) i0(E);
      };
      const h0 = horn;
      let hs0 = null;
      horn = function (m) {
        const P = HP[vt] || HP.sedan;
        if (P.s || !B.horn) return h0(m);
        if (m && !hs0 && !muted) {
          const q = (X2.mod && X2.mod.q) | 0,
            N1 = HN[q] || HN[0],
            t = au.currentTime;
          hs0 = [[], au.createGain()];
          hs0[1].gain.value = (0.6 * vol()) / (q === 2 ? 1.4 : 1);
          hs0[1].connect(au.destination);
          (q === 3 ? [0] : N1).forEach((r) => {
            const s = au.createBufferSource();
            s.buffer = B.horn;
            s.loop = true;
            s.loopStart = 0.35;
            s.loopEnd = 1.35;
            s.playbackRate.value = (r || 1) * 1.05;
            if (q === 3) for (let i = 0; i < 24; i++) s.playbackRate.setValueAtTime(N1[i % 6] * 0.95, t + i * 0.13);
            s.connect(hs0[1]);
            s.start();
            hs0[0].push(s);
          });
        } else if (!m && hs0) {
          hs0[1].gain.setTargetAtTime(0, au.currentTime, 0.03);
          hs0[0].forEach((s) => s.stop(au.currentTime + 0.2));
          hs0 = null;
        }
      };
      const s0 = screech;
      screech = function () {
        sfx("skid", 0.6) || s0();
      };
      const t0 = thump;
      let lt = 0;
      thump = function () {
        if (!B.impact) return t0();
        if (tt - lt < 0.15) return;
        lt = tt;
        sfx("impact", 0.95, 0.9 + Math.random() * 0.2);
        if (dmg > 25) setTimeout(() => sfx("glass", 0.45), 60);
      };
      const th = thunder;
      thunder = function () {
        sfx("thunder", 0.7) || th();
      };
      const x0 = exitV,
        b0 = board;
      exitV = function () {
        const f = foot;
        x0.apply(this, arguments);
        if (!f && foot) sfx("door", 0.8);
      };
      board = function () {
        const f = foot;
        b0.apply(this, arguments);
        if (f && !foot) sfx("door", 0.8);
      };
      const f0 = boardFerry;
      boardFerry = function () {
        f0.apply(this, arguments);
        sfx("ship", 0.7);
      };
    }
    let lWp = 0,
      stepT = 0;
    setInterval(() => {
      try {
        const lv = play && !G.dataset.s && !fy,
          sp = Math.min(1, speed / MS),
          cab = camMode === 1 && !foot,
          b = route ? bio(Math.floor(pos / SL)) : 1,
          day = NF < 0.4,
          sc = lv ? near(60) : null,
          k = sc && DSC[sc.c][0];
        loop("crank", window.__crank ? 0.75 : 0, window.__crank || 1);
        loop("rain", lv ? rn * (cab ? 0.5 : 0.32) : 0);
        loop("wind", lv ? sp * sp * (cab ? 0.3 : 0.42) + (sn > 0.3 ? 0.12 : 0) : 0, 0.85 + sp * 0.4);
        loop("birds", lv && day && rn < 0.2 && !window.__akCity && [1, 3].includes(b) ? 0.22 * (1 - sp) : 0);
        loop("city", lv && window.__akCity ? 0.22 * (1 - sp * 0.7) : 0);
        loop("waves", lv && (b === 0 || k === "beach" || k === "ship") ? 0.3 * (1 - sp * 0.8) : 0);
        loop("stream", lv && ["fall", "lake", "bridge", "terraces", "pool"].includes(k) ? 0.35 : 0);
        if (lv && cab && rn > 0.25 && tt - lWp > 1.6) {
          lWp = tt;
          sfx("wiper", 0.22);
        }
        if (lv && foot && (keys.up || keys.dn || Math.abs(st) > 0.2) && tt - stepT > 0.42) {
          stepT = tt;
          sfx("gravel", 0.3, 0.9 + Math.random() * 0.25);
        }
      } catch (e) {}
    }, 120);

    /* ---------- keşif noktaları ---------- */
    const spots = () => {
      if (!route) return [];
      if (route._ak) return route._ak;
      const L = [],
        s = Math.round(route.start / SL);
      if (DSC[route.from]) L.push({ i: s + 90, c: route.from });
      if (DSC[route.to]) L.push({ i: s + Math.round(route.len / SL) - 120, c: route.to });
      return (route._ak = L);
    };
    akSpots = spots;
    akNear = (i) => spots().some((q) => (i > q.i - 46 && i < q.i + 7) || (q.c === route.from && i > q.i + 112 && i < q.i + 134)) || (typeof zSignI === "number" && i > zSignI - 14 && i < zSignI + 4) || (i % 800 > 314 && i % 800 < 334) || (((i - 300) % 460) + 460) % 460 > 446 || (((i - 300) % 460) + 460) % 460 < 5;
    const near = (r) => {
      const p = pos / SL;
      return spots().find((q) => Math.abs(q.i - p - 1) < r) || null;
    };
    {
      const x0 = x3Seg;
      x3Seg = function (i, a, Yg, w) {
        x0(i, a, Yg, w);
        if (w < 5 || fy || !route) return;
        for (const q of spots()) {
          const S = DSC[q.c];
          if (i === q.i) {
            const X = a.sx + 2.0 * w;
            akProp("scene", 0, X, Yg, w * 0.86, { k: S[0], o: S[1] });
            if (!D[q.c] && !G.dataset.s) {
              const y = Yg - w * 1.75 - Math.sin(tt * 3) * w * 0.05,
                r = w * 0.16;
              cx.fillStyle = "#6b3f1d";
              cx.beginPath();
              cx.arc(X, y, r, 0, 6.3);
              cx.fill();
              cx.beginPath();
              cx.moveTo(X - r * 0.6, y + r * 0.75);
              cx.lineTo(X, y + r * 1.9);
              cx.lineTo(X + r * 0.6, y + r * 0.75);
              cx.fill();
              cx.strokeStyle = "#fff";
              cx.lineWidth = Math.max(1, r * 0.16);
              cx.beginPath();
              cx.arc(X, y, r * 0.8, 0, 6.3);
              cx.stroke();
              cx.fillStyle = "#fff";
              cx.font = "700 " + r * 1.25 + "px AK,system-ui,sans-serif";
              cx.textAlign = "center";
              cx.textBaseline = "middle";
              cx.fillText("!", X, y + r * 0.06);
            }
          } else if (q.c === route.from && i === q.i + 130) akCity(a.sx + 1.9 * w, Yg, w, q.c, 1);
          else if (i === q.i - 34) {
            /* kahverengi turizm tabelası */
            const X = a.sx + 1.8 * w,
              bw = w * 1.25,
              bh = w * 0.44,
              y = Yg - w * 1.06;
            akPosts(X, y, Yg, bw, w);
            akPanel(X, y, bw, bh, "#6b3f1d", w);
            cx.fillStyle = "#fff";
            cx.textAlign = "center";
            cx.textBaseline = "middle";
            cx.font = "700 " + Math.max(6, w * 0.17) + "px AK,system-ui,sans-serif";
            cx.fillText(S[2], X, y + bh * 0.36, bw * 0.9);
            cx.font = "500 " + Math.max(6, w * 0.1) + "px AK,system-ui,sans-serif";
            cx.fillText("300 m", X, y + bh * 0.72, bw * 0.9);
          }
        }
      };
    }
    const btn = document.createElement("button");
    btn.className = "ak-do";
    document.getElementById("ak").appendChild(btn);
    let bk = "",
      told = "";
    btn.onclick = () => {
      const q = near(16);
      if (!q) return;
      speed = 0;
      visit(q.c);
    };
    addEventListener("keydown", (e) => {
      if ((e.code === "KeyG" || e.code === "Enter") && !btn.hidden && play && !G.dataset.s) {
        e.stopImmediatePropagation();
        btn.click();
      }
    }, true);
    setInterval(() => {
      try {
        const lv = play && !G.dataset.s && !fy && route,
          q = lv ? near(16) : null,
          far = lv ? near(46) : null,
          ok = q && (foot || speed < MS * 0.28) && (!D[q.c] || !X2.q);
        btn.hidden = !ok;
        if (ok) {
          const t = D[q.c] ? Lz("Yerli halkla konuş", "Talk to locals") : DSC[q.c][3];
          if (t !== bk) btn.textContent = bk = t;
        }
        if (far && pos / SL < far.i && !D[far.c] && told !== route.start + far.c) {
          told = route.start + far.c;
          toast(far.c + ": " + DSC[far.c][2] + Lz(", sağda yavaşla", ", slow down on the right"));
        }
      } catch (e) {}
    }, 150);

    /* ---------- keşif kartı ---------- */
    const card = document.createElement("div");
    card.id = "ak-card";
    card.hidden = true;
    G.appendChild(card);
    const open = (h) => {
      card.innerHTML = '<div class="ak-cd scrl">' + h + "</div>";
      card.hidden = false;
      G.classList.add("ak-m");
      play = false;
      for (const k in keys) keys[k] = 0;
    };
    const close = () => {
      G.classList.remove("ak-m");
      card.hidden = true;
      card.innerHTML = "";
      tBase = null;
      play = true;
      try {
        save();
      } catch (e) {}
    };
    const head = (c, t) => {
      const p = plOf(c);
      return "<header>" + (p ? '<b class="pl"><i>TR</i>' + p + "</b>" : "") + "<div><span>" + esc(c) + " · " + esc(rgOf(c)) + "</span><h2>" + esc(t) + "</h2></div></header>";
    };
    /* Openverse: açık lisanslı gerçek fotoğraf (internet varsa) */
    const photo = (c) => {
      if (!navigator.onLine) return;
      const f = card.querySelector("figure");
      if (!f) return;
      fetch("https://api.openverse.org/v1/images/?page_size=1&license_type=commercial&q=" + encodeURIComponent(DSC[c][6]))
        .then((r) => (r.ok ? r.json() : null))
        .then((j) => {
          const p = j && j.results && j.results[0];
          if (!p || !p.thumbnail || !/^https:/.test(p.thumbnail) || !f.isConnected) return;
          const im = new Image();
          im.onload = () => {
            f.appendChild(im);
            const cap = document.createElement("figcaption"),
              a = document.createElement("a");
            a.textContent = (p.creator || "Openverse") + " · " + String(p.license || "").toUpperCase() + " " + (p.license_version || "") + " · Openverse";
            if (/^https?:/.test(p.foreign_landing_url || "")) a.href = p.foreign_landing_url;
            a.target = "_blank";
            a.rel = "noopener";
            cap.appendChild(a);
            f.appendChild(cap);
            f.hidden = false;
          };
          im.alt = DSC[c][2];
          im.src = p.thumbnail;
        })
        .catch(() => {});
    };
    const snd = { rooster: "rooster", cat: "cat", stall: "sizzle", market: "coins", ship: "ship", rows: "tea" };
    let walked = 0;
    const visit = (c) => {
      const S = DSC[c],
        first = !D[c];
      sfx(snd[S[0]] || "shutter", 0.7);
      if (!first && !(X2.q && X2.q.to === c)) return ask(c);
      /* önce yer gezilir: sahnede yürüyüp yerel şeyi kendin bulursun */
      if (!walked) return akWalk(c, () => {
        walked = 1;
        try {
          visit(c);
        } finally {
          walked = 0;
        }
      });
      const qd = X2.q && X2.q.to === c ? deliver(c) : "";
      if (!first) {
        open(head(c, S[2]) + "<figure hidden></figure>" + qd + '<footer><button class="go">' + Lz("Devam", "Continue") + "</button></footer>");
        card.querySelector(".go").onclick = () => ask(c);
        photo(c);
        return;
      }
      D[c] = Date.now();
      const r = 400 + 50 * Math.min(12, Math.floor(cnt() / 5));
      money += r;
      sx2();
      setTimeout(() => sfx("cash", 0.45), 500);
      const p = cOf(c)[4],
        R = DRG.find((q) => q[1].includes(p)),
        done = R && R[1].every((x) => CT.some((q) => q[4] === x && D[q[0]]));
      if (done && !(X2.reg = X2.reg || {})[R[0]]) {
        X2.reg[R[0]] = 1;
        money += 5000;
        sx2();
        setTimeout(() => sfx("applause", 0.6), 900);
      }
      open(
        head(c, NK[c] || S[2]) +
          "<figure hidden></figure><p><strong>" +
          esc(ekI(c)) +
          Lz(" keşfettin! ", " discovered! ") +
          esc(S[2]) +
          Lz(" seni bekliyordu.", ".") +
          "</strong><br>" +
          esc(S[4]) +
          '</p><div class="got"><b>' +
          Lz("Başarım kazandın: ", "Achievement: ") +
          esc(ekI(c) + " keşfet: " + (NK[c] || "")) +
          "</b><span>+" +
          nf0(r) +
          " ₺ · " +
          cnt() +
          "/" +
          N +
          Lz(" keşif", " found") +
          "</span></div>" +
          (done ? '<div class="got rg"><b>' + R[0] + Lz(" bölgesi tamamlandı!", " region complete!") + "</b><span>+5.000 ₺</span></div>" : "") +
          qd +
          '<footer><button class="go">' +
          Lz("Devam", "Continue") +
          "</button></footer>",
      );
      card.querySelector(".go").onclick = () => ask(c);
      photo(c);
    };
    /* ---------- yolcu ve emanet ---------- */
    const PN = ["Zeynep", "Mehmet Amca", "Elif", "Hatice Teyze", "Yusuf", "Ayşe Nine", "Kerem", "Fatma Abla", "Hüseyin Dede", "Defne"],
      PL = ["memleketime dönüyorum", "ablamı göreceğim", "torunumu özledim", "düğüne yetişeceğim", "hiç görmedim, çok merak ediyorum", "üniversiteye başlıyorum"],
      PG = ["kardeşim", "halam", "eski ustam", "arkadaşım", "dayım"];
    const target = (c) => {
      const A = cOf(c),
        L = Object.keys(DSC)
          .filter((k) => k !== c && (cOf(k)[3] === "KK") === (A[3] === "KK"))
          .map((k) => [k, Math.round(dist(A, cOf(k)))])
          .filter((q) => q[1] > 60 && q[1] < 520)
          .sort((p, q) => (D[p[0]] ? 1 : 0) - (D[q[0]] ? 1 : 0) || p[1] - q[1]);
      return pick(L.slice(0, 6));
    };
    /* görevler yerel ürünler ve görülecek yerler üzerinden ilerler:
       gez   = biri o şehrin ünlü yerini görmek ister, noktaya kadar götürürsün
       getir = bir şehrin yerel ürününü gidip toplar, sonra başka şehre ulaştırırsın */
    const go2 = (to) => {
      if (route.to === to) return;
      reroute(to);
      route._ak = DSC[route.to] ? [{ i: Math.round(route.start / SL) + Math.round(route.len / SL) - 120, c: route.to }] : [];
    };
    const ask = (c) => {
      if (X2.q) return close();
      const T2 = target(c);
      if (!T2) return close();
      let to = T2[0],
        km1 = T2[1],
        buy = "",
        then = "";
      if (Math.random() < 0.6) {
        const L = Object.keys(DSC)
          .filter((k) => k !== c && GIFT(k) && (cOf(k)[3] === "KK") === (cOf(c)[3] === "KK"))
          .map((k) => [k, Math.round(dist(cOf(c), cOf(k)))])
          .filter((q) => q[1] > 50 && q[1] < 480)
          .sort((p, q) => (D[p[0]] ? 1 : 0) - (D[q[0]] ? 1 : 0) || p[1] - q[1]);
        const g = pick(L.slice(0, 5));
        const u = g && target(g[0]);
        if (g && u) {
          to = g[0];
          buy = GIFT(to);
          then = u[0] === c ? c : u[0];
          km1 = g[1] + u[1];
        }
      }
      const nm = pick(PN),
        fee = Math.round(((buy ? 600 : 350) + km1 * 2.4) / 10) * 10,
        pl = DSC[to][2],
        gs = buy + " al",
        say = buy
          ? ek(to, "e") + " gidersen " + buy + " al, " + ek(then, "de") + "ki " + pick(PG) + " çok sever. Ona götürür müsün?"
          : ek(to, "e") + " gidiyorsan beni de al. " + pl.replace(/^./, (x) => x.toLocaleUpperCase("tr-TR")) + " nasıl bir yer, hep merak ettim.";
      open(
        head(c, nm) +
          '<p class="qs">“' +
          esc(say) +
          '”</p><div class="stp">' +
          (buy
            ? "<span><i>1</i>" + esc(to) + ": " + esc(gs) + "</span><span><i>2</i>" + esc(then) + Lz(": teslim et", ": deliver") + "</span>"
            : "<span><i>1</i>" + esc(to) + ": " + esc(pl) + "</span>") +
          '</div><div class="trip"><b>' +
          esc(c + " → " + to + (then ? " → " + then : "")) +
          "</b><span>" +
          km1 +
          " km · " +
          nf0(fee) +
          ' ₺</span></div><footer><button class="no">' +
          Lz("Şimdi olmaz", "Not now") +
          '</button><button class="go">' +
          (buy ? Lz("Getiririm", "I'll do it") : Lz("Bin, gidelim", "Hop in")) +
          "</button></footer>",
      );
      card.querySelector(".no").onclick = close;
      card.querySelector(".go").onclick = () => {
        X2.q = { from: c, to, nm, fee, it: "", buy, then };
        sx2();
        close();
        sfx(buy ? "page" : "door", 0.8);
        go2(to);
      };
    };
    const GIFT = (c) => DSC[c][5] || "";
    /* görev adımı, keşif noktasında tamamlanır */
    const deliver = (c) => {
      const q = X2.q;
      if (!q || q.to !== c) return "";
      if (q.buy) {
        q.it = q.buy;
        q.buy = "";
        q.to = q.then;
        X2.yr = (X2.yr || 0) + 1;
        sx2();
        go2(q.to);
        setTimeout(() => sfx("trunk", 0.7), 400);
        return '<div class="got rg"><b>' + esc(q.it.replace(/^./, (x) => x.toLocaleUpperCase("tr-TR"))) + Lz(" bagajda", " in the trunk") + "</b><span>" + Lz("Sırada: ", "Next: ") + esc(q.to) + "</span></div>";
      }
      X2.q = null;
      X2.qn = (X2.qn || 0) + 1;
      money += q.fee;
      sx2();
      setTimeout(() => sfx("cash", 0.5), 300);
      return '<div class="got rg"><b>' + (q.it ? esc(q.it.replace(/^./, (x) => x.toLocaleUpperCase("tr-TR"))) + Lz(" yerine ulaştı", " delivered") : esc(q.nm) + Lz(" çok sevindi", " is delighted")) + "</b><span>+" + nf0(q.fee) + " ₺</span></div>";
    };
    const arrive = (c) => {
      const q = X2.q;
      if (!q || q.to !== c) return;
      toast(c + ": " + DSC[c][2] + Lz(", yolun sağında", ", on the right"));
    };
    {
      const u0 = update;
      update = function (dt) {
        const r = route,
          p0 = pos;
        u0(dt);
        if (route !== r && r && route.from === r.to && p0 - r.start > r.len * 0.97) arrive(r.to);
      };
    }
    /* başarımlar */
    for (const id of ["b8", "b9", "b17", "b18"]) {
      const k = AC.findIndex((a) => a.id === id);
      if (k >= 0 && (id === "b8" || id === "b9")) AC.splice(k, 1);
    }
    [1, 10, 25, 50, 81, N].forEach((n) => AC.push({ id: "dk" + n, t: n === N ? "Türkiye'nin tamamını keşfettin" : n + " şehirde keşif yap", f: () => cnt() >= n }));
    DRG.forEach((r) => AC.push({ id: "dr" + r[0], t: r[0] + " bölgesini tamamla", f: () => !!(X2.reg && X2.reg[r[0]]) }));
    AC.push({ id: "dq5", t: "5 yolcuyu veya emaneti ulaştır", f: () => (X2.qn || 0) >= 5 }, { id: "dq25", t: "25 yolcuyu veya emaneti ulaştır", f: () => (X2.qn || 0) >= 25 }, { id: "dy10", t: "10 yerel ürün topla", f: () => (X2.yr || 0) >= 10 });

    /* gezi defteri */
    akAlbum = (box) => {
      const go = (c) => {
        reroute(c);
        gpRender();
      };
      const G2 = DRG.map((r) => [r[0], CT.filter((c) => r[1].includes(c[4]) && DSC[c[0]]).map((c) => c[0])]);
      G2.push(["Tatil beldeleri", Object.keys(DSC).filter((k) => rgOf(k) === "Tatil beldesi")], ["Kuzey Kıbrıs", Object.keys(DSC).filter((k) => rgOf(k) === "Kuzey Kıbrıs")]);
      const h = document.createElement("div");
      h.className = "ak-al";
      h.innerHTML =
        '<div class="tot"><b>' + cnt() + "/" + N + "</b><i><u style=\"width:" + (cnt() / N) * 100 + '%"></u></i></div>' +
        G2.map(
          ([n, L]) =>
            "<h3>" + n + " <em>" + L.filter((c) => D[c]).length + "/" + L.length + '</em></h3><div class="gr">' +
            L.sort((a, b) => a.localeCompare(b, "tr"))
              .map(
                (c) =>
                  '<button data-c="' + esc(c) + '" class="' + (D[c] ? "f" : "") + (route && route.to === c ? " t" : "") + '"><b>' + (plOf(c) ? "<i>" + plOf(c) + "</i>" : "") + esc(c) + "</b><span>" + (D[c] ? esc(DSC[c][2]) : route && route.to === c ? Lz("Yoldasın", "On the way") : Lz("Rota çiz", "Set route")) + "</span></button>",
              )
              .join("") +
            "</div>",
        ).join("");
      h.onclick = (e) => {
        const b = e.target.closest("button");
        if (!b) return;
        const c = b.dataset.c;
        if (!D[c]) return go(c);
        open(head(c, NK[c]) + "<figure hidden></figure><p><strong>" + esc(DSC[c][2]) + "</strong><br>" + esc(DSC[c][4]) + '</p><footer><button class="no">' + Lz("Buraya git", "Drive there") + '</button><button class="go">' + Lz("Kapat", "Close") + "</button></footer>");
        const pl = () => {
          G.classList.remove("ak-m");
          card.hidden = true;
          card.innerHTML = "";
        };
        card.querySelector(".go").onclick = pl;
        card.querySelector(".no").onclick = () => {
          pl();
          go(c);
        };
        photo(c);
      };
      box.appendChild(h);
    };
    akCount = () => cnt() + "/" + N;
    akQuest = () => (X2.q ? (X2.q.buy ? X2.q.buy.replace(/^./, (x) => x.toLocaleUpperCase("tr-TR")) : X2.q.it ? "Teslim et" : X2.q.nm) + " → " + X2.q.to : "");

    const AKI2 = {};
    for (const [k, d] of [["high", "M13,4.8C9,4.8 9,19.2 13,19.2C17,19.2 22,16.5 22,12C22,7.5 17,4.8 13,4.8M13.1,17.2C12.7,16.8 12,15 12,12C12,9 12.7,7.2 13.1,6.8C16,6.9 20,8.7 20,12C20,15.3 16,17.1 13.1,17.2M2,5H9.5C9.3,5.4 9,5.8 8.9,6.4C8.8,6.6 8.8,6.8 8.7,7H2V5M8,11H2V9H8.2C8.1,9.6 8.1,10.3 8,11M8.7,17C8.9,17.8 9.2,18.4 9.6,19H2.1V17H8.7M8.2,15H2V13H8C8.1,13.7 8.1,14.4 8.2,15Z"], ["hand", "M12,3C7,3 3,7 3,12C3,17 7,21 12,21C17,21 21,17 21,12C21,7 17,3 12,3M12,19C8.1,19 5,15.9 5,12C5,8.1 8.1,5 12,5C15.9,5 19,8.1 19,12C19,15.9 15.9,19 12,19M20.5,20.5C22.7,18.3 24,15.3 24,12C24,8.7 22.7,5.7 20.5,3.5L19.4,4.6C21.3,6.5 22.5,9.1 22.5,12C22.5,14.9 21.3,17.5 19.4,19.4L20.5,20.5M4.6,19.4C2.7,17.5 1.5,14.9 1.5,12C1.5,9.1 2.7,6.5 4.6,4.6L3.5,3.5C1.3,5.7 0,8.7 0,12C0,15.3 1.3,18.3 3.5,20.5L4.6,19.4M9.5,7V17H11.5V13H13.5A2,2 0 0,0 15.5,11V9A2,2 0 0,0 13.5,7H9.5M11.5,9H13.5V11H11.5V9Z"], ["eng", "M7,4V6H10V8H7L5,10V13H3V10H1V18H3V15H5V18H8L10,20H18V16H20V19H23V9H20V12H18V8H12V6H15V4H7Z"], ["crz", "M22,15C22,17.6 20.8,19.9 18.9,21.3L18.4,20.8L16.3,18.7L17.7,17.3L18.9,18.5C19.4,17.8 19.8,16.9 19.9,16H18V14H19.9C19.7,13.1 19.4,12.3 18.9,11.5L17.7,12.7L16.3,11.3L17.5,10.1C16.8,9.6 15.9,9.2 15,9.1V11H13V9.1C12.1,9.3 11.3,9.6 10.5,10.1L13.5,13.1C13.7,13.1 13.8,13 14,13A2,2 0 0,1 16,15A2,2 0 0,1 14,17A2,2 0 0,1 12,15C12,14.8 12,14.7 12.1,14.5L9.1,11.5C8.6,12.2 8.2,13.1 8.1,14H10V16H8.1C8.3,16.9 8.6,17.7 9.1,18.5L10.3,17.3L11.7,18.7L9.1,21.3C7.2,19.9 6,17.6 6,15A8,8 0 0,1 14,7A8,8 0 0,1 22,15M6.7,5.3L3.4,2L2,3.4L5.3,6.7L4,8H8V4L6.7,5.3Z"], ["fuel", "M18,10A1,1 0 0,1 17,9A1,1 0 0,1 18,8A1,1 0 0,1 19,9A1,1 0 0,1 18,10M12,10H6V5H12M19.77,7.23L19.78,7.22L16.06,3.5L15,4.56L17.11,6.67C16.17,7 15.5,7.93 15.5,9A2.5,2.5 0 0,0 18,11.5C18.36,11.5 18.69,11.42 19,11.29V18.5A1,1 0 0,1 18,19.5A1,1 0 0,1 17,18.5V14C17,12.89 16.1,12 15,12H14V5C14,3.89 13.1,3 12,3H6C4.89,3 4,3.89 4,5V21H14V13.5H15.5V18.5A2.5,2.5 0 0,0 18,21A2.5,2.5 0 0,0 20.5,18.5V9C20.5,8.31 20.22,7.68 19.77,7.23Z"]]) AKI2[k] = new Path2D(d);
    /* ---------- 3D kabin ---------- */
    const cabT = () => (MINE(vt) || vt === "sport" || vt === "cabrio" ? vt : VT[vt].cls === 1 ? "bus" : /van|minibus|ambulance/.test(vt) ? "van" : "def");
    {
      const c0 = cockpit;
      cockpit = function (bob) {
        const a = A3(),
          ct = cabT(),
          im = a && a.cab(W / H, Math.round(H * Math.min(2, devicePixelRatio || 1)), ct, vcol, rhd ? 1 : -1),
          wl = im && a.wheel(ct, ZCH.skin, ZCH.shirt);
        if (!im || !wl) return c0(bob);
        const sh = shake ? (Math.random() - 0.5) * shake * 5 : 0,
          gk = (window.__gk && window.__gk.c) || "#e8f1f2",
          k = (speed / MS) * 120;
        cx.save();
        cx.translate(sh, bob * 0.4);
        cx.fillStyle = "rgba(255,255,255,.05)";
        cx.beginPath();
        cx.moveTo(W * 0.24, 0);
        cx.lineTo(W * 0.34, 0);
        cx.lineTo(W * 0.2, H * 0.8);
        cx.lineTo(W * 0.13, H * 0.8);
        cx.fill();
        cx.drawImage(im, -3, -3, W + 6, H + 6);
        if (!(X2.mod && X2.mod.f))
          for (const s of [1]) {
            const x = W * 0.735,
              y = H * 0.44,
              h = H * 0.23;
            cx.strokeStyle = "#dfe4e8";
            cx.lineWidth = Math.max(1.5, H * 0.006);
            cx.beginPath();
            cx.moveTo(x, y);
            cx.lineTo(x, y + h);
            cx.stroke();
            cx.fillStyle = "#fff";
            cx.beginPath();
            cx.arc(x, y, H * 0.009, 0, 6.3);
            cx.fill();
            akFlag(cx, [x, y + H * 0.012], [x, y + H * 0.012 + H * 0.1], [x + s * H * 0.14, y + H * 0.02], Math.min(1, speed / MS), tt, s);
          }
        mirDraw(W / 2 - W * 0.105, H * 0.065, W * 0.21, H * 0.1, 1);
        if (!lost.includes("mirror")) mirDraw(W * 0.105, H * 0.41, W * 0.085, H * 0.17, -1);
        mirDraw(W * 0.81, H * 0.41, W * 0.085, H * 0.17, 1);
        /* gösterge ekranı: sürücü tarafında */
        const X = W * (MINE(ct) ? (rhd ? 0.63 : 0.37) : 0.5),
          Y = H * 0.855,
          u = H * 0.01;
        if (MINE(ct)) retroDials(X, Y, u, k);
        else {
        const arc = (x, p, c) => {
          cx.lineWidth = u * 1.5;
          cx.lineCap = "round";
          cx.strokeStyle = "rgba(255,255,255,.14)";
          cx.beginPath();
          cx.arc(x, Y, u * 5.4, 2.36, 6.92 + 0.14);
          cx.stroke();
          cx.strokeStyle = c;
          cx.beginPath();
          cx.arc(x, Y, u * 5.4, 2.36, 2.36 + 4.7 * Math.max(0.01, Math.min(1, p)));
          cx.stroke();
        };
        arc(X - u * 15.5, ZQ.rpm, ZQ.rpm > 0.88 ? "#ff5a52" : gk);
        arc(X + u * 15.5, akFuelShow(), akFuelShow() < 0.2 ? "#ff5a52" : "#4fd18b");
        cx.textAlign = "center";
        cx.textBaseline = "middle";
        cx.fillStyle = gk;
        cx.font = "700 " + u * 9.5 + "px AK,system-ui,sans-serif";
        cx.fillText(akFlt("gauge") ? "- -" : Math.round(k), X, Y - u * 1.1);
        cx.font = "500 " + u * 3 + "px AK,system-ui,sans-serif";
        cx.fillStyle = "rgba(255,255,255,.65)";
        cx.fillText(Lz("km/sa", "km/h"), X, Y + u * 5);
        cx.font = "700 " + u * 4.4 + "px AK,system-ui,sans-serif";
        cx.fillStyle = "#ffc20e";
        cx.fillText(rev ? "R" : "D" + ZQ.gear, X - u * 15.5, Y + u * 0.2);
        cx.fillStyle = "#fff";
        cx.font = "700 " + u * 3.4 + "px AK,system-ui,sans-serif";
        cx.fillText(Math.round(akFuelShow() * TANK) + "L", X + u * 15.5, Y + u * 0.2);
        [
          ["high", lightsOn, "#5aa9ff"],
          ["hand", ZQ.hb, "#ff5a52"],
          ["eng", !!X2.flt || dmg > 40 || ZQ.temp > 0.8, "#ffb02e"],
          ["crz", ZQ.cr, "#4fd18b"],
          ["fuel", akFuelShow() < 0.2, "#ffb02e"],
        ].forEach((q, i) => {
          const s = u * 0.19;
          cx.save();
          cx.translate(X + (i - 2) * u * 5.6 - 12 * s, Y - u * 10.4 - 12 * s + Math.abs(i - 2) * u * 0.8);
          cx.scale(s, s);
          cx.fillStyle = q[1] ? q[2] : "rgba(255,255,255,.13)";
          cx.fill(AKI2[q[0]]);
          cx.restore();
        });
        }
        navDraw3();
        /* kollar + direksiyon */
        const R = H * (ct === "bus" ? 0.38 : 0.345),
          wy = H * 1.035,
          an = st * 0.95;
        for (const s of [-1, 1]) {
          const a0 = (s < 0 ? Math.PI - 0.42 : 0.42) * -1 + an,
            hx = X + Math.cos(a0) * R * 1.12,
            hy = wy + Math.sin(a0) * R * 0.94 + H * 0.03,
            ex = X + s * R * 1.75,
            ey = H * 1.16,
            g = cx.createLinearGradient(hx, hy, ex, ey);
          g.addColorStop(0, akShade(ZCH.shirt, 0.95));
          g.addColorStop(1, akShade(ZCH.shirt, 0.5));
          cx.strokeStyle = g;
          cx.lineCap = "round";
          cx.lineWidth = H * 0.1;
          cx.beginPath();
          cx.moveTo(hx + s * R * 0.1, hy + H * 0.035);
          cx.quadraticCurveTo(hx + s * R * 0.35, hy + H * 0.12, ex, ey);
          cx.stroke();
        }
        cx.translate(X, wy);
        cx.scale(1, 0.94);
        cx.rotate(an);
        const S = R * 2.68;
        cx.drawImage(wl, -S / 2, -S / 2, S, S);
        cx.restore();
      };
    }
    /* retro kadranlar: krem rakamlı siyah kadran, kırmızı ibre */
    const DC = {};
    const face = (id, r, draw) => {
      const q = Math.round(r * 2 * Math.min(3, (devicePixelRatio || 1) * 1.5)),
        k = id + q;
      if (DC[k]) return DC[k];
      const c = document.createElement("canvas");
      c.width = c.height = q;
      const x = c.getContext("2d");
      x.scale(q / 200, q / 200);
      x.translate(100, 100);
      const g = x.createRadialGradient(-20, -30, 10, 0, 0, 100);
      g.addColorStop(0, "#2a2521");
      g.addColorStop(1, "#0e0c0b");
      x.fillStyle = g;
      x.beginPath();
      x.arc(0, 0, 99, 0, 6.3);
      x.fill();
      x.fillStyle = x.strokeStyle = "#efe3c2";
      x.textAlign = "center";
      x.textBaseline = "middle";
      draw(x);
      return (DC[k] = c);
    };
    const A0 = 2.36,
      A1 = 4.7;
    const ticks = (x, n, big, lab, sz, col) => {
      for (let i = 0; i <= n; i++) {
        const a = A0 + (i / n) * A1,
          b = i % big === 0;
        x.lineWidth = b ? 4.5 : 2;
        x.strokeStyle = col && col(i / n) ? "#e0402c" : "#efe3c2";
        x.beginPath();
        x.moveTo(Math.cos(a) * 92, Math.sin(a) * 92);
        x.lineTo(Math.cos(a) * (b ? 76 : 83), Math.sin(a) * (b ? 76 : 83));
        x.stroke();
        if (b && lab) {
          x.font = "700 " + sz + "px AK,Arial,sans-serif";
          x.fillText(lab(i), Math.cos(a) * 59, Math.sin(a) * 59);
        }
      }
    };
    const needle = (x, y, r, p, sh) => {
      const a = A0 + Math.max(-0.02, Math.min(1.03, p)) * A1 + (sh || 0);
      cx.save();
      cx.translate(x, y);
      cx.rotate(a);
      cx.fillStyle = "rgba(0,0,0,.4)";
      cx.fillRect(-r * 0.16, r * 0.03, r * 0.98, r * 0.04);
      cx.fillStyle = "#e8402a";
      cx.beginPath();
      cx.moveTo(-r * 0.2, -r * 0.04);
      cx.lineTo(r * 0.82, -r * 0.014);
      cx.lineTo(r * 0.82, r * 0.014);
      cx.lineTo(-r * 0.2, r * 0.04);
      cx.fill();
      cx.restore();
      cx.fillStyle = "#17120f";
      cx.beginPath();
      cx.arc(x, y, r * 0.13, 0, 6.3);
      cx.fill();
      cx.fillStyle = "#cfd3d6";
      cx.beginPath();
      cx.arc(x - r * 0.02, y - r * 0.02, r * 0.06, 0, 6.3);
      cx.fill();
    };
    let fz = 0;
    const retroDials = (X, Y, u, k) => {
      const r0 = u * 7.3,
        r1 = u * 6.1,
        x1 = X - u * 15.5,
        x2 = X + u * 15.5,
        nt = NF > 0.35 && lightsOn,
        img = (f, x, r) => cx.drawImage(f, x - r, Y - r, r * 2, r * 2),
        bad = akFlt("gauge");
      img(face("spd", r0, (x) => { ticks(x, 32, 4, (i) => i * 5, 23); x.font = "500 14px AK,Arial,sans-serif"; x.fillText(Lz("km/sa", "km/h"), 0, -26); }), X, r0);
      img(face("rpm", r1, (x) => { ticks(x, 24, 4, (i) => i / 4, 28, (p) => p > 0.82); x.font = "500 15px AK,Arial,sans-serif"; x.fillText("x1000", 0, -27); }), x1, r1);
      img(face("fue", r1, (x) => { ticks(x, 8, 4, (i) => ["0", "1/2", "1/1"][i / 4], 27, (p) => p < 0.2); }), x2, r1);
      if (!bad) fz = k;
      /* kilometre sayacı */
      const od = String(Math.floor((ST.km || 0) + 84120) % 1000000).padStart(6, "0"),
        dw = r0 * 0.155;
      cx.textAlign = "center";
      cx.textBaseline = "middle";
      cx.font = "700 " + dw * 1.35 + "px AK,Arial,sans-serif";
      for (let i = 0; i < 6; i++) {
        const x = X + (i - 2.5) * dw * 1.08;
        cx.fillStyle = i === 5 ? "#e9dfc4" : "#0a0908";
        cx.fillRect(x - dw * 0.5, Y + r0 * 0.33, dw, dw * 1.5);
        cx.fillStyle = i === 5 ? "#b3201a" : "#f3ead0";
        cx.fillText(od[i], x, Y + r0 * 0.33 + dw * 0.8);
      }
      needle(X, Y, r0, bad ? 0 : fz / 160, bad ? Math.random() * 0.05 : speed > 0 ? Math.sin(tt * 23) * 0.006 : 0);
      needle(x1, Y, r1, ((engOn ? 0.8 : 0) + ZQ.rpm * 5) / 6, 0);
      needle(x2, Y, r1, akFuelShow(), Math.sin(tt * 1.3) * 0.012);
      if (nt) {
        cx.globalCompositeOperation = "lighter";
        cx.globalAlpha = 0.28;
        for (const [x, r] of [[X, r0], [x1, r1], [x2, r1]]) cx.drawImage(akGlow("255,176,84"), x - r * 1.05, Y - r * 1.05, r * 2.1, r * 2.1);
        cx.globalAlpha = 1;
        cx.globalCompositeOperation = "source-over";
      }
      /* uyarı lambaları */
      [
        [lightsOn, "#4f9dff"],
        [ZQ.hb, "#ff4a3a"],
        [!!X2.flt || dmg > 40 || ZQ.temp > 0.8, "#ffae2b"],
        [hazard && blink, "#3fd36b"],
      ].forEach((q, i) => {
        const x = X + (i < 2 ? -1 : 1) * u * 8.1,
          y = Y + (i % 2 ? 1 : -1) * u * 2.4;
        cx.fillStyle = q[0] ? q[1] : "#2b2623";
        cx.beginPath();
        cx.arc(x, y, u * 0.72, 0, 6.3);
        cx.fill();
        if (q[0]) cx.drawImage(akGlow("255,220,170"), x - u * 1.6, y - u * 1.6, u * 3.2, u * 3.2);
      });
      /* cam yansıması */
      cx.fillStyle = "rgba(255,255,255,.07)";
      for (const [x, r] of [[X, r0], [x1, r1], [x2, r1]]) {
        cx.beginPath();
        cx.ellipse(x - r * 0.15, Y - r * 0.42, r * 0.72, r * 0.36, -0.25, 0, 6.3);
        cx.fill();
      }
      cx.fillStyle = "#e9dfc4";
      cx.font = "700 " + u * 2.6 + "px AK,Arial,sans-serif";
      cx.fillText(rev ? "R" : String(ZQ.gear), x1, Y + r1 * 0.62);
    };
    const akShade = (h, f) => {
      const n = parseInt(String(h || "#3a6fb0").slice(1), 16);
      return "rgb(" + [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v * f * (1 - NF * 0.5))).join(",") + ")";
    };

    /* ---------- tuşlar: ikon + ad ---------- */
    const I = (p) => '<svg viewBox="0 0 24 24" aria-hidden="true">' + p + "</svg>",
      IC = {
        horn: I('<path d="M12,8H4A2,2 0 0,0 2,10V14A2,2 0 0,0 4,16H5V20A1,1 0 0,0 6,21H8A1,1 0 0,0 9,20V16H12L17,20V4L12,8M21.5,12C21.5,13.71 20.54,15.26 19,16V8C20.53,8.75 21.5,10.3 21.5,12Z"/>'),
        door: I('<path d="M19,14H16V16H19V14M22,21H3V11L11,3H21A1,1 0 0,1 22,4V21M11.83,5L5.83,11H20V5H11.83Z"/>'),
        hand: I('<path d="M12,3C7,3 3,7 3,12C3,17 7,21 12,21C17,21 21,17 21,12C21,7 17,3 12,3M12,19C8.1,19 5,15.9 5,12C5,8.1 8.1,5 12,5C15.9,5 19,8.1 19,12C19,15.9 15.9,19 12,19M20.5,20.5C22.7,18.3 24,15.3 24,12C24,8.7 22.7,5.7 20.5,3.5L19.4,4.6C21.3,6.5 22.5,9.1 22.5,12C22.5,14.9 21.3,17.5 19.4,19.4L20.5,20.5M4.6,19.4C2.7,17.5 1.5,14.9 1.5,12C1.5,9.1 2.7,6.5 4.6,4.6L3.5,3.5C1.3,5.7 0,8.7 0,12C0,15.3 1.3,18.3 3.5,20.5L4.6,19.4M9.5,7V17H11.5V13H13.5A2,2 0 0,0 15.5,11V9A2,2 0 0,0 13.5,7H9.5M11.5,9H13.5V11H11.5V9Z"/>'),
        crz: I('<path d="M22,15C22,17.6 20.8,19.9 18.9,21.3L18.4,20.8L16.3,18.7L17.7,17.3L18.9,18.5C19.4,17.8 19.8,16.9 19.9,16H18V14H19.9C19.7,13.1 19.4,12.3 18.9,11.5L17.7,12.7L16.3,11.3L17.5,10.1C16.8,9.6 15.9,9.2 15,9.1V11H13V9.1C12.1,9.3 11.3,9.6 10.5,10.1L13.5,13.1C13.7,13.1 13.8,13 14,13A2,2 0 0,1 16,15A2,2 0 0,1 14,17A2,2 0 0,1 12,15C12,14.8 12,14.7 12.1,14.5L9.1,11.5C8.6,12.2 8.2,13.1 8.1,14H10V16H8.1C8.3,16.9 8.6,17.7 9.1,18.5L10.3,17.3L11.7,18.7L9.1,21.3C7.2,19.9 6,17.6 6,15A8,8 0 0,1 14,7A8,8 0 0,1 22,15M6.7,5.3L3.4,2L2,3.4L5.3,6.7L4,8H8V4L6.7,5.3Z"/>'),
        fix: I('<path d="M20.96 16.45C20.97 16.3 21 16.15 21 16V16.5L20.96 16.45M11 16C11 16.71 11.15 17.39 11.42 18H6V19C6 19.55 5.55 20 5 20H4C3.45 20 3 19.55 3 19V11L5.08 5C5.28 4.42 5.84 4 6.5 4H17.5C18.16 4 18.72 4.42 18.92 5L21 11V16C21 13.24 18.76 11 16 11S11 13.24 11 16M8 13.5C8 12.67 7.33 12 6.5 12S5 12.67 5 13.5 5.67 15 6.5 15 8 14.33 8 13.5M19 10L17.5 5.5H6.5L5 10H19M22.87 21.19L18.76 17.08C19.17 16.04 18.94 14.82 18.08 13.97C17.18 13.06 15.83 12.88 14.74 13.38L16.68 15.32L15.33 16.68L13.34 14.73C12.8 15.82 13.05 17.17 13.93 18.08C14.79 18.94 16 19.16 17.05 18.76L21.16 22.86C21.34 23.05 21.61 23.05 21.79 22.86L22.83 21.83C23.05 21.65 23.05 21.33 22.87 21.19Z"/>'),
        cln: I('<path d="M5,13L6.5,8.5H17.5L19,13M17.5,18A1.5,1.5 0 0,1 16,16.5A1.5,1.5 0 0,1 17.5,15A1.5,1.5 0 0,1 19,16.5A1.5,1.5 0 0,1 17.5,18M6.5,18A1.5,1.5 0 0,1 5,16.5A1.5,1.5 0 0,1 6.5,15A1.5,1.5 0 0,1 8,16.5A1.5,1.5 0 0,1 6.5,18M18.92,8C18.72,7.42 18.16,7 17.5,7H6.5C5.84,7 5.28,7.42 5.08,8L3,14V22A1,1 0 0,0 4,23H5A1,1 0 0,0 6,22V21H18V22A1,1 0 0,0 19,23H20A1,1 0 0,0 21,22V14M7,5A1.5,1.5 0 0,0 8.5,3.5C8.5,2.5 7,0.8 7,0.8C7,0.8 5.5,2.5 5.5,3.5A1.5,1.5 0 0,0 7,5M12,5A1.5,1.5 0 0,0 13.5,3.5C13.5,2.5 12,0.8 12,0.8C12,0.8 10.5,2.5 10.5,3.5A1.5,1.5 0 0,0 12,5M17,5A1.5,1.5 0 0,0 18.5,3.5C18.5,2.5 17,0.8 17,0.8C17,0.8 15.5,2.5 15.5,3.5A1.5,1.5 0 0,0 17,5Z"/>'),
      },
      lab = (e, ic, tr, en) => {
        if (!e) return;
        e.innerHTML = ic;
        e.classList.add("ak-k");
        e._l = [tr, en];
      };
    const zd = document.querySelectorAll("#zdx>button");
    lab($("#tg-hn"), IC.horn, "Korna", "Horn");
    lab(zd[0], IC.crz, "Sabit hız", "Cruise");
    lab(zd[3], IC.hand, "El freni", "Handbrake");
    /* dörtlüler */
    const hzb = document.createElement("button");
    zd[3].after(hzb);
    lab(hzb, I('<path d="M12 3.2 22 20.5H2L12 3.2Zm0 4.1L5.6 18.4h12.8L12 7.3Zm0 3.8 3.2 5.5H8.8L12 11.1Z" fill-rule="evenodd"/>'), "Dörtlü", "Hazards");
    hzb.classList.add("ak-hz");
    const hzT = () => {
      if (!play || foot || G.dataset.s) return;
      hazard = !hazard;
      if (window.__sfx) window.__sfx.sfx("impact", 0.15, 2.6);
    };
    hzb.onclick = (e) => {
      e.stopPropagation();
      hzT();
    };
    addEventListener("keydown", (e) => {
      if (e.code === "KeyU" && !e.repeat && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) hzT();
    });
    setInterval(() => {
      hzb.classList.toggle("on", hazard);
      hzb.classList.toggle("bl", hazard && blink);
    }, 90);
    lab(srb, IC.fix, "Tamir", "Repair");
    lab(clb, IC.cln, "Temizle", "Clean");
    {
      const b = $("#tg-bx");
      b.classList.add("ak-k");
      $("#tg-bxi").innerHTML = IC.door;
    }
    setInterval(() => {
      try {
        document.querySelectorAll(".ak-k").forEach((e) => {
          const t = e.id === "tg-bx" ? (foot ? Lz("Bin", "Enter") : Lz("İn", "Exit")) : e._l && Lz(e._l[0], e._l[1]);
          if (t && e.dataset.l !== t) e.dataset.l = t;
        });
        G.classList.toggle("ak-eng", engOn);
      } catch (e) {}
    }, 300);
    if (matchMedia("(hover:hover) and (pointer:fine)").matches) document.body.classList.add("zk");
  }
  /* ===== v78: tek araba (Emektar) ve modifiye atölyesi ===== */
  {
    const Lz = (a, b) => (LANG === "en" ? b : a),
      nf0 = (n) => Math.round(n).toLocaleString("tr-TR"),
      STOCK = "#9aa27e";
    if (!X2.mod) X2.mod = {};
    if (!X2.modB) X2.modB = {};
    const MD = X2.mod,
      BO = X2.modB;
    /* eski kayıtlarda başka araç varsa parası iade edilir, tek araba kalır */
    const one = () => {
      if (!own.emektar) own.emektar = { u: [0, 0, 0], c: STOCK };
      let back = 0;
      for (const k in own)
        if (!MINE(k)) {
          back += Math.round((PRICE[k] || 0) * 0.6);
          delete own[k];
        }
      if (!X2.v78) {
        X2.v78 = 1;
        if (own.emektar.c === "#2f7f86") own.emektar.c = STOCK;
        if (vt === "emektar") vcol = own.emektar.c;
      }
      if (!own[vt] || !MINE(vt)) {
        vt = "emektar";
        vcol = own.emektar.c;
        curOwn = true;
        TANK = vtank(vt);
        fuel = Math.min(TANK, fuel || TANK);
        cargo = null;
        TRL = false;
      }
      if (back) {
        money += back;
        toast(Lz("Eski araçların satıldı +", "Old vehicles sold +") + nf0(back) + " ₺");
        save();
      }
    };
    setInterval(() => {
      try {
        if (!MINE(vt) || !own[vt] || !own.emektar || Object.keys(own).some((k) => !MINE(k)) || !X2.v78) one();
      } catch (e) {}
    }, 500);
    one();

    /* yalnızca kendi arabana binilir */
    nearV = function () {
      let b = null,
        bd = 1e9;
      for (const p of left) {
        const d = Math.abs(p.z - pos) / SL + Math.abs(p.x - px) * 3;
        if (Math.abs(p.z - pos) < SL * 4 && Math.abs(p.x - px) < 0.6 && d < bd) {
          bd = d;
          b = p;
        }
      }
      return b;
    };
    {
      const b0 = board;
      board = function (p) {
        b0(p);
        if (!foot) {
          curOwn = true;
          fuel = p.fuel == null ? fuel : Math.min(p.fuel, TANK);
          toast(Lz("Arabaya bindin", "Back in the car"));
        }
      };
    }
    const mine = () => left[left.length - 1];
    const ht = $("#tg-ht");
    ht.onclick = () => {
      const p = mine();
      if (!foot || !p) return;
      pos = p.z;
      px = p.x;
      board(p);
    };
    setInterval(() => {
      try {
        const p = foot && play && !G.dataset.s && mine();
        stx(ht, Lz("Arabaya dön", "Back to car"));
        ht.hidden = !p || !!nearV();
      } catch (e) {}
    }, 200);
    akBreak = () => {
      const c = Math.min(money, 300);
      money -= c;
      dmg = 40;
      lost = [];
      flat = false;
      speed = 0;
      engOn = false;
      if (own[vt]) {
        own[vt].dm = dmg;
        own[vt].lost = [];
      }
      toast(Lz("Emektar bozuldu. Yol yardım onardı, −", "Emektar broke down. Roadside repair, −") + nf0(c) + " ₺");
      save();
    };

    /* Yerli Canavar yalnızca son seviyede satılır */
    const CARS = [["emektar", "Emektar", 0], ["tosba", "Tosbağa", 12000], ["canavar", "Yerli Canavar", 50000]],
      lvNow = () => {
        const L = window.__lvl;
        return L ? L.lvOf(L.xp()) : 0;
      },
      maxLv = () => lvNow() >= 50;
    /* ---------- parçalar ---------- */
    const COL = [STOCK, "#f1efe6", "#c9242b", "#e8b21a", "#2f7f86", "#1f4e9c", "#6fa8c9", "#2f6b3c", "#d9642a", "#6d2136", "#8a8f94", "#1b1d20"];
    const P = [
      ["w", ["Kaporta", "Bodywork"], [[["Paslı", "Rusty"], 0], [["Yenilenmiş", "Restored"], 600]]],
      ["r", ["Jant", "Rims"], [[["Çelik", "Steel"], 0], [["Krom kapak", "Chrome cap"], 250], [["Beş kollu", "Five spoke"], 500], [["Altın tel", "Gold wire"], 900], [["Siyah spor", "Black sport"], 800], [["Beyaz ralli", "White rally"], 650]]],
      ["b", ["Tampon", "Bumper"], [[["Krom", "Chrome"], 0], [["Spor", "Sport"], 700], [["Koruma demiri", "Bull bar"], 550]]],
      ["n", ["Neon", "Neon"], [[["Yok", "None"], 0], [["Mavi", "Blue"], 400, "#2f7bff"], [["Kırmızı", "Red"], 400, "#ff2a36"], [["Yeşil", "Green"], 400, "#28e06a"], [["Mor", "Purple"], 400, "#a23bff"], [["Beyaz", "White"], 400, "#eaf4ff"], [["Turuncu", "Orange"], 400, "#ff8a1f"]]],
      ["s", ["Spoiler", "Spoiler"], [[["Yok", "None"], 0], [["Küçük", "Small"], 300], [["Büyük", "Large"], 750]]],
      ["k", ["Üst bagaj", "Roof rack"], [[["Yok", "None"], 0], [["Boş", "Empty"], 200], [["Bavullu", "With luggage"], 300]]],
      ["t", ["Cam filmi", "Window tint"], [[["Yok", "None"], 0], [["Orta", "Medium"], 150], [["Koyu", "Dark"], 250]]],
      ["h", ["Yükseklik", "Ride height"], [[["Normal", "Standard"], 0], [["Alçak", "Low"], 350], [["Yere yakın", "Slammed"], 600], [["Yüksek", "Raised"], 350]]],
      ["f", ["Çamurluk bayrağı", "Fender flag"], [[["Dalgalanan bayrak", "Waving flag"], 0], [["Yok", "None"], 0]]],
    ];
    const SN = [
      ["e", ["Egzoz", "Exhaust"], [[["Orijinal", "Stock"], 0], [["Spor", "Sport"], 600], [["Düz boru", "Straight pipe"], 1100], [["V8 sesi", "V8 sound"], 2000]]],
      ["q", ["Korna", "Horn"], [[["Klasik", "Classic"], 0], [["Tok", "Deep"], 150], [["Çift ton", "Dual tone"], 250], [["Melodili", "Musical"], 400]]],
    ];
    let key = "",
      str = "";
    akMod = () => {
      const k = [MD.w, MD.r, MD.b, MD.s, MD.k, MD.t, MD.h, MD.f, MD.e, X2.pl, lost].join();
      if (k !== key) {
        key = k;
        str = JSON.stringify({ w: MD.w | 0, r: MD.r | 0, b: MD.b | 0, s: MD.s | 0, k: MD.k | 0, t: MD.t | 0, h: MD.h | 0, f: MD.f ? 0 : 1, e: MD.e | 0, p: X2.pl || "34 QS 124", x: lost.join() });
      }
      return str;
    };
    akNeon = () => (MD.n ? P[3][2][MD.n][2] : "");
    const HP0 = [60, 75, 92, 110, 135, 165],
      up = [
        [["Motor gücü", "Engine power"], () => own[vt].u, 0, (l) => HP0[l] + Lz(" beygir", " hp")],
        [["Yakıt deposu", "Fuel tank"], () => own[vt].u, 1, () => vtank(vt) + " L"],
        [["Ekonomik yakıt", "Fuel economy"], () => own[vt].u, 2, (l) => "−%" + l * 7],
        [["Frenler", "Brakes"], tn, "br", (l) => l + "/5"],
        [["Lastikler", "Tyres"], tn, "tr", (l) => l + "/5"],
        [["Süspansiyon", "Suspension"], tn, "su", (l) => l + "/5"],
      ];
    function tn() {
      const V = X2.v6 && X2.v6.tn ? X2.v6 : typeof akV6 !== "undefined" && akV6 ? akV6 : (X2.v6 = X2.v6 || {});
      V.tn = V.tn || {};
      return (V.tn[vt] = V.tn[vt] || { br: 0, tr: 0, su: 0 });
    }
    const cost = (l) => 400 * (l + 1);

    /* ---------- önizleme ---------- */
    let yaw = 4,
      frt = true,
      cvP = null,
      raf = 0;
    const paint = () => {
      if (!cvP || !cvP.isConnected) return false;
      const c = cvP,
        x = c.getContext("2d"),
        a = A3(),
        W1 = c.width,
        H1 = c.height;
      if (!a) return true;
      a.frame(3, false);
      let o = null,
        y = yaw;
      o = a.vehicle(vt, own[vt].c, frt, y, akMod(), true);
      if (!o) return true;
      const g = x.createLinearGradient(0, 0, 0, H1);
      g.addColorStop(0, MD.n ? "#1c2126" : "#59636a");
      g.addColorStop(0.62, MD.n ? "#2a3036" : "#7d878d");
      g.addColorStop(0.621, MD.n ? "#15181b" : "#3a3e42");
      g.addColorStop(1, MD.n ? "#1d2024" : "#4a4e52");
      x.globalCompositeOperation = "source-over";
      x.fillStyle = g;
      x.fillRect(0, 0, W1, H1);
      const w = W1 * 0.43,
        X = W1 / 2 + Math.sin(yaw * 0.13) * w * 1.18 * (frt ? 1 : 1),
        Y = H1 * 0.88;
      x.fillStyle = "rgba(0,0,0,.35)";
      x.beginPath();
      x.ellipse(W1 / 2, Y - w * 0.12, w * (0.6 + Math.abs(Math.sin(yaw * 0.13)) * 0.8), w * 0.22, 0, 0, 6.3);
      x.fill();
      akUnder(x, W1 / 2, Y - w * 0.1, w * (0.95 + Math.abs(Math.sin(yaw * 0.13)) * 0.7), 1);
      x.__k = 1;
      const T0 = performance.now() / 1000;
      if (!frt) akFlags(x, o, X, Y, w, 0.7, T0);
      a.put(x, o, X, Y, w);
      if (frt) akFlags(x, o, X, Y, w, 0.7, T0);
      return true;
    };
    const kick = () => {
      cancelAnimationFrame(raf);
      const f = () => {
        if (paint() && G.dataset.s) raf = requestAnimationFrame(f);
      };
      raf = requestAnimationFrame(f);
    };
    const drag = (c) => {
      let x0 = null,
        ac = 0;
      c.onpointerdown = (e) => {
        x0 = e.clientX;
        ac = 0;
        c.setPointerCapture(e.pointerId);
      };
      c.onpointermove = (e) => {
        if (x0 == null) return;
        ac += e.clientX - x0;
        x0 = e.clientX;
        while (Math.abs(ac) > 14) {
          yaw += Math.sign(ac);
          ac -= Math.sign(ac) * 14;
          if (yaw > 12 || yaw < -12) {
            yaw = yaw > 0 ? -12 : 12;
            frt = !frt;
          }
          kick();
        }
      };
      c.onpointerup = c.onpointercancel = () => (x0 = null);
    };
    const done = (m) => {
      sx2();
      save();
      if (m) toast(m);
    };
    const pick1 = (k, i, pr) => {
      const id = k + i;
      if (pr && !BO[id]) {
        if (money < pr) {
          toast(Lz("Yeterli paran yok", "Not enough money"));
          return false;
        }
        money -= pr;
        BO[id] = 1;
        if (window.__sfx) window.__sfx.sfx("cash", 0.6);
      } else if (window.__sfx && k !== "e" && k !== "q") window.__sfx.sfx("impact", 0.25, 1.6);
      MD[k] = i;
      done();
      return true;
    };
    const rows = (L) =>
      L.map(
        ([k, n, o]) =>
          '<div class="ak-md"><b>' +
          Lz(n[0], n[1]) +
          "</b><p>" +
          o
            .map((q, i) => {
              const have = !q[1] || BO[k + i];
              return (
                '<button data-md="' + k + '" data-i="' + i + '" class="' + ((MD[k] | 0) === i ? "on" : "") + (!have && money < q[1] ? " no" : "") + '">' + (q[2] ? '<i style="background:' + q[2] + '"></i>' : "") + Lz(q[0][0], q[0][1]) + (have ? "" : "<small>" + nf0(q[1]) + " ₺</small>") + "</button>"
              );
            })
            .join("") +
          "</p></div>",
      ).join("");
    akGarage = function (body, c, PLE) {
      body.classList.add("ak-gar");
      const vw = document.createElement("div");
      vw.className = "ak-vw";
      vw.innerHTML = "<canvas width=640 height=470></canvas><span>" + Lz("Döndürmek için kaydır", "Swipe to rotate") + "</span>";
      const op = document.createElement("div");
      op.className = "ak-op scrl";
      cvP = vw.firstChild;
      drag(cvP);
      let h = "";
      if (c === 3) return akShop(body);
      if (c === 0) h = '<div class="ak-md"><b>' + Lz("Araba", "Car") + '</b><p>' + CARS.map(([k, n, p]) => '<button data-v="' + k + '" class="' + (vt === k ? "on" : "") + (!own[k] && k === "canavar" && !maxLv() ? " no" : "") + '">' + n + (own[k] ? "" : "<small>" + (k === "canavar" && !maxLv() ? Lz("Seviye 50", "Level 50") : nf0(p) + " ₺") + "</small>") + "</button>").join("") + '</p></div><div class="ak-md"><b>' + Lz("Renk", "Colour") + "</b><p>" + COL.map((q) => '<button class="cl' + (own[vt].c === q ? " on" : "") + '" data-c="' + q + '" aria-label="' + q + '" style="--c:' + q + '"></button>').join("") + "</p></div>" + rows(vt !== "emektar" ? P.filter((q) => "rnhf".includes(q[0])) : P);
      else if (c === 1)
        h =
          (akFltName() && !X2.dead ? '<div class="ak-up"><b>' + akFltName() + "</b><em>" + Lz("arızalı", "faulty") + '</em><button data-fx="1"' + (money < 150 ? " disabled" : "") + ">" + "150 ₺</button></div>" : "") +
          (akSpare ? akSpare() : "") +
          up
          .map(([n, g, k, t], i) => {
            const l = g()[k] || 0;
            return '<div class="ak-up"><b>' + Lz(n[0], n[1]) + "</b><em>" + t(l) + "</em><u>" + [0, 1, 2, 3, 4].map((q) => "<i" + (q < l ? ' class="f"' : "") + "></i>").join("") + "</u>" + (l >= 5 ? "<button disabled>" + Lz("Tam", "Max") + "</button>" : '<button data-u="' + i + '"' + (money < cost(l) ? " disabled" : "") + ">" + nf0(cost(l)) + " ₺</button>") + "</div>";
          })
          .join("");
      else h = rows(SN) + '<p class="ak-nt">' + Lz("Seçince sesi dinletir.", "Plays a sample when picked.") + "</p>";
      op.innerHTML = h;
      if (c === 0 && PLE) {
        const r = document.createElement("div");
        r.className = "ak-md";
        r.innerHTML = "<b>" + Lz("Plaka", "Plate") + "</b>";
        r.appendChild(PLE);
        op.appendChild(r);
      }
      op.onclick = (e) => {
        const b = e.target.closest("button");
        if (!b || b.disabled) return;
        e.stopPropagation();
        const d = b.dataset;
        if (d.v) {
          if (vt === d.v) return;
          if (!own[d.v]) {
            const pr = CARS.find((q) => q[0] === d.v)[2];
            if (d.v === "canavar" && !maxLv()) return toast(Lz("Yerli Canavar son seviyede açılır. Seviyen " + lvNow() + "/50", "Yerli Canavar unlocks at the top level. You are " + lvNow() + "/50"));
            if (money < pr) return toast(Lz("Yeterli paran yok", "Not enough money"));
            money -= pr;
            own[d.v] = { u: [0, 0, 0], c: d.v === "canavar" ? "#c9242b" : "#6fa8c9" };
            if (window.__sfx) window.__sfx.sfx("cash", 0.6);
          }
          own[vt].dm = dmg;
          own[vt].lost = lost.slice();
          const f = fuel / TANK;
          selectVeh(d.v);
          fuel = f * TANK;
          akLast = null;
          done();
          return gpRender();
        }
        if (d.c) {
          if (own[vt].c !== d.c) {
            if (money < 100) return toast(Lz("Yeterli paran yok", "Not enough money"));
            money -= 100;
            own[vt].c = vcol = d.c;
            done();
          }
        } else if (d.fx) {
          if (money < 150) return;
          money -= 150;
          akFix("all");
        } else if (d.sp) {
          akBuy(d.sp);
        } else if (d.md) {
          if (!pick1(d.md, +d.i, [...P, ...SN].find((q) => q[0] === d.md)[2][+d.i][1])) return;
          if (d.md === "e" && window.__sfx) window.__sfx.demo();
          if (d.md === "q" && window.__sfx) window.__sfx.horn();
          if (d.md === "b" || d.md === "r" || d.md === "f") frt = true;
          if (d.md === "s") frt = false;
        } else if (d.u) {
          const [, g, k] = up[+d.u],
            o = g(),
            l = o[k] || 0;
          if (l >= 5 || money < cost(l)) return;
          money -= cost(l);
          o[k] = l + 1;
          TANK = vtank(vt);
          if (window.__sfx) window.__sfx.sfx("cash", 0.6);
          done();
        } else return;
        gpRender();
      };
      body.append(vw, op);
      kick();
    };

    /* menü ya da kart açıkken sayfaya eklenmiş eski sürüş düğmeleri görünmesin */
    setInterval(() => {
      try {
        const h = !play || !!G.dataset.s;
        for (const n of document.body.children) {
          if (n === G || n.contains(G) || /SCRIPT|STYLE/.test(n.tagName) || n.id === "q-intro") continue;
          if (n.dataset.akh === undefined) {
            const s = getComputedStyle(n);
            n.dataset.akh = s.position === "fixed" && +s.zIndex > 2147470000 && !/overlay|scr|full/.test(n.className) && n.getBoundingClientRect().width < innerWidth * 0.8 ? 1 : 0;
            if (n.dataset.akh === "0" && s.display === "none") delete n.dataset.akh;
          }
          if (n.dataset.akh === "1") n.classList.toggle("ak-hid", h);
        }
      } catch (e) {}
    }, 250);
  }

  /* ===== v79: arada arıza yapan Emektar (yolda bırakmaz, işini zorlaştırır) ===== */
  {
    const Lz = (a, b) => (LANG === "en" ? b : a),
      free = () => window.__rm === "o" || !!X2.free,
      F = {
        gauge: [["Hız göstergesi bozuk", "Speedometer broken"], ["Hız göstergesi durdu. Hızını tahmin et, radara dikkat", "The speedometer died. Guess your speed, mind the cameras"]],
        fuel: [["Yakıt göstergesi bozuk", "Fuel gauge broken"], ["Yakıt göstergesi takıldı. Ne kadar kaldığını bilemezsin", "The fuel gauge is stuck. You can't tell what's left"]],
        nav: [["Navigasyon dondu", "Navigation frozen"], ["Navigasyon dondu. Tabelaları takip et", "Navigation froze. Follow the signs"]],
        lamp: [["Farlar titriyor", "Headlights flicker"], ["Far tesisatı temassızlık yapıyor", "The headlight wiring is loose"], () => NF > 0.35],
        wiper: [["Silecek çalışmıyor", "Wipers stopped"], ["Silecek motoru durdu, önünü zor görürsün", "The wiper motor stopped, hard to see"], () => rn > 0.15 || sn > 0.15],
        brake: [["Fren zayıf", "Weak brakes"], ["Fren yumuşadı, erken fren yap", "The brakes went soft, brake early"]],
        rad: [["Radyatör su kaçırıyor", "Radiator leaking"], ["Radyatör su kaçırıyor, 70'i geçemezsin", "The radiator leaks, no faster than 70"]],
        gear: [["Dördüncü vites yok", "No fourth gear"], ["Dördüncü vites geçmiyor, 85'te kalırsın", "Fourth gear won't engage, stuck at 85"]],
        steer: [["Direksiyon sağa çekiyor", "Pulls to the right"], ["Rot ayarı bozuldu, araba sağa çekiyor", "Alignment is off, the car pulls right"]],
        horn: [["Korna çalmıyor", "Horn dead"], ["Kornanın sigortası attı", "The horn fuse blew"]],
      };
    /* aynı anda birden çok arıza olabilir; X2.flt ilkidir */
    X2.fl = (X2.fl || []).filter((k) => F[k]);
    const syn = () => {
      X2.flt = X2.fl[0] || "";
    };
    syn();
    const nm = (k) => Lz(F[k][0][0], F[k][0][1]);
    akFlt = (k) => X2.fl.includes(k) && !foot;
    akFltName = () => (X2.dead ? Lz("Araba çalışmıyor", "Car won't run") : X2.flt ? nm(X2.flt) + (X2.fl.length > 1 ? " +" + (X2.fl.length - 1) : "") : "");
    const nxt = () => 130 + Math.random() * 150;
    let left2 = X2.fltK || nxt() * 0.8,
      last2 = "",
      fuel0 = 0.6,
      camT = 0,
      over = 0;
    const brk = (k) => {
      if (!k) {
        const L = Object.keys(F).filter((q) => q !== last2 && (!F[q][2] || F[q][2]())),
          hot = L.filter((q) => F[q][2]);
        k = hot.length && Math.random() < 0.6 ? pick(hot) : pick(L);
        if (window.__akCity && Math.random() < 0.4 && last2 !== "gauge") k = "gauge";
      }
      last2 = k;
      if (!X2.fl.includes(k)) X2.fl.push(k);
      syn();
      fuel0 = Math.max(0.35, fuel / TANK);
      if (window.__sfx) window.__sfx.sfx("impact", 0.35, 1.5);
      toast("⚠ " + Lz(F[k][1][0], F[k][1][1]));
      sx2();
    };
    akBrk = brk;
    /* m: "all" hepsi, yoksa yalnız ilk arıza */
    const fixed = (m) => {
      if (NF > 0.35) lightsOn = true;
      X2.fl = m === "all" ? [] : X2.fl.slice(1);
      syn();
      left2 = nxt();
      sx2();
      save();
      if (window.__sfx) window.__sfx.sfx("keys", 0.5);
      toast("✅ " + (X2.fl.length ? Lz("Onarıldı. Sırada: ", "Fixed. Next: ") + nm(X2.flt) : Lz("Onarıldı, yola devam", "Fixed, off you go")));
    };
    akFix = fixed;
    akFuelShow = () => (akFlt("fuel") ? fuel0 : fuel / TANK);

    {
      const u0 = update;
      update = function (dt) {
        const v0 = speed,
          p0 = pos;
        u0(dt);
        if (!play || foot || fy || G.dataset.s || !(dt > 0)) return;
        const d = (pos - p0) / UPK;
        if (!X2.flt && d > 0 && d < 1 && !free() && X2.tutDone) {
          left2 -= d;
          X2.fltK = Math.max(1, Math.round(left2));
          if (left2 <= 0 && speed > MS * 0.3) brk();
        }
        const has = akFlt;
        if (X2.dead) {
          engOn = false;
          speed = Math.max(0, speed - MS * 0.6 * dt);
        }
        /* dörtlüler yanıyorsa arkadan gelen yavaşlar ve şerit değiştirir */
        if (hazard && speed < MS * 0.35)
          for (const c of cars)
            if (!c.chase && !c.em && c.z < pos && pos - c.z < SL * 16 && Math.abs(c.x - px) < 0.3) {
              c.v = Math.max(speed, c.v - MS * 0.5 * dt);
              if (pos - c.z < SL * 12) c.x += (c.x < 0.5 ? 0.12 : -0.12) * dt * (Math.abs(c.x - 0.54) < 0.2 ? 1 : 0.4);
            }
        if (has("brake") && keys.dn && speed < v0) speed = v0 - (v0 - speed) * 0.45;
        const cap = has("rad") ? 70 : has("gear") ? 85 : 0;
        if (cap && speed > (cap / 120) * MS) speed = Math.max((cap / 120) * MS, Math.min(speed, v0) - MS * 0.18 * dt);
        if (has("steer")) px += dt * 0.055 * Math.min(1, speed / MS);
        /* şehir içi hız kontrolü */
        const kmh = (speed / MS) * 120;
        camT -= dt;
        over = window.__akCity && kmh > 84 ? over + dt : 0;
        if (over > 1.6 && camT <= 0 && !free() && X2.tutDone) {
          camT = 28;
          over = 0;
          const f = Math.min(400, 100 + Math.round((kmh - 70) * 4));
          money = Math.max(0, money - f);
          ST.fines++;
          flash = 0.3;
          toast("📸 " + (has("gauge") ? Lz("Göstergen bozuktu, ", "Your gauge was dead, you did ") : Lz("Şehir içi radar: ", "City speed camera: ")) + Math.round(kmh) + Lz(" ile geçtin −", " km/h −") + f + " ₺");
        }
      };
    }
    {
      const h0 = horn;
      horn = function (m) {
        return h0(m && akFlt("horn") ? 0 : m);
      };
      const w0 = wiper;
      wiper = function () {
        if (!akFlt("wiper")) w0();
      };
      const n0 = navDraw3;
      navDraw3 = function () {
        if (!akFlt("nav") || Math.sin(tt * 2.1) > 0.93) n0.apply(this, arguments);
      };
    }
    const wet = document.createElement("div");
    wet.className = "ak-wet";
    $("#tg-c").after(wet);
    const b = document.createElement("button");
    b.className = "ak-do ak-fx";
    b.hidden = true;
    document.getElementById("ak").appendChild(b);
    b.onclick = () => {
      if (X2.dead) return akTow();
      if (X2.flt) akGame(X2.flt);
    };
    akBreak = () => {
      dmg = 70;
      X2.dead = 1;
      toast(Lz("Araba tamamen bozuldu. Yol yardım çağır", "The car is dead. Call roadside help"));
      save();
    };
    let t0 = performance.now();
    setInterval(() => {
      try {
        const n = performance.now(),
          dt = Math.min(0.3, (n - t0) / 1000),
          lv = play && !G.dataset.s && !fy && !foot,
          has = (q) => lv && akFlt(q);
        t0 = n;
        if (has("lamp") && NF > 0.3) lightsOn = Math.sin(tt * 1.7) + Math.sin(tt * 4.3) > -0.35;
        wet.style.opacity = has("wiper") ? Math.min(0.72, Math.max(rn, sn)) : 0;
        if (has("rad") && speed > MS * 0.1 && Math.random() < 0.5) akEmit("smoke", W / 2 + (Math.random() - 0.5) * W * 0.05, H * 0.72, W * 0.12, 0.5);
        const near0 = document.querySelector("#ak .ak-do:not(.ak-fx)");
        b.hidden = !lv || (!X2.flt && !X2.dead) || speed > MS * 0.03 || !(near0 && near0.hidden);
        if (!b.hidden) stx(b, X2.dead ? Lz("Yol yardım çağır", "Call roadside help") : Lz("Arızayı onar", "Fix the fault"));
      } catch (e) {}
    }, 100);
  }

  /* ===== v80: kendin tamir et mini oyunu ve yol yardım sahnesi ===== */
  {
    const Lz = (a, b) => (LANG === "en" ? b : a),
      nf0 = (n) => Math.round(n).toLocaleString("tr-TR"),
      S = (k, v, r) => window.__sfx && window.__sfx.sfx(k, v, r),
      SH = { gauge: ["hız göstergesi", "speedometer"], fuel: ["yakıt göstergesi", "fuel gauge"], nav: ["navigasyon", "navigation"], lamp: ["farlar", "headlights"], wiper: ["silecek", "wipers"], horn: ["korna", "horn"], brake: ["frenler", "brakes"], rad: ["radyatör", "radiator"], gear: ["vites", "gearbox"], steer: ["direksiyon", "steering"] },
      nmS = (k) => Lz(SH[k][0], SH[k][1]),
      ELE = ["gauge", "fuel", "nav", "lamp", "wiper", "horn"];
    const box = document.createElement("div");
    box.id = "ak-mg";
    box.hidden = true;
    G.appendChild(box);
    const on = () => {
      box.hidden = false;
      G.classList.add("ak-m");
      play = false;
      speed = 0;
      for (const k in keys) keys[k] = 0;
    };
    const off = () => {
      box.hidden = true;
      box.innerHTML = "";
      G.classList.remove("ak-m");
      tBase = null;
      play = true;
    };
    const say = (t) => {
      const p = box.querySelector(".mg-s");
      if (p) p.textContent = t;
    };

    /* ---------- mini oyun ---------- */
    /* op: hurdadan parça sökerken başlık ve sonuç işleri */
    akGame = (k, op) => {
      on();
      let bad = 0,
        end = false,
        raf = 0;
      const ele = ELE.includes(k);
      box.innerHTML =
        '<div class="mg"><header><b>' + (op ? "" : Lz("Tamir: ", "Repair: ")) + (op ? op.t : nmS(k)) + '</b><span class="mg-h"><i></i><i></i><i></i></span><button data-x>' + Lz("Vazgeç", "Leave") + '</button></header><div class="mg-b"></div><p class="mg-s"></p></div>';
      const B = box.querySelector(".mg-b");
      const close = () => {
        cancelAnimationFrame(raf);
        off();
      };
      box.querySelector("[data-x]").onclick = () => !end && close();
      const wrong = (t) => {
        bad++;
        box.querySelectorAll(".mg-h i").forEach((e, i) => e.classList.toggle("x", i < bad));
        const m = box.querySelector(".mg");
        m.classList.remove("sh");
        void m.offsetWidth;
        m.classList.add("sh");
        S("impact", 0.6, 1.7);
        if (op) {
          if (bad < 2) return say(t + Lz(" Bir daha olursa parça elinde kalır.", " Once more and the part breaks."));
          end = true;
          say(Lz("Parça kırıldı, bu hurdadan bir şey çıkmaz.", "The part broke, nothing left here."));
          setTimeout(() => {
            close();
            op.no();
          }, 1700);
          return;
        }
        if (bad >= 3) {
          end = true;
          say(Lz("Bu sefer tamamen bozdun. Araba artık çalışmıyor.", "Now you've really broken it. The car won't run."));
          X2.dead = 1;
          sx2();
          setTimeout(() => {
            close();
            toast(Lz("Araba tamamen bozuldu. Yol yardım çağır", "The car is dead. Call roadside help"));
          }, 2200);
          return;
        }
        const L = Object.keys(SH).filter((q) => !X2.fl.includes(q)),
          n = L[Math.floor(Math.random() * L.length)];
        if (n) {
          X2.fl.push(n);
          sx2();
        }
        say(t + (n ? Lz(" Şimdi şu da bozuldu: ", " Now this broke too: ") + nmS(n) + "." : ""));
      };
      const win = () => {
        end = true;
        say(Lz("Tamam, oldu.", "There, done."));
        S("keys", 0.5);
        if (op)
          return setTimeout(() => {
            close();
            op.ok();
          }, 800);
        setTimeout(() => {
          X2.fl = [k, ...X2.fl.filter((q) => q !== k)];
          close();
          akFix();
        }, 900);
      };
      if (ele) {
        const C = [["#e5383b", "Kırmızı", "Red"], ["#2f7bff", "Mavi", "Blue"], ["#ffc20e", "Sarı", "Yellow"], ["#2fbf7b", "Yeşil", "Green"]],
          T1 = [["Akü", "Battery"], ["Sigorta", "Fuse"], ["Şase", "Ground"], ["Röle", "Relay"]],
          sf = (a) => a.map((v) => [Math.random(), v]).sort((p, q) => p[0] - q[0]).map((v) => v[1]),
          map = sf([0, 1, 2, 3]),
          ord = sf([0, 1, 2, 3]);
        B.innerHTML =
          '<div class="mg-w"><div class="l">' + C.map((c, i) => '<button data-l="' + i + '" style="--c:' + c[0] + '">' + Lz(c[1], c[2]) + "</button>").join("") + '</div><svg></svg><div class="r">' + ord.map((q) => '<button data-r="' + q + '">' + Lz(T1[q][0], T1[q][1]) + '</button>').join("") + '</div></div><aside class="mg-n"><b>' + Lz("Şema", "Diagram") + "</b>" + C.map((c, i) => '<span><i style="background:' + c[0] + '"></i>' + Lz(T1[map[i]][0], T1[map[i]][1]) + "</span>").join("") + '<button data-n>' + Lz("Şemaya bak", "Peek") + "</button></aside>";
        const N1 = B.querySelector(".mg-n"),
          sv = B.querySelector("svg");
        let sel = -1,
          ok = 0,
          hT = 0;
        const show = (ms) => {
          clearTimeout(hT);
          N1.classList.add("v");
          hT = setTimeout(() => N1.classList.remove("v"), ms);
        };
        show(4500);
        say(Lz("Şemayı aklında tut, sonra kabloyu ve ucunu seç.", "Memorise the diagram, then pick a wire and its terminal."));
        const line = (a, b, c) => {
          const o = sv.getBoundingClientRect(),
            p = a.getBoundingClientRect(),
            q = b.getBoundingClientRect(),
            y1 = p.top + p.height / 2 - o.top,
            y2 = q.top + q.height / 2 - o.top,
            e = document.createElementNS("http://www.w3.org/2000/svg", "path");
          e.setAttribute("d", "M0 " + y1 + " C" + o.width * 0.5 + " " + y1 + " " + o.width * 0.5 + " " + y2 + " " + o.width + " " + y2);
          e.setAttribute("stroke", c);
          sv.appendChild(e);
          return e;
        };
        B.onclick = (e) => {
          const b = e.target.closest("button");
          if (!b || end || b.disabled) return;
          if (b.dataset.n !== undefined) return show(1600);
          if (b.dataset.l !== undefined) {
            sel = +b.dataset.l;
            B.querySelectorAll("[data-l]").forEach((q) => q.classList.toggle("s", q === b));
            return;
          }
          if (sel < 0) return say(Lz("Önce soldan bir kablo seç.", "Pick a wire on the left first."));
          const l = B.querySelector('[data-l="' + sel + '"]'),
            g = line(l, b, C[sel][0]);
          if (+b.dataset.r === map[sel]) {
            l.disabled = b.disabled = true;
            l.classList.remove("s");
            b.style.setProperty("--c", C[sel][0]);
            b.classList.add("s");
            S("impact", 0.2, 2.6);
            sel = -1;
            if (++ok === 4) win();
            else say(Lz("Doğru bağlantı.", "Good connection."));
          } else {
            g.classList.add("z");
            setTimeout(() => g.remove(), 500);
            wrong(Lz("Yanlış uç, kıvılcım çıktı!", "Wrong terminal, sparks!"));
          }
        };
      } else {
        B.innerHTML = '<div class="mg-t"><div class="bl">' + "<i></i>".repeat(4) + '</div><div class="br"><u></u><s></s></div><button data-h>' + Lz("Basılı tut, yeşilde bırak", "Hold, release in the green") + "</button></div>";
        let n = 0,
          v = 0,
          hold = false,
          z = 0.6,
          zw = 0.2,
          t0 = 0;
        const u = B.querySelector("u"),
          m = B.querySelector("s"),
          bl = B.querySelectorAll(".bl i"),
          bt = B.querySelector("[data-h]");
        const nx = () => {
          v = 0;
          z = 0.48 + Math.random() * 0.28;
          zw = 0.19 - n * 0.03;
          u.style.left = z * 100 + "%";
          u.style.width = zw * 100 + "%";
          bl.forEach((e, i) => (e.className = i < n ? "k" : i === n ? "a" : ""));
        };
        nx();
        say(Lz("Dört cıvatayı ayarında çevir. Fazla zorlarsan kırılır.", "Tighten four bolts just right. Too tight and they snap."));
        const rel = () => {
          if (!hold || end) return;
          hold = false;
          if (v < z) {
            say(Lz("Gevşek kaldı, bir daha sık.", "Still loose, try again."));
            v = 0;
          } else {
            n++;
            S("impact", 0.25, 2.2);
            if (n === 4) {
              bl.forEach((e) => (e.className = "k"));
              return win();
            }
            say(Lz("Tam ayarında.", "Just right."));
            nx();
          }
        };
        bt.onpointerdown = (e) => {
          if (end) return;
          bt.setPointerCapture(e.pointerId);
          hold = true;
          v = 0;
        };
        bt.onpointerup = bt.onpointercancel = rel;
        bt.oncontextmenu = (e) => e.preventDefault();
        const f = (t) => {
          const dt = Math.min(0.05, (t - (t0 || t)) / 1000);
          t0 = t;
          if (hold && !end) {
            v += dt * (0.42 + v * 0.75 + n * 0.07);
            if (Math.floor(v * 9) !== Math.floor((v - dt) * 9)) S("impact", 0.07, 3.2);
            if (v > z + zw) {
              hold = false;
              wrong(Lz("Cıvata kırıldı!", "The bolt snapped!"));
              if (!end) nx();
            }
          }
          m.style.left = Math.min(1, v) * 100 + "%";
          raf = requestAnimationFrame(f);
        };
        raf = requestAnimationFrame(f);
      }
    };

    /* ---------- yol yardım: 30 saniyelik sahne ---------- */
    const talk = (t) => {
      try {
        if (muted || !window.speechSynthesis) return;
        const u = new SpeechSynthesisUtterance(t);
        u.lang = LANG === "en" ? "en-US" : "tr-TR";
        u.pitch = 0.6;
        u.rate = 0.95;
        speechSynthesis.cancel();
        speechSynthesis.speak(u);
      } catch (e) {}
    };
    let run = false;
    akTow = () => {
      if (run) return;
      run = true;
      on();
      engOn = false;
      hazard = true;
      box.innerHTML = '<canvas class="tw"></canvas>';
      const c = box.firstChild,
        x = c.getContext("2d"),
        fee = Math.min(money, 750),
        t0 = performance.now(),
        done = {},
        last = {};
      const once = (k, f) => {
        if (!done[k]) {
          done[k] = 1;
          f();
        }
      };
      const lerp = (a, b, k) => a + (b - a) * Math.max(0, Math.min(1, k)),
        ez = (k) => ((k = Math.max(0, Math.min(1, k))), k * k * (3 - 2 * k));
      const f = () => {
        const t = (performance.now() - t0) / 1000,
          a = A3(),
          dpr = Math.min(2, devicePixelRatio || 1),
          W1 = box.clientWidth || W,
          H1 = box.clientHeight || H;
        if (c.width !== Math.round(W1 * dpr)) {
          c.width = Math.round(W1 * dpr);
          c.height = Math.round(H1 * dpr);
        }
        x.setTransform(dpr, 0, 0, dpr, 0, 0);
        const nt = NF > 0.5,
          M1 = Math.min(H1 * 0.27, W1 / 8.4),
          Y = H1 * 0.86,
          X0 = W1 / 2 - M1 * 4.2;
        if (a) a.frame(4, nt);
        const g = x.createLinearGradient(0, 0, 0, H1 * 0.6);
        g.addColorStop(0, nt ? "#0c1224" : "#5f9bd2");
        g.addColorStop(1, nt ? "#27304a" : "#dcebf3");
        x.fillStyle = g;
        x.fillRect(0, 0, W1, H1);
        x.fillStyle = nt ? "#1a2331" : "#8fae86";
        x.beginPath();
        x.moveTo(0, H1);
        for (let i = 0; i <= 24; i++) x.lineTo((i / 24) * W1, H1 * 0.5 - Math.sin(i * 0.55) * H1 * 0.05 - Math.sin(i * 0.23 + 1) * H1 * 0.06);
        x.lineTo(W1, H1);
        x.fill();
        x.fillStyle = nt ? "#1c2a20" : "#6f9a4f";
        x.fillRect(0, H1 * 0.58, W1, H1);
        x.__k = dpr;
        const pr2 = (k, kind, v, o, X, Y2, w) => {
          const p = (a && a.prop(kind, v, 0, o)) || last[k];
          if (!p) return;
          last[k] = p;
          a.put(x, p, X, Y2, w);
        };
        for (let i = 0; i < 6; i++) pr2("t" + i, i % 3 === 2 ? "bush" : "tree", i % 4, undefined, W1 * (0.04 + i * 0.19), H1 * (0.62 + (i % 2) * 0.015), M1 * (i % 3 === 2 ? 1 : 0.62));
        x.fillStyle = nt ? "#3a3a3c" : "#9a9184";
        x.fillRect(0, H1 * 0.68, W1, H1);
        x.fillStyle = nt ? "#1b1c20" : "#4a4d51";
        x.fillRect(0, H1 * 0.74, W1, H1);
        x.fillStyle = "rgba(255,255,255,.75)";
        x.fillRect(0, H1 * 0.75, W1, 3);
        for (let i = -1; i < 12; i++) x.fillRect(i * M1 * 1.1, H1 * 0.955, M1 * 0.6, 5);
        const shd = (X, w) => {
          x.fillStyle = "rgba(0,0,0,.32)";
          x.beginPath();
          x.ellipse(X, Y - M1 * 0.03, w, M1 * 0.14, 0, 0, 6.3);
          x.fill();
        };
        /* zaman çizelgesi */
        const P = { ar: 3.2, wk: 5.4, l1: 11, w2: 14.6, l2: 19, w3: 23, pay: 25, go: 26, inn: 28, end: 30 };
        const leave = t > P.inn ? Math.pow(t - P.inn, 2) * M1 * 2.2 : 0;
        /* çekici */
        const tx = lerp(W1 + M1 * 3, X0 + M1 * 6.75, ez(t / P.ar));
        shd(tx + M1 * 0.4, M1 * 2);
        const tk = (a && a.vehicle("pickup", "#e8a21a", true, -5, 0, true)) || last.tk;
        if (tk) {
          last.tk = tk;
          a.put(x, tk, tx, Y - M1 * 0.25, M1 * 1.85);
          const bl2 = Math.sin(t * 9) > 0;
          x.globalCompositeOperation = "lighter";
          for (const s of [-1, 1]) {
            x.globalAlpha = bl2 === s > 0 ? 0.95 : 0.15;
            const r = M1 * 0.42;
            x.drawImage(akGlow("255,150,20"), tx + M1 * (0.75 + s * 0.3) - r, Y - M1 * 2.05 - r, r * 2, r * 2);
          }
          x.globalAlpha = 1;
          x.globalCompositeOperation = "source-over";
        }
        /* Emektar: kaput iş bitince kapanır */
        const open = t < P.w3 + 1,
          md = JSON.parse(akMod());
        md.o = open ? 1 : 0;
        const cx1 = X0 + M1 * 3.3 + leave;
        shd(cx1 - M1 * 0.8, M1 * 1.9);
        const ms = JSON.stringify(md),
          em = (a && a.vehicle(vt, vcol, true, 5, ms, true)) || last.em;
        if (em) {
          last.em = em;
          a.put(x, em, cx1, Y - M1 * 0.05 - (leave ? 0 : Math.abs(Math.sin(t * 7)) * (working() ? 1.2 : 0)), M1 * 1.72);
          akFlags(x, em, cx1, Y - M1 * 0.05, M1 * 1.72, 0.3, t);
        }
        function working() {
          return (t > P.wk && t < P.l1) || (t > P.w2 && t < P.l2);
        }
        /* oyuncu: önce bekler, bakışlarda utanır, sonra başı önde arabaya biner */
        const me = akMe({ y: 0.7 }),
          look = (t > P.l1 && t < P.w2) || (t > P.l2 && t < P.w3),
          pxA = X0 + M1 * 0.55;
        let mx = pxA,
          vis = t < P.inn - 0.4;
        if (t > P.go) {
          const k = (t - P.go) / (P.inn - 0.4 - P.go);
          mx = lerp(pxA, X0 + M1 * 1.75, k);
          Object.assign(me, { y: 1.4, hp: 0.55, bl: 1, w: 0.01 + Math.round(((t * 7) % 6.283) * 1.27) / 1.27, l: 0.15, r: 0.15, b: 0.1 });
        } else if (look || t > P.w3) Object.assign(me, { hp: 0.42, bl: 1, r: 1.75, re: 2.25, ro: 0.45, l: 0.1, b: 0.06 }); /* ensesini kaşır */
        else Object.assign(me, { hy: 0.35, l: 0.1, r: 0.1, hp: Math.floor(t / 2) % 2 ? 0.1 : 0 });
        /* usta */
        const u = { u: 1, c: "#2c4f7c", p: "#22344f", h: "#3b3a38", sk: "#d49a6a", tool: 1, y: -1.2 };
        const uxA = X0 + M1 * 6.1,
          uxB = X0 + M1 * 4.5;
        let ux = uxB,
          uv = t > P.ar;
        if (t < P.wk) {
          ux = lerp(uxA, uxB, (t - P.ar) / (P.wk - P.ar));
          Object.assign(u, { y: -1.5, w: 0.01 + Math.round(((t * 7) % 6.283) * 1.27) / 1.27, l: 0.2, r: 0.2 });
        } else if (working()) {
          const q = Math.floor(t * 5) % 4;
          Object.assign(u, { b: 0.62, r: 1.1 + [0, 0.18, 0.32, 0.18][q], l: 1.25, re: 0.5, le: 0.5, hp: 0.15 });
          if (Math.floor(t * 2.2) !== last.sf) {
            last.sf = Math.floor(t * 2.2);
            S("impact", 0.22, 1.9 + Math.random() * 0.8);
          }
        } else if (look) {
          const q = t > P.l2;
          Object.assign(u, { y: -0.85, hy: -0.35, l: q ? 0.9 : 0.25, le: q ? 1.4 : 0.9, lo: q ? 0.5 : 0.7, r: q ? 0.9 : 0.25, re: q ? 1.4 : 0.9, ro: q ? 0.5 : 0.7 });
        } else if (t < P.go + 1) Object.assign(u, { y: -0.7, r: 1.2, re: 0.3, l: 0.1, hy: -0.2 });
        else Object.assign(u, { y: -0.6, l: 0.25, le: 0.9, lo: 0.7, r: 0.25, re: 0.9, ro: 0.7, hy: 0.4, tool: 0 });
        if (vis) {
          shd(mx, M1 * 0.3);
          pr2("me", "man", 0, me, mx, Y + M1 * 0.05, M1);
        }
        if (uv) {
          shd(ux, M1 * 0.3);
          pr2("us", "man", 1, u, ux, Y + M1 * 0.08, M1);
        }
        /* kıvılcım */
        if (working() && Math.sin(t * 11) > 0.55) {
          x.fillStyle = "#ffd36a";
          for (let i = 0; i < 7; i++) x.fillRect(X0 + M1 * 3.95 + (Math.random() - 0.5) * M1 * 0.6, Y - M1 * (1.15 + Math.random() * 0.45), 2.5, 2.5);
        }
        /* konuşma */
        const bub = (tx2, X, Y2) => {
          x.font = "700 " + Math.max(15, M1 * 0.2) + "px AK,system-ui,sans-serif";
          x.textAlign = "center";
          x.textBaseline = "middle";
          const h = Math.max(34, M1 * 0.42),
            w = x.measureText(tx2).width + h * 0.9,
            bx = Math.max(10, Math.min(W1 - w - 10, X - w / 2));
          x.fillStyle = "#fff";
          x.beginPath();
          x.roundRect(bx, Y2 - h, w, h, 12);
          x.fill();
          x.beginPath();
          x.moveTo(X - 9, Y2 - 1);
          x.lineTo(X + 9, Y2 - 1);
          x.lineTo(X, Y2 + 12);
          x.fill();
          x.fillStyle = "#17191b";
          x.fillText(tx2, bx + w / 2, Y2 - h / 2 + 1);
        };
        const top = Y - M1 * 2.05;
        const T = {
          l1: [Lz("Bu araba ne?", "What is this car?")],
          l2: [Lz("Sen ne yaptın buna?", "What did you do to it?")],
          pay: [Lz("Oldu. Bir daha elleme, borcun ", "Done. Don't touch it again, that's ") + nf0(fee) + " ₺"],
        };
        if (t > P.l1 + 0.5 && t < P.w2 - 0.2) {
          once("a", () => talk(T.l1[0]));
          bub(T.l1[0], ux, top);
        } else if (t > P.l2 + 0.5 && t < P.w3 - 0.9) {
          once("b", () => talk(T.l2[0]));
          bub(T.l2[0], ux, top);
        } else if (t > P.w3 - 0.8 && t < P.w3 + 0.8) bub(Lz("Şey... tamir ettim", "Well... I fixed it"), mx, top);
        else if (t > P.w3 + 1 && t < P.go + 1.2) {
          once("c", () => talk(T.pay[0]));
          bub(T.pay[0], ux, top);
        }
        once("s", () => S("horn", 0.25, 0.8));
        if (t > P.ar) once("d1", () => S("door", 0.6));
        if (t > P.w3 + 1) once("k", () => S("trunk", 0.8));
        if (t > P.pay)
          once("p", () => {
            money -= fee;
            S("cash", 0.7);
          });
        if (t > P.inn - 0.4) once("d2", () => S("door", 0.8));
        if (t > P.inn) once("e", () => S("start", 0.7));
        if (t > P.pay && t < P.pay + 1.8) {
          x.font = "700 " + M1 * 0.34 + "px AK,system-ui,sans-serif";
          x.textAlign = "center";
          x.fillStyle = "#ffc20e";
          x.strokeStyle = "rgba(0,0,0,.6)";
          x.lineWidth = 5;
          x.strokeText("−" + nf0(fee) + " ₺", W1 / 2, H1 * 0.2 - (t - P.pay) * 12);
          x.fillText("−" + nf0(fee) + " ₺", W1 / 2, H1 * 0.2 - (t - P.pay) * 12);
        }
        const fd = t < 0.5 ? 1 - t * 2 : t > P.end - 0.5 ? (t - P.end + 0.5) * 2 : 0;
        if (fd > 0) {
          x.fillStyle = "rgba(0,0,0," + Math.min(1, fd) + ")";
          x.fillRect(0, 0, W1, H1);
        }
        if (t < P.end) return requestAnimationFrame(f);
        run = false;
        if (!done.p) money -= fee;
        X2.dead = 0;
        X2.fl = [];
        X2.flt = "";
        dmg = 0;
        lost = [];
        flat = false;
        hazard = false;
        if (own[vt]) {
          own[vt].dm = 0;
          own[vt].lost = [];
        }
        engOn = true;
        sx2();
        off();
        save();
        toast(Lz("Araba çalışıyor, sessizce yola devam", "The car runs again, drive off quietly"));
      };
      requestAnimationFrame(f);
    };
    {
      const e0 = startEngine;
      startEngine = function () {
        if (X2.dead) return toast(Lz("Motor çalışmıyor. Yol yardım çağır", "The engine is dead. Call roadside help"));
        return e0.apply(this, arguments);
      };
    }
  }

  /* ===== v81: hasarla düşen parçalar, yedek parça ve yol kenarındaki hurdalar ===== */
  {
    const Lz = (a, b) => (LANG === "en" ? b : a),
      nf0 = (n) => Math.round(n).toLocaleString("tr-TR"),
      PN = { bumper: ["Tampon", "Bumper"], lampL: ["Sol lamba", "Left lights"], lampR: ["Sağ lamba", "Right lights"], mirror: ["Sol ayna", "Left mirror"], door: ["Kapı", "Door"] },
      PP = { bumper: 450, lampL: 300, lampR: 300, mirror: 200, door: 700 },
      nm = (k) => Lz(PN[k][0], PN[k][1]),
      W0 = 460,
      WA = 300;
    X2.wr = X2.wr || {};
    const at = (i) => (((i - WA) % W0) + W0) % W0 === 0,
      key = (i) => Math.round(i - (route ? route.start / SL : 0)) + (route ? route.from + route.to : ""),
      wrk = (akWreck = (i) => at(i) && !X2.wr[key(i)]),
      near = () => {
        const p = pos / SL;
        for (let i = Math.floor(p) - 6; i < p + 8; i++) if (at(i) && !X2.wr[key(i)]) return i;
        return -1;
      };
    /* hasar yüzdesi her 20 puanda bir parça düşürür */
    let thr = Math.floor(dmg / 20),
      fine = 0,
      dm0 = dmg;
    {
      const u0 = update;
      update = function (dt) {
        const p0 = pos;
        u0(dt);
        if (!play || foot || fy || G.dataset.s || !(dt > 0)) return;
        if (lost.includes("bumper") && dmg > dm0 + 1) dmg = Math.min(100, dmg + (dmg - dm0) * 0.4);
        const n = Math.floor(dmg / 20);
        if (n > thr && dmg < 100 && lost.length < 5) {
          dropPart();
          if (window.__sfx) window.__sfx.sfx("impact", 0.8, 1.15);
        }
        thr = n;
        dm0 = dmg;
        if (!lost.length) return;
        if (lost.includes("lampL") && lost.includes("lampR")) lightsOn = false;
        const cap = (95 / 120) * MS;
        if (speed > cap) speed = Math.max(cap, speed - MS * 0.35 * dt);
        /* eksik parçayla uzun süre gidilirse ceza */
        const d = (pos - p0) / UPK;
        if (d > 0 && d < 1 && window.__rm !== "o" && !X2.free) fine += d;
        if (fine > 60) {
          fine = 0;
          const f = Math.min(money, 80 + lost.length * 60);
          money -= f;
          ST.fines++;
          toast("🚓 " + Lz("Eksik parçayla yola çıkılmaz: ", "Missing parts: ") + nm(lost[0]) + " −" + f + " ₺");
        }
      };
    }
    const fit = (k, m) => {
      lost = lost.filter((q) => q !== k);
      if (own[vt]) own[vt].lost = lost.slice();
      fine = 0;
      sx2();
      save();
      toast("🔩 " + nm(k) + Lz(" takıldı", " fitted") + (m || ""));
    };
    akBuy = (k) => {
      if (money < PP[k] || !lost.includes(k)) return;
      money -= PP[k];
      if (window.__sfx) window.__sfx.sfx("cash", 0.6);
      fit(k);
    };
    akSpare = () => lost.map((k) => '<div class="ak-up"><b>' + nm(k) + "</b><em>" + Lz("eksik", "missing") + '</em><button data-sp="' + k + '"' + (money < PP[k] ? " disabled" : "") + ">" + nf0(PP[k]) + " ₺</button></div>").join("");

    /* yol kenarında kaputu açık, terk edilmiş arabalar */
    {
      const x0 = x3Seg,
        CL = ["#8b5a3c", "#a9a294", "#5f7f8a", "#94753f"];
      x3Seg = function (i, a, Yg, w) {
        x0(i, a, Yg, w);
        if (w < 7 || fy || !route || !at(i)) return;
        const m = A3();
        if (!m) return;
        const used = X2.wr[key(i)],
          h = hs(i * 7 + 3),
          o = m.vehicle("emektar", CL[Math.floor(h * 4)], false, h < 0.5 ? 3 : -3, JSON.stringify({ o: 1, f: 0, r: 0, p: "HURDA", q: 512, x: used ? "bumper,lampL,lampR,mirror,door" : "mirror" }), false),
          X = a.sx + 1.5 * w;
        if (!o) return;
        cx.__k = cv.width / W;
        m.put(cx, o, X, Yg, w * 0.3);
        if (!used && lost.length && !G.dataset.s) {
          const y = Yg - w * 0.72 - Math.sin(tt * 3) * w * 0.02,
            r = Math.max(5, w * 0.085);
          cx.fillStyle = "#e8a21a";
          cx.beginPath();
          cx.arc(X, y, r, 0, 6.3);
          cx.fill();
          cx.beginPath();
          cx.moveTo(X - r * 0.6, y + r * 0.75);
          cx.lineTo(X, y + r * 1.9);
          cx.lineTo(X + r * 0.6, y + r * 0.75);
          cx.fill();
          cx.save();
          cx.translate(X - r * 0.62, y - r * 0.62);
          cx.scale((r * 1.24) / 24, (r * 1.24) / 24);
          cx.fillStyle = "#17191b";
          cx.fill(WR);
          cx.restore();
        }
      };
    }
    const WR = new Path2D("M22.7 19 13.6 9.9C14.5 7.6 14 4.9 12.1 3 10.1 1 7.1.6 4.7 1.7L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1 4.8 14 7.5 14.5 9.8 13.6L18.9 22.7C19.3 23.1 19.9 23.1 20.3 22.7L22.6 20.4C23.1 20 23.1 19.3 22.7 19Z");
    const b = document.createElement("button");
    b.className = "ak-do ak-pt";
    b.hidden = true;
    document.getElementById("ak").appendChild(b);
    let told = "";
    b.onclick = () => {
      const s = lost.find((k) => bag.includes(k));
      if (s && near() < 0) {
        bag.splice(bag.indexOf(s), 1);
        fit(s, Lz(", çantadan", " from your bag"));
        return;
      }
      const i = near();
      if (i < 0) return;
      speed = 0;
      const need = lost[0] || ["lampL", "bumper", "mirror", "lampR"][i % 4],
        k0 = key(i);
      akGame("part", {
        t: Lz("Hurdadan sök: ", "Strip the wreck: ") + nm(need),
        ok() {
          X2.wr[k0] = 1;
          if (lost.includes(need)) fit(need, Lz(", hurdadan", " from the wreck"));
          else {
            bag.push(need);
            sx2();
            toast("🔩 " + nm(need) + Lz(" yedeğe alındı", " kept as a spare"));
          }
        },
        no() {
          X2.wr[k0] = 1;
          sx2();
        },
      });
    };
    setInterval(() => {
      try {
        const lv = play && !G.dataset.s && !fy && !foot && speed < MS * 0.12,
          i = lv ? near() : -1,
          oth = [...document.querySelectorAll("#ak .ak-do:not(.ak-pt)")].some((e) => !e.hidden),
          s = lv && lost.some((k) => bag.includes(k));
        b.hidden = !lv || oth || (i < 0 && !s);
        if (!b.hidden) stx(b, i >= 0 ? Lz("Hurdadan parça sök", "Strip parts") : Lz("Yedek parçayı tak", "Fit the spare"));
        /* parça eksikken ilerideki hurdayı haber ver */
        if (play && lost.length && route && !G.dataset.s) {
          const p = Math.floor(pos / SL);
          for (let q = p + 20; q < p + 60; q++)
            if (at(q) && !X2.wr[key(q)] && told !== key(q)) {
              told = key(q);
              toast(Lz("İleride sağda terk edilmiş araba var, parçası işine yarar", "Abandoned car ahead on the right, good for parts"));
            }
        }
      } catch (e) {}
    }, 150);
  }

  /* ===== v82: gerçek yol çalışması, bariyer, hayvanlar ve yeni navigasyon ===== */
  {
    const Lz = (a, b) => (LANG === "en" ? b : a),
      MM = 0.19;
    /* yol çalışması: her 50 parçalık bölümde önce levhalar, sonra koniler, baraj ve beton bariyer */
    const zone = (q) => {
      const b = Math.floor(q / 50);
      if (hs(b + 211) < 0.93 || akNear(q) || !route || q < route.start / SL + 260) return null;
      return { m: mod(q, 50), r: hs(b + 5) < 0.62 };
    };
    roadAt = function (q) {
      const z = zone(q);
      if (!z) return [];
      const o = [],
        m = z.m,
        s = z.r ? 1 : -1,
        cx0 = 0.54;
      if (m === 2) o.push({ n: 0, k: "rsign", v: 0, x: 1.14, r: 0 });
      if (m === 8) o.push({ n: 0, k: "rsign", v: 1, x: 1.14, r: 0 });
      if (m >= 14 && m <= 22 && m % 2 === 0) o.push({ n: 1, k: "cone", x: cx0 + s * (0.44 - (m - 14) * 0.05), r: 0.08 });
      if (m === 24) o.push({ n: 2, k: "barr", x: cx0 + s * 0.23, r: 0.2 });
      if (m >= 25 && m <= 38) o.push({ n: 3, k: "jers", x: cx0 + s * 0.05, r: 0.075, s });
      if (m === 30 || m === 35) o.push({ n: 4, k: "drum", x: cx0 + s * 0.3, r: 0.09 });
      if (m === 39) o.push({ n: 5, k: "drum", x: cx0 + s * 0.06, r: 0.09 });
      return o;
    };
    /* hayvanlar: yolda gezinir, kornadan kaçar, çarpılınca olduğu yere düşüp kalır */
    const AN = ["🐄", "🐑", "🐕", "🦌", "🐐"],
      AD = [["İneğe", "a cow", 48, 1.15], ["Koyuna", "a sheep", 26, 0.9], ["Köpeğe", "a dog", 15, 0.7], ["Geyiğe", "a deer", 38, 1], ["Keçiye", "a goat", 24, 0.85]],
      dead = new Map(),
      flee = new Map();
    animAt = function (q) {
      if (!X2.tutDone || mod(q, 90) !== 41 || hs(Math.floor(q / 90) + 303) < 0.88 || zone(q)) return null;
      const v = Math.floor(hs(q + 9) * 5),
        o = { n: 5, k: "animal", e: AN[v], v, q, r: 0.12 + AD[v][3] * 0.05 };
      if (dead.has(q)) return Object.assign(o, { x: dead.get(q).x, d: dead.get(q).d, dead: 1, r: 0 });
      const ph = tt * 0.32 + q,
        f = flee.get(q);
      o.x = Math.sin(ph) * 0.6 + 0.2;
      o.d = Math.cos(ph) > 0 ? 1 : -1;
      o.still = Math.abs(Math.cos(ph)) < 0.3;
      if (f) {
        o.d = f.d;
        o.x = f.x + f.d * (tt - f.t) * 0.85;
        o.still = 0;
        o.run = 1;
        if (Math.abs(o.x) > 3) return null;
      }
      return o;
    };
    akObs = function (o, X, Yg, w, hit) {
      const a = A3();
      if (!a) return false;
      const M1 = w * MM;
      if (M1 < 1.2) return true;
      cx.fillStyle = "rgba(0,0,0,.28)";
      cx.beginPath();
      cx.ellipse(X, Yg, M1 * (o.k === "barr" ? 1 : o.k === "jers" ? 0.42 : o.k === "animal" ? 0.8 : 0.3), M1 * 0.1, 0, 0, 6.3);
      cx.fill();
      cx.__k = cv.width / W;
      let p;
      if (o.k === "animal") {
        p = a.prop("animal", o.v, 0, o.dead ? { d: o.d, f: 1 } : { d: o.d, w: o.still ? 0 : ((Math.floor(tt * (o.run ? 14 : 6)) % 6) / 6) * 6.28 });
        if (p) a.put(cx, p, X, Yg, M1);
        return true;
      } else p = a.prop("obs", o.v || 0, 0, { k: o.k });
      if (!p) return true;
      if (hit && o.k !== "jers") {
        /* devrilmiş halde yatar */
        cx.save();
        cx.translate(X + M1 * 0.2, Yg - M1 * 0.12);
        cx.rotate(1.45);
        a.put(cx, p, 0, M1 * 0.1, M1);
        cx.restore();
      } else a.put(cx, p, X, Yg, M1);
      if (o.k === "barr" || o.k === "drum") {
        /* yanıp sönen uyarı lambası */
        if (!hit && Math.sin(tt * 6 + o.n) > 0.2) {
          const g0 = cx.globalCompositeOperation;
          cx.globalCompositeOperation = "lighter";
          for (const s of o.k === "barr" ? [-0.8, 0.8] : [0]) {
            const r = M1 * 0.5;
            cx.drawImage(akGlow("255,160,30"), X + s * M1 - r, Yg - M1 * (o.k === "barr" ? 1.27 : 1.08) - r, r * 2, r * 2);
          }
          cx.globalCompositeOperation = g0;
        }
      }
      return true;
    };
    {
      const h0 = hitObj;
      hitObj = function (o) {
        const v = speed / MS;
        if (o.k === "animal") {
          const A = AD[o.v];
          dead.set(o.q, { x: o.x, d: o.d });
          dmg = Math.min(100, dmg + A[2] * Math.min(1.35, 0.35 + v));
          speed *= A[2] > 30 ? 0.25 : 0.5;
          shake = 1.4;
          if (v > 0.35 && A[2] > 20) dropPart();
          if (v > 0.55 && A[2] > 30) startSpin(1);
          thump();
          toast("💥 " + Lz(A[0] + " çarptın, araba ağır hasarlı", "You hit " + A[1] + ", heavy damage"));
        } else if (o.k === "drum") {
          speed *= 0.85;
          shake = 0.5;
          dmg = Math.min(100, dmg + 2 * v);
          toast(Lz("Uyarı varili devrildi", "Warning drum knocked over"));
        } else if (o.k === "barr") {
          speed *= 0.45;
          shake = 1;
          dmg = Math.min(100, dmg + 12 * v);
          thump();
          toast(Lz("Yol barajına çarptın", "You hit the road barrier"));
        } else if (o.k === "jers") {
          const d = px >= o.x ? 1 : -1;
          px = o.x + d * 0.13;
          speed *= 0.8;
          shake = 0.8;
          dmg = Math.min(100, dmg + 6 * v);
          thump();
          if (window.__sfx) window.__sfx.sfx("skid", 0.4, 0.8);
        } else h0(o);
      };
    }

    /* çelik oto korkuluk: virajların dışında ve bazı düz bölümlerde */
    const rail = (i) => {
      if (akNear(i) || fy || !route || i < route.start / SL + 240 || window.__akCity) return 0;
      for (let k = -3; k <= 3; k++) if (mod(i + k - 700, 1500) === 0) return 0;
      const st1 = mod(i - ZS, STN);
      if (st1 < 70 || st1 > STN - 20) return 0;
      const c = curve(i);
      if (Math.abs(c) > 1.1) return c > 0 ? -1 : 1;
      return hs(Math.floor(i / 90) + 71) > 0.72 ? 1 : 0;
    };
    {
      const x0 = x3Seg;
      x3Seg = function (i, a, Yg, w) {
        const s0 = segs[0],
          s = s0 && segs[i - s0.i],
          sd = w > 12 ? rail(i) : 0;
        if (sd && s && s.a && s.b && s.b.sw > 0) {
          const xr = 1.2 * sd,
            A = s.a,
            B = s.b,
            xa = A.sx + xr * A.sw,
            xb = B.sx + xr * B.sw,
            q = (y0, y1, c) => {
              cx.fillStyle = c;
              cx.beginPath();
              cx.moveTo(xa, A.sy - A.sw * y0);
              cx.lineTo(xb, B.sy - B.sw * y0);
              cx.lineTo(xb, B.sy - B.sw * y1);
              cx.lineTo(xa, A.sy - A.sw * y1);
              cx.fill();
            },
            nt = NF > 0.4;
          cx.fillStyle = nt ? "#3b4045" : "#6f767c";
          cx.fillRect(xb - B.sw * 0.012, B.sy - B.sw * 0.15, B.sw * 0.024, B.sw * 0.15);
          q(0.155, 0.128, nt ? "#6d747b" : "#d5dbdf");
          q(0.128, 0.112, nt ? "#33383d" : "#7e868c");
          q(0.112, 0.085, nt ? "#5d646a" : "#bcc3c8");
          q(0.085, 0.074, nt ? "#2b2f33" : "#6c7379");
          if (i % 4 === 0 && w > 26) {
            cx.fillStyle = sd > 0 ? "#ff4436" : "#ffffff";
            cx.fillRect(xb - B.sw * 0.014, B.sy - B.sw * 0.126, B.sw * 0.028, B.sw * 0.018);
          }
        }
        x0(i, a, Yg, w);
      };
    }
    let lastS = 0;
    {
      const u0 = update;
      update = function (dt) {
        u0(dt);
        if (!play || fy || G.dataset.s || !(dt > 0)) return;
        const i = Math.floor(pos / SL),
          sd = rail(i);
        /* korkuluğa sürtünme */
        if (!foot && sd && px * sd > 1.06) {
          px = 1.06 * sd;
          if (speed > MS * 0.08) {
            speed = Math.max(MS * 0.08, speed - MS * 0.55 * dt);
            dmg = Math.min(99, dmg + dt * 5 * (speed / MS));
            shake = Math.max(shake, 0.35);
            akEmit("spark", W / 2 + sd * W * 0.09, H * 0.86, W * 0.1, 1);
            if (tt - lastS > 0.5) {
              lastS = tt;
              if (window.__sfx) window.__sfx.sfx("impact", 0.45, 1.2);
            }
          }
        }
        /* korna hayvanı kaçırır, uzakta kalan kayıtlar silinir */
        if (keys.hn && !foot && !akFlt("horn"))
          for (let q = i; q < i + 30; q++) {
            const o = mod(q, 90) === 41 && !dead.has(q) && !flee.has(q) && animAt(q);
            if (o) flee.set(q, { t: tt, x: o.x, d: o.x > 0.15 ? 1 : -1 });
          }
        if (dead.size > 40) dead.clear();
        if (flee.size > 40) flee.clear();
        /* trafik kapalı şeritten çıkar */
        for (const c of cars) {
          if (c.chase || c.wreck) continue;
          const q = Math.floor(c.z / SL);
          let z = null;
          for (let k = 0; k < 16 && !z; k += 4) {
            const t = zone(q + k);
            if (t && t.m >= 12 && t.m < 41) z = t;
          }
          if (!z) continue;
          const tx = z.r ? 0.34 : 0.74;
          if (Math.abs(c.x - tx) > 0.02) c.x += Math.sign(tx - c.x) * Math.min(Math.abs(tx - c.x), dt * 0.3);
          c.ch = null;
        }
      };
    }

    /* ---------- navigasyon ---------- */
    akGeo = () => {
      const nh = Math.round(Math.min(H * 0.335, W * 0.3)),
        nw = Math.round(nh * 0.68);
      return { nw, nh, sh: 2, x: Math.round(W * (rhd ? 0.4 : 0.6) - nw / 2), y: Math.round(H * 0.8 - nh) };
    };
    const kmT = (k) => (k < 1 ? Math.max(50, Math.round((k * 1000) / 50) * 50) + " m" : k.toFixed(k < 10 ? 1 : 0).replace(".", LANG === "en" ? "." : ",") + " km");
    /* sıradaki olay: tür, uzaklık (km), yazı */
    const next = () => {
      const p = Math.floor(pos / SL),
        L = [];
      if (JN.cur) L.push(["fork", (JN.cur.z - pos) / SL / 100, Lz("Kavşak", "Junction")]);
      for (const q of akSpots()) if (q.i > p) L.push(["spot", (q.i - p) / 100, X2.disc && X2.disc[q.c] ? q.c : DSC[q.c][2]]);
      for (let q = p + 4; q < p + 400; q++) {
        const z = zone(q);
        if (z && z.m === 14) {
          L.push(["work", (q - p) / 100, z.r ? Lz("Sağ şerit kapalı", "Right lane closed") : Lz("Sol şerit kapalı", "Left lane closed")]);
          break;
        }
      }
      for (let q = p + 3; q < p + 160; q += 3) {
        const c = curve(q);
        if (Math.abs(c) > 1.3) {
          L.push([c > 0 ? "r" : "l", (q - p) / 100, Math.abs(c) > 2.2 ? (c > 0 ? Lz("Sert sağ viraj", "Sharp right") : Lz("Sert sol viraj", "Sharp left")) : c > 0 ? Lz("Sağ viraj", "Right bend") : Lz("Sol viraj", "Left bend")]);
          break;
        }
      }
      for (let q = p + 2; q < p + 160; q++)
        if (mod(q - 700, 1500) === 0) {
          L.push(["train", (q - p) / 100, Lz("Hemzemin geçit", "Level crossing")]);
          break;
        }
      const st1 = ZS + 30 + Math.ceil((p - ZS - 30) / STN) * STN;
      if (fuel < TANK * 0.45) L.push(["fuel", (st1 - p) / 100, Lz("Akaryakıt", "Fuel")]);
      if (lost.length) for (let q = p + 4; q < p + 460; q++) if (akWreck(q)) { L.push(["part", (q - p) / 100, Lz("Hurda araba", "Wrecked car")]); break; }
      L.push(["end", Math.max(0, (route.start + route.len - pos) / UPK), route.to]);
      const lv = akPh(),
        ok = lv >= 4 ? null : lv === 3 ? "l r fork end spot work train" : "l r fork end";
      return L.filter((q) => q[1] >= 0 && (!ok || ok.split(" ").includes(q[0])) && (q[0] === "end" || q[1] < 4)).sort((a, b) => (a[0] === "end" ? 1 : b[0] === "end" ? -1 : a[1] - b[1]));
    };
    window.__navn = () => next();
    const icon = (k, x, y, s) => {
      cx.save();
      cx.translate(x, y);
      cx.strokeStyle = cx.fillStyle = "#fff";
      cx.lineWidth = s * 0.17;
      cx.lineJoin = cx.lineCap = "round";
      const P = (a, c) => {
        cx.beginPath();
        a.forEach((q, i) => (i ? cx.lineTo(q[0] * s, q[1] * s) : cx.moveTo(q[0] * s, q[1] * s)));
        c ? cx.fill() : cx.stroke();
      };
      if (k === "l" || k === "r") {
        cx.scale(k === "l" ? -1 : 1, 1);
        cx.beginPath();
        cx.moveTo(-s * 0.25, s * 0.45);
        cx.quadraticCurveTo(-s * 0.25, -s * 0.12, s * 0.2, -s * 0.12);
        cx.stroke();
        P([[0.12, -0.42], [0.5, -0.12], [0.12, 0.18]], 1);
      } else if (k === "fork") {
        P([[0, 0.45], [0, 0.05], [-0.3, -0.25]]);
        P([[0, 0.05], [0.3, -0.25]]);
        P([[-0.5, -0.1], [-0.42, -0.46], [-0.1, -0.36]], 1);
        P([[0.5, -0.1], [0.42, -0.46], [0.1, -0.36]], 1);
      } else if (k === "work" || k === "train") {
        cx.lineWidth = s * 0.12;
        P([[0, -0.42], [0.46, 0.38], [-0.46, 0.38], [0, -0.42]]);
        P([[0, -0.12], [0, 0.12]]);
        cx.beginPath();
        cx.arc(0, s * 0.26, s * 0.07, 0, 6.3);
        cx.fill();
      } else if (k === "fuel") {
        cx.scale(s / 24, s / 24);
        cx.translate(-12, -12);
        cx.fill(FP);
      } else {
        cx.beginPath();
        cx.arc(0, -s * 0.12, s * 0.3, 0, 6.3);
        cx.fill();
        P([[-0.26, 0.02], [0, 0.48], [0.26, 0.02]], 1);
        cx.fillStyle = "#0b6b3a";
        cx.beginPath();
        cx.arc(0, -s * 0.12, s * 0.12, 0, 6.3);
        cx.fill();
      }
      cx.restore();
    };
    const FP = new Path2D("M18,10A1,1 0 0,1 17,9A1,1 0 0,1 18,8A1,1 0 0,1 19,9A1,1 0 0,1 18,10M12,10H6V5H12M19.8,7.2L16.1,3.5L15,4.6L17.1,6.7C16.2,7 15.5,7.9 15.5,9A2.5,2.5 0 0,0 18,11.5C18.4,11.5 18.7,11.4 19,11.3V18.5A1,1 0 0,1 18,19.5A1,1 0 0,1 17,18.5V14C17,12.9 16.1,12 15,12H14V5C14,3.9 13.1,3 12,3H6C4.9,3 4,3.9 4,5V21H14V13.5H15.5V18.5A2.5,2.5 0 0,0 18,21A2.5,2.5 0 0,0 20.5,18.5V9C20.5,8.3 20.2,7.7 19.8,7.2Z");
    const box = (x, y, w, h, r, c) => {
      cx.fillStyle = c;
      cx.beginPath();
      cx.roundRect(x, y, w, h, r);
      cx.fill();
    };
    const txt = (t, x, y, s, c, al, mw, wg) => {
      cx.font = (wg || 700) + " " + s + "px AK,system-ui,sans-serif";
      cx.textAlign = al || "left";
      cx.textBaseline = "middle";
      cx.fillStyle = c;
      cx.fillText(t, x, y, mw);
    };
    navDraw3 = function () {
      if (akPh() < 2) return akPhone();
      const { nw, nh, sh, x, y } = phoneGeo(),
        b = Math.max(3, nw * 0.045),
        nt = NF > 0.4;
      NAVR = { x, y, nw, nh, sh, z: null, s: null };
      cx.save();
      /* tutucu ve telefon gövdesi */
      cx.fillStyle = "#1b1d20";
      cx.fillRect(x + nw * 0.44, y + nh, nw * 0.12, H * 0.09);
      box(x - b * 1.6, y + nh * 0.62, nw + b * 3.2, nh * 0.09, b, "#24272b");
      const g = cx.createLinearGradient(x - b, 0, x + nw + b, 0);
      g.addColorStop(0, "#6b7075");
      g.addColorStop(0.12, "#23262a");
      g.addColorStop(0.88, "#17191c");
      g.addColorStop(1, "#575c61");
      box(x - b, y - b, nw + 2 * b, nh + 2 * b, nw * 0.13, g);
      cx.beginPath();
      cx.roundRect(x, y, nw, nh, nw * 0.09);
      cx.clip();
      cx.fillStyle = nt ? "#1d2630" : "#e6ebe3";
      cx.fillRect(x, y, nw, nh);
      if (akFlt("nav") && Math.sin(tt * 2.1) < 0.93) {
        txt(Lz("Sinyal yok", "No signal"), x + nw / 2, y + nh * 0.46, nw * 0.13, nt ? "#cfd6db" : "#444", "center");
        cx.restore();
        return;
      }
      /* harita: yolun önündeki gerçek virajlar */
      const mt = y + nh * 0.27,
        mb = y + nh * 0.8,
        N1 = 130,
        p0 = pos / SL,
        pts = [];
      let dx = 0,
        X = 0;
      for (let k = 0; k <= N1; k += 2) {
        pts.push(X);
        dx += curve(Math.floor(p0 + k)) * 0.05;
        dx *= 0.985;
        X += dx;
      }
      const pt = (j) => {
        const u = (j * 2) / N1,
          v = 1 - Math.pow(1 - u, 1.7),
          sc = 1 - v * 0.55;
        return [x + nw / 2 + Math.max(-nw * 0.42, Math.min(nw * 0.42, pts[j] * nw * 0.012 * sc)), mb - (mb - mt) * v, sc];
      };
      const wat = bio(Math.floor(p0)) === 0;
      if (wat) {
        cx.fillStyle = nt ? "#17374c" : "#a9d3ea";
        cx.fillRect(x, mt, nw * 0.2, mb - mt);
      }
      cx.strokeStyle = nt ? "#2c3945" : "#d2d9cd";
      cx.lineWidth = nw * 0.03;
      for (let k = 0; k < 5; k++) {
        const yy = mt + (((k / 5 + ((p0 / 60) % 0.2)) % 1) * (mb - mt));
        cx.beginPath();
        cx.moveTo(x, yy + nh * 0.03);
        cx.lineTo(x + nw, yy - nh * 0.03);
        cx.stroke();
      }
      const line = (wd, c) => {
        cx.strokeStyle = c;
        cx.lineCap = cx.lineJoin = "round";
        for (let j = pts.length - 1; j > 0; j--) {
          const A = pt(j),
            B = pt(j - 1);
          cx.lineWidth = wd * nw * B[2];
          cx.beginPath();
          cx.moveTo(A[0], A[1]);
          cx.lineTo(B[0], B[1]);
          cx.stroke();
        }
      };
      line(0.17, nt ? "#0d1217" : "#ffffff");
      line(0.115, "#2f7bff");
      const L = next();
      for (const q of L.slice().reverse()) {
        const sg = q[1] * (q[0] === "end" ? 40 : 100);
        if (sg > N1 - 4 || q[0] === "l" || q[0] === "r") continue;
        const P = pt(Math.max(0, Math.round(sg / 2))),
          c = { spot: "#8a4f22", work: "#f08c00", train: "#d02525", fuel: "#0b6b3a", part: "#c98a10", end: "#d02525", fork: "#5b3fa0" }[q[0]],
          r = nw * 0.075;
        cx.fillStyle = "#fff";
        cx.beginPath();
        cx.arc(P[0], P[1], r * 1.2, 0, 6.3);
        cx.fill();
        cx.fillStyle = c;
        cx.beginPath();
        cx.arc(P[0], P[1], r, 0, 6.3);
        cx.fill();
      }
      /* araç oku */
      {
        const P = pt(0),
          s = nw * 0.12;
        cx.fillStyle = "rgba(47,123,255,.25)";
        cx.beginPath();
        cx.arc(P[0], P[1] - s * 0.2, s * 1.5, 0, 6.3);
        cx.fill();
        cx.fillStyle = "#fff";
        cx.strokeStyle = "#174ea6";
        cx.lineWidth = s * 0.16;
        cx.beginPath();
        cx.moveTo(P[0], P[1] - s * 1.15);
        cx.lineTo(P[0] + s * 0.78, P[1] + s * 0.62);
        cx.lineTo(P[0], P[1] + s * 0.22);
        cx.lineTo(P[0] - s * 0.78, P[1] + s * 0.62);
        cx.closePath();
        cx.stroke();
        cx.fill();
      }
      /* hız sınırı */
      {
        const lim1 = akPh() < 3 ? 0 : zone(Math.floor(p0)) ? 50 : window.__akCity ? 70 : 0,
          r = nw * 0.125;
        if (lim1) {
          const X1 = x + nw - r * 1.5,
            Y1 = mb - r * 1.4;
          cx.fillStyle = "#d02525";
          cx.beginPath();
          cx.arc(X1, Y1, r, 0, 6.3);
          cx.fill();
          cx.fillStyle = "#fff";
          cx.beginPath();
          cx.arc(X1, Y1, r * 0.76, 0, 6.3);
          cx.fill();
          txt(String(lim1), X1, Y1 + r * 0.06, r * 0.95, "#111", "center");
        }
      }
      /* üst yönerge */
      const n = L[0],
        th = nh * 0.27;
      cx.fillStyle = n[0] === "work" || n[0] === "train" ? "#b34700" : n[0] === "spot" ? "#6b3f1d" : "#0b6b3a";
      cx.fillRect(x, y, nw, th);
      icon(n[0], x + nw * 0.17, y + th * 0.52, nw * 0.25);
      txt(kmT(n[1]), x + nw * 0.35, y + th * 0.36, nw * 0.19, "#fff", "left", nw * 0.62);
      txt(n[2], x + nw * 0.35, y + th * 0.72, nw * 0.125, "#e2efe7", "left", nw * 0.62);
      /* alt bilgi */
      const by = mb,
        bh = y + nh - mb;
      cx.fillStyle = nt ? "#10151a" : "#ffffff";
      cx.fillRect(x, by, nw, bh);
      const J = JN.cur;
      if (J && (J.z - pos) / UPK < 8) {
        /* kavşakta yön seçimi */
        const w1 = nw / 3;
        [["L", J.L, J.Lk], ["S", route.to, null], ["R", J.R, J.Rk]].forEach((q, i) => {
          const on = !!q[1];
          box(x + i * w1 + 2, by - bh * 0.35, w1 - 4, bh * 1.3, 4, on ? (i === 1 ? "#0b6b3a" : "#0b4ea2") : "#59636b");
          icon(i === 1 ? "end" : i ? "r" : "l", x + (i + 0.5) * w1, by + bh * 0.05, nw * 0.13);
          if (on) txt(q[1], x + (i + 0.5) * w1, by + bh * 0.62, nw * 0.095, "#fff", "center", w1 - 7);
        });
        NAVR.z = [
          [x, by - bh * 0.4, w1, bh * 1.4, J.L ? "L" : ""],
          [x + w1, by - bh * 0.4, w1, bh * 1.4, "S"],
          [x + 2 * w1, by - bh * 0.4, w1, bh * 1.4, J.R ? "R" : ""],
          [x, y, nw, th, "O"],
        ];
      } else {
        const km = Math.max(0, (route.start + route.len - pos) / UPK);
        txt(((m) => (m < 60 ? m + " dk" : Math.floor(m / 60) + ":" + String(m % 60).padStart(2, "0") + " sa"))(etaMin()), x + nw * 0.07, by + bh * 0.34, nw * 0.16, nt ? "#5fd694" : "#0b7a3f", "left", nw * 0.46);
        txt(Math.round(km) + " km", x + nw * 0.93, by + bh * 0.34, nw * 0.14, nt ? "#e8ecef" : "#23282c", "right", nw * 0.4);
        txt(route.to, x + nw * 0.07, by + bh * 0.74, nw * 0.11, nt ? "#9aa5ad" : "#5a6369", "left", nw * 0.86, 500);
      }
      /* ekran yansıması */
      cx.fillStyle = "rgba(255,255,255,.06)";
      cx.beginPath();
      cx.moveTo(x, y);
      cx.lineTo(x + nw * 0.55, y);
      cx.lineTo(x + nw * 0.1, y + nh);
      cx.lineTo(x, y + nh);
      cx.fill();
      cx.restore();
    };
  }

  /* ===== v83: keşif yerinde yürüme ve yola savrulan gerçek parçalar ===== */
  {
    const Lz = (a, b) => (LANG === "en" ? b : a),
      S = (k, v, r) => window.__sfx && window.__sfx.sfx(k, v, r);
    /* parçalar sekerek düşer, sonra yolda yatar */
    akDeb = (d, X, Yg, w) => {
      const a = A3();
      if (!a) return false;
      if (d.t0 == null) d.t0 = tt;
      const t = tt - d.t0,
        M1 = w * 0.19,
        T1 = 1.15,
        fly = t < T1,
        h = fly ? Math.abs(Math.sin((t / T1) * Math.PI * 2.5)) * (1 - t / T1) * 1.3 : 0;
      cx.fillStyle = "rgba(0,0,0," + (0.34 - h * 0.12) + ")";
      cx.beginPath();
      cx.ellipse(X, Yg, M1 * (d.k === "bumper" ? 0.95 : d.k === "door" ? 0.62 : 0.26), M1 * 0.11, 0, 0, 6.3);
      cx.fill();
      cx.__k = cv.width / W;
      const p = a.prop("part", 0, 0, { k: d.k, c: d.k === "door" || d.k === "mirror" ? d.c || (d.c = vcol) : 0, r: fly ? 1 + (Math.floor(t * 14) % 7) : 0 });
      if (p) a.put(cx, p, X, Yg - h * M1, M1);
      if (fly && h < 0.12 && t > 0.05 && Math.random() < 0.6) akEmit("spark", X, Yg, M1 * 2, 0.8);
      if (!fly && !lost.includes(d.k)) return true;
      if (!fly) {
        /* alınabilir olduğunu gösteren ince halka */
        cx.strokeStyle = "rgba(255,194,14," + (0.35 + 0.3 * Math.sin(tt * 4)) + ")";
        cx.lineWidth = Math.max(1, M1 * 0.035);
        cx.beginPath();
        cx.ellipse(X, Yg, M1 * (d.k === "bumper" ? 1.05 : d.k === "door" ? 0.8 : 0.42), M1 * (d.k === "bumper" || d.k === "door" ? 0.19 : 0.1), 0, 0, 6.3);
        cx.stroke();
      }
      return true;
    };

    /* ---------- keşif yerinde yürüme ---------- */
    const box = document.getElementById("ak-mg");
    akWalk = (c, end) => {
      const D1 = DSC[c],
        q0 = X2.q && X2.q.to === c ? X2.q : null,
        gift = q0 && q0.buy ? q0.buy : D1[5] ? D1[5] : "",
        fx = String(D1[4]).split(/(?<=\.)\s+/).filter(Boolean),
        up = (s) => s.replace(/^./, (x) => x.toLocaleUpperCase("tr-TR"));
      box.hidden = false;
      G.classList.add("ak-m");
      play = false;
      speed = 0;
      for (const k in keys) keys[k] = 0;
      box.innerHTML = '<canvas class="wk"></canvas><button class="wkx">' + Lz("Arabaya dön", "Back to car") + "</button>";
      const cv1 = box.firstChild,
        x = cv1.getContext("2d");
      /* üç durak: bak, dinle, yerel şeyi al */
      const stops = [
        { u: 0.3, t: fx[0] || D1[2], n: Lz("İncele", "Look") },
        { u: 0.72, t: fx[1] || Lz("Burası ", "This is ") + D1[2] + ".", n: Lz("Yaklaş", "Get closer") },
        { u: 0.5, t: gift ? up(gift) + Lz(" aldın.", " collected.") : Lz("Fotoğrafını çektin.", "You took a photo."), n: D1[3], main: 1 },
      ];
      if (fx.length < 2) stops.splice(1, 1);
      let mx = 0.06,
        tx = 0.14,
        tg = null,
        got = 0,
        msg = up(D1[2]),
        mt = 0,
        fl = 0,
        over = 0,
        lt = performance.now(),
        stp = 0,
        run = true;
      const T0 = lt,
        L = {};
      const close = (ok) => {
        if (!run) return;
        run = false;
        box.hidden = true;
        box.innerHTML = "";
        G.classList.remove("ak-m");
        tBase = null;
        play = true;
        if (ok) end();
      };
      box.querySelector(".wkx").onclick = () => close(false);
      const pick2 = (s) => {
        s.d = 1;
        got++;
        msg = s.t;
        mt = performance.now();
        if (s.main) {
          fl = gift ? 0 : 1;
          S(gift ? "coins" : "shutter", 0.7);
        } else S("page", 0.5);
        if (got === stops.length) over = performance.now() + 2600;
      };
      const next = () => stops.find((s) => !s.d && (!s.main || got === stops.length - 1));
      cv1.onclick = (e) => {
        if (over) return void (performance.now() - mt > 700 && (over = 1));
        const r = cv1.getBoundingClientRect(),
          u = (e.clientX - r.left) / r.width;
        const s = stops.find((k) => !k.d && Math.abs(k.u - u) < 0.09 && (!k.main || got === stops.length - 1));
        tg = s || null;
        tx = s ? s.u : Math.max(0.04, Math.min(0.96, u));
      };
      const key = (e) => {
        if (!run) return removeEventListener("keydown", key, true);
        if (e.code === "Enter" || e.code === "Space" || e.code === "KeyG") {
          e.preventDefault();
          e.stopImmediatePropagation();
          if (over) over = 1;
          else if ((tg = next())) tx = tg.u;
        } else if (e.code === "Escape") close(false);
      };
      addEventListener("keydown", key, true);
      const f = (now) => {
        if (!run) return;
        const dt = Math.min(0.05, (now - lt) / 1000),
          t = (now - T0) / 1000,
          a = A3(),
          dp = Math.min(2, devicePixelRatio || 1),
          W1 = box.clientWidth || W,
          H1 = box.clientHeight || H,
          nt = NF > 0.5;
        lt = now;
        if (cv1.width !== Math.round(W1 * dp) || cv1.height !== Math.round(H1 * dp)) {
          cv1.width = Math.round(W1 * dp);
          cv1.height = Math.round(H1 * dp);
        }
        x.setTransform(dp, 0, 0, dp, 0, 0);
        x.__k = dp;
        if (a) a.frame(4, nt);
        const dx = tx - mx,
          mv = Math.abs(dx) > 0.004;
        if (mv) {
          mx += Math.sign(dx) * Math.min(Math.abs(dx), dt * 0.23);
          stp += dt;
          if (stp > 0.36) {
            stp = 0;
            S("gravel", 0.5, 0.9 + Math.random() * 0.2);
          }
        } else if (tg && !tg.d) {
          pick2(tg);
          tg = null;
        }
        /* gökyüzü, tepeler, zemin */
        const b = bio(Math.floor(pos / SL)),
          hz = H1 * 0.55,
          g = x.createLinearGradient(0, 0, 0, hz);
        g.addColorStop(0, nt ? "#0b1122" : "#4f90cf");
        g.addColorStop(1, nt ? "#2a3350" : "#e3eff5");
        x.fillStyle = g;
        x.fillRect(0, 0, W1, H1);
        const pr = (0.5 - mx) * W1 * 0.05;
        for (const [k, yy, cl] of [[0.4, 0.44, nt ? "#1c2740" : "#a9c3cf"], [0.7, 0.5, nt ? "#18253a" : "#86a98e"]]) {
          x.fillStyle = cl;
          x.beginPath();
          x.moveTo(0, H1);
          for (let i = 0; i <= 30; i++) x.lineTo((i / 30) * W1, H1 * yy - Math.sin(i * 0.5 * k + 1) * H1 * 0.05 - Math.sin(i * 1.3 * k + pr * 0.02) * H1 * 0.02);
          x.lineTo(W1, H1);
          x.fill();
        }
        const gr = x.createLinearGradient(0, hz, 0, H1),
          dry = b === 3 || b === 4;
        gr.addColorStop(0, nt ? "#1f2b20" : dry ? "#b59a62" : "#7ea45a");
        gr.addColorStop(1, nt ? "#141c15" : dry ? "#927746" : "#557c3c");
        x.fillStyle = gr;
        x.fillRect(0, hz, W1, H1);
        /* taş döşeli yürüyüş yolu */
        x.fillStyle = nt ? "#3a3833" : "#b9ad98";
        x.beginPath();
        x.moveTo(0, H1 * 0.86);
        x.lineTo(W1, H1 * 0.86);
        x.lineTo(W1, H1);
        x.lineTo(0, H1);
        x.fill();
        x.strokeStyle = "rgba(60,48,34,.28)";
        x.lineWidth = 1.5;
        for (let r = 0; r < 4; r++)
          for (let i = -1; i < 18; i++) {
            const y = H1 * (0.86 + r * 0.04),
              q = W1 / 15;
            x.strokeRect(i * q + (r % 2) * q * 0.5 + pr, y, q, H1 * 0.04);
          }
        const spr = (k, kind, v, o, X, Y, w) => {
          const p = (a && a.prop(kind, v, 0, o)) || L[k];
          if (!p) return;
          L[k] = p;
          a.put(x, p, X, Y, w);
        };
        const tk = b === 0 ? "palm" : b === 2 || b === 5 ? "pine" : "tree";
        for (let i = 0; i < 6; i++) spr("t" + i, tk, i % 4, undefined, W1 * [0.02, 0.13, 0.24, 0.79, 0.9, 1][i] + pr * 1.4, H1 * (0.6 + (i % 2) * 0.03), H1 * 0.15);
        /* yerin kendisi: büyük 3B sahne */
        const sw = Math.min(W1 * 0.5, H1 * 1.05),
          sX = W1 * 0.5 + pr * 2;
        x.fillStyle = "rgba(0,0,0,.22)";
        x.beginPath();
        x.ellipse(sX, H1 * 0.83, sw * 0.62, H1 * 0.035, 0, 0, 6.3);
        x.fill();
        spr("s", "scene", 0, { k: D1[0], o: D1[1] }, sX, H1 * 0.83, sw);
        /* duraklar */
        const nx = next();
        for (const s of stops) {
          if (s.d || (s.main && got < stops.length - 1)) continue;
          const X = W1 * s.u,
            Y = H1 * 0.9,
            pu = 1 + Math.sin(t * 4) * 0.08;
          x.strokeStyle = "rgba(255,194,14," + (0.6 + 0.3 * Math.sin(t * 4)) + ")";
          x.lineWidth = 3.5;
          x.beginPath();
          x.ellipse(X, Y, H1 * 0.085 * pu, H1 * 0.024 * pu, 0, 0, 6.3);
          x.stroke();
          if (s === nx || stops.length) {
            x.font = "700 " + Math.max(15, H1 * 0.044) + "px AK,system-ui,sans-serif";
            const w = x.measureText(s.n).width + 24,
              h = Math.max(30, H1 * 0.085),
              y0 = H1 * 0.5 - Math.sin(t * 3) * 3;
            x.fillStyle = "#ffc20e";
            x.beginPath();
            x.roundRect(X - w / 2, y0 - h, w, h, 9);
            x.fill();
            x.beginPath();
            x.moveTo(X - 8, y0 - 1);
            x.lineTo(X + 8, y0 - 1);
            x.lineTo(X, y0 + 11);
            x.fill();
            x.fillStyle = "#17191b";
            x.textAlign = "center";
            x.textBaseline = "middle";
            x.fillText(s.n, X, y0 - h / 2 + 1);
          }
        }
        /* oyuncu ve varsa yolcu */
        const man = (k, u, o) => {
          x.fillStyle = "rgba(0,0,0,.3)";
          x.beginPath();
          x.ellipse(W1 * u, H1 * 0.93, H1 * 0.06, H1 * 0.014, 0, 0, 6.3);
          x.fill();
          spr(k, "man", 0, o, W1 * u, H1 * 0.935, H1 * 0.2);
        };
        const wph = 0.01 + Math.round(((t * 8) % 6.283) * 1.27) / 1.27,
          face = mv ? Math.sign(dx) * 1.35 : 2.6,
          sel = mt && now - mt < 900;
        if (q0 && !q0.buy && !q0.it) man("ps", Math.max(0.02, mx - 0.075), { f: 1, hs: "l", sk: "#d9a77c", c: "#a8434f", p: "#3a3f55", h: "#4a3426", y: mv ? Math.sign(dx) * 1.35 : 2.4, w: mv ? wph : 0, l: 0.1, r: got ? 1.9 : 0.1, re: 0.5 });
        man("me", mx, Object.assign(akMe({ y: face, l: 0.1, r: 0.1 }), mv ? { w: wph, l: 0.25, r: -0.25 } : sel ? { y: 0.6, r: 1.5, re: 0.8, l: 1.3, le: 0.9 } : {}));
        /* açıklama şeridi */
        if (msg) {
          const fs = Math.max(16, Math.min(22, H1 * 0.05));
          x.font = "700 " + fs + "px AK,system-ui,sans-serif";
          const mw = Math.min(W1 - 190, 640),
            ln = [];
          let cu = "";
          for (const w of msg.split(" ")) {
            if (x.measureText(cu + w).width > mw && cu) {
              ln.push(cu);
              cu = "";
            }
            cu += w + " ";
          }
          ln.push(cu);
          const h = ln.length * fs * 1.25 + 18,
            bw = Math.max(...ln.map((q) => x.measureText(q).width)) + 34;
          x.fillStyle = got ? "rgba(21,24,27,.92)" : "#6b3f1d";
          x.beginPath();
          x.roundRect(W1 / 2 - bw / 2, 12, bw, h, 10);
          x.fill();
          x.fillStyle = "#fff";
          x.textAlign = "center";
          x.textBaseline = "middle";
          ln.forEach((q, i) => x.fillText(q.trim(), W1 / 2, 12 + 9 + fs * 0.65 + i * fs * 1.25));
        }
        if (fl > 0) {
          x.fillStyle = "rgba(255,255,255," + fl + ")";
          x.fillRect(0, 0, W1, H1);
          fl -= dt * 2;
        }
        if (over && now > over) return close(true);
        requestAnimationFrame(f);
      };
      requestAnimationFrame(f);
    };
  }

  /* ===== v84: kontak anahtarı; basılı tutunca marş, bazen zor çalışır ===== */
  {
    const Lz = (a, b) => (LANG === "en" ? b : a),
      S = (k, v, r) => window.__sfx && window.__sfx.sfx(k, v, r),
      b = document.createElement("button");
    b.className = "ak-key";
    b.setAttribute("aria-label", Lz("Kontak", "Ignition"));
    b.innerHTML = "<canvas width=200 height=200></canvas><span></span>";
    document.getElementById("ak").appendChild(b);
    const c = b.firstChild,
      x = c.getContext("2d"),
      lb = b.lastChild;
    let hold = false,
      ang = 0,
      pos1 = 0 /* 0 kapalı, 1 kontak, 2 marş */,
      need = 0,
      prog = 0,
      held = 0,
      flood = 0,
      hard = false,
      stall = 0,
      first = true,
      offT = -99,
      hint = -9,
      sput = 0,
      down = 0;
    const want = () => {
      /* soğuk, yağışlı, hasarlı ya da uzun süre kapalı kalmış motor daha çok nazlanır */
      const cold = first || tt - offT > 45,
        p = 0.22 + (cold ? 0.18 : 0) + (sn > 0.2 || NF > 0.6 ? 0.12 : 0) + (rn > 0.4 ? 0.08 : 0) + dmg / 250;
      hard = Math.random() < Math.min(0.8, p);
      need = hard ? 2.4 + Math.random() * 3.2 : 0.55 + Math.random() * 0.7;
      prog = 0;
    };
    const kill = () => {
      engOn = false;
      crankT = 0;
      offT = tt;
      pos1 = 0;
      need = 0;
      stall = 0;
      S("shutter", 0.4);
    };
    const fail = (t) => {
      hint = tt;
      toast(t);
    };
    const press = () => {
      if (!play || foot || fy || G.dataset.s || hold) return;
      down = tt;
      hold = true;
      held = 0;
      if (engOn) return;
      S("keys", 0.45);
      if (X2.dead) return fail(Lz("Motor çalışmıyor. Yol yardım çağır", "The engine is dead. Call roadside help"));
      if (!need) want();
    };
    const release = () => {
      if (!hold) return;
      hold = false;
      if (engOn) {
        /* çalışan motoru kapatmak: dururken dokun, giderken basılı tut */
        if (pos1 !== 3 && (speed < MS * 0.05 || tt - down > 0.6)) kill();
        else if (pos1 !== 3) toast(Lz("Kapatmak için basılı tut", "Hold to switch off"));
        if (pos1 === 3) pos1 = 1;
        return;
      }
      pos1 = 1;
      if (held > 0.35 && !X2.dead && prog < need && tt - hint > 2.5) fail(hard ? Lz("Çalışmadı, bir daha dene", "Didn't catch, try again") : Lz("Marşı biraz daha tut", "Hold it a little longer"));
      prog *= 0.75;
    };
    b.onpointerdown = (e) => {
      e.preventDefault();
      e.stopPropagation();
      try {
        b.setPointerCapture(e.pointerId);
      } catch (q) {}
      press();
    };
    b.onpointerup = b.onpointercancel = b.onlostpointercapture = release;
    b.oncontextmenu = (e) => e.preventDefault();
    addEventListener("keydown", (e) => {
      if (e.code === "KeyK" && !e.repeat && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) press();
    });
    addEventListener("keyup", (e) => {
      if (e.code === "KeyK") release();
    });
    addEventListener("blur", release);
    /* oyun kolu: sol çubuğa basılı tut */
    let gk = 0;
    window.__key = (v) => {
      if (v && !gk) press();
      else if (!v && gk) release();
      gk = v;
    };
    /* gaz artık motoru çalıştırmaz, anahtarı hatırlatır */
    startEngine = function () {
      if (engOn || foot || !play || hold) return;
      if (tt - hint > 5) fail(X2.dead ? Lz("Motor çalışmıyor. Yol yardım çağır", "The engine is dead. Call roadside help") : Lz("Önce kontağı çevir: anahtara basılı tut", "Turn the key first: press and hold it"));
    };
    {
      const b0 = board;
      board = function () {
        const f = foot;
        b0.apply(this, arguments);
        if (f && !foot) {
          engOn = false;
          offT = tt;
          pos1 = 0;
          need = 0;
        }
      };
      const u0 = update;
      update = function (dt) {
        auto = false;
        u0(dt);
        if (!(dt > 0)) return;
        if (flood > 0) flood -= dt;
        const crank = hold && !engOn && play && !foot && !fy && !G.dataset.s && !X2.dead;
        window.__crank = crank && flood <= 0 ? 0.85 + 0.12 * Math.sin(tt * 3) : 0;
        if (crank) {
          pos1 = 2;
          held += dt;
          if (flood > 0) {
            if (tt - hint > 2.5) fail(Lz("Motor boğuldu, birkaç saniye bekle", "Engine flooded, wait a moment"));
          } else {
            prog += dt;
            shake = Math.max(shake, 0.1);
            /* zor çalışan motor arada tutar gibi yapar */
            if (hard && prog > 1 && prog < need - 0.4 && tt - sput > 1.1 && Math.random() < dt * 1.3) {
              sput = tt;
              S("boom", 0.3, 1.3);
              shake = 0.5;
              akEmit("smoke", W / 2 + W * 0.03, H * 0.9, W * 0.1, 0.9);
            }
            if (held > 3.4) {
              flood = 2.6;
              held = 0;
              prog = Math.max(0, prog - 1.2);
              fail(Lz("Marşa fazla bastın, motor boğuldu. Bırak, biraz bekle", "Too long on the starter, engine flooded. Let go and wait"));
            } else if (fuel <= 0) {
              if (prog > 1.5 && tt - hint > 3) fail(Lz("Depo boş, çalışmaz", "The tank is empty"));
              prog = Math.min(prog, need * 0.9);
            } else if (prog >= need) {
              engOn = true;
              first = false;
              rpm = 0.95;
              pos1 = 3;
              S("start", 0.75);
              stall = hard && Math.random() < 0.3 ? 1.6 + Math.random() * 2 : 0;
              need = 0;
              if (hard) toast(Lz("Nazlandı ama çalıştı", "It took some coaxing, but it runs"));
              akEmit("smoke", W / 2 + W * 0.03, H * 0.9, W * 0.12, 1);
            }
          }
        }
        /* yeni çalışmış nazlı motor gaz verilmezse stop edebilir */
        if (stall > 0 && engOn) {
          stall -= dt;
          if (keys.up && rpm > 0.5) stall = 0;
          else if (stall <= 0) {
            kill();
            pos1 = 1;
            S("boom", 0.4, 1.1);
            fail(Lz("Motor stop etti. Çalışınca biraz gaz ver", "It stalled. Give it some gas after it starts"));
          }
        }
        if (!engOn && pos1 === 3) pos1 = 1;
        if (engOn && pos1 < 1) pos1 = 1;
        const go = pos1 === 2 ? 1.5 : pos1 >= 1 ? 0.75 : 0;
        ang += (go - ang) * Math.min(1, dt * 14);
      };
    }
    const draw = () => {
      x.setTransform(1, 0, 0, 1, 0, 0);
      x.clearRect(0, 0, 200, 200);
      x.translate(100, 100);
      let g = x.createLinearGradient(-70, -80, 70, 80);
      g.addColorStop(0, "#f7f9fa");
      g.addColorStop(0.45, "#8b9298");
      g.addColorStop(0.6, "#dfe4e7");
      g.addColorStop(1, "#5a6066");
      x.fillStyle = g;
      x.beginPath();
      x.arc(0, 0, 96, 0, 6.3);
      x.fill();
      x.fillStyle = "#1a1613";
      x.beginPath();
      x.arc(0, 0, 86, 0, 6.3);
      x.fill();
      /* konum işaretleri: 0, I, marş */
      x.font = "700 25px AK,Arial,sans-serif";
      x.textAlign = "center";
      x.textBaseline = "middle";
      [["0", 0, 0], ["I", 0.75, 1], ["II", 1.5, 2]].forEach(([t, a, k]) => {
        const on = k === (pos1 === 3 ? 1 : pos1),
          q = a - Math.PI / 2 - 0.55;
        x.fillStyle = on ? (k === 2 ? "#ff8a1f" : k ? "#4fd18b" : "#ff5a52") : "#b9ab8b";
        x.fillText(t, Math.cos(q) * 69, Math.sin(q) * 69);
      });
      x.rotate(ang - 0.55);
      g = x.createRadialGradient(-14, -18, 4, 0, 0, 52);
      g.addColorStop(0, "#f2f4f5");
      g.addColorStop(1, "#777e84");
      x.fillStyle = g;
      x.beginPath();
      x.arc(0, 0, 50, 0, 6.3);
      x.fill();
      x.strokeStyle = "rgba(0,0,0,.35)";
      x.lineWidth = 2;
      x.stroke();
      /* anahtar: önden görünen baş */
      x.fillStyle = "rgba(0,0,0,.35)";
      x.beginPath();
      x.roundRect(-15, -58, 38, 112, 14);
      x.fill();
      g = x.createLinearGradient(-19, 0, 19, 0);
      g.addColorStop(0, "#3a3129");
      g.addColorStop(0.45, "#7b6a55");
      g.addColorStop(1, "#231c16");
      x.fillStyle = g;
      x.beginPath();
      x.roundRect(-19, -62, 38, 112, 15);
      x.fill();
      x.fillStyle = "#d9b25a";
      x.beginPath();
      x.arc(0, -38, 9, 0, 6.3);
      x.fill();
      x.fillStyle = "#1a1613";
      x.beginPath();
      x.arc(0, -38, 5.5, 0, 6.3);
      x.fill();
      x.fillStyle = "#e9dfc4";
      x.font = "italic 700 30px Georgia,serif";
      x.fillText("E", 0, 12);
    };
    let sig0 = "";
    setInterval(() => {
      try {
        const show = play && !foot && !fy && !G.dataset.s;
        b.hidden = !show;
        if (!show) {
          if (hold) release();
          window.__crank = 0;
          return;
        }
        const s = ang.toFixed(2) + pos1;
        if (s !== sig0) {
          sig0 = s;
          draw();
        }
        b.classList.toggle("call", !engOn && !hold && !X2.dead);
        stx(lb, engOn ? "" : hold ? Lz("Marş", "Start") : Lz("Basılı tut", "Hold"));
      } catch (e) {}
    }, 33);
  }

  /* ===== v85: telefona ekleme kısayolu ===== */
  {
    const Lz = (a, b) => (LANG === "en" ? b : a),
      mm = (q) => matchMedia("(display-mode:" + q + ")").matches,
      inst = navigator.standalone || mm("standalone") || mm("fullscreen") && !document.fullscreenElement,
      ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
    let ev = null;
    if (window.AK_PWA && !inst) {
      const b = document.createElement("button");
      b.className = "ak-in";
      b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 3v11M7.5 9.5 12 14l4.5-4.5M5 17v3h14v-3" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span></span>';
      G.appendChild(b);
      addEventListener("beforeinstallprompt", (e) => {
        e.preventDefault();
        ev = e;
      });
      addEventListener("appinstalled", () => b.remove());
      setInterval(() => {
        b.hidden = G.dataset.s !== "main";
        stx(b.lastChild, Lz("Telefona ekle", "Add to phone"));
      }, 250);
      const SI = '<svg viewBox="0 0 24 24"><path d="M12 14V3M8 6.5 12 3l4 3.5M7 10H5.5v10.5h13V10H17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        PI = '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 8.2v7.6M8.2 12h7.6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
        MI = '<svg viewBox="0 0 24 24"><g fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></g></svg>';
      b.onclick = (e) => {
        e.stopPropagation();
        if (ev) {
          ev.prompt();
          ev = null;
          return;
        }
        const st = ios
            ? [[SI, Lz("Safari'de <b>Paylaş</b> düğmesine bas", "In Safari tap <b>Share</b>")], [PI, Lz("<b>Ana Ekrana Ekle</b> seçeneğini bul", "Choose <b>Add to Home Screen</b>")], ["✓", Lz("Sağ üstte <b>Ekle</b> de, bitti", "Tap <b>Add</b>, done")]]
            : [[MI, Lz("Tarayıcının <b>menüsünü</b> aç", "Open the browser <b>menu</b>")], [PI, Lz("<b>Ana ekrana ekle</b> ya da <b>Uygulamayı yükle</b> seç", "Choose <b>Add to Home screen</b> or <b>Install app</b>")], ["✓", Lz("Onayla, bitti", "Confirm, done")]],
          d = document.createElement("div");
        d.className = "ak-ins";
        d.innerHTML =
          '<div><figure><img src="icon-192.png" alt=""><figcaption>Asphalt King</figcaption></figure><section><h2>' + Lz("Oyunu telefona ekle", "Add the game to your phone") + "</h2><ol>" + st.map((s) => "<li><i>" + s[0] + "</i><span>" + s[1] + "</span></li>").join("") + "</ol><footer>" +
          '<button data-c>' + Lz("Linki kopyala", "Copy link") + "</button><button data-x>" + Lz("Tamam", "OK") + "</button></footer></section></div>";
        G.appendChild(d);
        d.onclick = (q) => {
          q.stopPropagation();
          const t = q.target.closest("button");
          if (q.target === d || (t && t.dataset.x !== undefined)) return d.remove();
          if (t && t.dataset.c !== undefined && navigator.clipboard)
            navigator.clipboard.writeText(location.href.split(/[?#]/)[0]).then(() => (t.textContent = Lz("Kopyalandı", "Copied")), () => {});
        };
      };
    }
  }

  /* ===== v86: kendi arabanla sahneler, 3D yürüyen oyuncu ve telefonlar ===== */
  {
    const Lz = (a, b) => (LANG === "en" ? b : a),
      nf0 = (n) => Math.round(n).toLocaleString("tr-TR"),
      S = (k, v, r) => window.__sfx && window.__sfx.sfx(k, v, r),
      me = akMe,
      q8 = (t, v) => 0.01 + Math.round(((t * v) % 6.283) * 1.27) / 1.27,
      L = {};
    const man = (k, o, X, Y, m) => {
      const a = A3(),
        p = (a && a.prop("man", 0, 0, o)) || L[k];
      if (!p) return;
      L[k] = p;
      cx.__k = cv.width / W;
      a.put(cx, p, X, Y, m);
    };
    /* dışarıda yürüyen oyuncu artık gerçek figür */
    {
      const w0 = walker;
      walker = function () {
        if (!A3()) return w0();
        const u = Math.max(W * 0.05, H * 0.075),
          mv = keys.up || keys.dn || Math.abs(st) > 0.2;
        cx.fillStyle = "rgba(0,0,0,.3)";
        cx.beginPath();
        cx.ellipse(0, 0, u * 0.42, u * 0.09, 0, 0, 6.3);
        cx.fill();
        man("w", me({ y: keys.dn && !keys.up ? 0 : Math.abs(st) > 0.2 ? Math.PI - Math.sign(st) * 1.1 : Math.PI, w: mv ? q8(tt, 8) : 0, l: mv ? 0.3 : 0.08, r: mv ? -0.3 : 0.08 }), 0, 0, u * 1.15);
      };
    }
    /* yol kenarı fonu */
    const bg = () => {
      const nt = NF > 0.5,
        a = A3();
      let g = cx.createLinearGradient(0, 0, 0, H * 0.6);
      g.addColorStop(0, nt ? "#0c1224" : "#5f9bd2");
      g.addColorStop(1, nt ? "#27304a" : "#dcebf3");
      cx.fillStyle = g;
      cx.fillRect(0, 0, W, H);
      cx.fillStyle = nt ? "#1a2331" : "#8fae86";
      cx.beginPath();
      cx.moveTo(0, H);
      for (let i = 0; i <= 24; i++) cx.lineTo((i / 24) * W, H * 0.5 - Math.sin(i * 0.55) * H * 0.05 - Math.sin(i * 0.23 + 1) * H * 0.06);
      cx.lineTo(W, H);
      cx.fill();
      cx.fillStyle = nt ? "#1c2a20" : "#6f9a4f";
      cx.fillRect(0, H * 0.58, W, H);
      cx.__k = cv.width / W;
      for (let i = 0; i < 6; i++) {
        const b = i % 3 === 2,
          p = (a && a.prop(b ? "bush" : "tree", i % 4, 0)) || L["t" + i];
        if (p) a.put(cx, (L["t" + i] = p), W * (0.04 + i * 0.19), H * (0.63 + (i % 2) * 0.015), H * (b ? 0.24 : 0.16));
      }
      cx.fillStyle = nt ? "#3a3a3c" : "#9a9184";
      cx.fillRect(0, H * 0.68, W, H);
      cx.fillStyle = nt ? "#1b1c20" : "#4a4d51";
      cx.fillRect(0, H * 0.74, W, H);
      cx.fillStyle = "rgba(255,255,255,.75)";
      cx.fillRect(0, H * 0.75, W, 3);
    };
    const cap = (t, p) => {
      const fs = Math.max(17, H * 0.052);
      cx.font = "700 " + fs + "px AK,system-ui,sans-serif";
      cx.textAlign = "center";
      cx.textBaseline = "middle";
      const w = Math.max(200, cx.measureText(t).width + 44),
        x = W / 2 - w / 2,
        y = H * 0.05;
      cx.fillStyle = "#f3e4c3";
      cx.beginPath();
      cx.roundRect(x, y, w, fs * 2.3, 10);
      cx.fill();
      cx.fillStyle = "#3a2416";
      cx.fillText(t, W / 2, y + fs * 0.85);
      cx.fillStyle = "rgba(58,36,22,.2)";
      cx.fillRect(x + 16, y + fs * 1.65, w - 32, 6);
      cx.fillStyle = "#d9531e";
      cx.fillRect(x + 16, y + fs * 1.65, (w - 32) * Math.min(1, p), 6);
    };
    const car = (open, X, Y, m, lift) => {
      const a = A3();
      if (!a) return;
      const o1 = JSON.parse(akMod());
      if (open) o1.o = 1;
      const o = a.vehicle(vt, vcol, true, 4, JSON.stringify(o1), true) || L.car;
      cx.fillStyle = "rgba(0,0,0,.32)";
      cx.beginPath();
      cx.ellipse(X - m * 0.5, Y - m * 0.06, m * 1.9, m * 0.16, 0, 0, 6.3);
      cx.fill();
      if (!o) return;
      L.car = o;
      cx.__k = cv.width / W;
      a.put(cx, o, X, Y - (lift || 0), m * 1.72);
      akFlags(cx, o, X, Y - (lift || 0), m * 1.72, 0.3, tt);
    };
    let hit0 = 0;
    const scene = () => {
      const t = fy.t,
        p = t / fy.dur,
        F = fy.F,
        a = A3(),
        m = Math.min(H * 0.28, W / 8),
        Y = H * 0.88,
        X = W * 0.5;
      if (a) a.frame(4, NF > 0.5);
      bg();
      if (F.rep) {
        const ty = F.rep === "t",
          wk = p < 0.9;
        if (!ty) car(true, X, Y, m, wk ? Math.abs(Math.sin(t * 8)) : 0);
        else car(false, X, Y, m, Math.min(1, t * 1.4) * m * 0.1 * (p > 0.85 ? (1 - p) / 0.15 : 1));
        const q = Math.floor(t * 5) % 4,
          mx = ty ? X + m * 0.35 : X + m * 1.35;
        man("r", me(ty ? { y: -2.2, b: 0.85, cr: 1, r: 0.9 + [0, 0.2, 0.35, 0.2][q], l: 0.9 } : { y: -1.15, b: 0.6, r: 1.1 + [0, 0.18, 0.32, 0.18][q], l: 1.2, re: 0.5, le: 0.5 }), mx, Y + m * 0.1, m);
        if (Math.floor(t * 2.4) !== hit0) {
          hit0 = Math.floor(t * 2.4);
          if (wk) S("impact", 0.25, 1.8 + Math.random() * 0.8);
        }
        if (wk && Math.sin(t * 11) > 0.5) {
          cx.fillStyle = "#ffd36a";
          for (let i = 0; i < 7; i++) cx.fillRect(X + m * (ty ? 0 : 0.75) + (Math.random() - 0.5) * m * 0.6, Y - m * (ty ? 0.3 : 1.05) - Math.random() * m * 0.4, 2.5, 2.5);
        }
        cap(Lz("Tamir ediliyor, ", "Repairing, ") + Math.max(1, Math.ceil(fy.dur - t)) + Lz(" sn", " s"), p);
      } else if (F.clean) {
        car(false, X, Y, m, 0);
        const w1 = Math.sin(t * 1.3) * 0.5 + 0.5,
          mx = X - m * (2.1 - w1 * 2.9);
        man("c", me({ y: 2.6, r: 1.7 + Math.round(Math.sin(t * 9) * 2) * 0.14, re: 0.4, l: 0.2, b: 0.12, bl: 1, hp: 0.25, w: Math.abs(Math.cos(t * 1.3)) > 0.35 ? q8(t, 6) : 0 }), mx, Y + m * 0.1, m);
        for (let k = 0; k < 16; k++) {
          const q = (t * 0.6 + k * 0.13) % 1,
            r = m * (0.05 + 0.06 * hs(k + 4)) * (1 - q * 0.4);
          cx.fillStyle = "rgba(255,255,255," + (0.85 - q * 0.8) + ")";
          cx.beginPath();
          cx.arc(mx + m * 0.25 + (hs(k) - 0.5) * m * 0.9, Y - m * (0.5 + hs(k + 9) * 0.7) - q * m * 0.4, r, 0, 6.3);
          cx.fill();
        }
        cap(Lz("Araba yıkanıyor, ", "Washing the car, ") + Math.max(1, Math.ceil(fy.dur - t)) + Lz(" sn", " s"), p);
      } else if (F.st) {
        /* benzinlik: koşarak tuvalete, kapı kapanır, rahatlamış çıkış */
        const T1 = 2.6,
          T2a = 3.3,
          T3 = 7.6,
          dX = X + m * 2.1,
          s0 = X - m * 0.9,
          nt = NF > 0.5,
          P2 = (k, o, x, y, s) => {
            const q = (a && a.prop(k, 0, 0, o)) || L["P" + k];
            if (q) a.put(cx, (L["P" + k] = q), x, y, s);
          };
        /* saçak ve direkler */
        cx.fillStyle = nt ? "#55504a" : "#d9d2c2";
        cx.fillRect(0, H * 0.735, W, H * 0.03);
        cx.fillStyle = "#8d9296";
        cx.fillRect(X - m * 3.0, H * 0.2, m * 0.13, Y - m * 0.3 - H * 0.2);
        cx.fillRect(X - m * 0.05, H * 0.2, m * 0.13, Y - m * 0.3 - H * 0.2);
        cx.fillStyle = "#f3e4c3";
        cx.fillRect(-9, H * 0.135, X + m * 0.45, H * 0.09);
        cx.fillStyle = "#d9531e";
        cx.fillRect(-9, H * 0.185, X + m * 0.45, H * 0.016);
        cx.fillStyle = "#2f7f7a";
        cx.fillRect(-9, H * 0.201, X + m * 0.45, H * 0.024);
        P2("pump", {}, X - m * 0.35, Y - m * 0.32, m);
        const slam = t > T1 ? Math.max(0, 1 - (t - T1) / 0.35) : 1,
          od = t < T1 - 0.55 ? 0 : t < T1 ? Math.min(1, (t - T1 + 0.55) / 0.3) : t < T3 ? slam : Math.min(1, (t - T3) / 0.4),
          sk = t > T1 + 0.3 && t < T1 + 0.6 ? Math.sin(t * 70) * m * 0.015 : 0,
          inn = t > T1 && t < T3 + 0.3;
        P2("wcs", { o: Math.round(od * 8), d: inn ? 1 : 0 }, dX + sk, Y - m * 0.22, m * 0.94);
        car(false, X - m * 1.75, Y + m * 0.02, m * 0.95, 0);
        const ev1 = (k, at, f) => {
          if (t >= at && !(F["e" + k] || 0)) {
            F["e" + k] = 1;
            f();
          }
        };
        if (t < T1) {
          /* koşu: hızlı bacaklar, eller önde, zıplayan gövde */
          const q = t / T1,
            e = q * q * 0.35 + q * 0.65,
            mx = s0 + (dX - s0) * e,
            up = Math.abs(Math.sin(t * 9)) * m * 0.07;
          cx.fillStyle = "rgba(0,0,0,.3)";
          cx.beginPath();
          cx.ellipse(mx, Y - m * 0.02, m * 0.34, m * 0.06, 0, 0, 6.3);
          cx.fill();
          const bs = Math.sin(t * 18);
          man("g", me({ y: 1.25, rn: 1, w: q8(t, 18), l: 0.55 + Math.round(bs * 3) * 0.06, r: 0.55 - Math.round(bs * 3) * 0.06, le: 0.75, re: 0.75, b: 0.3, bl: 1, hp: -0.3 }), mx, Y - m * 0.04 - up, m);
          for (let i = 0; i < 5; i++) {
            const z = (t * 2.2 + i * 0.2) % 1;
            cx.fillStyle = "rgba(120,190,235," + (0.95 - z) + ")";
            cx.beginPath();
            cx.ellipse(mx - m * (0.12 + z * 0.55), Y - m * (1.72 + Math.sin(z * 3) * 0.22 - i * 0.02) - up, m * 0.026, m * 0.04, 0.8, 0, 6.3);
            cx.fill();
            cx.fillStyle = "rgba(200,185,160," + 0.5 * (1 - z) + ")";
            cx.beginPath();
            cx.arc(mx - m * (0.25 + z * 0.7), Y - m * (0.05 + z * 0.12), m * (0.04 + z * 0.08), 0, 6.3);
            cx.fill();
          }
          if (Math.floor(t * 5.6) !== hit0) {
            hit0 = Math.floor(t * 5.6);
            S("gravel", 0.4, 1.35);
          }
        } else if (t > T3 + 0.35) {
          const q = (t - T3 - 0.35) / (fy.dur - T3 - 0.35);
          man("g", me({ y: q < 0.25 ? 0 : -1.05, w: q < 0.25 ? 0 : q8(t, 6), l: q < 0.25 ? 2.5 : 0.25, r: q < 0.25 ? 2.5 : -0.25, le: q < 0.25 ? 0.5 : 0.3, re: q < 0.25 ? 0.5 : 0.3, hp: q < 0.25 ? -0.25 : 0 }), dX - m * Math.max(0, q - 0.25) * 2.6, Y - m * 0.03, m);
        }
        ev1(1, T1 - 0.5, () => S("door", 0.5, 1.2));
        ev1(2, T1 + 0.3, () => S("door", 0.95, 0.9));
        ev1(3, T2a + 0.3, () => S("tea", 0.35, 0.9));
        ev1(4, T3 - 1.9, () => S("flush", 0.7, 1));
        ev1(5, T3, () => S("door", 0.5, 1.1));
        const sy = t < T1 ? Lz("Yetiş, yetiş!", "Hurry, hurry!") : t > T2a && t < T3 - 1.9 ? Lz("Ohh be...", "Phew...") : t > T3 + 0.35 && t < T3 + 1.6 ? Lz("Dünya varmış!", "What a relief!") : "";
        if (sy) {
          const fs = m * 0.2,
            bx = t < T1 ? s0 + (dX - s0) * ((t / T1) ** 2 * 0.35 + (t / T1) * 0.65) : dX,
            by = Y - m * (t > T2a && t < T3 ? 1.55 : 2.2);
          cx.font = "700 " + fs + "px AK,system-ui,sans-serif";
          cx.textAlign = "center";
          cx.textBaseline = "middle";
          const w = cx.measureText(sy).width + fs * 1.2;
          cx.fillStyle = "#fffaf0";
          cx.strokeStyle = "#3a2416";
          cx.lineWidth = 2.5;
          cx.beginPath();
          cx.roundRect(bx - w / 2, by - fs * 0.85, w, fs * 1.7, fs * 0.6);
          cx.fill();
          cx.stroke();
          cx.fillStyle = "#3a2416";
          cx.fillText(sy, bx, by + 1);
        }
        cap(Lz("Tuvalet molası, ", "Toilet break, ") + Math.max(1, Math.ceil(fy.dur - t)) + Lz(" sn", " s"), p);
      } else {
        /* yol kenarında çalının yanında, sansürlü */
        car(false, X - m * 1.35, Y, m, 0);
        const f = ZCH.g === "f",
          bx = X + m * 2.1,
          go = 1.5,
          out = fy.dur - 1.5,
          bush = (k, dx, dy, s) => {
            const q = (a && a.prop("bush", k, 0)) || L["bw" + k];
            if (q) a.put(cx, (L["bw" + k] = q), bx + m * dx, Y - m * dy, m * s);
          };
        bush(1, 0.75, 0.12, 1.7);
        bush(0, -0.55, 0.16, 1.3);
        if (t < go) man("g", me({ y: 1.4, w: q8(t, 11), l: 0.45, r: -0.45, b: 0.14 }), X + m * (0.2 + (t / go) * 1.9), Y - m * 0.02, m);
        else if (t > out) man("g", me({ y: -1.4, w: q8(t, 7), l: 0.25, r: -0.25 }), bx - m * ((t - out) / 1.5) * 1.9, Y - m * 0.02, m);
        else {
          const lk = [0, 0.7, 0.7, 0, -0.7, 0][Math.floor(t * 1.1) % 6],
            by = Math.sin(t * 2.2) * 0.02;
          if (f) man("g", me({ y: 0.35, sq: 1, l: 1.1, r: 1.1, le: 0.35, re: 0.35, hy: lk, bl: 1, hp: -0.25 }), bx, Y - m * 0.02, m);
          else man("g", me({ y: 2.55, l: 0.62, r: 0.62, le: 0.95, re: 0.95, b: -0.05, hy: lk, hp: lk ? 0 : 0.3 }), bx, Y - m * 0.02, m);
          /* mozaik sansür */
          const cw = m * (f ? 0.92 : 0.66),
            ch = m * (f ? 0.62 : 0.5),
            x0 = bx - cw / 2,
            y0 = Y - m * (f ? 0.66 : 1.2) + by * m,
            n = 9,
            r = Math.round((ch / cw) * n),
            C2 = [ZCH.skin, ZCH.shirt, "#2c3a52", "#6f9a4f", "#8a7a66", "#c9b48e"];
          for (let i = 0; i < n; i++)
            for (let k = 0; k < r; k++) {
              cx.fillStyle = C2[Math.floor(hs(i * 13 + k * 37 + Math.floor(t * 7) * 3) * C2.length)];
              cx.fillRect(x0 + (i * cw) / n, y0 + (k * ch) / r, cw / n + 1, ch / r + 1);
            }
          cx.fillStyle = "#17120f";
          cx.fillRect(x0, y0 + ch * 0.36, cw, ch * 0.3);
          cx.font = "700 " + ch * 0.23 + "px AK,system-ui,sans-serif";
          cx.textAlign = "center";
          cx.textBaseline = "middle";
          cx.fillStyle = "#fff";
          cx.fillText(Lz("SANSÜR", "CENSORED"), bx, y0 + ch * 0.52);
          if (Math.floor(t * 0.62) !== hit0) {
            hit0 = Math.floor(t * 0.62);
            S("tea", 0.45, 0.95);
          }
        }
        bush(2, f ? 0.95 : 0.6, -0.08, f ? 0.8 : 0.9);
        cap(Lz("Tuvalet molası, ", "Toilet break, ") + Math.max(1, Math.ceil(fy.dur - t)) + Lz(" sn", " s"), p);
      }
    };
    {
      const r0 = renderFerry;
      renderFerry = function () {
        if (fy && fy.F && (fy.F.rep || fy.F.clean || fy.F.wc) && A3()) return scene();
        r0();
      };
    }
    /* istasyonda her zaman WC var: ihtiyaç %25 olunca düğme çıkar */
    const atSt = () => mod(Math.floor(pos / SL), STN) >= ZS && px > 1.1,
      wcRun = () => {
        const s = atSt();
        if (fy || !play || speed > MS * 0.12) return;
        if (s && money >= 10) money -= 10;
        speed = 0;
        fy = { t: 0, dur: 10, F: { wc: true, st: s } };
      };
    wcb.onclick = $("#tg-wc").onclick = wcRun;
    setInterval(() => {
      try {
        const s = atSt(),
          ok = play && !fy && !G.dataset.s && !foot && bladder > (s ? 25 : 60) && speed < MS * 0.12;
        if (wcb.hidden === ok) wcb.hidden = !ok;
        stx(wcb, s ? Lz("Tuvalete koş (10 ₺)", "Run to the toilet (10 ₺)") : Lz("Yol kenarında mola", "Roadside break"));
      } catch (e) {}
    }, 120);
    setInterval(() => {
      try {
        G.classList.toggle("fyy", !!(fy && play));
      } catch (e) {}
    }, 100);

    /* ---------- telefonlar: en ucuz tuşludan başlanır ---------- */
    const PH = [
      { n: "Tıngır 110", p: 0, t: ["Tuşlu. Sadece kalan yol", "Keypad. Distance only"], c: "#3b4650", k: 1 },
      { n: "Bozkır Renkli", p: 1200, t: ["Tuşlu, renkli ekran. Viraj oku ve mesafe", "Keypad, colour screen. Turn arrows and distance"], c: "#8c2f23", k: 1 },
      { n: "Selvi S1", p: 4500, t: ["Dokunmatik. Harita ve viraj uyarısı", "Touchscreen. Map and bend warnings"], c: "#e9e4d6" },
      { n: "Yakamoz 5", p: 9500, t: ["Harita, yol çalışması, geçit, hız sınırı, gezi noktası", "Map, road works, crossings, speed limit, sights"], c: "#2c5a78" },
      { n: "Zirve Pro", p: 18000, t: ["Hepsi, ayrıca akaryakıt ve hurda araba", "Everything, plus fuel and wrecked cars"], c: "#1b1d20" },
    ];
    if (X2.ph == null) X2.ph = 0;
    if (!X2.phB) X2.phB = { 0: 1 };
    akPh = () => X2.ph | 0;
    const kmT = (k) => (k < 1 ? Math.max(10, Math.round(k * 100) * 10) + " m" : k.toFixed(k < 10 ? 1 : 0).replace(".", LANG === "en" ? "." : ",") + " km");
    const T2 = (x, t, X, Y, s, c, al, mw, f) => {
      x.font = "700 " + s + "px " + (f || "AK,system-ui,sans-serif");
      x.textAlign = al || "left";
      x.textBaseline = "middle";
      x.fillStyle = c;
      x.fillText(t, X, Y, mw);
    };
    /* tuşlu telefon gövdesi; ekran içeriği fonksiyonla gelir */
    const keypad = (x, X, Y, w, h, c, lcd, scr) => {
      const r = w * 0.2,
        g = x.createLinearGradient(X, 0, X + w, 0),
        n = parseInt(c.slice(1), 16),
        sh = (f) => "rgb(" + [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.min(255, Math.round(v * f))).join() + ")";
      g.addColorStop(0, sh(0.6));
      g.addColorStop(0.2, sh(1.35));
      g.addColorStop(0.8, sh(1));
      g.addColorStop(1, sh(0.5));
      x.fillStyle = "#101214";
      x.beginPath();
      x.roundRect(X + w * 0.68, Y - h * 0.1, w * 0.13, h * 0.16, w * 0.05);
      x.fill();
      x.fillStyle = g;
      x.beginPath();
      x.roundRect(X, Y, w, h, [r, r, r * 1.5, r * 1.5]);
      x.fill();
      x.fillStyle = "rgba(0,0,0,.45)";
      for (let i = 0; i < 5; i++) x.fillRect(X + w * (0.38 + i * 0.05), Y + h * 0.035, w * 0.025, h * 0.02);
      const sx = X + w * 0.1,
        sy = Y + h * 0.085,
        sw = w * 0.8,
        shh = h * 0.4;
      x.fillStyle = "#15181a";
      x.beginPath();
      x.roundRect(sx - w * 0.035, sy - h * 0.018, sw + w * 0.07, shh + h * 0.036, w * 0.06);
      x.fill();
      x.fillStyle = lcd;
      x.fillRect(sx, sy, sw, shh);
      x.save();
      x.beginPath();
      x.rect(sx, sy, sw, shh);
      x.clip();
      scr(sx, sy, sw, shh);
      x.restore();
      /* yön tuşu ve 12 tuş */
      x.fillStyle = "#cfd4d6";
      x.beginPath();
      x.ellipse(X + w / 2, Y + h * 0.565, w * 0.17, h * 0.035, 0, 0, 6.3);
      x.fill();
      x.fillStyle = "#2f8f4e";
      x.fillRect(X + w * 0.1, Y + h * 0.55, w * 0.16, h * 0.028);
      x.fillStyle = "#c22f27";
      x.fillRect(X + w * 0.74, Y + h * 0.55, w * 0.16, h * 0.028);
      const K1 = "123456789*0#";
      for (let i = 0; i < 12; i++) {
        const kx = X + w * (0.1 + (i % 3) * 0.28),
          ky = Y + h * (0.63 + Math.floor(i / 3) * 0.083);
        x.fillStyle = "#e9e5da";
        x.beginPath();
        x.roundRect(kx, ky, w * 0.24, h * 0.06, h * 0.022);
        x.fill();
        T2(x, K1[i], kx + w * 0.12, ky + h * 0.032, h * 0.045, "#23282b", "center");
      }
    };
    const arrow = (x, k, X, Y, s, c) => {
      x.save();
      x.translate(X, Y);
      if (k === "l") x.scale(-1, 1);
      x.strokeStyle = x.fillStyle = c;
      x.lineWidth = s * 0.2;
      x.beginPath();
      if (k === "l" || k === "r") {
        x.moveTo(-s * 0.3, s * 0.5);
        x.lineTo(-s * 0.3, -s * 0.1);
        x.lineTo(s * 0.15, -s * 0.1);
        x.stroke();
        x.beginPath();
        x.moveTo(s * 0.12, -s * 0.45);
        x.lineTo(s * 0.55, -s * 0.1);
        x.lineTo(s * 0.12, s * 0.25);
      } else {
        x.moveTo(0, s * 0.5);
        x.lineTo(0, -s * 0.1);
        x.stroke();
        x.beginPath();
        x.moveTo(-s * 0.36, -s * 0.05);
        x.lineTo(0, -s * 0.55);
        x.lineTo(s * 0.36, -s * 0.05);
      }
      x.fill();
      x.restore();
    };
    const MF = 'AK,"Roboto Condensed",system-ui,sans-serif';
    const lcd0 = (x, lv, dem) => (X, Y, w, h) => {
      const J = !dem && JN.cur && (JN.cur.z - pos) / SL < 900 ? JN.cur : null,
        to = dem ? "Aydın" : route.to,
        km = dem ? 297 : Math.max(0, Math.round((route.start + route.len - pos) / UPK)),
        i1 = lv ? "#ffffff" : "#1c2a14";
      if (!dem && akFlt("nav") && Math.sin(tt * 2.1) < 0.93) return T2(x, Lz("Sinyal yok", "No signal"), X + w / 2, Y + h / 2, h * 0.18, i1, "center", w * 0.94, lv ? 0 : MF);
      if (!lv) {
        for (let i = 0; i < 4; i++) x.fillRect.call(((x.fillStyle = i1), x), X + w * 0.04 + i * w * 0.045, Y + h * (0.15 - i * 0.03), w * 0.03, h * (0.03 + i * 0.03));
        x.fillStyle = i1;
        x.fillRect(X + w * 0.8, Y + h * 0.06, w * 0.15, h * 0.1);
      }
      if (J) {
        [["1", J.L], ["2", route.to], ["3", J.R]].forEach((q, i) => q[1] && T2(x, q[0] + " " + q[1], X + w * 0.05, Y + h * (0.32 + i * 0.25), h * 0.17, i1, "left", w * 0.9, lv ? 0 : MF));
        return;
      }
      if (!lv) {
        T2(x, to.toLocaleUpperCase("tr-TR"), X + w / 2, Y + h * 0.4, h * 0.2, i1, "center", w * 0.92, MF);
        T2(x, km + " km", X + w / 2, Y + h * 0.7, h * 0.27, i1, "center", w * 0.92, MF);
        return;
      }
      const n = dem ? ["r", 0.6] : window.__navn()[0];
      const g = x.createLinearGradient(0, Y, 0, Y + h);
      g.addColorStop(0, "#1c4f8a");
      g.addColorStop(1, "#0c2747");
      x.fillStyle = g;
      x.fillRect(X, Y, w, h);
      arrow(x, n[0], X + w * 0.24, Y + h * 0.36, h * 0.42, "#ffd23c");
      T2(x, kmT(n[1]), X + w * 0.45, Y + h * 0.36, h * 0.24, "#fff", "left", w * 0.52);
      T2(x, to, X + w * 0.05, Y + h * 0.8, h * 0.17, "#bfe0ff", "left", w * 0.52);
      T2(x, km + " km", X + w * 0.95, Y + h * 0.8, h * 0.17, "#fff", "right", w * 0.38);
    };
    akPhone = () => {
      const { nw, nh, sh, x, y } = phoneGeo(),
        lv = akPh(),
        w = nw * 0.86,
        X = x + nw * 0.07;
      NAVR = { x, y, nw, nh, sh, z: null, s: null };
      cx.fillStyle = "#1b1d20";
      cx.fillRect(x + nw * 0.44, y + nh * 0.9, nw * 0.12, H * 0.13);
      cx.save();
      keypad(cx, X, y, w, nh, PH[lv].c, lv ? "#0c2747" : NF > 0.4 ? "#a9e36a" : "#8fa776", lcd0(cx, lv, 0));
      cx.restore();
      if (JN.cur && (JN.cur.z - pos) / SL < 900) {
        const J = JN.cur,
          sy = y + nh * 0.085,
          h = nh * 0.4;
        NAVR.z = [[X, sy + h * 0.18, w, h * 0.26, J.L ? "L" : ""], [X, sy + h * 0.44, w, h * 0.26, "S"], [X, sy + h * 0.7, w, h * 0.28, J.R ? "R" : ""], [X, y + nh * 0.55, w, nh * 0.1, "O"]];
      }
    };
    /* mağaza */
    const pic = (c, i) => {
      const x = c.getContext("2d"),
        w = c.width,
        h = c.height,
        P = PH[i];
      x.clearRect(0, 0, w, h);
      const ph = h * 0.86,
        pw = ph * (P.k ? 0.5 : 0.52),
        X = w / 2 - pw / 2,
        Y = h * 0.11;
      if (P.k) return keypad(x, X, Y, pw, ph, P.c, i ? "#0c2747" : "#8fa776", lcd0(x, i, 1));
      const g = x.createLinearGradient(X, 0, X + pw, 0);
      g.addColorStop(0, "#fff");
      g.addColorStop(0.1, P.c);
      g.addColorStop(0.9, P.c);
      g.addColorStop(1, "#555");
      x.fillStyle = g;
      x.beginPath();
      x.roundRect(X, Y, pw, ph, pw * 0.13);
      x.fill();
      const b = pw * (i === 4 ? 0.035 : i === 3 ? 0.05 : 0.07),
        t = i === 2 ? ph * 0.09 : b,
        sx = X + b,
        sy = Y + t,
        sw = pw - 2 * b,
        s2 = ph - 2 * t;
      x.save();
      x.beginPath();
      x.roundRect(sx, sy, sw, s2, i === 2 ? 3 : pw * 0.1);
      x.clip();
      x.fillStyle = "#e6ebe3";
      x.fillRect(sx, sy, sw, s2);
      x.strokeStyle = "#fff";
      x.lineWidth = pw * 0.17;
      const rd = () => {
        x.beginPath();
        x.moveTo(sx + sw * 0.5, sy + s2 * 0.84);
        x.quadraticCurveTo(sx + sw * 0.45, sy + s2 * 0.55, sx + sw * 0.7, sy + s2 * 0.24);
        x.stroke();
      };
      rd();
      x.strokeStyle = "#2f7bff";
      x.lineWidth = pw * 0.11;
      rd();
      if (i >= 3) for (const [u, v, q] of i === 4 ? [[0.48, 0.62, "#f08c00"], [0.55, 0.45, "#0b6b3a"], [0.63, 0.33, "#c98a10"]] : [[0.5, 0.55, "#f08c00"]]) {
        x.fillStyle = "#fff";
        x.beginPath();
        x.arc(sx + sw * u, sy + s2 * v, pw * 0.085, 0, 6.3);
        x.fill();
        x.fillStyle = q;
        x.beginPath();
        x.arc(sx + sw * u, sy + s2 * v, pw * 0.065, 0, 6.3);
        x.fill();
      }
      x.fillStyle = "#0b6b3a";
      x.fillRect(sx, sy, sw, s2 * 0.22);
      arrow(x, "r", sx + sw * 0.2, sy + s2 * 0.12, sw * 0.2, "#fff");
      T2(x, "600 m", sx + sw * 0.4, sy + s2 * 0.12, sw * 0.17, "#fff");
      x.fillStyle = "#fff";
      x.fillRect(sx, sy + s2 * 0.84, sw, s2 * 0.16);
      T2(x, "297 km", sx + sw / 2, sy + s2 * 0.92, sw * 0.15, "#23282c", "center");
      x.restore();
      if (i === 2) {
        x.strokeStyle = "#8b867a";
        x.lineWidth = 2;
        x.beginPath();
        x.arc(X + pw / 2, Y + ph * 0.955, pw * 0.055, 0, 6.3);
        x.stroke();
      }
    };
    akShop = (body) => {
      body.classList.remove("ak-gar");
      body.classList.add("ak-phs");
      PH.forEach((P, i) => {
        const d = document.createElement("div"),
          have = X2.phB[i];
        d.className = "ak-ph" + (akPh() === i ? " on" : "");
        d.innerHTML = '<canvas width=200 height=300></canvas><b>' + P.n + "</b><small>" + Lz(P.t[0], P.t[1]) + "</small><button" + (akPh() === i || (!have && money < P.p) ? " disabled" : "") + ">" + (akPh() === i ? Lz("Kullanımda", "In use") : have ? Lz("Kullan", "Use") : nf0(P.p) + " ₺") + "</button>";
        pic(d.firstChild, i);
        d.querySelector("button").onclick = (e) => {
          e.stopPropagation();
          if (!X2.phB[i]) {
            if (money < P.p) return;
            money -= P.p;
            X2.phB[i] = 1;
            S("cash", 0.6);
          }
          X2.ph = i;
          sx2();
          save();
          gpRender();
        };
        body.appendChild(d);
      });
    };
  }

  /* ===== v87: başta karakter seçimi, 3D önizleme ===== */
  {
    const Lz = (a, b) => (LANG === "en" ? b : a),
      R0 = [
        { g: "m", hs: "s", skin: "#e8bb92", hair: "#2e211a", shirt: "#2f6f8c", nm: ["Kaptan", "Captain"] },
        { g: "f", hs: "l", skin: "#eec39c", hair: "#4a2615", shirt: "#c23a2a", nm: ["Gezgin", "Traveller"] },
        { g: "m", hs: "b", skin: "#c98f63", hair: "#2a201a", shirt: "#e0a021", nm: ["Usta", "Mechanic"] },
        { g: "f", hs: "s", skin: "#a8734a", hair: "#1d1612", shirt: "#2e7d52", nm: ["Fotoğrafçı", "Photographer"] },
        { g: "m", hs: "l", skin: "#f0c8a0", hair: "#a86a2c", shirt: "#7a2f63", nm: ["Müzisyen", "Musician"] },
        { g: "f", hs: "l", skin: "#f3d2b0", hair: "#c79a3c", shirt: "#3a4f9a", nm: ["Öğretmen", "Teacher"] },
      ],
      op = (z, y, k) => ({ f: z.g === "f" ? 1 : 0, hs: z.hs, sk: z.skin, c: z.shirt, h: z.hair, y, l: 0.12 + (k || 0), r: 0.12, le: 0.3, re: 0.3 }),
      draw = (c, z, y, zoom, k) => {
        const a = A3();
        if (!a) return false;
        a.frame(3, false);
        const p = a.prop("man", 0, 0, op(z, y, k));
        if (!p) return false;
        const x = c.getContext("2d"),
          W1 = c.width,
          H1 = c.height,
          g = x.createLinearGradient(0, 0, 0, H1);
        g.addColorStop(0, "#f0a51f");
        g.addColorStop(1, "#d9531e");
        x.fillStyle = g;
        x.fillRect(0, 0, W1, H1);
        x.fillStyle = "rgba(255,240,205,.5)";
        x.beginPath();
        x.arc(W1 / 2, H1 * (zoom ? 0.5 : 0.36), W1 * 0.43, 0, 6.3);
        x.fill();
        if (!zoom) {
          x.fillStyle = "#3a2416";
          x.fillRect(0, H1 * 0.9, W1, H1);
          x.fillStyle = "rgba(0,0,0,.35)";
          x.beginPath();
          x.ellipse(W1 / 2, H1 * 0.94, W1 * 0.24, H1 * 0.018, 0, 0, 6.3);
          x.fill();
        }
        x.__k = 1;
        const m = zoom ? H1 * 1.75 : H1 * 0.485;
        a.put(x, p, W1 / 2, zoom ? H1 * 0.42 + m * 1.62 : H1 * 0.945, m);
        return true;
      };
    const c0 = chShow;
    chShow = function () {
      if (!A3()) return c0();
      if (document.querySelector(".zch")) return;
      c0();
      const d = document.querySelector(".zch");
      if (!d) return;
      d.classList.add("z3");
      d.querySelector("h3").textContent = Lz("Sürücünü seç", "Choose your driver");
      d.querySelector(".go").textContent = Lz("Başla", "Start");
      const old = d.querySelector("canvas"),
        cv1 = document.createElement("canvas"),
        rw = document.createElement("div");
      cv1.width = 300;
      cv1.height = 480;
      cv1.className = "big";
      old.style.display = "none";
      old.parentNode.insertBefore(cv1, old);
      rw.className = "pr";
      rw.innerHTML = R0.map((z, i) => '<button data-p="' + i + '"><canvas width=132 height=132></canvas><span>' + Lz(z.nm[0], z.nm[1]) + "</span></button>").join("");
      d.querySelector("h3").after(rw);
      const todo = [...rw.querySelectorAll("canvas")].map((c, i) => [c, R0[i]]);
      const set = (z) => {
        /* gerçek düğmelere basarak seçer, böylece eski seçim ekranı da eşitlenir */
        const q = (k, v) => {
          const b = [...d.querySelectorAll("[data-" + k + "]")].find((e) => e.dataset[k] === v);
          if (b) b.click();
        };
        q("g", z.g);
        q("h", z.hs);
        Object.assign(ZCH, { g: z.g, hs: z.hs, skin: z.skin, hair: z.hair, shirt: z.shirt });
        d.querySelectorAll("[data-s],[data-c],[data-t]").forEach((b) => b.classList.toggle("on", [ZCH.skin, ZCH.hair, ZCH.shirt].includes(b.dataset.s || b.dataset.c || b.dataset.t)));
      };
      rw.onclick = (e) => {
        const b = e.target.closest("[data-p]");
        if (!b) return;
        e.stopPropagation();
        rw.querySelectorAll("button").forEach((q) => q.classList.toggle("on", q === b));
        set(R0[+b.dataset.p]);
      };
      let yw = 0.35,
        dx = null;
      cv1.onpointerdown = (e) => {
        dx = e.clientX;
        try {
          cv1.setPointerCapture(e.pointerId);
        } catch (q) {}
      };
      cv1.onpointermove = (e) => {
        if (dx == null) return;
        yw += (e.clientX - dx) * 0.02;
        dx = e.clientX;
      };
      cv1.onpointerup = cv1.onpointercancel = () => (dx = null);
      const f = () => {
        if (!d.isConnected) return;
        draw(cv1, ZCH, Math.round(yw / 0.2) * 0.2, 0, 0);
        if (todo.length && draw(todo[0][0], todo[0][1], 0.25, 1)) todo.shift();
        setTimeout(f, 60);
      };
      f();
      if (!X2.char) rw.querySelector("button").click();
    };
  }

  /* garajdan sürücü değiştirme */
  setInterval(() => {
    try {
      const h = [...document.querySelectorAll("#tg-gp section *")].filter((e) => !e.children.length && /^\s*(Kişiselleştirme|Customize)/.test(e.textContent))[0];
      if (!h || document.querySelector(".ak-dr") || document.querySelector(".zch")) return;
      const b = document.createElement("button");
      b.className = "ak-dr";
      b.textContent = LANG === "en" ? "Change driver" : "Sürücüyü değiştir";
      b.onclick = (e) => {
        e.stopPropagation();
        chShow();
      };
      h.before(b);
    } catch (e) {}
  }, 300);

  /* ===== v88: görüntü düzeltmeleri: 3D yayalar, dalgalı bayrak, bulut, pano, tabela ===== */
  {
    const Lz = (a, b) => (LANG === "en" ? b : a),
      cvs1 = (w, h) => {
        const c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        return [c, c.getContext("2d")];
      };
    /* yayalar ve otostopçu */
    {
      const p0 = person,
        SK = ["#e8bb92", "#d9a273", "#f0c8a0", "#c98f63", "#a8734a"],
        CL = ["#b5382c", "#2f6f8c", "#3d7a4d", "#6b4a7c", "#d39a2a", "#4b5a63", "#e4dccb", "#8a5a3a"],
        PN = ["#2c3a52", "#3a3f45", "#5a4a38", "#22282e"],
        HR = ["#2e211a", "#1d1612", "#5a3520", "#8d8d8b", "#a86a2c"],
        HS = ["s", "s", "s", "b"],
        L = new Map();
      person = function (X, Y, w, g, sd, thumb) {
        const a = A3();
        if (!a || w < 14) return a ? undefined : p0(X, Y, w, g, sd, thumb);
        const n = Math.abs(Math.floor(sd)) % 14,
          h = (k) => hs(n * 17 + k),
          f = g === "f" ? 1 : 0,
          st = Math.floor(tt * 5 + n) % 6,
          wk = !thumb && n % 3 !== 0,
          o = { f, hs: f ? (h(1) < 0.7 ? "l" : "s") : HS[Math.floor(h(1) * 4)], sk: SK[Math.floor(h(2) * 5)], c: CL[Math.floor(h(3) * 8)], p: PN[Math.floor(h(4) * 4)], h: HR[Math.floor(h(5) * 5)], y: thumb ? -0.5 : wk ? (n % 2 ? 1.2 : -1.2) : [0.3, -0.6, 0.9][n % 3], l: 0.1, r: 0.1 };
        if (wk) {
          o.w = 0.01 + st * 1.047;
          o.l = st < 3 ? 0.3 : -0.3;
          o.r = -o.l;
        }
        if (thumb) {
          o.r = 0.25;
          o.ro = 1.15;
          o.re = 0.2;
        }
        const k = n + (thumb ? "t" : wk ? "w" + st : "s") + f,
          p = a.prop("man", 0, 0, o) || L.get(k);
        if (!p) return;
        L.set(k, p);
        cx.fillStyle = "rgba(0,0,0,.28)";
        cx.beginPath();
        cx.ellipse(X, Y, w * 0.045, w * 0.01, 0, 0, 6.3);
        cx.fill();
        cx.__k = cv.width / W;
        a.put(cx, p, X, Y, w * 0.108);
      };
    }
    /* bayrak direği: ölçülü ay yıldız, dalgalı kumaş */
    {
      const [fc, x] = cvs1(300, 200);
      x.fillStyle = "#e30a17";
      x.fillRect(0, 0, 300, 200);
      x.fillStyle = "#fff";
      x.beginPath();
      x.arc(100, 100, 50, 0, 6.3);
      x.fill();
      x.fillStyle = "#e30a17";
      x.beginPath();
      x.arc(112.5, 100, 40, 0, 6.3);
      x.fill();
      x.fillStyle = "#fff";
      x.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 ? 9.6 : 25,
          t = Math.PI + (i * Math.PI) / 5;
        x.lineTo(170 + Math.cos(t) * r, 100 + Math.sin(t) * r);
      }
      x.fill();
      flag = function (X, Y, w) {
        const g = cx.createLinearGradient(X - 0.012 * w, 0, X + 0.012 * w, 0);
        g.addColorStop(0, "#8d9499");
        g.addColorStop(0.4, "#f4f6f7");
        g.addColorStop(1, "#7a8186");
        cx.fillStyle = g;
        cx.fillRect(X - 0.011 * w, Y - 0.84 * w, 0.022 * w, 0.84 * w);
        cx.fillStyle = "#d9a520";
        cx.beginPath();
        cx.arc(X, Y - 0.845 * w, 0.017 * w, 0, 6.3);
        cx.fill();
        const fw = 0.29 * w,
          fh = 0.194 * w,
          n = Math.max(6, Math.min(48, Math.ceil(fw / 3))),
          K = cv.width / W;
        for (let i = 0; i < n; i++) {
          const u = i / n,
            x0 = Math.round((X + 0.011 * w + u * fw) * K) / K,
            x1 = Math.round((X + 0.011 * w + ((i + 1) / n) * fw) * K) / K,
            ph = u * 7 - tt * 4.5 + X * 0.002,
            dy = Math.sin(ph) * fh * 0.09 * u + u * u * fh * 0.1;
          if (x1 <= x0) continue;
          cx.drawImage(fc, u * 300, 0, 300 / n, 200, x0, Y - 0.82 * w + dy, x1 - x0, fh);
          const sh = Math.cos(ph) * 0.24 * Math.min(1, u * 3);
          cx.fillStyle = sh > 0 ? "rgba(0,0,0," + sh + ")" : "rgba(255,255,255," + -sh * 0.6 + ")";
          cx.fillRect(x0, Y - 0.82 * w + dy, x1 - x0, fh);
        }
      };
    }
    /* bulutlar: yumuşak, gölgeli kümeler */
    {
      const CLD = [0, 1, 2, 3].map((v) => {
        const [c, x] = cvs1(384, 176),
          N = 34;
        for (let ps = 0; ps < 2; ps++)
          for (let i = 0; i < N; i++) {
            const u = hs(i * 3 + v * 91) * 2 - 1,
              r = (24 + hs(i * 5 + v * 31) * 34) * (1 - Math.abs(u) * 0.55),
              X = 192 + u * 135,
              Y = 118 - hs(i * 7 + v * 13) * 62 * (1 - u * u) - r * 0.2 + (ps ? -7 : 6),
              g = x.createRadialGradient(X, Y, 0, X, Y, r),
              q = ps ? "255,255,255" : "186,200,216";
            g.addColorStop(0, "rgba(" + q + ",.5)");
            g.addColorStop(0.55, "rgba(" + q + ",.26)");
            g.addColorStop(1, "rgba(" + q + ",0)");
            x.fillStyle = g;
            x.fillRect(X - r, Y - r, r * 2, r * 2);
          }
        return c;
      });
      skyFx = function (nf) {
        if (nf > 0.4) {
          for (let k = 0; k < 90; k++) {
            const s = 0.8 + hs(k + 9) * 1.1;
            cx.fillStyle = "rgba(255,255,255," + Math.min(1, (nf - 0.4) * 2) * (0.45 + 0.55 * Math.abs(Math.sin(tt * (0.5 + hs(k)) + k))) + ")";
            cx.fillRect(mod(hs(k + 1) * W + skyOff * 30, W), hs(k + 2) * H * 0.42, s, s);
          }
        }
        const sx = W * 0.62,
          sy = H * 0.17 + nf * H * 0.12,
          r = H * 0.042,
          dy = nf < 0.55,
          ov = 1 - Math.min(1, rn * 1.6 + sn * 0.9 + fg * 1.2) * 0.9;
        cx.globalAlpha = ov;
        let g = cx.createRadialGradient(sx, sy, r * 0.5, sx, sy, r * (dy ? 6 : 3.4));
        g.addColorStop(0, dy ? "rgba(255,240,190,.6)" : "rgba(210,222,255,.28)");
        g.addColorStop(1, "rgba(255,235,180,0)");
        cx.fillStyle = g;
        cx.fillRect(sx - r * 6, sy - r * 6, r * 12, r * 12);
        cx.fillStyle = dy ? "#fff6d2" : "#e9edf7";
        cx.beginPath();
        cx.arc(sx, sy, r, 0, 6.3);
        cx.fill();
        if (!dy) {
          cx.fillStyle = "rgba(160,170,195,.5)";
          for (const [a, b, c] of [[-0.3, -0.2, 0.22], [0.25, 0.25, 0.28], [0.3, -0.4, 0.14]]) {
            cx.beginPath();
            cx.arc(sx + a * r, sy + b * r, c * r, 0, 6.3);
            cx.fill();
          }
        }
        cx.globalAlpha = 0.95 - nf * 0.74;
        for (let k = 0; k < (ov < 0.6 ? 11 : 7); k++) {
          const q = H * (0.3 + hs(k + 60) * 0.34),
            x = mod(hs(k + 40) * W * 1.7 + skyOff * 25 + tt * (2 + hs(k) * 3), W * 1.7) - W * 0.35,
            y = H * (0.01 + hs(k + 50) * 0.2);
          cx.drawImage(CLD[k % 4], x, y, q * 2.2, q);
        }
        cx.globalAlpha = 1;
      };
    }
    /* yol kenarı reklam panoları: retro, okunur */
    {
      const AD = [
          ["Bozkır Lokantası", "Roadside Diner", "Kuru fasulye, pilav, turşu", "Beans, rice, pickles", "#b5382c", "#f3e4c3"],
          ["Usta Lastik", "Usta Tyres", "7 gün 24 saat yol yardımı", "Road help day and night", "#1f5f8a", "#f3e4c3"],
          ["Çınaraltı Çay Bahçesi", "Plane Tree Tea Garden", "Mola ver, demli çay iç", "Take a break, have a tea", "#2f6b45", "#f3e4c3"],
          ["Hisar Otel", "Hisar Hotel", "Sıcak su, temiz oda", "Hot water, clean rooms", "#d39a2a", "#3a2416"],
          ["Yıldız Kaset", "Yıldız Tapes", "Yolun türküsü burada", "Songs for the road", "#5a2f63", "#f3e4c3"],
          ["Emniyet kemerini tak", "Fasten your seat belt", "Evde seni bekleyen var", "Someone is waiting at home", "#2a2a2c", "#ffc20e"],
        ],
        C1 = {},
        board = (k) => {
          const q = k + LANG;
          if (C1[q]) return C1[q];
          const [c, x] = cvs1(512, 256),
            [a, b, d, e, bg, fg] = AD[k];
          x.fillStyle = bg;
          x.fillRect(0, 0, 512, 256);
          x.globalAlpha = 0.16;
          x.fillStyle = fg;
          for (let i = 0; i < 18; i += 2) {
            x.beginPath();
            x.moveTo(256, 300);
            x.arc(256, 300, 460, Math.PI + (i * Math.PI) / 18, Math.PI + ((i + 1) * Math.PI) / 18);
            x.fill();
          }
          x.globalAlpha = 1;
          x.strokeStyle = fg;
          x.lineWidth = 6;
          x.strokeRect(14, 14, 484, 228);
          x.fillStyle = fg;
          x.textAlign = "center";
          x.textBaseline = "middle";
          x.font = '700 62px OS,"Oleo Script",AK,Georgia,serif';
          const t = Lz(a, b),
            w = x.measureText(t).width;
          if (w > 440) x.font = "700 " + Math.floor((62 * 440) / w) + 'px OS,"Oleo Script",AK,Georgia,serif';
          x.fillText(t, 256, 104);
          x.font = "700 34px AK,system-ui,sans-serif";
          x.fillText(Lz(d, e), 256, 182, 440);
          return document.fonts && !document.fonts.check('700 62px OS') ? c : (C1[q] = c);
        };
      akBoard = (i, a, Yg, w) => {
        const k = Math.floor(i / 210),
          sd = k % 2 ? -1 : 1,
          X = a.sx + sd * 2.5 * w,
          bw = w * 0.95,
          bh = bw / 2,
          top = Yg - w * 1.02;
        cx.fillStyle = "#4a4f53";
        for (const s of [-1, 1]) cx.fillRect(X + s * w * 0.32 - w * 0.018, top + bh, w * 0.036, w * 1.02 - bh);
        cx.fillStyle = "#6d757a";
        cx.fillRect(X - bw / 2 - w * 0.016, top - w * 0.016, bw + w * 0.032, bh + w * 0.032);
        cx.drawImage(board(Math.floor(hs(k + 31) * AD.length)), X - bw / 2, top, bw, bh);
        if (NF > 0.2) {
          cx.fillStyle = "rgba(10,14,30," + NF * 0.5 + ")";
          cx.fillRect(X - bw / 2 - w * 0.016, top - w * 0.016, bw + w * 0.032, bh + w * 0.032);
        }
      };
    }
    /* bacadan yükselen duman: konumdan türeyen parçacıklar */
    akSmoke = (i, X, Y, m) => {
      const sp = akPuff("206,206,210"),
        wd = Math.sin(tt * 0.3) * 0.4 + 0.7;
      cx.save();
      for (let k = 0; k < 7; k++) {
        const q = (tt * 0.16 + k / 7 + hs(i)) % 1,
          r = m * (0.25 + q * 1.1);
        cx.globalAlpha = Math.sin(q * 3.14) * 0.5 * (1 - NF * 0.5);
        cx.drawImage(sp, X + m * (1.1 + q * q * 2.6 * wd + Math.sin(tt + k * 2) * 0.12) - r, Y - m * (5.3 + q * 3) - r, r * 2, r * 2);
      }
      cx.restore();
    };
    /* kısa kenar dikmesi: beyaz, siyah bantlı, reflektörlü */
    post = function (X, Y, w) {
      if (w < 15) return;
      const q = 0.0085 * w,
        h = 0.105 * w,
        r = X > W / 2;
      cx.fillStyle = "#e9e9e4";
      cx.fillRect(X - q, Y - h, q * 2, h);
      cx.fillStyle = "rgba(0,0,0,.16)";
      cx.fillRect(X + q * 0.35, Y - h, q * 0.65, h);
      cx.fillStyle = "#1c1d1f";
      cx.fillRect(X - q, Y - h * 0.88, q * 2, h * 0.3);
      cx.fillStyle = r ? "#ff5a2a" : "#f4f4ee";
      cx.fillRect(X - q * 0.5, Y - h * 0.82, q, h * 0.18);
    };
    /* HGS köprüsü ve radar direği */
    gantry = function (X, Y, w) {
      const st = (x, y, a, b) => {
        const g = a < b ? cx.createLinearGradient(x, 0, x + a, 0) : cx.createLinearGradient(0, y, 0, y + b);
        g.addColorStop(0, "#6c7479");
        g.addColorStop(0.35, "#c9cfd2");
        g.addColorStop(1, "#59616a");
        cx.fillStyle = g;
        cx.fillRect(x, y, a, b);
      };
      for (const s of [-1, 1]) st(X + s * 1.2 * w - 0.022 * w, Y - 0.72 * w, 0.044 * w, 0.72 * w);
      st(X - 1.22 * w, Y - 0.72 * w, 2.44 * w, 0.035 * w);
      st(X - 1.22 * w, Y - 0.62 * w, 2.44 * w, 0.022 * w);
      for (const u of [-0.75, -0.25, 0.25, 0.75]) {
        cx.fillStyle = "#2b3034";
        cx.fillRect(X + u * w - 0.03 * w, Y - 0.6 * w, 0.06 * w, 0.045 * w);
      }
      cx.fillStyle = "#fff";
      cx.beginPath();
      cx.roundRect(X - 0.26 * w, Y - 0.84 * w, 0.52 * w, 0.17 * w, 0.02 * w);
      cx.fill();
      cx.fillStyle = "#0b4ea2";
      cx.beginPath();
      cx.roundRect(X - 0.25 * w, Y - 0.83 * w, 0.5 * w, 0.15 * w, 0.015 * w);
      cx.fill();
      cx.fillStyle = "#fff";
      cx.font = "700 " + Math.max(5, w * 0.105) + "px AK,system-ui,sans-serif";
      cx.textAlign = "center";
      cx.textBaseline = "middle";
      cx.fillText("HGS", X, Y - 0.75 * w);
    };
    radar = function (X, Y, w) {
      cx.fillStyle = "#8b9297";
      cx.fillRect(X - 0.012 * w, Y - 0.58 * w, 0.024 * w, 0.58 * w);
      cx.fillStyle = "#d9d5c8";
      cx.beginPath();
      cx.roundRect(X - 0.075 * w, Y - 0.75 * w, 0.15 * w, 0.18 * w, 0.015 * w);
      cx.fill();
      cx.fillStyle = "#1c2125";
      cx.beginPath();
      cx.arc(X, Y - 0.69 * w, 0.034 * w, 0, 6.3);
      cx.fill();
      cx.fillStyle = "#4b88a8";
      cx.beginPath();
      cx.arc(X - 0.008 * w, Y - 0.698 * w, 0.012 * w, 0, 6.3);
      cx.fill();
      cx.fillStyle = "#1c2125";
      cx.fillRect(X - 0.05 * w, Y - 0.625 * w, 0.1 * w, 0.03 * w);
    };
  }

  /* ===== v89: gerçekçi dönüş: yönelme, savrulma, gövde yatması, sürüş sırasında bakış ===== */
  {
    const LAT = 6.5; /* yol yarı genişliği, metre */
    let hd = 0,
      hv = 0,
      yv = 0,
      sq = 0,
      p1 = 0,
      s1 = 0;
    /* direksiyon -> burun açısı -> yanal hız. Burun önce döner, araba arkasından gelir. */
    akTurn = (dt, sp) => {
      const v = Math.max(0, sp) * 33.3,
        cls = VT[vt].cls,
        gr = ZQ.grip == null ? 1 : ZQ.grip,
        off = px < -1.06 || px > 1.06,
        mu = (off ? 4.2 : 8.2) * gr * (vt === "canavar" ? 1.12 : vt === "emektar" ? 0.92 : 1),
        /* yavaşken teker açısı, hızlıyken tutunma sınırlar */
        mx = v < 0.3 ? 0 : Math.min(0.5, (1.9 + v * 0.085 + (cls === 1 ? -0.6 : 0)) / Math.max(v, 3.2)) * (0.55 + 0.45 * gr),
        tg = st * mx * (rev ? -1 : 1),
        /* yay-sönüm: ağır araba geç cevap verir, bırakınca hafif salınıp düzelir */
        w0 = (cls === 1 ? 3.4 : vt === "canavar" ? 7.4 : vt === "tosba" ? 6.4 : 5.6) * (0.7 + 0.3 * gr) * (0.55 + 0.45 * Math.min(1, v / 9)),
        z = 0.74;
      let ac = w0 * w0 * (tg - hd) - 2 * z * w0 * hv;
      const lim1 = mu / Math.max(4, v);
      ac = Math.max(-lim1 * 5, Math.min(lim1 * 5, ac));
      hv += ac * dt;
      hd += hv * dt;
      if (v < 0.3) {
        hd *= Math.max(0, 1 - dt * 6);
        hv = 0;
      }
      /* viraj: tutunma aşılınca araba dışarı kayar, hız kaybeder, lastik bağırır */
      const c = curve(Math.floor(pos / SL)),
        lat = c * sp * sp * 3.3 + (hv * v) / 1.6,
        ex = Math.max(0, Math.abs(c * sp * sp * 3.3) - mu * 0.86);
      if (ex > 0) {
        px -= Math.sign(c) * Math.min(0.34, ex * 0.075) * dt;
        speed = Math.max(0, speed - speed * Math.min(0.2, ex * 0.035) * dt);
      }
      AKT1.lat += (lat - AKT1.lat) * Math.min(1, dt * 7);
      AKT1.slip = Math.max(ex * 0.3, Math.max(0, Math.abs(AKT1.lat) - mu * 0.82) * 0.22, ZQ.hb && v > 5 ? 1 : 0);
      sq -= dt;
      if (AKT1.slip > 0.35 && v > 9 && sq <= 0 && rn < 0.5 && sn < 0.3) {
        sq = 0.75;
        if (window.__sfx) window.__sfx.sfx("skid", Math.min(0.42, 0.12 + AKT1.slip * 0.2), 0.86 + Math.min(0.25, v / 160));
      }
      return (Math.sin(hd) * v) / LAT;
    };
    {
      const u0 = update;
      update = function (dt) {
        u0(dt);
        if (dt <= 0) return;
        const A = AKT1,
          sp = Math.min(1.3, speed / MS),
          v = sp * 33.3;
        if (foot || fy) {
          A.yaw = A.roll = A.pitch = A.cam = hd = hv = 0;
          p1 = px;
          s1 = speed;
          return;
        }
        /* görünen burun açısı: gerçek yanal hareket + viraj + el freni savrulması */
        const lv = ((px - p1) / dt) * LAT,
          mv = v > 1.5 ? Math.atan2(Math.max(-9, Math.min(9, lv)), Math.max(v, 7)) : 0,
          c = curve(Math.floor(pos / SL) + 5),
          dr = ZQ.hb && v > 5 ? (Math.abs(st) > 0.1 ? Math.sign(st) : ZQ.hbD || 0) * 0.42 * Math.min(1, v / 18) : 0,
          sl = -Math.sign(c) * -1 * Math.min(0.1, A.slip * 0.05),
          ty = Math.max(-0.62, Math.min(0.62, hd * 0.75 + mv * 0.35 + c * 0.03 * Math.min(1, sp * 2.2) + dr + sl));
        const k = 34;
        yv += (k * (ty - A.yaw) - 2 * 0.8 * Math.sqrt(k) * yv) * dt;
        A.yaw += yv * dt;
        /* gövde: dönüşte dışa yatar, frende burnunu eğer, gazda kaldırır */
        const soft = (vt === "canavar" ? 0.55 : vt === "tosba" ? 0.9 : 1.15) * (VT[vt].cls === 1 ? 1.3 : 1),
          rt = Math.max(-0.1, Math.min(0.1, A.lat * 0.0085 * soft)),
          ax = (speed - s1) / dt / MS;
        A.rv += (62 * (rt - A.roll) - 2 * 0.38 * 7.9 * A.rv) * dt;
        A.roll += A.rv * dt;
        A.pitch += (Math.max(-0.03, Math.min(0.03, -ax * 0.055 * soft)) - A.pitch) * Math.min(1, dt * 6);
        A.cam += ((camMode === 1 ? 1 : 0.42) * (hd * 0.8 + dr * 0.35 + mv * 0.2) - A.cam) * Math.min(1, dt * (camMode === 1 ? 9 : 4.5));
        p1 = px;
        s1 = speed;
      };
    }
  }


  let last = 0;
  function loop(t) {
    requestAnimationFrame(loop);
    const dt = isPort() ? 0 : Math.min(0.05, (t - last) / 1000 || 0);
    last = t;
    tt += dt;
    if (nitro > 0) {
      nitro -= dt;
      if (play && !foot && !fy && fuel > 0) speed = Math.min(MS * vms(), speed + MS * 0.5 * dt);
    }
    if (spin) {
      spin.t += dt;
      if (play && !fy) px += spin.dir * dt * 0.3 * (1 - spin.t / spin.d);
      if (spin.t >= spin.d) spin = null;
    }
    if (parts.length) {
      for (const q of parts) {
        q.x += q.vx * dt;
        q.y += q.vy * dt;
        q.l -= dt * 0.9;
      }
      parts = parts.filter((q) => q.l > 0);
    }
    if (fy) {
      fy.t += dt;
      if (fy.t >= fy.dur) endFerry();
    } else if (play) update(dt);
    else {
      skyOff += dt * 0.05;
    }
    if (msg) msg.t -= dt;
    ui();
    radioTick();
    if (ra) ra.muted = muted;
    if (play && tt - lastSave > 5) {
      lastSave = tt;
      save();
    }
    if (play && tt - lastChk > 1) {
      lastChk = tt;
      chk();
    }
    {
      const wv = hs(Math.floor(pos / 500000) + 77);
      rwTick(dt);
      rn += (ZRW.rn - rn) * dt * 0.3;
      sn += (ZRW.sn - sn) * dt * 0.3;
      fg += (ZRW.fg - fg) * dt * 0.3;
    }
    const bl = Math.floor(tt * 2.5) % 2;
    if (bl !== blink) {
      blink = bl;
      if (bl && (sig || hazard) && play && !foot) tick();
    }
    if (sig && Math.abs(px - sigX) > 0.55) {
      sig = 0;
      sync();
    }
    const h2 = play && !foot ? (keys.ah && VT[vt].cls === 1 ? 2 : keys.hn || keys.ah ? 1 : 0) : 0;
    if (h2 !== hnS) {
      hnS = h2;
      horn(h2);
    }
    engine(dt);
    sirTick(dt);
    if (fy) renderFerry();
    else {
      const sc = G.dataset.s,
        dm = !play && (sc === "main" || sc === "set" || sc === "gar"),
        p0 = pos;
      if (dm) {
        md += dt * 5200;
        pos = p0 + md;
      }
      render();
      pos = p0;
    }
  }
  loadAll();
  hubInit();
  while (miss.length < 3) newMission();
  setLang(LANG);
  streamMode = !!X2.sm;
  G.classList.toggle("sm", streamMode);
  $("#tg-smc").checked = streamMode;
  $("#tg-smc").onchange = (e) => {
    streamMode = e.target.checked;
    X2.sm = +streamMode;
    sx2();
    G.classList.toggle("sm", streamMode);
  };
  $("#tg-tst1").onclick = () => liveEv({ type: "gift", user: "Deneme", value: 50 });
  $("#tg-tst2").onclick = () => liveEv({ type: "chat", user: "Misafir", text: "merhaba" });
  $("#tg-tst3").onclick = () => liveEv({ type: "like", user: "Misafir" });
  requestAnimationFrame(loop);
  addEventListener("pagehide", save);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) save();
  });
})();
