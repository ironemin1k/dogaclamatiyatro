import type {
  EmotionGroup,
  EmotionItem,
  GameMode,
  GenreItem,
  PlayerCount,
  PlayerTheme,
  ScenarioItem,
  SpeedSetting,
  TurnsPerPlayer,
} from '../types/game';

/**
 * Her oyuncunun oyun başından sonuna kadar DEĞİŞMEYEN imza rengi.
 * Sıra kimdeyse sahne ışığı, sıra rozeti, kelime kartı ve alt nokta o oyuncunun rengine bürünür.
 */
export const PLAYER_THEMES: [PlayerTheme, PlayerTheme, PlayerTheme, PlayerTheme] = [
  {
    index: 0,
    name: 'Kehribar',
    hex: '#f5b727',
    spotlight: 'rgba(245, 183, 39, 0.24)',
    cardBg: 'bg-[#f5be3b]',
    cardText: 'text-[#1c1200]',
    badgeBg: 'bg-[#f5b727]',
    badgeText: 'text-[#1c1200]',
    borderTint: 'border-[#f5b727]/45',
    accentText: 'text-[#f5b727]',
  },
  {
    index: 1,
    name: 'Turkuaz',
    hex: '#29c5f6',
    spotlight: 'rgba(41, 197, 246, 0.24)',
    cardBg: 'bg-[#2cc7f7]',
    cardText: 'text-[#041b26]',
    badgeBg: 'bg-[#29c5f6]',
    badgeText: 'text-[#041b26]',
    borderTint: 'border-[#29c5f6]/45',
    accentText: 'text-[#29c5f6]',
  },
  {
    index: 2,
    name: 'Mercan',
    hex: '#ff6b4a',
    spotlight: 'rgba(255, 107, 74, 0.24)',
    cardBg: 'bg-[#ff7254]',
    cardText: 'text-[#220702]',
    badgeBg: 'bg-[#ff6b4a]',
    badgeText: 'text-[#220702]',
    borderTint: 'border-[#ff6b4a]/45',
    accentText: 'text-[#ff6b4a]',
  },
  {
    index: 3,
    name: 'Zümrüt',
    hex: '#24d182',
    spotlight: 'rgba(36, 209, 130, 0.24)',
    cardBg: 'bg-[#29d487]',
    cardText: 'text-[#032012]',
    badgeBg: 'bg-[#24d182]',
    badgeText: 'text-[#032012]',
    borderTint: 'border-[#24d182]/45',
    accentText: 'text-[#24d182]',
  },
];

export const MODE_META: Record<GameMode, { label: string; shortDesc: string }> = {
  sahne: {
    label: 'Sahne & Janra',
    shortDesc: 'Önce doğal oyna, sonra asimetrik film/dizi evreninde tekrarla.',
  },
  gizli: {
    label: 'Gizli Dert',
    shortDesc: 'Herkese gizli bir takıntı verilir; belli etmeden oyna, sonda tahmin et!',
  },
  yonetmen: {
    label: 'Yönetmen Krizi',
    shortDesc: 'Sahne ortasında ani dramatik yönetmen müdahaleleri patlar.',
  },
};

/**
 * 12 ASİMETRİK FİLM / DİZİ EVRENİ.
 * İki oyuncuya aynı saçma yönelimi vermez!
 * roleCues[0] = Zor durumdaki/başlatan karakterin bu evrendeki rolü
 * roleCues[1] = Karşı tarafın/hesap soranın bu evrendeki rolü
 * roleCues[2] = 3. kişinin (yancı/arkadaş) bu evrendeki rolü
 * roleCues[3] = 4. kişinin (dış göz/otorite) bu evrendeki rolü
 */
export const GENRES: GenreItem[] = [
  {
    id: 'polisiye',
    label: 'Polisiye Sorgu',
    icon: '🕵️',
    summary: 'Karanlık sorgu odası; biri terleyen şüpheli, diğeri sıkıştıran başkomiser!',
    roleCues: [
      'köşeye sıkışmış şüpheli — terleyerek kıvır 😰',
      'masaya yumruk vuran başkomiser — sıkıştır 🕵️',
      'açık vermemeye çalışan panik suç ortağı 🤫',
      'delil dosyasıyla gelen soğukkanlı savcı 📋',
    ],
  },
  {
    id: 'asiret',
    label: 'Aşiret Konağı',
    icon: '🐎',
    summary: 'Konak avlusu; büyük töre gerilimi ve ağır bakışlar!',
    roleCues: [
      'töre karşısında boynu bükük konak üyesi 🥺',
      'hükmünü veren konak reisi (Ağa / Hanımağa) 👑',
      'alttan alta fitne çıkaran konak sakini 🐍',
      'konağın ağırbaşlı büyüğü / kahyası 📿',
    ],
  },
  {
    id: 'mahkeme',
    label: 'Mahkeme Salonu',
    icon: '⚖️',
    summary: 'Kürsüde hararetli duruşma; sanık, savcı, tanık ve hakim!',
    roleCues: [
      'kürsüde masumum diye çırpınan sanık 🙏',
      'açık yakalayıp yüklenen acımasız savcı ⚖️',
      'olayı bire bin katarak anlatan görgü tanığı ✋',
      'tokmağı vurup racon kesen bıkkın hakim 👨‍⚖️',
    ],
  },
  {
    id: 'yesilcam',
    label: 'Yeşilçam Melodramı',
    icon: '🎬',
    summary: 'Eski İstanbul Türkçesi, gurur, gözyaşı ve büyük sitem!',
    roleCues: [
      'kader kurbanı içli başrol — "Beni yanlış anladın!" 🥲',
      'kalbi taşlaşmış gururlu taraf — küçümseyerek sitem et 💔',
      'araya girip dostunu savunan vefakar arkadaş ❤️',
      'gözü yaşlı aile büyüğü — "Yapmayın evladım!" 😭',
    ],
  },
  {
    id: 'mafya',
    label: 'Mafya Masası',
    icon: '🥃',
    summary: 'Loş arka oda; ağır racon, saygı ve ince tehdit!',
    roleCues: [
      'hatasını telafi etmeye çalışan gergin adam 😰',
      'kısık sesle tehditkar racon kesen "Baba" 🥃',
      'ortamı yumuşatmaya çalışan sağ kol / danışman 🤝',
      'köşeden buz gibi izleyen ağır abi 🕶️',
    ],
  },
  {
    id: 'anime',
    label: 'Anime Düellosu',
    icon: '⚡',
    summary: 'Epik iç sesler, aşırı şaşkınlık ve büyük güç patlaması!',
    roleCues: [
      'köşeye sıkışsa da asla pes etmeyen ana karakter 🔥',
      'üstünlük taslayan soğuk rakip — "Gücün bu kadar mı?" 😈',
      'her cümleye şok olan yan karakter — "NANI?!" 🤯',
      'kehanet verir gibi konuşan gizemli bilge usta 🧘',
    ],
  },
  {
    id: 'korku',
    label: 'Korku Filmi',
    icon: '👻',
    summary: 'Karanlıkta fısıltılar, paranoya ve her an bir şey çıkacak gerilimi!',
    roleCues: [
      'bir şey saklayan tedirgin kurban — fısılda 🫣',
      'odada tehlike sezen şüpheci kişi — üstüne git 🔦',
      '"Buradan hemen çıkalım!" diye panikleyen arkadaş 😱',
      'tüyler ürpertici derecede sakin yabancı 🥶',
    ],
  },
  {
    id: 'yarisma',
    label: 'Kavgalı TV Yarışması',
    icon: '🔥',
    summary: 'Konsey / eleme gecesi; kulis, polemik ve kamera önü şovu!',
    roleCues: [
      '"Benim üstüme oynanıyor!" diye yükselen yarışmacı 🔥',
      '"Kameralara oynama!" diye laf sokan rakip 😤',
      'kulis yapıp ortalığı kızıştıran sinsi yarışmacı 🐍',
      'gerilimi uzatıp soru soran dramatik sunucu 🎤',
    ],
  },
  {
    id: 'saray',
    label: 'Saray Entrikası',
    icon: '👑',
    summary: 'Hünkar huzuru; keller tehlikede, fermanlar ve fısıltılar!',
    roleCues: [
      'kellesini kurtarmaya çalışan mahcup paşa / kalfa 🙇',
      'gazaba gelmiş Hünkar / Valide Sultan — hesap sor 👑',
      'fısıltıyla entrika çeviren saraylı 🐍',
      'resmi başvezir — "Destur! Ferman Hünkarımındır" 📜',
    ],
  },
  {
    id: 'romkom',
    label: 'Romantik Komedi',
    icon: '💘',
    summary: 'Tatlı sakarlıklar, kaçamak bakışlar ve flörtöz atışma!',
    roleCues: [
      'sırılsıklam hoşlanan sakar aşık — tatlı tatlı kıvır 💘',
      'naz yapan ama içten içe etkilenen taraf — cilveli 😏',
      'ikisinin arasını yapmaya çalışan heyecanlı kanka 🤩',
      'romantik anı bozan patavatsız üçüncü kişi 🙄',
    ],
  },
  {
    id: 'western',
    label: 'Vahşi Batı',
    icon: '🤠',
    summary: 'Tozlu kasaba barı; kısık gözler ve düello öncesi sessizlik!',
    roleCues: [
      'kasabaya yeni gelmiş köşeye sıkışan kovboy 🤠',
      'eli belinde meydan okuyan kasaba şerifi ⭐',
      'tezgahın arkasından laf atan barmen 🍺',
      'köşede bekleyen soğukkanlı ödül avcısı 🎯',
    ],
  },
  {
    id: 'muzikal',
    label: 'Abartılı Müzikal',
    icon: '🎵',
    summary: 'Her cümle ritmik, melodik ve sahne şovu tadında!',
    roleCues: [
      'derdini içli bir şarkı söyler gibi anlatan solist 🎵',
      'ona dramatik nakaratla cevap veren düet partneri 🎶',
      'arkadan ritim tutup lafa giren koro üyesi 💃',
      'opera aryası gibi gürleyen büyük yıldız 🌟',
    ],
  },
];

/**
 * 28 aktif, diyalog enerjisi yüksek tavır/duygu — 4 zıt enerji grubuna ayrılmıştır.
 * Oyunculara dağıtılırken her oyuncuya FARKLI gruptan duygu verilir; böylece sahnede her zaman çatışma ve kimya oluşur!
 */
export const EMOTIONS: EmotionItem[] = [
  // Grup 1: Üstün / Rahat / Baskın
  { label: 'aşırı rahat ve pişkin 😌', group: 'ustun' },
  { label: 'aşırı özgüvenli ve üste çıkan 🦚', group: 'ustun' },
  { label: 'patron gibi otoriter 👑', group: 'ustun' },
  { label: 'buz gibi soğukkanlı 🥶', group: 'ustun' },
  { label: 'bilge ve yukarıdan bakan 🧘', group: 'ustun' },
  { label: 'zafer kazanmış gibi gururlu 🏆', group: 'ustun' },
  { label: 'tane tane ve tehditkar 😈', group: 'ustun' },

  // Grup 2: Sıkışan / Telaşlı / Gergin
  { label: 'gergin ama kibar kalmaya çalışan 😬', group: 'sikisan' },
  { label: 'çaktırmadan panik halinde 😱', group: 'sikisan' },
  { label: 'suçlu yakalanmış ama kıvıran 😳', group: 'sikisan' },
  { label: 'çok acelesi varmış gibi telaşlı 🏃', group: 'sikisan' },
  { label: 'sabrı taşmak üzere 😤', group: 'sikisan' },
  { label: 'şok olmuş ve inanamayan 🤯', group: 'sikisan' },
  { label: 'gülmemek için kendini zor tutan 🤭', group: 'sikisan' },

  // Grup 3: Sinsi / Alaycı / Meraklı
  { label: 'sinsi ve şüpheci 🤨', group: 'sinsi' },
  { label: 'ince alaycı ve laf sokan 😏', group: 'sinsi' },
  { label: 'sır verir gibi fısıldayarak 🤫', group: 'sinsi' },
  { label: 'dedikoducu ve aşırı meraklı 👀', group: 'sinsi' },
  { label: 'hafif bıkmış ve bezgin 😒', group: 'sinsi' },
  { label: 'hafif çakırkeyif ve gevşek 🥴', group: 'sinsi' },
  { label: 'aşırı heyecanlı ve abartılı 🤩', group: 'sinsi' },

  // Grup 4: Duygusal / Tatlı / Alıngan
  { label: 'tatlı tatlı gönül alır gibi 🥰', group: 'duygusal' },
  { label: 'ağlamaklı ve duygu sömürüsü yapan 🥲', group: 'duygusal' },
  { label: 'aşırı alıngan ve trip atan 🙄', group: 'duygusal' },
  { label: 'sürekli alttan alıp yağ çeken 🙏', group: 'duygusal' },
  { label: 'romantik ve etkileyici konuşan 🌹', group: 'duygusal' },
  { label: 'çocuk gibi şımarık ve inatçı 😝', group: 'duygusal' },
  { label: 'derinden kırılmış ve sitemkar 😔', group: 'duygusal' },
];

/**
 * GÜÇLÜ ÇAĞRIŞIMLI, alttan alta güldüren ve her sahnede bomba etkisi yaratan kelimeler.
 */
export const WORDS: string[] = [
  // Tek haliyle güçlü çağrışım yapanlar
  'şemsiye', 'köpük', 'kopmak', 'kel', 'kıvırmak', 'sızmak', 'büzüşmek',
  'salya', 'çapak', 'tıpa', 'hortum', 'kelepçe', 'fitil', 'kütük', 'patlak',
  'pörsümek', 'sıvışmak', 'yapışmak', 'yalamak', 'tıkanmak', 'fırlamak',
  'çırpınmak', 'yalvarmak', 'terlemek', 'kokmak', 'gevşek', 'cıvık',
  'kayınço', 'bacanak', 'eltiler', 'peruk', 'naftalin', 'atlet', 'cacık',

  // Canlı, anında resim çizen 2–3 kelimelik imgeler
  'küçük enişte', 'fırça bıyık', 'horul horul horlamak', 'kornişon turşusu',
  'kırmızı papatya', 'maden suyu', 'göbek deliği', 'ayak serçe parmağı',
  'diş arası maydanoz', 'sabah nefesi', 'sarı bez', 'kedi kumu',
  'yırtık don', 'çorap söküğü', 'sıcak su torbası', 'şişe dibi gözlük',
  'ıslak banyo terliği', 'kıraathane çayı', 'soğan kokusu', 'sarımsaklı yoğurt',
  'şalgam suyu', 'lahmacun arası', 'ekşi ayran', 'tüylü şeftali',
  'muz kabuğu', 'gazoz kapağı', 'düğün halayı', 'çeyrek altın', 'sahte altın',
  'limon kolonyası', 'koli bandı', 'çifte dikiş', 'balık hafızası',
  'kabak tadı', 'bıyık altı', 'kaşık düşmanı', 'etekleri tutuşmak',
  'tüyleri diken diken', 'zeytinyağı gibi', 'şap diye düşmek', 'cup diye oturmak',
  'fokur fokur kaynamak', 'zangır zangır titremek', 'pıs diye sönmek', 'tırıs tırıs',
  'göbek atmak', 'nazar boncuğu', 'kurşun döktürmek', 'turşu suyu',
  'çiğ köfte', 'acılı ezme', 'kuru fasulye', 'pişmiş kelle', 'takma diş',
  'ağda bandı', 'kulak çöpü', 'banyo lifi', 'köpüklü kese', 'hamam tası',
  'çizgili pijama', 'leopar desen', 'dantel örtü', 'tuzlu kahve',
  'altın günü', 'dedikodu kazanı', 'mahalle muhtarı', 'veresiye defteri',
  'karpuz çekirdeği', 'yanık kokusu', 'sümük mendili', 'sulu göz',
  'pırasa çorbası', 'otobüs koltuğu', 'tavuk derisi', 'yağlı saç',
  'sıkı pazarlık', 'çakma saat', 'ıslak çorap', 'plastik sandalye',
  'tırnak makası', 'buz kalıbı', 'yara bandı', 'patlamış mısır',
  'dondurma külahı', 'şişme yelek', 'kahve telvesi', 'tavşan kanı çay',
  'sucuklu yumurta', 'patlıcan közü', 'siyah nokta', 'saç jölesi',
  'solucan dansı', 'arı sokması', 'sivrisinek vızıltısı', 'soğuk ter',
  'dil sürçmesi', 'ayak kayması', 'çıt çıkmamak', 'balon gibi şişmek',
];

/**
 * 'Gizli Dert' modu için 24 oynanabilir, fiziksel ve diyalogsal gizli takıntı!
 */
export const SECRET_QUIRKS: string[] = [
  'Karşındakinin dişinde kocaman bir maydanoz var; söylemeye utanıyorsun ama gözünü alamıyorsun.',
  'Çok fena tuvaletin geldi; bozuntuya vermeden konuşmayı bir an önce bitirmeye çalışıyorsun.',
  'Karşındakinin adını tamamen unuttun; çaktırmadan ağzından laf almaya çalışıyorsun.',
  'Az önce çok acı bir şey yedin; ağzın cayır cayır yanıyor ama belli etmemeye çalışıyorsun.',
  'Karşındakinin sana gizlice aşık olduğunu sanıyorsun; kırmadan mesafe koymaya çalışıyorsun.',
  'Üstüne kocaman bir leke döktün; duruşunla ve kolunla sürekli lekeyi saklıyorsun.',
  'Karşındakinin gizli polis veya müfettiş olduğundan şüpheleniyorsun; aşırı temkinlisin.',
  'Ayakkabın ayağını fena vuruyor; çaktırmadan tek ayağının üstünde durmaya çalışıyorsun.',
  'Ortamda garip bir koku aldın; kimden geldiğini çaktırmadan koklayarak anlamaya çalışıyorsun.',
  'Karşındakinin söylediği her cümlede gizli bir laf sokma arıyorsun; hemen alınıyorsun.',
  'Dün gece hiç uyumadın; konuşurken 1 saniyeliğine dalıp aniden toparlanıyorsun.',
  'Telefonuna az önce piyangodan büyük para çıktığı mesajı geldi; sevincini bastırmaya çalışıyorsun.',
  'Karşındakinin peruk taktığını düşünüyorsun; konuşurken bakışların sürekli saçına kayıyor.',
  'Sesin her an çatallayıp gidecekmiş gibi boğazını çaktırmadan temizleyip duruyorsun.',
  'Yan masadaki / arkadaki hayali birinin sizi dinlediğine eminsin; şifreli konuşuyorsun.',
  'Karşındakinden birazdan borç isteyeceksin; zemin hazırlamak için aşırı yağ çekiyorsun.',
  'Az önce dilini ısırdın; kelimeleri hafif peltek ve canın yanarak söylüyorsun.',
  'Karşındakini ünlü birine aşırı benzettin; o olup olmadığını test etmeye çalışıyorsun.',
  'Sırtın inanılmaz kaşınıyor ama ellerinle kaşıyamıyorsun; çaktırmadan kıpırdanıyorsun.',
  'Söylediğin her şeyden hemen pişman olup cümlenin sonunda geri vites yapıyorsun.',
  'Kendini ortamın en karizmatik insanı sanıyorsun; her cümlede poz kesiyorsun.',
  'Karşındakinin çok tehlikeli bir mafya babası olduğundan korkuyorsun; aşırı saygılısın.',
  'Hıçkırık tuttu; cümlelerin arasında çaktırmadan nefesini tutup bastırmaya çalışıyorsun.',
  'Cebindeki telefon sürekli titriyor ama bakamıyorsun; aklın tamamen orada.',
];

/**
 * 'Yönetmen Krizi' modu için sahne ortasında patlayan dramatik & komik müdahaleler!
 */
export const DIRECTOR_CUES: string[] = [
  'Bir anda tüm suç senin değilmiş gibi zeytinyağı gibi üste çık!',
  'Yanlışlıkla ağzından büyük bir sır kaçır ve hemen kıvırmaya çalış!',
  'Karşındakini yıllar önceki eski bir tanıdığınla karıştırdığını fark et!',
  'Az önce savunduğun şeyden 180 derece dönüp tam tersini savun!',
  'Bir anda aşırı resmi konuşmaya başla ("Beyefendi / Hanımefendi / Arz ederim")!',
  'Ortamda biri sizi gizlice dinliyormuş gibi sesini kısıp şifreli konuş!',
  'Bir anda duygu sömürüsüne bağla; gözlerin dolmuş ve çok kırılmış gibi oyna!',
  'Konuyu hiç beklenmedik şekilde paraya ve hesaba bağla!',
  'Karşındakini öve öve göklere çıkarırken cümlenin sonunda ince bir laf sok!',
  'Sanki çok acil gitmen gerekiyormuş gibi telaşlanıp konuyu bağlamaya çalış!',
  'Karşındakinin elindeki veya üstündeki hayali bir şeye takılıp hesabını sor!',
  'Aşırı sakin ve fısıltıyla başla, cümlenin son kelimesinde bir anda yüksel!',
  'Karşındakinin sana şaka yaptığını sanıp zoraki kahkaha at, sonra ciddileş!',
  'Bir anda her şeyi itiraf edecekmiş gibi yapıp son anda konuyu değiştir!',
  'Karşındakinden beklenmedik derecede büyük bir iyilik / borç talep et!',
  'Sanki kameralar çekiyormuş gibi hayali bir seyirciye de laf yetiştir!',
];

/**
 * 30 YÜZ YÜZE OYNANABİLİR SAHNE.
 * Tüm rollerde duygusal sıfatlar temizlenmiştir (duygularla asla çelişmez!)
 * ve 4 rol slotu asimetrik janra yapısıyla %100 hizalanmıştır:
 * [0: Zor durumdaki / açıklayan başrol, 1: Karşı taraf / muhatap, 2: İçeriden 3. kişi, 3: Dış göz / görevli]
 */
export const SCENARIOS: ScenarioItem[] = [
  {
    title: 'İlk Buluşmada Reddedilen Kart',
    text: 'Şık restoranda ilk buluşma. Hesap geldi, kart iki kez reddetti, nakit yok ve karşı taraf gözünün içine bakıyor.',
    soloText: 'Şık mekanda ilk buluşmadasın, kartın reddedildi ve nakit yok. Garsona ve karşına durumu kurtar.',
    roles: ['Hesabı Ödeyen', 'Buluştuğu Kişi', 'Garson', 'Yan Masadaki Müşteri'],
  },
  {
    title: 'Ödünç Gözlüğü Kırmak',
    text: 'Arkadaşının çok değer verdiği gözlüğü ödünç aldın ve üstüne oturup kırdın. Şimdi yüz yüze teslim anı!',
    soloText: 'Arkadaşının emanet ettiği değerli gözlüğü kırdın. Yüz yüze oturup durumu açıkla.',
    roles: ['Emaneti Kıran', 'Eşyanın Sahibi', 'Ortak Arkadaş', 'Gözlükçü'],
  },
  {
    title: 'Hamile Sanıp Yer Vermek',
    text: 'Kalabalık metroda kadına yer verdin, "Hamile değilim" dedi. İkiniz de aynı durakta ineceksiniz!',
    soloText: 'Metroda birine hamile sanıp yer verdin, "Değilim" dedi. Toparlamaya çalış.',
    roles: ['Yer Veren Yolcu', 'Yer Verilen Yolcu', 'Yan Koltuktaki Arkadaş', 'Metrodaki Yaşlı Teyze'],
  },
  {
    title: 'Misafirlikte Tıkanan Tuvalet',
    text: 'İlk kez gittiğin sevgilinin ailesinin evindesin. Sifon çekince su yükselmeye başladı ve kapıda babası bekliyor!',
    soloText: 'İlk kez gittiğin misafirlikte tuvalet tıkandı. Ev sahibine bozuntuya vermeden açıkla.',
    roles: ['Tuvaletten Çıkan Misafir', 'Ev Sahibi Baba', 'Sevgili', 'Ev Sahibi Anne'],
  },
  {
    title: 'Arkadaşın Berbat Yemeği',
    text: 'Ev sahibi 3 saat uğraşıp aşırı tuzlu ve yanık bir yemek yaptı. Gözünün içine bakıp "Nasıl olmuş, bitirsene?" diyor.',
    soloText: 'Arkadaşının yaptığı yemek yenmeyecek kadar kötü ama gözünün içine bakıyor. Kırmadan idare et.',
    roles: ['Yemeği Yiyen Misafir', 'Yemeği Yapan Ev Sahibi', 'Diğer Misafir', 'Kapıya Gelen Komşu'],
  },
  {
    title: 'İsmini 3 Kez Unutmak',
    text: 'Yeni tanıştığın kişi adını 3 kez söyledi, dördüncü kez soramıyorsun ama şimdi yanına gelen arkadaşına tanıştırman lazım!',
    soloText: 'Karşındakinin adını 3 kez unuttun. Dördüncü kez sormadan çaktırmadan öğren.',
    roles: ['İsmi Unutan', 'İsmi Unutulan Tanıdık', 'Yeni Gelen Arkadaş', 'Mekan Görevlisi'],
  },
  {
    title: 'Sevgilinin Annesine "Anne" Demek',
    text: 'İlk aile tanışmasında masada ağzından yanlışlıkla "Anne tuzu uzatsana" çıktı. Tüm masa bir anda sustu!',
    soloText: 'Sevgilinin annesine ilk tanışmada "anne" dedin ve herkes sustu. Havayı yumuşat.',
    roles: ['Pot Kıran Misafir', 'Sevgilinin Annesi', 'Sevgili', 'Sevgilinin Babası'],
  },
  {
    title: 'Ciddi Toplantıda Gülme Krizi',
    text: 'Çok resmi ve sessiz bir toplantının ortasında gülme krizine girdin. Yönetici sözü kesip sana döndü!',
    soloText: 'Çok ciddi bir toplantıda gülme krizin tuttu. Herkes sana bakarken toparla!',
    roles: ['Gülme Krizine Giren', 'Toplantı Yöneticisi', 'Yanındaki İş Arkadaşı', 'Misafir Müşteri'],
  },
  {
    title: 'Bayram Sofrası Sorgusu',
    text: 'Tüm akrabalar masada susup sana döndü: "Ee iş güç, maaş ne oldu? Evlilik ne zaman?"',
    soloText: 'Bayram sofrasında tüm sülale evlilik ve maaş soruyor. Kimseyi kırmadan sıyrıl.',
    roles: ['Sorgulanan Genç', 'Soru Soran Teyze', 'Kıyas Yapan Amca', 'Araya Giren Anne'],
  },
  {
    title: 'Kasada Yarısını Geri Bırakmak',
    text: 'Markette bandı doldurdun ama toplam tutar cüzdanının iki katı çıktı. Arkada sıra beklerken tek tek ürün elemen lazım!',
    soloText: 'Markette kasa toplamı bütçeni aştı, arkada sıra var ve ürünleri elemen gerekiyor.',
    roles: ['Kasada Para Yetmeyen', 'Kasiyer', 'Yanındaki Arkadaşı', 'Sıradaki Müşteri'],
  },
  {
    title: 'Asansörde Garip Ses',
    text: 'Daracık asansörde bekliyorsunuz ve ortada çok şüpheli bir ses çıktı. Herkes dönüp sana baktı!',
    soloText: 'Dar asansörde garip bir ses çıktı ve herkes senden bildi. Durumu kurtar.',
    roles: ['Şüphelenilen Kişi', 'Yanındaki Yabancı', 'Apartman Komşusu', 'Kurye'],
  },
  {
    title: 'Hastayım Deyip Kafede Yakalanmak',
    text: 'Sabah "Çok hastayım yatıyorum" diye izin aldın ama öğlen kafede otururken yöneticin tam karşı masaya geçti!',
    soloText: '"Hastayım" dediğin yöneticin seni kafede yakaladı. İnandırıcı şekilde açıkla.',
    roles: ['Kafede Yakalanan', 'Yönetici', 'Masadaki Arkadaş', 'Garson'],
  },
  {
    title: 'Hediye Geri Dönüşüm Kazası',
    text: 'Geçen yıl sana hediye edilen ve hiç açmadığın paketi unutup bu yıl aynı kişiye doğum günü hediyesi diye verdin!',
    soloText: 'Geçen yıl sana alınan hediyeyi unutup aynı kişiye geri hediye ettin. Paketi açtı!',
    roles: ['Hediyeyi Veren', 'Hediyeyi Açan Sahip', 'Olayı Bilen Kardeş', 'Partideki Misafir'],
  },
  {
    title: 'Berberde Horlayarak Uyanmak',
    text: 'Berber koltuğunda sızıp kendi horlamana sıçrayarak uyandın. Tıraş yarım kalmış, dükkandaki herkes aynadan sana bakıyor!',
    soloText: 'Berber koltuğunda yüksek sesle horlayarak uyandın. Hiç bozuntuya vermeden devam et.',
    roles: ['Koltuğa Sızan Müşteri', 'Berber', 'Çırak', 'Sırada Bekleyen Müşteri'],
  },
  {
    title: 'Yanlış Düğün Salonu',
    text: 'Bir saat halay çekip pasta yedikten sonra yan salondaki bambaşka bir düğünde olduğunu fark ettin; damadın babası "Siz kimlerdensiniz?" diyor!',
    soloText: 'Yanlış düğünde pasta yedikten sonra yakalandın. Damadın babasına kim olduğunu açıkla!',
    roles: ['Yanlış Salondaki Misafir', 'Damadın Babası', 'Yanındaki Arkadaşı', 'Düğün Fotoğrafçısı'],
  },
  {
    title: 'Arkada Oturan Kişinin Dedikodusu',
    text: 'Kafede biri hakkında hararetli şekilde atıp tutarken arkanı döndün: tam arkadaki masada oturuyormuş ve hepsini duymuş!',
    soloText: 'Biri hakkında konuşurken tam arkanda oturduğunu fark ettin. Kıvırıp toparla.',
    roles: ['Dedikodu Yapan', 'Her Şeyi Duyan Kişi', 'Masadaki Arkadaş', 'Garson'],
  },
  {
    title: 'Spor Salonunda Bar Altında Kalmak',
    text: 'Havalı görünmek için fazla ağırlık taktın, bar göğsünde kaldı. Yanındaki kişiden yardım istemek zorundasın!',
    soloText: 'Spor salonunda ağırlığın altında kaldın. Karizmayı çizdirmeden yardım iste.',
    roles: ['Bar Altında Kalan', 'Yan Aletteki Sporcu', 'Spor Arkadaşı', 'Salon Eğitmeni'],
  },
  {
    title: 'Alacaklıya Lüks Kafede Yakalanmak',
    text: 'Aylardır borcunu ertelediğin arkadaşınla şehrin en pahalı mekanında elinde alışveriş poşetleriyle burun buruna geldin!',
    soloText: 'Borçlu olduğun arkadaşın seni lüks mekanda yakaladı. Durumu açıkla!',
    roles: ['Borçlu Arkadaş', 'Alacaklı Arkadaş', 'Yanındaki Kanka', 'Kasiyer'],
  },
  {
    title: 'Noterde Tutmadığı İmza',
    text: 'Resmi işlemde attığın imza kimliğindekiyle zerre benzemiyor. Görevli kimliği kaldırıp "Bu kişi siz misiniz?" diye inceliyor.',
    soloText: 'İmzan kimliktekiyle hiç tutmuyor, görevli senden şüphelendi. İkna et.',
    roles: ['İmza Atan Vatandaş', 'Noter Görevlisi', 'Yanındaki Kefil Arkadaş', 'Güvenlik Görevlisi'],
  },
  {
    title: 'Kuaförde Beğenilmeyen Saç',
    text: 'Saçın istediğinle alakasız ve berbat oldu ama kuaför aynayı tutup heyecanla "Efsane oldu değil mi?" diye övgü ve bahşiş bekliyor.',
    soloText: 'Saçın berbat oldu ama kuaför harika yaptığını sanıyor. Kırmadan derdini anlat.',
    roles: ['Saçı Kesilen Müşteri', 'Kuaför', 'Beraber Geldiği Arkadaş', 'Kasa Görevlisi'],
  },
  {
    title: 'Taksiciyle Kırmızı Işık Meselesi',
    text: 'Taksici çok hassas bir konuda kendi fikrini söyleyip "Haksız mıyım?" diye dikiz aynasından gözünün içine kilitlendi!',
    soloText: 'Taksici gergin bir konuda ısrarla senden onay bekliyor. Tartışma çıkarmadan idare et.',
    roles: ['Yolcu', 'Taksi Şoförü', 'Yan Koltuktaki Arkadaş', 'Pencereden Laf Atan Sürücü'],
  },
  {
    title: 'Doktorun Buz Gibi Şakası',
    text: 'Doktor tahlil kağıdına bakıp şaka olsun diye "Durum vahim" dedi ama hasta ciddiye alıp fenalaştı; şimdi doktor toparlamak zorunda!',
    soloText: 'Doktorsun, şaka yapayım derken hastayı korkuttun. Sonucun temiz olduğuna ikna et!',
    roles: ['Şaka Yapan Doktor', 'Hasta', 'Hastanın Yakını', 'Hemşire'],
  },
  {
    title: 'Uçakta Başkasının Koltuğu',
    text: 'Cam kenarı koltuğa yerleşip kemerini bağladın ama elinde biletle asıl sahibi gelip tepende dikildi!',
    soloText: 'Uçakta başkasının cam kenarına yerleştin. Koltuk sahibini yer değiştirmeye ikna et.',
    roles: ['Koltuğa Yerleşen Yolcu', 'Asıl Koltuk Sahibi', 'Yan Koltuktaki Yolcu', 'Kabin Memuru'],
  },
  {
    title: 'Müzayedede Havada Kalan El',
    text: 'Arkadaşına el sallarken müzayedeci bunu teklif sandı ve "Satıldı!" diyerek servet değerindeki tabloyu sana yazdı!',
    soloText: 'Müzayedede yanlışlıkla el kaldırdın ve dev tablo üstüne kaldı. İptal ettirmeye çalış.',
    roles: ['Eli Havada Kalan', 'Müzayede Yöneticisi', 'El Salladığı Arkadaş', 'Rakip Koleksiyoner'],
  },
  {
    title: 'İkinci El Buluşmasında Ölücü Teklif',
    text: 'İnternetten anlaştığın alıcı, eşyayı almaya yüz yüze gelince "Yanımda yarısı kadar nakit var, ver gitsin" diyor!',
    soloText: 'İkinci el eşya almaya yarısı kadar parayla geldin; satıcıyı kırmadan yarı fiyata ikna etmeye çalış.',
    roles: ['Yarı Fiyat Teklif Eden Alıcı', 'Eşyayı Satan', 'Alıcının Arkadaşı', 'Kafe Garsonu'],
  },
  {
    title: 'Gece Mutfakta Hırsız Sanılmak',
    text: 'Misafir kaldığın evde gece karanlıkta mutfakta buzdolabını karıştırırken ev sahibi elinde tavayla ışığı açtı!',
    soloText: 'Misafirlikte gece gizlice buzdolabını karıştırırken ev sahibine yakalandın. Açıkla!',
    roles: ['Gece Mutfağa İnen Misafir', 'Elinde Tavayla Yakalayan', 'Uyanan Ev Arkadaşı', 'Kapıya Gelen Komşu'],
  },
  {
    title: 'Halayda Eski Sevgiliyle El Ele',
    text: 'Kalabalık düğün halayına girdin, bir baktın elini tuttuğun kişi eski sevgilin! Müzik hızlanıyor ve kimse halayı bozamıyor.',
    soloText: 'Halayda eski sevgilinle yan yana düştün. Halayı bozmadan konuşmayı idare et.',
    roles: ['Halaya Sonradan Giren', 'Eski Sevgili', 'Halay Başı Akraba', 'Kameraman'],
  },
  {
    title: 'Fırında Son Sıcak Simit',
    text: 'Sabah fırında tezgahta tek bir sıcak simit kalmış; yanındakiyle aynı saniyede elinizi uzattınız!',
    soloText: 'Fırında kalan son sıcak simide başkasıyla aynı anda uzandın. Simidi kapmaya çalış.',
    roles: ['Elini Uzatan Müşteri', 'Diğer Müşteri', 'Fırıncı', 'Sıradaki Teyze'],
  },
  {
    title: 'Oto Sanayide Sürpriz Masraf',
    text: 'Sadece yağ değişimi diye bırakılan arabada usta kaputu açmış, on tane yeni arıza sayıp faturayı katlıyor!',
    soloText: 'Oto tamircisisin; sadece yağ değişimine gelen arabaya bir sürü ekstra masraf çıkardın, araç sahibini ikna et.',
    roles: ['Fatura Çıkaran Usta', 'Araç Sahibi', 'Çırak', 'Yan Dükkandaki Esnaf'],
  },
  {
    title: 'Duvara Bakan Deniz Manzarası',
    text: 'Otelde ekstra parayla "deniz manzaralı" alınan odanın penceresi yan binanın duvarına bakıyor; resepsiyon ise "Yandan eğilince deniz görünüyor" diyor!',
    soloText: 'Deniz manzaralı diye aldığın oda duvara bakıyor. Resepsiyondan hakkını al.',
    roles: ['Odaya İtiraz Eden Tatilci', 'Resepsiyon Görevlisi', 'Tatil Arkadaşı', 'Otel Müdürü'],
  },
];

export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Her oyuncuya FARKLI enerji grubundan duygu dağıtır; böylece sahnede iki kişinin
 * aynı/benzer ruh haline düşmesi engellenir, her zaman güçlü bir kontrast oluşur.
 */
export function dealContrastingEmotions(count: PlayerCount): string[] {
  const groups: EmotionGroup[] = shuffleArray(['ustun', 'sikisan', 'sinsi', 'duygusal']);
  return Array.from({ length: count }, (_, idx) => {
    const group = groups[idx % groups.length];
    const candidates = EMOTIONS.filter((e) => e.group === group);
    return shuffleArray(candidates)[0].label;
  });
}

/**
 * Kişi sayısına göre herkesin EŞİT söz hakkı alacağı toplam kart sayısı.
 * - 1 Kişi: 2 -> 4 kart, 3 -> 6 kart, 4 -> 8 kart
 * - 2..4 Kişi: playerCount * turnsPerPlayer (herkese tam eşit tur!)
 */
export function getTotalCardCount(playerCount: PlayerCount, turns: TurnsPerPlayer): number {
  return playerCount === 1 ? turns * 2 : playerCount * turns;
}

export function getStepDurationMs(speed: SpeedSetting): number {
  if (speed === 'slow') return 20000;
  if (speed === 'fast') return 10000;
  return 15000;
}

export function getBriefingDurationMs(speed: SpeedSetting): number {
  if (speed === 'slow') return 24000;
  if (speed === 'fast') return 14000;
  return 18000;
}
