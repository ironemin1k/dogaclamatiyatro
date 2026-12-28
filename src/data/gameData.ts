import type {
  CardColorToken,
  EmotionItem,
  GenreItem,
  ScenarioItem,
  SpeedSetting,
} from '../types/game';

/**
 * 15 keskin, rol yapması kolay ve komedi potansiyeli yüksek janra.
 */
export const GENRES: GenreItem[] = [
  { id: 'asiret', label: 'Aşiret Dizisi', icon: '🐎', hint: 'Ağır bakışlar: "Bu konakta kararım kesindir!"' },
  { id: 'anime', label: 'Anime', icon: '⚡', hint: 'Epik şaşkınlık: "Ne?! Bu imkansız!"' },
  { id: 'yesilcam', label: 'Yeşilçam', icon: '🎬', hint: 'Melodram: "Yapma! Bunu bana yapamazsın!"' },
  { id: 'polisiye', label: 'Polisiye Sorgu', icon: '🕵️', hint: 'Gerilim: "Doğruyu söyle, o gece neredeydin?"' },
  { id: 'korku', label: 'Korku Filmi', icon: '👻', hint: 'Fısıldayarak: "Arkamızda biri mi var?"' },
  { id: 'romkom', label: 'Romantik Komedi', icon: '💘', hint: 'Tatlı sakarlık, utangaç gülümseme.' },
  { id: 'haber', label: 'Son Dakika Haber', icon: '📺', hint: 'Canlı yayın ciddiyeti: "Gelişmeler sıcak!"' },
  { id: 'standup', label: 'Stand-Up', icon: '🎤', hint: 'Alaycı, gözlemci, seyirciye göz kırpar gibi.' },
  { id: 'spor', label: 'Maç Spikeri', icon: '⚽', hint: '90. dakika derbi heyecanıyla anlat!' },
  { id: 'western', label: 'Western', icon: '🤠', hint: 'Kısık gözler: "Bu kasaba ikimize de dar."' },
  { id: 'yarisma', label: 'Kavgalı Yarışma', icon: '🔥', hint: 'İtiraf odası: "Oyun oynamaya gelmedim!"' },
  { id: 'mahkeme', label: 'Mahkeme Salonu', icon: '⚖️', hint: 'Savcı-sanık: "İtiraz ediyorum hakim bey!"' },
  { id: 'muzikal', label: 'Müzikal', icon: '🎵', hint: 'Cümleleri hafif şarkı söyler gibi abart!' },
  { id: 'burokrasi', label: 'Aşırı Resmi Bürokrasi', icon: '🥸', hint: 'Buz gibi devlet dili: "Dilekçeniz inceleniyor."' },
  { id: 'casus', label: 'Fısıldayan Casuslar', icon: '🤫', hint: 'Etrafı kolaçan edip gizli görevdeymiş gibi.' },
];

/**
 * Oyuncuya cümle vermez; sadece nasıl söyleyeceğini gösteren kısa duygu/ton.
 */
export const EMOTIONS: EmotionItem[] = [
  { label: '😬 Gergin & Kibar' },
  { label: '😌 Aşırı Rahat' },
  { label: '🤫 Fısıldayarak' },
  { label: '🤯 Şok Olmuş' },
  { label: '😒 Hafif Bıkmış' },
  { label: '🤨 Şüpheci' },
  { label: '😏 İnce Alaycı' },
  { label: '🥺 Mahcup' },
  { label: '😎 Aşırı Cool' },
  { label: '😱 Çaktırmadan Panik' },
  { label: '😤 Sabrı Taşıyor' },
  { label: '🤩 Aşırı Heyecanlı' },
  { label: '🏃 Çok Acelesi Var' },
  { label: '🥶 Soğukkanlı' },
  { label: '🥰 Gönül Alır Gibi' },
  { label: '👑 Otoriter' },
  { label: '🎙️ Tane Tane' },
  { label: '😔 Hayal Kırıklığı' },
];

/**
 * TAMAMEN RASTGELE gelen, basit, somut ve cümle içinde geçirilmesi
 * hem kolay hem aşırı komik kelimeler (cümle YOK!).
 */
export const WORDS: string[] = [
  // Basit Fiiller
  'sevmek', 'atmak', 'kaçmak', 'unutmak', 'koklamak', 'ısırmak', 'saklamak',
  'patlamak', 'düşmek', 'sürünmek', 'ağlamak', 'yalamak', 'sıkışmak', 'kopmak',
  'boğulmak', 'zıplamak', 'terlemek', 'yalvarmak', 'sıvışmak', 'fısıldamak',
  'sarılmak', 'şımarmak', 'çırpınmak', 'saklanmak', 'kıskanmak', 'esnemek',
  'horlamak', 'hapşırmak', 'tıkanmak', 'kaynamak', 'donmak', 'erimek',

  // Basit Sıfatlar
  'kel', 'ıslak', 'tuzlu', 'bayat', 'yapışkan', 'cıvık', 'paslı', 'çürük',
  'çıplak', 'gıcık', 'sinsi', 'terli', 'yamuk', 'keskin', 'peltek', 'korkak',
  'cimri', 'şapşal', 'deli', 'tüylü', 'sahte', 'şüpheli', 'kıvırcık', 'sivri',
  'buruşuk', 'yağlı', 'ekşi', 'acı', 'buz gibi', 'sırılsıklam', 'morarmış', 'dökülmüş',

  // Somut Komik Nesneler & Yiyecekler (1–2 kelime)
  'maden suyu', 'kornişon turşusu', 'kırmızı papatya', 'terlik', 'mandal', 'çorap',
  'leblebi', 'diş macunu', 'şemsiye', 'tost', 'karpuz', 'musluk', 'ampul',
  'balkon', 'çaydanlık', 'patates', 'yastık', 'fermuar', 'tencere', 'kaşık',
  'pijama', 'kaktüs', 'çamaşır', 'sabun', 'sucuk', 'peynir', 'börek', 'lahmacun',
  'simit', 'kahve telvesi', 'salatalık', 'sarımsak', 'soğan', 'ketçap', 'mayonez',
  'limon', 'balon', 'düdük', 'ayna', 'tarak', 'kavanoz', 'poşet', 'koli bandı',
  'şarj kablosu', 'kumanda', 'anahtar', 'cüzdan', 'bavul', 'halı', 'perde',
  'merdiven', 'çöp', 'kedi', 'papağan', 'ördek', 'kurbağa', 'solucan', 'karınca',
  'kestane', 'fıstık', 'çekirdek', 'şeker', 'tuzluk', 'peçete', 'pipet', 'bardak',
  'tava', 'buzdolabı', 'süpürge', 'paspas', 'kova', 'hortum', 'sakız', 'nane',
  'tarçın', 'biber', 'domates', 'biberon', 'gözlük', 'şapka', 'eldiven', 'atkı',
  'kravat', 'düğme', 'iğne', 'iplik', 'makas', 'cetvel', 'silgi', 'fırça',
  'mum', 'çakmak', 'kibrit', 'fener', 'pil', 'saat', 'zil', 'kilit', 'zincir',
  'çivi', 'çekiç', 'tırmık', 'saksı', 'toprak', 'yaprak', 'yüzük', 'bilezik',
  'parfüm', 'kolonya', 'krem', 'köpük', 'çamur', 'gölge', 'rüzgar', 'karabiber',
  'kekik', 'sirke', 'pekmez', 'yoğurt', 'ayran', 'şalgam', 'lokum', 'helva',
  'kadayıf', 'pırasa', 'brokoli', 'ıspanak', 'mantar', 'kıvırcık marul', 'avokado',
  'ananas', 'muz kabuğu', 'kedi kumu', 'sıra numarası', 'ıslak mendil', 'sarı bez',
  'plastik sandalye', 'termos', 'kaşkol', 'büyüteç', 'kask', 'can simidi', 'havlu',
  'saç tokası', 'tırnak makası', 'buz kalıbı', 'hamur', 'sıcak su torbası', 'tebeşir',
  'papyon', 'tükenmez kalem', 'şırınga', 'alçı', 'pamuk', 'yara bandı', 'sarımsaklı yoğurt',
  'bisküvi', 'çubuk kraker', 'patlamış mısır', 'gazoz kapağı', 'dondurma külahı',

  // Somut Durum / Yer / Kişi İsimleri
  'düğün', 'taksit', 'komşu', 'kaynana', 'enişte', 'muhtar', 'çırak', 'şahit',
  'garanti', 'indirim', 'bahşiş', 'reçete', 'dişçi', 'berber', 'taksi', 'vapur',
  'otobüs', 'tünel', 'bodrum', 'çatı', 'asansör', 'lavabo', 'duş', 'pencere',
];

/**
 * Yüz yüze, beden diliyle oynaması ve izlemesi gerçekten zevkli 30 sahne.
 * (Telefon ekranı/WhatsApp/ses kaydı gibi oynaması sıkıcı durumlar çıkarıldı.)
 */
export const SCENARIOS: ScenarioItem[] = [
  {
    title: 'İlk Buluşmada Reddedilen Kart',
    text: 'Şık restoranda ilk buluşma. Hesap geldi, kart iki kez reddetti, nakit yok ve karşı taraf gözünün içine bakıyor.',
    soloText: 'Şık mekanda ilk buluşmadasın, kartın reddedildi ve nakit yok. Garsona ve karşına durumu kurtar.',
    roles: ['Moraran Kişi', 'İlk Buluşma', 'Sabırlı Garson', 'Yan Masa'],
  },
  {
    title: 'Hamile Sanıp Yer Vermek',
    text: 'Kalabalık metroda kadına yer verdin, "hamile değilim" dedi. İkiniz de aynı durakta ineceksiniz.',
    soloText: 'Metroda birine hamile sanıp yer verdin, "değilim" dedi. Toparlamaya çalış.',
    roles: ['Yer Veren', 'Bozulan Yolcu', 'Gülmeye Başlayan', 'Yaşlı Teyze'],
  },
  {
    title: 'Misafirlikte Tıkanan Tuvalet',
    text: 'İlk kez gittiğin sevgilinin ailesinin evindesin. Sifon çekince su yükselmeye başladı ve kapıda babası bekliyor!',
    soloText: 'İlk kez gittiğin misafirlikte tuvalet tıkandı. Ev sahibine soğukkanlılıkla söyle.',
    roles: ['Çaresiz Misafir', 'Ev Sahibi Baba', 'Endişeli Sevgili', 'Meraklı Anne'],
  },
  {
    title: 'Arkadaşın Berbat Yemeği',
    text: 'Arkadaşın 3 saat uğraşıp aşırı tuzlu ve yanık bir yemek yaptı. Gözünün içine bakıp "nasıl olmuş?" diye soruyor.',
    soloText: 'Arkadaşının yaptığı yemek yenmeyecek kadar kötü ama aşırı gururlu. Kırmadan idare et.',
    roles: ['Gururlu Aşçı', 'Yemeye Çalışan', 'Su Yetiştiren', 'Dürüst Arkadaş'],
  },
  {
    title: 'İsmini 3 Kez Unutmak',
    text: 'Yeni tanıştığın kişi adını 3 kez söyledi, dördüncü kez soramıyorsun ama şimdi başkasına tanıştırman lazım!',
    soloText: 'Karşındakinin adını 3 kez unuttun. Dördüncü kez sormadan çaktırmadan öğren.',
    roles: ['İsmi Unutan', 'Alıngan Tanıdık', 'Yeni Gelen Arkadaş', 'Kurtarıcı Eş'],
  },
  {
    title: 'Sevgilinin Annesine "Anne" Demek',
    text: 'İlk aile tanışmasında masada ağzından yanlışlıkla "Anne tuzu uzatsana" çıktı. Tüm masa 5 saniye sustu!',
    soloText: 'Sevgilinin annesine ilk tanışmada "anne" dedin ve herkes sustu. Buz gibi havayı erit.',
    roles: ['Sakar Tanışan', 'Şaşkın Anne', 'Ciddi Baba', 'Gülmemeye Çalışan Sevgili'],
  },
  {
    title: 'Ciddi Anda Gülme Krizi',
    text: 'Çok resmi ve sessiz bir toplantı/tören ortasındasın. Yanındaki saçma bir şey fısıldadı ve gülme krizi kilitlendi!',
    soloText: 'Çok ciddi bir törendesin ama gülme krizi tuttu. Herkes sana bakıyor!',
    roles: ['Kriz Geçiren', 'Suçlu Arkadaş', 'Ciddi Müdür', 'Şaşkın Katılımcı'],
  },
  {
    title: 'Ödünç Gözlüğü Kırmak',
    text: 'Arkadaşının çok değer verdiği gözlüğü/kulaklığı ödünç aldın ve üstüne oturup kırdın. Yüz yüze teslim anı.',
    soloText: 'Arkadaşının emanet ettiği gözlüğü kırdın. Yüz yüze oturup söyle.',
    roles: ['Emaneti Kıran', 'Şüpheci Sahip', 'Olayı Bilen', 'Tamirci'],
  },
  {
    title: 'Bayram Sofrası Sorgusu',
    text: 'Tüm akrabalar masada susup aynı anda sordu: "Ee iş güç ne oldu? Evlilik ne zaman?"',
    soloText: 'Bayram sofrasında tüm sülale evlilik ve maaş soruyor. Zarifçe sıyrıl.',
    roles: ['Terleyen Genç', 'Israrcı Teyze', 'Kıyaslayan Amca', 'Kurtaran Anne'],
  },
  {
    title: 'Kasada Yarısını Geri Bırakmak',
    text: 'Markette sepeti doldurdun ama kasa toplamı bütçenin iki katı çıktı. Arkada sıra beklerken ürün elemen lazım.',
    soloText: 'Markette kasa toplamı çok fazla çıktı, arkada sıra var ve ürün bırakmak zorundasın.',
    roles: ['Utanan Müşteri', 'Kasiyer', 'Sabırsız Arka Sıra', 'Fiyat Soran Eş'],
  },
  {
    title: 'Asansörde Garip Ses',
    text: 'Daracık asansörde kilitli gibi bekliyorsunuz ve ortada aşırı garip bir ses duyuldu. Herkes birbirine bakıyor.',
    soloText: 'Dar asansörde yabancı biriyleyken garip bir ses çıktı. Suçu başka şeye at.',
    roles: ['Suçlu Görünen', 'Tiksinen Yabancı', 'Şüpheci Komşu', 'Gülmekten Patlayan'],
  },
  {
    title: 'Hastayım Deyip Mekanda Yakalanmak',
    text: 'Patronuna/arkadaşına "hastayım yatıyorum" dedin ama kafede otururken tam kapıdan girdi!',
    soloText: '"Hastayım" dediğin kişi seni kafede yakaladı. İnandırıcı şekilde kurtar.',
    roles: ['Yakalanan', 'Bozulan Patron', 'Suç Ortağı', 'Garson'],
  },
  {
    title: 'Hediye Geri Dönüşüm Kazası',
    text: 'Geçen yıl sana verilen ve hiç beğenmediğin hediyeyi unutup tekrar aynı kişiye paketleyip verdin!',
    soloText: 'Geçen yıl sana alınan hediyeyi unutup yine aynı kişiye verdin. Paketi açtı!',
    roles: ['Hediye Veren', 'Dumur Olan Sahip', 'Olayı Çözen Kardeş', 'Fotoğrafçı'],
  },
  {
    title: 'Berberde Horlayarak Uyanmak',
    text: 'Berber koltuğunda sızıp kendi horlamana uyandın. Herkes aynadan seni izliyor ve tıraş yarım!',
    soloText: 'Berber koltuğunda horlayarak uyandın. Hiçbir şey olmamış gibi devam et.',
    roles: ['Uykulu Müşteri', 'Şaşkın Berber', 'Sırıtan Çırak', 'Sıradaki Müşteri'],
  },
  {
    title: 'Yanlış Düğün Salonu',
    text: 'Bir saat halay çekip pasta yedikten sonra aslında yan salondaki düğüne geldiğini fark ettin!',
    soloText: 'Yanlış düğünde pasta yedikten sonra durumu fark ettin. Gelinin babası soruyor!',
    roles: ['Misafir Sanılan', 'Şüpheci Baba', 'Mahcup Arkadaş', 'Düğün Fotoğrafçısı'],
  },
  {
    title: 'Arkada Oturan Kişinin Dedikodusu',
    text: 'Masada biri hakkında ağır atıp tutarken arkanı döndün: tam arkadaki masada oturuyormuş!',
    soloText: 'Biri hakkında konuşurken tam arkanda olduğunu fark ettin. Toparla.',
    roles: ['Atıp Tutan', 'Her Şeyi Duyan', 'Uyaran Arkadaş', 'Garson'],
  },
  {
    title: 'Spor Salonunda Bar Altında Kalmak',
    text: 'Havalı görünmek isterken gereğinden ağır bastın, bar göğsünde kaldı. Yabancıdan yardım istemek zorundasın!',
    soloText: 'Spor salonunda ağırlığın altında kaldın. Havalı görünerek yardım iste.',
    roles: ['Sıkışan Sporcu', 'Soğukkanlı Yardımcı', 'Meraklı Eğitmen', 'İzleyen'],
  },
  {
    title: 'Alacaklıya Kafede Denk Gelmek',
    text: 'Aylardır borcunu ödemediğin kişiyle en lüks kafede elinde pahalı kahveyle burun buruna geldin!',
    soloText: 'Borçlu olduğun arkadaşın seni lüks kafede yakaladı. Açıkla!',
    roles: ['Borçlu', 'Alacaklı', 'Ismarlayan Arkadaş', 'Barista'],
  },
  {
    title: 'İmzası Tutmamak',
    text: 'Noterde attığın imza kimliktekiyle hiç benzemiyor. Görevli "Bu siz misiniz?" diye şüpheyle bakıyor.',
    soloText: 'İmzan kimliktekiyle hiç tutmuyor, görevli şüpheleniyor. İnandırmaya çalış.',
    roles: ['Şüpheli Vatandaş', 'Kuralcı Memur', 'Kefil Arkadaş', 'Güvenlik'],
  },
  {
    title: 'Kuaför Bahşiş İkilemi',
    text: 'Saçın berbat oldu ama kuaför aynayı tutup gururla "harika oldu!" diyor ve bahşiş bekliyor.',
    soloText: 'Saçın berbat oldu ama kuaför aşırı mutlu ve bahşiş bekliyor. Kırmadan tepki ver.',
    roles: ['Ağlayacak Müşteri', 'Gururlu Kuaför', 'Yalancı Öven Arkadaş', 'Kasacı'],
  },
  {
    title: 'Taksiciyle Zoraki Tartışma',
    text: 'Taksici aşırı alakasız ve gergin bir konuda senden kesin taraf olmanı bekliyor. Kırmızı ışıkta kaldınız!',
    soloText: 'Taksici garip bir konuda fikrini soruyor, sinirlendirmeden orta yolu bul.',
    roles: ['Sakin Yolcu', 'İddialı Taksici', 'Arkadaş', 'Korna Çalan'],
  },
  {
    title: 'Doktorun Kötü Şakası',
    text: 'Tahlile bakarken doktor "işin zor, yapacak bir şey yok" diye buz gibi şaka yaptı, sen gerçek sanıp yıkıldın!',
    soloText: 'Doktor kötü bir şaka yaptı ve sen gerçek sandın. Sonuç tertemizmiş!',
    roles: ['Şakacı Doktor', 'Yıkılan Hasta', 'Panikleyen Yakını', 'Hemşire'],
  },
  {
    title: 'Uçakta Yanlış Koltuk',
    text: 'Uçakta birinin cam kenarı koltuğuna yerleşip uyudun. Sahibi gelip "orada ben oturuyorum" dedi!',
    soloText: 'Uçakta başkasının koltuğuna uyuyakaldın. Sahibi geldi, tatlıca kalk.',
    roles: ['Yanlış Oturan', 'Koltuk Sahibi', 'Hostes', 'Yan Koltuk'],
  },
  {
    title: 'Müzayedede Yanlışlıkla El Kaldırmak',
    text: 'Esnerken veya arkadaşını selamlarken elin havada kaldı ve aşırı pahalı bir tablo üstüne kaldı!',
    soloText: 'Müzayedede yanlışlıkla el kaldırdın ve pahalı bir eser sana kaldı. İptal ettirmeye çalış.',
    roles: ['Panikleyen Alıcı', 'Coşkulu Müzayedeci', 'Gülen Arkadaş', 'Rakip Teklifçi'],
  },
  {
    title: 'İkinci El Pazarlığı',
    text: 'İkinci el eşya satmak için buluştun, alıcı yüz yüze gelince ilan fiyatının yarısını teklif ediyor!',
    soloText: 'İkinci el satışta alıcı yarı fiyat teklif etti. Kırmadan ama kararlıca reddet.',
    roles: ['Satıcı', 'Pazarlıkçı Alıcı', 'Karışan Arkadaş', 'Çaycı'],
  },
  {
    title: 'Karanlıkta Hırsız Sanılan Kişi',
    text: 'Gece mutfakta su içerken biri elinde terlik/tavayla hırsız sanıp üstüne yürüdü!',
    soloText: 'Gece mutfağa indin ve evde biri seni hırsız sanıp ışık açtı. Açıkla!',
    roles: ['Korkutan Kişi', 'Su İçmeye İnen', 'Uykulu Ev Arkadaşı', 'Komşu'],
  },
  {
    title: 'Eski Sevgiliyle Halayda Yan Yana',
    text: 'Düğünde halay başındasın, gözünü açtın ki elini tuttuğun kişi eski sevgilin! Şarkı daha 5 dakika sürecek.',
    soloText: 'Düğünde halayda eski sevgilinle yan yana düştün. Elini bırakmadan durumu idare et.',
    roles: ['Halaydaki Sen', 'Eski Sevgili', 'Mendil Sallayan Amca', 'Şaşkın Arkadaş'],
  },
  {
    title: 'Fırında Son Simit',
    text: 'Sabah fırında tek bir sıcak simit kalmış, aynı anda eller uzatıldı. Nezaket savaşı başlıyor!',
    soloText: 'Fırında tek bir simit kaldı, yanındakiyle aynı anda el uzattınız. Pazarlık et.',
    roles: ['Aç Sabahçı', 'Diğer Müşteri', 'Fırıncı', 'Mahalle Teyzesi'],
  },
  {
    title: 'Oto Tamirci Pazarlığı',
    text: 'Sadece yağ değişimi için girildi ama usta bir sürü gizemli parça saymaya başladı.',
    soloText: 'Sadece yağ değişimi için girdin, usta ekstra masraf çıkardı. Pazarlık et.',
    roles: ['Araç Sahibi', 'Tecrübeli Usta', 'Çırak', 'Kasa Görevlisi'],
  },
  {
    title: 'Duvara Bakan Otel Odası',
    text: 'Deniz manzaralı diye alınan oda duvarı görüyor. Resepsiyonda kibar ama kararlı değişim isteniyor.',
    soloText: 'Otelde deniz manzaralı oda aldın ama cam duvarı görüyor. Oda değişimi iste.',
    roles: ['Yorgun Misafir', 'Kibar Resepsiyonist', 'Otel Müdürü', 'Yol Arkadaşı'],
  },
];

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
