import type {
  EmotionGroup,
  EmotionItem,
  GameMode,
  GenreItem,
  PlayerCount,
  PlayerTheme,
  RadioStationItem,
  ScenarioItem,
  SpeedSetting,
  StageStep,
  TurnsPerPlayer,
} from '../types/game';

/**
 * Her oyuncunun oyun başından sonuna kadar DEĞİŞMEYEN imza rengi.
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
    shortDesc: 'Önce doğal oyna, sonra Müge Anlı, Kurtlar Vadisi, Behzat Ç., Survivor gibi evrenlerde tekrarla!',
  },
  radyo: {
    label: 'Radyo Zaplama',
    shortDesc: 'Absürt konu + çılgın spikerler! 3–15 sn arası sıra aniden yanar, öncekinin son kelimesinden devam et!',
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
 * 14 KÜLT DİZİ / FİLM / PROGRAM EVRENİ (Asimetrik 4 karakter rollü).
 * roleCues[0] = Zor durumdaki/başlatan karakterin bu evrendeki rolü
 * roleCues[1] = Karşı tarafın/hesap soranın bu evrendeki rolü
 * roleCues[2] = 3. kişinin (yancı/arkadaş) bu evrendeki rolü
 * roleCues[3] = 4. kişinin (dış göz/otorite) bu evrendeki rolü
 */
export const GENRES: GenreItem[] = [
  {
    id: 'mugeanli',
    label: 'Müge Anlı',
    icon: '🔍',
    summary: 'Canlı yayın stüdyosu; çelişkili ifadeler, gizli tanık ve büyük yüzleşme!',
    roleCues: [
      'stüdyoda çelişkili konuşup terleyen şüpheli konuk 😰',
      '"Gözümün içine bak, o gün neredeydin?!" diye sıkıştıran Müge Anlı 🔍',
      '"Ben her şeyi gördüm Müge Abla!" diye yayına bağlanan gizli tanık 📞',
      'araya girip hararetli analiz yapan Şevki Hoca / Rahmi Bey 🎙️',
    ],
  },
  {
    id: 'kurtlarvadisi',
    label: 'Kurtlar Vadisi',
    icon: '🕶️',
    summary: 'Ağır konsey masası; racon, derin metaforlar ve buz gibi tehdit!',
    roleCues: [
      'konseye hesap veren köşeye sıkışmış adam — racona sığın 😰',
      'ağır ve tane tane racon kesen Polat Alemdar / Baron 🕶️',
      'hemen parlayıp "Sıkayım mı usta?!" diye yükselen Memati 😠',
      'atasözleriyle ayar veren ağırbaşlı Laz Ziya / Dayı 📿',
    ],
  },
  {
    id: 'behzatc',
    label: 'Behzat Ç.',
    icon: '🚔',
    summary: 'Ankara Cinayet Büro sorgusu; samimi, ters ve filtresiz!',
    roleCues: [
      'sorguda kıvırmaya çalışan şüpheli — "Valla ben yapmadım amirim" 😬',
      '"La bi yalan söyleme la!" diye patlayan Behzat Amir 🚔',
      'düz mantıkla araya dalan sabırsız Harun 😤',
      'sakin sakin açık yakalayan Hayalet / Akbaba 🕵️',
    ],
  },
  {
    id: 'muhtesemyuzyil',
    label: 'Muhteşem Yüzyıl',
    icon: '👑',
    summary: 'Saray koridorları; Hünkar huzuru, Hürrem entrikası ve kelle korkusu!',
    roleCues: [
      'kellesi gidecek diye tir tir titreyen mahcup Paşa / Kalfa 🙇',
      '"Bre gafil!" diye kükreyip hesap soran Hünkar / Hürrem Sultan 👑',
      'haremde fısır fısır fitne yayan Mahidevran / Pargalı 🐍',
      'ellerini ovuşturup "Destuuur!" çeken Sümbül Ağa 🕌',
    ],
  },
  {
    id: 'survivor',
    label: 'Survivor',
    icon: '🏝️',
    summary: 'Ada konseyi; açlık, istatistik kavgası ve eleme potası gerilimi!',
    roleCues: [
      '"Adada benim üstüme oyun oynanıyor!" diyen mağdur yarışmacı 🔥',
      '"Önce istatistiğine bak, parkurda yoksun!" diye yüklenen rakip 😤',
      'hindistan cevizi saklayıp arkadan kulis yapan sinsi yarışmacı 🥥',
      '"Evet arkadaşlar konseyde tansiyon çok yüksek" diyen Acun 🎤',
    ],
  },
  {
    id: 'masterchef',
    label: 'MasterChef',
    icon: '👨‍🍳',
    summary: 'Tadım masası; Mehmet Şef fırçası, balkon tezahüratı ve tabak savunması!',
    roleCues: [
      'elleri arkada "Şefim tabağımda bir hikaye var" diye kıvıran yarışmacı 🍽️',
      'elini arkada bağlayıp sertçe fırçalayan Mehmet Şef 👨‍🍳',
      'balkondan bağırıp ortalığı karıştıran diğer yarışmacı 🗣️',
      'sevecen ya da kırık Türkçeyle "Bu olmamış" diyen Somer / Danilo Şef 🤌',
    ],
  },
  {
    id: 'asiret',
    label: 'Aşiret Filmi',
    icon: '🐎',
    summary: 'Konak avlusu; töre, kan davası gerilimi ve ağır bakışlar!',
    roleCues: [
      'töre karşısında boynu bükük konak üyesi 🥺',
      '"Bu konakta son sözü ben söylerim!" diyen Ağa / Hanımağa 👑',
      'alttan alta fitne çıkaran sinsi yenge / amcaoğlu 🐍',
      'konağın ağırbaşlı büyüğü / kahyası 📿',
    ],
  },
  {
    id: 'from',
    label: 'From Dizisi',
    icon: '🌲',
    summary: 'Güneş batıyor, tılsım kapıda; dışarıdakiler insan kılığında gülümseyerek kandırmaya çalışıyor!',
    roleCues: [
      'hava kararırken "Lütfen kapıyı aç, üşüdüm" diye içeri girmeye çalışan şüpheli kişi 🫣',
      'kapıdaki tılsımı tutup silah çeken Şerif Boyd — "Sakın açmayın!" 🔦',
      'perdeden bakıp "Gülümsüyor, o insan değil!" diye panikleyen kasabalı 😱',
      'boşluğa bakıp "Buradan çıkış yok..." diye fısıldayan tuhaf Victor 👀',
    ],
  },
  {
    id: 'turkdizisi',
    label: 'Türk Dizisi',
    icon: '📺',
    summary: 'Yalıda 10 saniyelik bakışmalar, kapı dinleme, yanlış anlaşılma ve entrika!',
    roleCues: [
      'sırrı ortaya çıkmasın diye lafı dolandıran mahcup başrol 🥲',
      '"Bana nasıl yalan söylersin?!" diye gözleri dolup hesap soran başrol 💔',
      'kapı arkasından duyduğunu gelip ortalığa döken entrikacı karakter 🐍',
      'salona girip "Ailemizin şerefi ne olacak?!" diyen holding sahibi anne/baba 🥂',
    ],
  },
  {
    id: 'hintfilmi',
    label: 'Hint Filmi',
    icon: '🪷',
    summary: 'Ağır çekim bakışlar, 3 kere kafa çevirme, imkansız fizik ve aşırı dram!',
    roleCues: [
      'gözünden tek damla yaş süzülen gururlu kahraman 🪷',
      'üç kere şok olup abartılı tepki veren öfkeli aile büyüğü 🤯',
      'bir anda müziğe girer gibi el kol hareketleriyle destek çıkan dost 💃',
      'rüzgarlar içinde ağır çekimde laf sokan kötü karakter ⚡',
    ],
  },
  {
    id: 'kovboy',
    label: 'Kovboy Filmi',
    icon: '🤠',
    summary: 'Tozlu kasaba barı; kısık gözler, mahmuz sesi ve düello öncesi sessizlik!',
    roleCues: [
      'kasabaya yeni gelmiş köşeye kıstırılan yalnız kovboy 🤠',
      'eli belindeki tabancada meydan okuyan kasaba şerifi ⭐',
      'tezgahın altına eğilip laf atan barmen 🍺',
      'köşeden şapkasını kaldırıp izleyen ödül avcısı 🎯',
    ],
  },
  {
    id: 'atyarisi',
    label: 'At Yarışı Spikeri',
    icon: '🏇',
    summary: 'Son düzlükte nefes nefese hipodrom heyecanı; her cümle fotofiniş hızında!',
    roleCues: [
      'geriden gelip nefes nefese atağa kalkan spiker / jokey 🏇',
      'başabaş fotofiniş coşkusuyla sıkıştıran baş spiker 🎙️',
      'elindeki kuponu yırtmak üzere olan tribün fanatiği 🎫',
      'dürbünle yarışı analiz eden hipodrom yorumcusu 🔭',
    ],
  },
  {
    id: 'anime',
    label: 'Anime',
    icon: '⚡',
    summary: 'Epik iç sesler, "NANI?!" şaşkınlıkları ve gizli güç patlaması!',
    roleCues: [
      'köşeye sıkışsa da "Asla pes etmem!" diye bağıran ana karakter 🔥',
      'üstünlük taslayan soğuk rakip — "Gücün bu kadar mı?" 😈',
      'her cümleye şok olan yan karakter — "NANI?! Bu imkansız!" 🤯',
      'kehanet verir gibi konuşan gizemli bilge usta 🧘',
    ],
  },
  {
    id: 'yesilcam',
    label: 'Yeşilçam',
    icon: '🎬',
    summary: '70’ler İstanbul Türkçesi, "Nayır nolamaz!", gururlu fakir ve taş kalpli zengin!',
    roleCues: [
      'fakir ama gururlu genç — "Beni parayla satın alamazsınız!" 🥲',
      'piposunu tüttürüp küçümseyen fabrikatör — "Kaç para istiyorsun?!" 🎩',
      'araya girip göğsünü siper eden vefakar mahalle arkadaşı ❤️',
      'merdivenlerden inip "Nayır, nolamaz!" diye bayılacak olan aile büyüğü 😭',
    ],
  },
];

/**
 * 'Radyo Zaplama' modu için 18 efsanevi, zıtlığıyla kahkaha patlatan spiker kimliği!
 */
export const RADIO_STATIONS: RadioStationItem[] = [
  {
    id: 'arap_atyarisi',
    title: 'Arap At Yarışı Spikeri',
    icon: '🏇',
    hint: 'Nefes nefese, "Ya Habibi son düzlükte şahlandı geliyor!" coşkusuyla bağırarak!',
  },
  {
    id: 'diyanet_huzur',
    title: 'Diyanet Radyo Spikeri',
    icon: '🕌',
    hint: 'Pamuk gibi yumuşak, ağırbaşlı, "Muhterem kardeşlerim, kalp kırmayalım" tonuyla.',
  },
  {
    id: 'beceriksiz_zampara',
    title: 'Beceriksiz Zampara İlişki Koçu',
    icon: '💔',
    hint: 'Hiçbir başarısı olmadığı halde kendini büyük çapkın sanan özgüvenli tavsiyeci!',
  },
  {
    id: 'gece_siir',
    title: 'Gece Yarısı Damar Şiir FM',
    icon: '🌙',
    hint: 'Mikrofona fısıldayan buğulu ses: "Bu gece de kaybedenlere gelsin..."',
  },
  {
    id: 'pazar_esnaf',
    title: 'Pazar Yeri İndirim Anonsçusu',
    icon: '📢',
    hint: '"Patron çıldırdı! Seç beğen al abla, batan geminin malları!" enerjisiyle.',
  },
  {
    id: 'komplo_gizem',
    title: 'Komplo Teorisi & Gizem FM',
    icon: '🛸',
    hint: '"Büyük resmi görün, bunlar hep gizli plan!" diye fısıldayan paranoyak tonla.',
  },
  {
    id: 'sabah_dedikodu',
    title: 'Sabah Programı Dedikodu Sunucusu',
    icon: '☕',
    hint: '"Ay kızlar duydunuz mu, şok olacaksınız!" diye heyecanlı magazin tonuyla.',
  },
  {
    id: 'eski_trt',
    title: '1970 TRT Resmi Haber Spikeri',
    icon: '🎖️',
    hint: 'Dimdik ve aşırı kurallı Türkçe: "Muhterem dinleyiciler, ajans haberleri..."',
  },
  {
    id: 'astrolog',
    title: 'Burç & Merkür Retrosu FM',
    icon: '🔮',
    hint: '"Merkür retrosu mahvetti şekerim, yükseleni akrep olanlar kaçsın!" tonuyla.',
  },
  {
    id: 'kamyoncu',
    title: 'Kamyoncu Uzun Yol Türkü FM',
    icon: '🚛',
    hint: '"Asfalt ağladı kaptanım, sağ şeritten tüm sevdalılara selam olsun!" ağzıyla.',
  },
  {
    id: 'fitness_koc',
    title: 'Aşırı Gaz Veren Fitness Koçu',
    icon: '💪',
    hint: '"Bahane yok! Kalk ve bas! Acı yoksa kazanç yok!" diye kükreyerek.',
  },
  {
    id: 'bitkisel_macun',
    title: 'Bitkisel Macun Pazarlama TV',
    icon: '🌿',
    hint: '"İlk arayan 100 kişiye yanında kavanoz bedava, mucize formül!" hızıyla.',
  },
  {
    id: 'polis_telsiz',
    title: 'Polis Telsizi Merkez Anonsu',
    icon: '🚓',
    hint: '"Merkez dinlemede, tüm birimlerin dikkatine, anlaşıldı tamam!" ciddiyetiyle.',
  },
  {
    id: 'pilot_kabin',
    title: 'Pilot Kabin Anonsu FM',
    icon: '✈️',
    hint: '"Kaptanınız konuşuyor, kemerlerinizi bağlayın, hafif türbülans var" sakinliğiyle.',
  },
  {
    id: 'mahalle_teyzesi',
    title: 'Mahalle Teyzesi Balkon FM',
    icon: '👵',
    hint: '"Tüh Allah müstahakını versin, şimdiki gençlik bitmiş!" diye kınayarak.',
  },
  {
    id: 'belgesel',
    title: 'Vahşi Doğa Belgesel Spikeri',
    icon: '🦁',
    hint: 'Çiftleşme mevsimindeki nadir bir canlıyı çalıların arasından fısıltıyla anlatır gibi.',
  },
  {
    id: 'pop_dj',
    title: '90’lar Hiperaktif Pop DJ’i',
    icon: '🎸',
    hint: '"Eller havaya güzel insanlar, telefonlarımız kilitlendi çalıyor çalıyor!" hızıyla.',
  },
  {
    id: 'guzin_abla',
    title: 'Arabesk Dert Köşesi ("Güzin Abla")',
    icon: '😭',
    hint: 'Her cümlede iç çekip "Ah be evladım, değmezmiş gözyaşına..." diye dertlenerek.',
  },
];

/**
 * 'Radyo Zaplama' modu için ciddi/absürt spikerlerle birleşince kahkaha patlatan 22 yayın konusu!
 */
export const RADIO_TOPICS: string[] = [
  'Kız / Erkek Tavlama ve İlk Mesaj Taktikleri',
  'Beceriksiz Zamparadan İlişki ve Flört Tavsiyeleri',
  'Eski Sevgiliyi Story Atarak Kıskandırma Rehberi',
  'Düğünde Altın Takmadan Sıvışma Sanatı',
  'Kafede Hesap Ödememek İçin Tuvalete Kaçma Teknikleri',
  'Parasızken Zengin ve Havalı Görünme Taktikleri',
  'Kaynanayla Aynı Evde Hayatta Kalma Rehberi',
  'İlk Buluşmada Soğanlı Lahmacun Yenir Mi Tartışması',
  'WhatsApp’ta Mavi Tik Kapatıp Ghostlama Sanatı',
  'Diyet Bozduktan Sonra Gece 02.00 Buzdolabı Baskını',
  'İkinci El Uygulamasında Ölücülerle Pazarlık Taktikleri',
  'Arkadaşa Borç Vermemek İçin Bahane Üretme Sanatı',
  'Plajda Göbeği İçeri Çekerek Nefes Almadan Yürüme Rehberi',
  'Spor Salonuna Yazılıp Sadece Ayna Fotoğrafı Çekme Sanatı',
  'Kellik ve Göbek Saklama İllüzyonları',
  'Dedikodu Yaparken Yakalanınca Konuyu Çevirme Teknikleri',
  'Misafirlikte Tıkanan Tuvaletten Sessizce Kurtulma Rehberi',
  'Patronun Yanında Aşırı Yoğunmuş Gibi Görünme Taktikleri',
  'Evde Kalmış Bekarlar İçin Görücüye Çıkma Tüyoları',
  'Trafikte Haksızken Zeytinyağı Gibi Üste Çıkma Sanatı',
  'Bayramda Akrabaların "Evlilik Ne Zaman?" Sorusundan Kaçış',
  'Hoşlandığın Kişinin 5 Yıl Önceki Fotoğrafını Beğendikten Sonra Yapılacaklar',
];

/**
 * 28 aktif, diyalog enerjisi yüksek tavır/duygu — 4 zıt enerji grubuna ayrılmıştır.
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
  'şemsiye', 'köpük', 'kopmak', 'kel', 'kıvırmak', 'sızmak', 'büzüşmek',
  'salya', 'çapak', 'tıpa', 'hortum', 'kelepçe', 'fitil', 'kütük', 'patlak',
  'pörsümek', 'sıvışmak', 'yapışmak', 'yalamak', 'tıkanmak', 'fırlamak',
  'çırpınmak', 'yalvarmak', 'terlemek', 'kokmak', 'gevşek', 'cıvık',
  'kayınço', 'bacanak', 'eltiler', 'peruk', 'naftalin', 'atlet', 'cacık',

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
 * 'Gizli Dert' modu için 24 oynanabilir gizli takıntı!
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
 * 30 YÜZ YÜZE OYNANABİLİR SAHNE (Asimetrik 4 arketip rol ile %100 hizalı).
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

export function dealContrastingEmotions(count: PlayerCount): string[] {
  const groups: EmotionGroup[] = shuffleArray(['ustun', 'sikisan', 'sinsi', 'duygusal']);
  return Array.from({ length: count }, (_, idx) => {
    const group = groups[idx % groups.length];
    const candidates = EMOTIONS.filter((e) => e.group === group);
    return shuffleArray(candidates)[0].label;
  });
}

export function getTotalCardCount(playerCount: PlayerCount, turns: TurnsPerPlayer): number {
  return playerCount === 1 ? turns * 2 : playerCount * turns;
}

/** Verilen adımda sözün hangi oyuncuda (koltukta) olduğunu döndürür. */
export function getTurnOwner(
  mode: GameMode,
  playerCount: PlayerCount,
  steps: StageStep[],
  stepIndex: number
): 0 | 1 | 2 | 3 {
  if (mode === 'radyo') return steps[stepIndex]?.speakerIdx ?? 0;
  return (playerCount > 1 ? stepIndex % playerCount : 0) as 0 | 1 | 2 | 3;
}

/**
 * Radyo Zaplama modu için toplam kanal değişimi sayısı.
 */
export function getTotalRadioTurns(playerCount: PlayerCount, turns: TurnsPerPlayer): number {
  return playerCount === 1 ? (turns + 1) * 2 : playerCount * (turns + 1);
}

/**
 * Radyo Zaplama için:
 * - İlk sözü her zaman 0. spiker (1. Oyuncu) açılış kelimesiyle başlatır.
 * - Sonraki geçişler 3–15 saniye (3000–15000 ms) arasında TAMAMEN RASTGELE sürelerde yanar!
 * - Asla üst üste aynı spikere yanmaz; 3–4 kişide kime yanacağı tahmin edilemez ama toplamda herkes eşit süre alır.
 */
export function buildRadioSchedule(
  stationCount: number,
  totalTurns: number
): Array<{ speakerIdx: 0 | 1 | 2 | 3; durationMs: number }> {
  const indices = Array.from({ length: stationCount }, (_, i) => i as 0 | 1 | 2 | 3);
  const order: Array<0 | 1 | 2 | 3> = [];

  while (order.length < totalTurns) {
    let bag: Array<0 | 1 | 2 | 3>;
    if (order.length === 0) {
      // İlk söz her zaman 0. spikerde başlar (açılış kelimesini kullanması için)
      const rest = shuffleArray(indices.slice(1));
      bag = [0, ...rest];
    } else {
      bag = shuffleArray(indices);
      const prev = order[order.length - 1];
      if (bag[0] === prev && bag.length > 1) {
        [bag[0], bag[1]] = [bag[1], bag[0]];
      }
    }
    for (const sp of bag) {
      if (order.length < totalTurns) order.push(sp);
    }
  }

  return order.map((speakerIdx, idx) => ({
    speakerIdx,
    // İlk cümlede açılış kelimesini rahat kurabilsin diye 6–12 sn, sonrasında tam 3–15 sn arası rastgele!
    durationMs:
      idx === 0
        ? 6000 + Math.floor(Math.random() * 6001)
        : 3000 + Math.floor(Math.random() * 12001),
  }));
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
