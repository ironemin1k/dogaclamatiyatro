import type {
  CardColorToken,
  EmotionCategory,
  EmotionItem,
  GameMode,
  GenreItem,
  SpeedSetting,
  TipItem,
} from '../types/game';

/**
 * Doğaçlama ve Janra Tekrarı için özenle seçilmiş,
 * her sahneyi anında komikleştirip dramatikleştiren 15 güçlü janra.
 */
export const GENRES: GenreItem[] = [
  {
    id: 'asiret',
    label: 'Aşiret Dizisi',
    icon: '🐎',
    hint: 'Ağır bakışlar, derin sessizlikler: "Bu konakta kararım kesindir!"',
  },
  {
    id: 'anime',
    label: 'Anime',
    icon: '⚡',
    hint: 'Aşırı şaşkınlık, epik yeminler, "Ne?! Bu imkansız!" tepkileri.',
  },
  {
    id: 'yesilcam',
    label: 'Yeşilçam',
    icon: '🎬',
    hint: 'Eski İstanbul melodramı: "Yapma! Bunu bana yapamazsın!"',
  },
  {
    id: 'polisiye',
    label: 'Polisiye Sorgu',
    icon: '🕵️',
    hint: 'Sorgu odası gerilimi: "Doğruyu söyle, o gece neredeydin?"',
  },
  {
    id: 'korku',
    label: 'Korku Filmi',
    icon: '👻',
    hint: 'Fısıldayarak, tedirgin: "Bir ses duydun mu? Arkamıza bakmayalım."',
  },
  {
    id: 'romkom',
    label: 'Romantik Komedi',
    icon: '💘',
    hint: 'Tatlı sakarlık, utangaç gülümsemeler, yanlış anlaşılmalar.',
  },
  {
    id: 'haber',
    label: 'Son Dakika Haber',
    icon: '📺',
    hint: 'Canlı yayın ciddiyeti: "Stüdyodan bildiriyoruz, gelişmeler sıcak!"',
  },
  {
    id: 'standup',
    label: 'Stand-Up',
    icon: '🎤',
    hint: 'Seyirciye göz kırpar gibi alaycı, gözlemci ve rahat ton.',
  },
  {
    id: 'spor',
    label: 'Maç Spikeri',
    icon: '⚽',
    hint: 'En küçük olayı 90. dakika derbi golü coşkusuyla anlat!',
  },
  {
    id: 'western',
    label: 'Western',
    icon: '🤠',
    hint: 'Kısık gözler, ağır kovboy yürüyüşü: "Bu kasaba ikimize de dar."',
  },
  {
    id: 'yarisma',
    label: 'Kavgalı Yarışma',
    icon: '🔥',
    hint: 'İtiraf odası enerjisi: "Ben buraya oyun oynamaya gelmedim!"',
  },
  {
    id: 'mahkeme',
    label: 'Mahkeme Salonu',
    icon: '⚖️',
    hint: 'Savcı-sanık gerilimi: "İtiraz ediyorum hakim bey, delil yetersiz!"',
  },
  {
    id: 'muzikal',
    label: 'Müzikal',
    icon: '🎵',
    hint: 'Cümleleri abartılı, ritmik ve hafif şarkı söyler gibi oyna!',
  },
  {
    id: 'burokrasi',
    label: 'Aşırı Resmi Bürokrasi',
    icon: '🥸',
    hint: 'Saçma bir olayı buz gibi resmi devlet diliyle çözmeye çalış.',
  },
  {
    id: 'casus',
    label: 'Fısıldayan Casuslar',
    icon: '🤫',
    hint: 'Kalabalıkta gizli görevdeymiş gibi etrafı kolaçan ederek konuş.',
  },
];

/**
 * Her sahneye girebilen, rol yapmaya ve doğaçlamaya
 * maksimum sinerji/komedi katan yüksek etkili Türkçe ifadeler.
 */
export const WORDS: string[] = [
  // Duygu & Dramatik Çıkışlar
  'gözlerime bakıp söyle', 'ben bunu hak etmedim', 'kalbim kırıldı', 'yemin ederim bilmiyordum',
  'ben sana güvenmiştim', 'beni hafife alma', 'maskeler düştü', 'son sözün bu mu',
  'bütün suç bende', 'bunu beklemiyordum', 'içimden bi ses diyo ki', 'ailem bunu duyarsa',
  'yüzün bembeyaz oldu', 'benim hatam değil', 'ne yani suç mu', 'daha neler duyacağız',

  // Gerilim & Sır & Twist
  'elimde kanıt var', 'şahitlerim var', 'bunu kimseye anlatma', 'aslında ben değilim',
  'ne saklıyorsun', 'itiraf et artık', 'geçmişten gelen bi mesele', 'sırrımı öğrenme',
  'işler ciddiye bindi', 'hemen buradan çıkalım', 'arkana bakma', 'plan değişti',
  'tek bi şartla', 'kimse duymasın', 'yanlış adamla uğraşıyosun', 'büyük oynuyorsun',
  'beni takip etmişsin', 'bi yanlış anlaşılma var', 'her şeyi biliyorum', 'söyleme sakın',

  // Günlük Komedi & Kurtarma
  'valla elim kaydı', 'ilk defa yapıyorum', 'normalde hiç böyle değilim', 'çaktırma gülme',
  'gülmemek için zor duruyorum', 'senin yüzünden oldu', 'ben dememiş miydim', 'yok artık daha neler',
  'bi çay içsek geçer', 'hesap bana kaldı', 'bi de üstüne bu çıktı', 'tam üstüne bastın',
  'şaka mı yapıyosun', 'harbi mi diyosun', 'ne alaka ya', 'kafam yandı',
  'dur bi saniye ne?', 'olay bitti', 'bana güven', 'ben hallederim',
  'bunu unutalım', 'hakkını helal et', 'bi dakka beni dinle', 'hiç sorma',
  'kıvırma şimdi', 'ağzımdan kaçtı', 'benim bildiğim o', 'sırf senin için',
  'son şansımız', 'el insaf ya', 'bunu haklı çıkaramazsın', 'kendi gözlerimle gördüm',

  // İkna, Pazarlık & Çatışma
  'açık konuşalım', 'ortak bi yol bulalım', 'sizi anlıyorum ama', 'kararım kesin',
  'bunu bana yapma', 'daha ne kadar beklicez', 'fiyatı biraz düşür', 'benimle dalga mı geçiyosun',
  'mantıklı bi açıklaması var', 'inan bana', 'kanıtla o zaman', 'yavaş ol biraz',
  'kimse bana emir veremez', 'sözünü geri al', 'bu iş burada bitmedi', 'benden ne istiyosun',
  'gerçeği söyle', 'hep aynı bahane', 'yeter artık', 'bi kere de dinle',

  // Absürt ama Mantıklı Sinerji Kartları
  'doktor böyle dedi', 'annem kızar', 'para yok bende', 'patron görmesin',
  'komşular duyacak', 'polis çağırma', 'kamera kayıtta', 'sıfırdan başlayalım',
  'bu bi rüya mı', 'bana söz vermiştin', 'tüm mahalle biliyo', 'yanlış kişiye söyledin',
  'bunu kaydettim', 'eski defterleri açma', 'çocuk değilim ben', 'beni tanımamışsın',
  'zamanım kalmadı', 'çok geç kaldık', 'bi şey daha var', 'asıl bomba şu',
  'sakın kapıyı açma', 'bavulu topla', 'bu gece uyku yok', 'kimseye güvenemiyorum',
  'ben kaçar', 'aklımda deli bi fikir var', 'bunu planlamamıştım', 'bi mucize lazım',
];

/**
 * Her biri rol yapmaya, çatışmaya ve komediye elverişli;
 * 1–4 kişilik oynanabilen seçkin senaryo havuzu.
 */
export const SCENARIOS: {
  role: string;
  text: string;
  soloText: string;
  roles: string[];
}[] = [
  {
    role: '🩺 Doktor & Hasta',
    text: 'Hasta internetten araştırıp "çok nadir bir hastalığım var" diye gelmiş. Doktor aslında sadece uykusuzluk olduğunu anlatmaya çalışıyor.',
    soloText: 'Doktora gidip internette okuduğun abartılı belirtileri anlatıyorsun ama aslında sadece uykusuzsun.',
    roles: ['Doktor', 'Evhamlı Hasta', 'Endişeli Yakını', 'Stajyer'],
  },
  {
    role: '💈 Berber Koltuğu',
    text: '"Sadece uçlarından al" dendi ama saç yarıya indi. Aynaya bakıp durumu tatlıya bağlamaya çalışıyorsunuz.',
    soloText: '"Sadece uçlarından al" dedin ama berber baya kısa kesti. Aynaya bakıp tatlı tatlı kurtar.',
    roles: ['Şaşkın Müşteri', 'Kendinden Emin Berber', 'Çırak', 'Sıradaki Müşteri'],
  },
  {
    role: '📱 Restoranda QR Krizi',
    text: 'Masadaki QR menü açılmıyor, internet çekmiyor ve herkes çok aç. Garsondan menü ve şifre isteniyor.',
    soloText: 'Restorandasın, QR açılmıyor ve internet çekmiyor. Garsonu çağırıp hem şifre iste hem sipariş ver.',
    roles: ['Aç Müşteri', 'Yoğun Garson', 'Sabırsız Arkadaş', 'Müdür'],
  },
  {
    role: '👋 İsmini Unuttuğun Tanıdık',
    text: 'Sokakta biri koşup sarıldı, "Naber görüşmeyeli!" dedi ama kim olduğu zerre hatırlanmıyor. Çaktırmadan öğreniliyor.',
    soloText: 'Sokakta biri sarıldı ama kim olduğunu hiç hatırlamıyorsun. Çaktırmadan kim olduğunu öğrenmeye çalış.',
    roles: ['Unutkan Kişi', 'Aşırı Samimi Tanıdık', 'Meraklı Arkadaş', 'Esnaf'],
  },
  {
    role: '📱 Yanlış Gruba Atılan SS',
    text: 'Arkadaşın dedikodusu ekran görüntüsü alınıp yanlışlıkla tam o grubun içine atıldı!',
    soloText: 'Arkadaşının mesajını SS alıp yanlışlıkla aynı gruba attın. Sesli mesajla kıvırmaya çalış!',
    roles: ['SS Atan', 'SS Sahibi', 'Olayı Kızıştıran', 'Sessiz Üye'],
  },
  {
    role: '🦷 Dişçi Koltuğu',
    text: 'Hasta iğneden korktuğu için sürekli sohbet açıp işlemi geciktirmeye çalışıyor.',
    soloText: 'Dişçi koltuğundasın, korkudan sürekli espri yapıp işlemi geciktirmeye çalışıyorsun.',
    roles: ['Tırsak Hasta', 'Sabırlı Dişçi', 'Asistan', 'Dışarıdaki Hasta'],
  },
  {
    role: '🎙️ Açık Kalan Mikrofon',
    text: 'Online toplantıda mikrofon açık kaldı ve "bu toplantı da hiç bitmedi" dendi. Herkes duydu!',
    soloText: 'Toplantıda mikrofonun açık kalmış, sıkıldığını herkes duydu. Soğukkanlılıkla toparla!',
    roles: ['Yakalanan Çalışan', 'Ciddi Müdür', 'Gülen Arkadaş', 'İK Uzmanı'],
  },
  {
    role: '🍕 Hesap Bölüşme Savaşı',
    text: 'Herkes "ben sadece salata yedim" diyor ama masaya bir sürü şey söylenmiş!',
    soloText: 'Masada herkes "ben az yedim" diyor ama hesap kabarık. Tatlı tatlı bölüştür.',
    roles: ['Hesap Uzmanı', 'Salatacı', 'Tatlı Söyleyen', 'Garson'],
  },
  {
    role: '🎁 Berbat Hediye',
    text: 'Çok sevilen biri hayatta görülen en garip hediyeyi aldı. Kırmadan aşırı beğenmiş gibi rol yapılıyor!',
    soloText: 'Sevdiğin biri sana aşırı garip bir hediye aldı. Kırmadan çok mutlu olmuş gibi teşekkür et.',
    roles: ['Hediye Alan', 'Gururlu Veren', 'Gülmemeye Çalışan', 'Fotoğrafçı'],
  },
  {
    role: '🔑 Anahtar İçeride Kaldı',
    text: 'Çöpü atmaya çıkıldı, kapı kapandı ve anahtar içeride kaldı. Karşı komşudan yardım isteniyor.',
    soloText: 'Çöp atmaya çıktın, kapı kapandı ve anahtar içeride. Komşunun kapısını çalıp telefon iste.',
    roles: ['Kapıda Kalan', 'Şaşkın Komşu', 'Çilingir', 'Meraklı Alt Kat'],
  },
  {
    role: '🛒 Yanlış Alışveriş Arabası',
    text: 'Markette 10 dakikadır başkasının arabasının sürüldüğü ve içine kendi eşyalarının atıldığı fark edildi!',
    soloText: 'Markette başkasının arabasını sürdüğünü fark ettin. Sahibine gülerek açıkla.',
    roles: ['Dalgın Müşteri', 'Araba Sahibi', 'Görevli', 'Eş / Arkadaş'],
  },
  {
    role: '📞 14 Cevapsız Arama',
    text: 'Telefon sessizde kalmış, anne 14 kere aramış. Geri dönüşte sakinleştirme operasyonu başlıyor.',
    soloText: 'Telefonun sessizde kalmış, annen 14 kere aramış. Geri arayıp "iyiyim" diye sakinleştir.',
    roles: ['Telaşlı Anne', 'Unutkan Evlat', 'Ara Bulucu Kardeş', 'Baba'],
  },
  {
    role: '✈️ Havaalanında Fazla Bagaj',
    text: 'Valiz 4 kilo fazla çıktı. Uçuşa 20 dakika var, kimse ekstra ücret ödemek istemiyor!',
    soloText: 'Valizin 4 kilo fazla çıktı ve uçağa yetişmen lazım. Görevliyi ikna et.',
    roles: ['Telaşlı Yolcu', 'Kuralcı Görevli', 'Yardım Eden Arkadaş', 'Sıradaki Yolcu'],
  },
  {
    role: '🎂 Yanlış Doğum Günü',
    text: 'Kafede bir masaya koşup "Sürpriz!" diye bağırıldı ama meğer arkadaşlar yan kattaymış!',
    soloText: 'Kafede yanlış masaya gidip "Sürpriz!" diye bağırdın. Ortamı alkışlarla kurtar.',
    roles: ['Sürprizci', 'Şaşkın Masa Sahibi', 'Mahcup Arkadaş', 'Pastacı Garson'],
  },
  {
    role: '🚗 Oto Tamirci Pazarlığı',
    text: 'Sadece yağ değişimi için girildi ama usta bir sürü gizemli parça saymaya başladı.',
    soloText: 'Sadece yağ değişimi için girdin, usta ekstra bir sürü masraf çıkardı. Pazarlık et.',
    roles: ['Araç Sahibi', 'Tecrübeli Usta', 'Çırak', 'Kasa Görevlisi'],
  },
  {
    role: '⏰ 45 Dakika Geç Kalan Arkadaş',
    text: 'Buluşmaya 45 dakika geç kaldı ve hâlâ "5 dakikaya ordayım" yazıyordu. Sonunda masaya oturdu!',
    soloText: 'Arkadaşın 45 dakika geç kaldı ve hâlâ yoldayım diyor. Arayıp tatlı tatlı sitem et.',
    roles: ['Geç Kalan', 'Aç Bekleyen', 'Gülüp Geçen', 'Garson'],
  },
  {
    role: '💊 Okunmayan Reçete',
    text: 'Doktorun el yazısı kesinlikle okunmuyor, eczacı ve hasta gizemi çözmeye çalışıyor.',
    soloText: 'Eczanedesin ama doktorun yazısı okunmuyor. Derdini tarif ederek doğru ilacı bul.',
    roles: ['Eczacı', 'Şaşkın Hasta', 'Çok Bilen Amca', 'Kalfa'],
  },
  {
    role: '🎤 Sokak Röportajı Baskını',
    text: 'Yürürken bir anda canlı yayın mikrofonu uzatıldı ve saçma bir soru soruldu!',
    soloText: 'Sokakta önüne canlı yayın mikrofonu uzatıldı. Akıcı ama komik bir cevap ver.',
    roles: ['Muhabir', 'Hazırlıksız Vatandaş', 'Arkadan El Sallayan', 'Kameraman'],
  },
  {
    role: '💳 Kart Okumayan Kasa',
    text: 'Kasada kart iki kez reddetti, arkada upuzun sıra var. Herkesin gözü kasada!',
    soloText: 'Kasada kartın iki kez reddetti ve arkada sıra var. Sakin kalıp durumu idare et.',
    roles: ['Mahcup Müşteri', 'Sabırlı Kasiyer', 'Sıradaki Sabırsız', 'Kurtarıcı Arkadaş'],
  },
  {
    role: '🏨 Duvara Bakan Otel Odası',
    text: 'Deniz manzaralı diye alınan oda duvarı görüyor. Resepsiyonda kibar ama kararlı değişim isteniyor.',
    soloText: 'Otelde deniz manzaralı oda aldın ama cam duvarı görüyor. Resepsiyondan oda değişimi iste.',
    roles: ['Yorgun Misafir', 'Kibar Resepsiyonist', 'Otel Müdürü', 'Yol Arkadaşı'],
  },
  {
    role: '🎬 Büyük Dizi Spoilerı',
    text: 'Arkadaşın yeni başladığı dizinin en büyük final sürprizi yanlışlıkla ağzından kaçtı!',
    soloText: 'Arkadaşının sevdiği dizinin finalini yanlışlıkla söyledin. Hasarı azaltmaya çalış.',
    roles: ['Spoiler Veren', 'Yıkılan Dizi Sever', 'Olayı Kurtaran', 'Diziyi Bilmeyen'],
  },
  {
    role: '📦 Yanlış Kargo Açılışı',
    text: 'Komşunun kargosu yanlışlıkla senin kapına gelmiş ve bantını açmışsın. Geri götürme anı!',
    soloText: 'Komşunun kargosunu yanlışlıkla açtın. Kapısına gidip mahcup olmadan özür dile.',
    roles: ['Kargoyu Açan', 'Şüpheci Komşu', 'Apartman Yöneticisi', 'Kurye'],
  },
  {
    role: '💼 Zam Konuşması',
    text: 'Son 6 aydır ekstra iş yükü alındı. Yöneticiyle oturup hakkı olan artış isteniyor.',
    soloText: 'Yöneticinle oturup kasmadan, somut örneklerle zam talep et.',
    roles: ['Çalışan', 'Bütçe Kısan Müdür', 'İK Temsilcisi', 'Ekip Lideri'],
  },
  {
    role: '📞 Abonelik İptali',
    text: 'Kullanılmayan üyelik iptal edilmek isteniyor ama temsilci sürekli indirim teklif edip bırakmıyor!',
    soloText: 'Üyeliğini iptal etmek istiyorsun ama temsilci sürekli kampanya sunuyor. Kararlı kal.',
    roles: ['Kararlı Müşteri', 'Israrcı Temsilci', 'Süpervizör', 'Tavsiye Veren Arkadaş'],
  },
  {
    role: '👓 Göz Muayenesi',
    text: '"Bu mu net, yoksa bu mu?" sorusu bitmiyor ve hasta iki görüntüyü de bulanık görüyor!',
    soloText: 'Göz muayenesindesin ama gösterilenlerin ikisi de bulanık. Doktora nazikçe anlat.',
    roles: ['Göz Doktoru', 'Kararsız Hasta', 'Gözlüksüz Gelen Eş', 'Optikçi'],
  },
  {
    role: '🍲 Sürpriz Aile Baskını',
    text: 'Aile "yarım saate oradayız" dedi ama evde sadece makarna ve yumurta var!',
    soloText: 'Ailen yarım saate geliyor ama evde sadece makarna var. Hem sakin kal hem sofrayı kotar.',
    roles: ['Ev Sahibi', 'Anne', 'Baba', 'Yardım Eden Arkadaş'],
  },
  {
    role: '🥐 Fırında Son Simit',
    text: 'Sabah fırında tek bir sıcak simit kalmış, aynı anda eller uzatıldı. Nezaket savaşı başlıyor!',
    soloText: 'Fırında tek bir simit kalmış ve başka biriyle aynı anda el uzattınız. Nazikçe pazarlık et.',
    roles: ['Aç Sabahçı', 'Diğer Müşteri', 'Fırıncı', 'Mahalle Teyzesi'],
  },
  {
    role: '🚗 Park Yeri Kavgası',
    text: 'Komşu arabayı tam çıkışı engelleyecek şekilde bırakmış. Kavgasız ama net bir konuşma gerek.',
    soloText: 'Komşun arabanın önünü kapatmış. Kavgasız ama net şekilde çekmesini rica et.',
    roles: ['Aceleci Sürücü', 'Alıngan Komşu', 'İzleyen Esnaf', 'Apartman Görevlisi'],
  },
  {
    role: '🎲 Oyun Gecesi Şikesi',
    text: 'Masa oyununda biri bariz kural uydurup kazandı. Ortamı bozmadan itiraz ediliyor!',
    soloText: 'Arkadaşın masa oyununda kural uydurup kazandı. Güldürerek hakkını savun.',
    roles: ['Kural Uyduran', 'İtiraz Eden', 'Hakem Arkadaş', 'Kural Kitabını Arayan'],
  },
  {
    role: '☕ Garsonu Arkadaş Sanmak',
    text: 'Restoranda elinde tepsiyle yürüyen garsona yanlışlıkla "Kanka naber" diye seslenildi!',
    soloText: 'Garsonu arkadaşın sanıp samimi seslendin. Gülerek durumu toparla.',
    roles: ['Mahcup Müşteri', 'Rolüne Giren Garson', 'Gülen Arkadaş', 'Şef Garson'],
  },
  {
    role: '🛍️ Bozuk Kulaklık İadesi',
    text: 'Dün alınan kulaklığın tek tarafı susmuş. Mağazada sakin ama kararlı şekilde iade isteniyor.',
    soloText: 'Dün aldığın kulaklık bozuldu. Mağaza görevlisini değişime ikna et.',
    roles: ['Müşteri', 'Zor İkna Olan Görevli', 'Mağaza Müdürü', 'Arkadaki Müşteri'],
  },
  {
    role: '🚕 Yanlış Sokak Tarifi',
    text: 'Taksiye yanlış sokak tarif edildi, iki sokak geride inilmesi gerekiyormuş.',
    soloText: 'Taksiciye yanlış tarif verdin. Mahcup olmadan durmasını ve ücreti konuş.',
    roles: ['Dalgın Yolcu', 'Konuşkan Şoför', 'Arkadaş', 'Korna Çalan'],
  },
];

export const EMOTION_CATEGORY_LABELS: Record<EmotionCategory, string> = {
  enerji: 'Enerji',
  sosyal: 'Sosyal',
  komedi: 'Mizah',
  dramatik: 'Dram',
};

export const EMOTIONS: EmotionItem[] = [
  { label: '😌 Aşırı Rahat & Sakin', hint: 'Hiç acelen yokmuş gibi yumuşak', category: 'enerji' },
  { label: '🤩 Aşırı Heyecanlı', hint: 'Sanki piyango çıkmış gibi coşkulu', category: 'enerji' },
  { label: '🏃 Acelesi Varmış Gibi', hint: 'Taksiyi kaçıracakmış gibi hızlı', category: 'enerji' },
  { label: '😴 Yeni Uyanmış & Uykulu', hint: 'Gözler yarı kapalı, ağır tempo', category: 'enerji' },
  { label: '🧘 Bilge & Ağırdan Alan', hint: 'Her cümle arasında anlamlı durak', category: 'enerji' },
  { label: '🥶 Soğukkanlı & Düz', hint: 'Hiç etkilenmemiş gibi sakin', category: 'enerji' },

  { label: '🤫 Sır Verir Gibi Fısıldayarak', hint: 'Kimse duymasın ister gibi alçak', category: 'sosyal' },
  { label: '🎙️ Podcast Sunucusu', hint: 'Sıcak, tane tane, özgüvenli', category: 'sosyal' },
  { label: '🥰 Çok Tatlı & Gönül Alır Gibi', hint: 'Gülümseyerek yumuşat', category: 'sosyal' },
  { label: '😎 Aşırı Cool & Umursamaz', hint: 'Her şey kontrolündeymiş gibi rahat', category: 'sosyal' },
  { label: '🥺 Çekingen & Mahcup', hint: 'İzin ister gibi yumuşak ton', category: 'sosyal' },
  { label: '👑 Patron Gibi Otoriter', hint: 'Kararlı, tok sesli duruş', category: 'sosyal' },

  { label: '😒 Hafif Bıkmış & Bezmiş', hint: 'İç çekerek tatlı tatlı sitem et', category: 'komedi' },
  { label: '🤨 Şüpheci & İnceleyici', hint: 'Sana yalan söyleniyormuş gibi', category: 'komedi' },
  { label: '😏 İnce Alaycı', hint: 'Dediğinin tam tersini ima et', category: 'komedi' },
  { label: '📺 Canlı Haber Spikeri', hint: 'Son dakika haberi ciddiyetiyle', category: 'komedi' },
  { label: '⚽ Maç Spikeri', hint: '90. dakika golü gibi coşkulu', category: 'komedi' },
  { label: '🕵️ Dedektif Gibi', hint: 'Gizemli ve sorgulayıcı ton', category: 'komedi' },

  { label: '🤯 Şok Olmuş', hint: 'Gözleri aç, inanamaz halde', category: 'dramatik' },
  { label: '😬 Gergin Ama Kibar', hint: 'İçin kaynıyor ama gülümse', category: 'dramatik' },
  { label: '😔 Hayal Kırıklığına Uğramış', hint: 'Sesi biraz düşür, içten konuş', category: 'dramatik' },
  { label: '😤 Sabrı Taşmak Üzere', hint: 'Bağırmadan bastırılmış ciddiyet', category: 'dramatik' },
  { label: '😱 Panik İçinde Ama Çaktırmayan', hint: 'Dışarıya sakin görünmeye çalış', category: 'dramatik' },
  { label: '✨ Derinden Rahatlamış', hint: 'Büyük yük kalkmış gibi ferah', category: 'dramatik' },
];

export const SECRET_TASKS: string[] = [
  'Konuşmaya gizlice bir yemek sıkıştır.',
  'Sürekli çok nazik ol ama dediğini yaptır.',
  'Büyük bir sırrı saklıyormuş gibi kaçamak cevap ver.',
  'Acil bir yere yetişmen gerektiğini ima et.',
  'Konuyu alakasız bir eski anıya bağla.',
  'Her şeyi aşırı ciddiye al.',
  'Her fırsatta gülümseyip onaylamaya çalış.',
  'Bir kelimeyi bilerek iki kez vurgula.',
  'Mümkün olduğunca kısa ve gizemli cümleler kur.',
  'Sürekli karşındakine iltifat ederek ikna et.',
];

export const TIPS: TipItem[] = [
  {
    title: 'Önce Oku, Sonra Oyna',
    body: 'Hazırlık ekranında durumu ve rolleri rahatça oku. Anladım deyince ekranda sadece sıra ve tek kelime kalır.',
  },
  {
    title: '"Evet, ve..." Kuralı',
    body: 'Karşındakinin söylediğini reddetme; üstüne küçük bir detay ekle, sahne kendiliğinden komikleşir.',
  },
  {
    title: 'Janra Tekrarı',
    body: 'Aynı sahneyi Aşiret Dizisi, Anime veya Mahkeme Salonu gibi oynarken aynı kelimeler bambaşka bir şakaya dönüşür.',
  },
];

export const MODE_META: Record<GameMode, { label: string; stageTitle: string }> = {
  senaryo: { label: 'Doğaçlama', stageTitle: 'Doğaçlama' },
  janra: { label: 'Janra', stageTitle: 'Janra Tekrarı' },
  rol: { label: 'Roller', stageTitle: 'Roller' },
  kopru: { label: 'Köprü', stageTitle: 'Kelime Köprüsü' },
  duygu: { label: 'Duygu', stageTitle: 'Duygu Çarkı' },
};

export const CARD_COLORS: CardColorToken[] = ['orange', 'cyan', 'yellow', 'green'];

export const CARD_COLOR_CLASSES: Record<CardColorToken, string> = {
  orange: 'bg-[#ff8f24] text-[#241000]',
  cyan: 'bg-[#24c9f7] text-[#05202b]',
  yellow: 'bg-[#ffd426] text-[#291c00]',
  green: 'bg-[#18d470] text-[#032613]',
};

export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getStepDurationMs(speed: SpeedSetting): number {
  if (speed === 'slow') return 12000;
  if (speed === 'fast') return 5500;
  return 8500;
}

export function getBriefingDurationMs(speed: SpeedSetting): number {
  if (speed === 'slow') return 22000;
  if (speed === 'fast') return 12000;
  return 16000;
}
