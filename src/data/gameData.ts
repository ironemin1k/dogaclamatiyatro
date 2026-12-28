import type {
  CardColorToken,
  EmotionItem,
  GenreItem,
  ScenarioItem,
  SpeedSetting,
} from '../types/game';

/**
 * 15 keskin, rol yapması en kolay ve komedi potansiyeli en yüksek janra.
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
 * Tek kelimenin üstünde duran kısa, net ve oynanabilir duygu/ton etiketleri.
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
 * 28 gerçek yaşanmış, sosyal anksiyete azdıran, morartıcı ve dumur edici durum.
 * Her senaryonun kelimeleri doğrudan o duruma özel, ince hesaplı ve sinerjiktir.
 */
export const SCENARIOS: ScenarioItem[] = [
  {
    title: 'İlk Buluşmada Reddedilen Kart',
    text: 'Şık restoranda ilk buluşma. Hesap geldi, kart iki kez "red" verdi, nakit yok ve karşı taraf gözünün içine bakıyor.',
    soloText: 'Şık mekanda ilk buluşmadasın, kartın iki kez reddedildi ve nakit yok. Karşına ve garsona durumu kurtar.',
    roles: ['Moraran Kişi', 'Karşıdaki (İlk Buluşma)', 'Sabırlı Garson', 'Yan Masa'],
    words: [
      'temassız bozuk herhalde', 'banka beni engellemiş', 'şifre mi değişti',
      'hesabı sonra atsam', 'telefondan havale', 'üstü kalsın diyecektim',
      'normalde hiç olmaz', 'bi dakka limit', 'sadece su içtim', 'seni mahcup ettim',
    ],
  },
  {
    title: '2018 Fotoğrafı Beğeni Kazası',
    text: 'Gece 03.00’te stalk yaparken hoşlandığın kişinin 7 yıllık fotoğrafını yanlışlıkla beğendin. Geri aldın ama ertesi gün yüz yüze geldiniz.',
    soloText: 'Hoşlandığın kişinin 2018 fotoğrafını yanlışlıkla beğendin, ertesi gün karşılaştınız. Çaktırmadan açıkla.',
    roles: ['Stalkçı', 'Fotoğrafın Sahibi', 'Gülmeye Başlayan Arkadaş', 'Olaya Şahit Kişi'],
    words: [
      'telefon elimden kaydı', 'ekranı siliyordum', 'kardeşim bakmış',
      'senin profil miydi', 'bildirim geldi mi', 'saat geç olmuştu',
      'tesadüfen düştü', 'çok güzel çıkmışsın ama', 'parmak kalın benim', 'yüzümü nereye saklasam',
    ],
  },
  {
    title: 'Hamile Sanıp Yer Vermek',
    text: 'Kalabalık metroda kadına yer verdin, "hamile değilim sadece yemek yedim" dedi. İkiniz de aynı durakta ineceksiniz!',
    soloText: 'Metroda birine hamile sanıp yer verdin ama "değilim" dedi. Yer yarılsa da içine girsem anını oynat.',
    roles: ['Yer Veren', 'Bozulan Yolcu', 'Kıs Kıs Gülen Arkadaş', 'Yaşlı Teyze'],
    words: [
      'saygımdan kalktım', 'ben zaten inecektim', 'yorgun görünüyordunuz',
      'yanlış anladınız', 'oturmayacaksanız ben oturayım', 'hava baya sıcak',
      'bu durak benim', 'ayakta durmak sağlıklı', 'gözüm dalmış', 'pardon ya valla',
    ],
  },
  {
    title: 'Misafirlikte Tıkanan Tuvalet',
    text: 'İlk kez gittiğin sevgilinin ailesinin evindesin. Tuvaletten çıktın ama sifon çekince su yükselmeye başladı. Kapıda babası bekliyor!',
    soloText: 'İlk kez gittiğin misafirlikte tuvalet tıkandı ve su yükseliyor. Ev sahibine soğukkanlılıkla söyle.',
    roles: ['Çaresiz Misafir', 'Ev Sahibi Baba', 'Endişeli Sevgili', 'Meraklı Anne'],
    words: [
      'sifon biraz nazlıymış', 'pompa nerede duruyor', 'su basıncı düşük',
      'benden önce de öyleydi', 'tamirci mi çağırsak', 'elimi yıkarken oldu',
      'çok mahcup oldum', 'hemen kurularım', 'kapıyı kapatayım', 'kimseye söyleme sakın',
    ],
  },
  {
    title: 'Yanlış Gruba Giden Ses Kaydı',
    text: 'Arkadaşın/patronun hakkında 40 saniyelik dedikodu ses kaydı attın ama yanlışlıkla tam onun olduğu gruba gitti!',
    soloText: 'Dedikodu yaptığın ses kaydı tam bahsettiğin kişinin olduğu gruba gitti. Sesli mesajla kıvırmaya çalış.',
    roles: ['Ses Kaydını Atan', 'Hakkında Konuşulan', 'Olayı Kızıştıran', 'Grubun Sessizi'],
    words: [
      'şakaydı o ya', 'başkasından bahsediyordum', 'kesilmiş orası',
      'sen yanlış anladın', 'biz hep öyle şakalaşırız', 'sesim kötü çıkmış',
      'hemen sildim zaten', 'kimse dinlemedi di mi', 'yüz yüze konuşalım', 'kalbini kırmak istemedim',
    ],
  },
  {
    title: 'Arkadaşın Berbat Yemeği',
    text: 'Arkadaşın 3 saat uğraşıp aşırı tuzlu ve yanık bir yemek yaptı. Gözünün içine bakıp "nasıl olmuş?" diye soruyor.',
    soloText: 'Arkadaşının yaptığı yemek yenmeyecek kadar tuzlu ve yanık ama aşırı gururlu. Kırmadan idare et.',
    roles: ['Gururlu Aşçı', 'Yemeye Çalışan', 'Su Yetiştiren', 'Dürüst Arkadaş'],
    words: [
      'tuzu biraz belirgin', 'değişik bir aroma', 'elinize sağlık valla',
      'doymuşum galiba', 'tarifi nereden aldın', 'ilk deneme için cesur',
      'bir bardak su daha', 'soğuyunca daha iyi', 'restoran gibi olmuş', 'kalanını paket yapma',
    ],
  },
  {
    title: 'İsmini 3 Kez Unutmak',
    text: 'Yeni tanıştığın kişi adını 3 kez söyledi, dördüncü kez soramıyorsun. Ama şimdi seni başkasına tanıştırman lazım!',
    soloText: 'Karşındakinin adını 3 kere söyledin ama yine unuttun. Dördüncü kez sormadan öğrenmeye çalış.',
    roles: ['İsmi Unutan', 'Alıngan Tanıdık', 'Yeni Gelen Arkadaş', 'Kurtarıcı Eş'],
    words: [
      'nasıl yazılıyordu senin', 'kimlikteki tam adın', 'sana nasıl hitap edeyim',
      'arkadaşım seni tanımıyor', 'hafızam balık gibi', 'göbek adın neydi',
      'dilimin ucunda valla', 'bi ara çok duyuyordum', 'lakabın ne senin', 'beni test mi ediyosun',
    ],
  },
  {
    title: 'Sevgilinin Annesine "Anne" Demek',
    text: 'İlk aile tanışmasında masada ağzından yanlışlıkla "Anne tuzu uzatsana" çıktı. Tüm masa 5 saniye sustu!',
    soloText: 'Sevgilinin annesine ilk tanışmada "anne" dedin ve herkes sustu. Buz gibi havayı erit.',
    roles: ['Sakar Tanışan', 'Şaşkın Anne', 'Tek Kaş Kaldıran Baba', 'Gülmemeye Çalışan Sevgili'],
    words: [
      'ağız alışkanlığı işte', 'ev gibi hissettim', 'tuz biraz uzak kaldı',
      'samimi bulduğum için', 'anneme çok benziyosunuz', 'ben bi su içeyim',
      'heyecandan karıştırdım', 'daha yeni tanıştık ama', 'gözler bana döndü', 'normalde böyle demem',
    ],
  },
  {
    title: 'Ciddi Anda Gülme Krizi',
    text: 'Çok resmi ve sessiz bir toplantı/tören ortasındasın. Yanındaki saçma bir şey fısıldadı ve gülme krizi kilitlendi!',
    soloText: 'Aşırı ciddi bir toplantıdasın ama aklına komik bir şey geldi, gülmeni tutamıyorsun. Patron bakıyor!',
    roles: ['Kriz Geçiren', 'Suçlu Arkadaş', 'Ciddi Müdür / Hoca', 'Şaşkın Katılımcı'],
    words: [
      'öksürük tuttu valla', 'boğazıma kaçtı', 'gözüm yaşardı',
      'yüzüme bakma lütfen', 'aşırı ciddi bi konu', 'not alıyordum aslında',
      'dışarı çıksam olur mu', 'hapşıracak gibi oldum', 'bir saniye nefesim', 'hiç komik değil',
    ],
  },
  {
    title: 'Ödünç Alıp Bozmak',
    text: 'Arkadaşının çok değer verdiği gözlüğü/kulaklığı ödünç aldın ve üstüne oturup kırdın. Şimdi geri verme anı.',
    soloText: 'Arkadaşının emanet ettiği değerli kulaklığı kırdın. Yüz yüze oturup söylemen gerekiyor.',
    roles: ['Emaneti Kıran', 'Şüpheci Sahip', 'Olayı Bilen Üçüncü Kişi', 'Tamirci'],
    words: [
      'zaten gevşekmiş biraz', 'elimde kaldı resmen', 'yenisini alırım söz',
      'yapıştırınca geçer mi', 'nasıl oldu anlamadım', 'bana kızma lütfen',
      'çok kötü denk geldi', 'garantisi var mı', 'bi parçası eksik', 'gözlerime bakıp söyle',
    ],
  },
  {
    title: 'Bayram Sofrası Sorgusu',
    text: 'Tüm akrabalar masada susup aynı anda sordu: "Ee iş güç ne oldu? Evlilik ne zaman?"',
    soloText: 'Bayram sofrasında tüm sülale sana "Evlilik ne zaman, maaş ne kadar?" diye soruyor. Zarifçe sıyrıl.',
    roles: ['Terleyen Genç', 'Israrcı Teyze', 'Kıyaslayan Amca', 'Kurtaran Anne'],
    words: [
      'nasip kısmet bu işler', 'kariyere odaklandım', 'daha çok gencim',
      'kuzene de sorsanıza', 'piyasa çok karışık', 'haberiniz olur ilk',
      'mutluyum böyle valla', 'tatlı güzel olmuş', 'ben bi çay koyayım', 'konuyu kapatalım mı',
    ],
  },
  {
    title: 'Kasada Yarısını Geri Bırakmak',
    text: 'Markette sepeti doldurdun ama kasa toplamı bütçenin iki katı çıktı. Arkada 10 kişi beklerken ürün elemen lazım.',
    soloText: 'Markette kasa toplamı çok fazla çıktı, arkada sıra var ve ürün geri bırakmak zorundasın.',
    roles: ['Utanan Müşteri', 'Bekleyen Kasiyer', 'Sabırsız Arka Sıra', 'Fiyat Soran Eş'],
    words: [
      'etikette farklı yazıyordu', 'bunu çıkaralım lütfen', 'sadece ekmek yeter',
      'kartta limit kalmamış', 'ikinciye indirim yok mu', 'bunu almasam da olur',
      'arkadakiler kusura bakmasın', 'poşet de istemiyorum', 'en pahalısı hangisiymiş', 'bir dahaki sefere',
    ],
  },
  {
    title: 'Ekran Yansıtma Kazası',
    text: 'Ailenle/ofisle otururken telefon yanlışlıkla TV’ye bağlandı ve en utanç verici son açık sekme dev ekrana düştü!',
    soloText: 'Telefonun yanlışlıkla salon TV’sine yansıdı ve son araman dev ekranda göründü. Toparla!',
    roles: ['Panikleyen Sahip', 'Gözünü Kısan Baba/Müdür', 'Kıs Kıs Gülen Kardeş', 'Kumandayı Arayan'],
    words: [
      'reklam çıktı kesin', 'yanlış tuşa bastım', 'virüs bulaşmış buna',
      'arkadaşım link atmış', 'kapatın şunu çabuk', 'internetten kaynaklı',
      'o benim telefon değil', 'ekranı donduralım', 'kimse bakmasın', 'meraktan bakmıştım',
    ],
  },
  {
    title: 'Asansörde Garip Ses',
    text: 'Daracık asansörde kilitli gibi bekliyorsunuz ve ortada aşırı garip bir ses duyuldu. Herkes birbirine şüpheyle bakıyor.',
    soloText: 'Dar asansörde yabancı biriyleyken garip bir ses çıktı ve sana baktı. Suçu ayakkabına/halata at.',
    roles: ['Suçlu Görünen', 'Tiksinen Yabancı', 'Şüpheci Komşu', 'Gülmekten Patlayan'],
    words: [
      'ayakkabım gıcırdadı', 'bu asansör çok eski', 'kablo sesi geldi',
      'kaçıncı katta iniyosunuz', 'benimle alakası yok', 'kim yaptıysa ayıp',
      'nefesimizi tutalım', 'düğme bozuk herhalde', 'kapı açılsa keşke', 'hava baya basık',
    ],
  },
  {
    title: 'Hastayım Deyip Mekanda Yakalanmak',
    text: 'Patronuna/arkadaşına "hastayım yatıyorum" dedin ama başka bir arkadaşla kafede otururken tam kapıdan girdi!',
    soloText: '"Hastayım gelemeyeceğim" dediğin kişi seni kafede yakaladı. İnandırıcı bir şekilde kurtar.',
    roles: ['Yakalanan', 'Bozulan Arkadaş/Patron', 'Suç Ortağı', 'Garson'],
    words: [
      'doktor hava al dedi', 'ilaç almaya çıktım', 'ben de yeni geldim',
      'ateşim yeni düştü', 'çok kısa oturacaktım', 'sesim kısık zaten',
      'sana yazacaktım tam', 'bu çorba aslında', 'yüzüm bembeyaz di mi', 'ikizim sanmışsındır',
    ],
  },
  {
    title: 'Hediye Geri Dönüşüm Kazası',
    text: 'Geçen yıl sana hediye edilen ve hiç beğenmediğin şeyi unutup tekrar aynı kişiye paketleyip hediye ettin!',
    soloText: 'Geçen yıl sana hediye edilen şeyi unutup yine aynı kişiye hediye ettin. Paketi açınca dondu!',
    roles: ['Sakar Hediye Veren', 'Dumur Olan Sahip', 'Olayı Çözen Kardeş', 'Fotoğraf Çeken'],
    words: [
      'çok benziyo di mi', 'sende de vardı ya', 'ikisi takım olsun',
      'ben bunu yeni aldım', 'paketi ben hazırladım', 'zevkimiz aynıymış',
      'aklıma ilk sen geldin', 'fişini kaybettim ama', 'iade edebilirsin istersen', 'saka yaptım tabii',
    ],
  },
  {
    title: 'Berberde Horlayarak Uyanmak',
    text: 'Berber koltuğunda sızıp kendi horlamana uyandın. Herkes aynadan seni izliyor ve tıraş yarım!',
    soloText: 'Berber koltuğunda uyuyakalıp yüksek sesle horlayarak uyandın. Hiçbir şey olmamış gibi davran.',
    roles: ['Uykulu Müşteri', 'Şaşkın Berber', 'Sırıtıp Duran Çırak', 'Sıradaki Müşteri'],
    words: [
      'dün gece hiç uyumadım', 'koltuk çok rahatmış', 'boğazıma kıl kaçtı',
      'burun eti var bende', 'saç güzel gidiyo mu', 'rüya gördüm herhalde',
      'gözümü dinlendiriyordum', 'kimse duymadı di mi', 'bi kahve alabilir miyim', 'uyumuş muyum ya',
    ],
  },
  {
    title: 'Yanlış Düğün Salonu',
    text: 'Bir saat oturup halay çekip pasta yedikten sonra aslında yan salondaki düğüne geldiğini fark ettin!',
    soloText: 'Yanlış düğünde bir saat eğlenip pasta yedikten sonra durumu fark ettin. Gelinin babası soruyor!',
    roles: ['Misafir Sanılan', 'Şüpheci Baba', 'Mahcup Arkadaş', 'Düğün Fotoğrafçısı'],
    words: [
      'damat tarafındanım ben', 'çocukluk arkadaşıyız aslında', 'kız çok değişmiş',
      'takıyı sonra takıcaktım', 'pasta aşırı güzeldi', 'yan salon muymuş',
      'benim akrabalar nerede', 'isimler çok benziyor', 'mutluluklar dilerim yine de', 'ben bi lavaboya gideyim',
    ],
  },
  {
    title: 'Arkadaşın Eski Sevgilisi',
    text: 'Masada biri hakkında ağır atıp tutarken arkanı döndün: tam arkadaki masada oturuyormuş ve her şeyi duymuş!',
    soloText: 'Biri hakkında konuşurken tam arkanda olduğunu fark ettin. Her şeyi duydu, durumu toparla.',
    roles: ['Atıp Tutan', 'Her Şeyi Duyan', 'Uyarmaya Çalışan Arkadaş', 'Garson'],
    words: [
      'aynı isimde başkası', 'ironi yapıyordum ben', 'övmek istemiştim aslında',
      'duymamış gibi yap', 'hesabı isteyelim mi', 'biz aslında çok severiz',
      'kötü bi niyetim yoktu', 'kulak misafiri olmuşsun', 'kelimeler yanlış çıktı', 'sözümü yanlış anladın',
    ],
  },
  {
    title: 'Spor Salonunda Bar Altında Kalmak',
    text: 'Havalı görünmek isterken gereğinden ağır bastın, bar göğsünde kaldı. Yanındaki yabancıdan yardım istemek zorundasın!',
    soloText: 'Spor salonunda ağırlığın altında kaldın ve kalkamıyorsun. Havalı görünerek yardım iste.',
    roles: ['Sıkışan Sporcu', 'Soğukkanlı Yardımcı', 'Meraklı Eğitmen', 'Video Çeken'],
    words: [
      'ısınma setiydi bu', 'biraz destek verir misin', 'son tekrarda oldu',
      'belim biraz ağrıdı', 'bunu bilerek tutuyorum', 'çekme daha bitmedi',
      'ağırlık kaymış galiba', 'normalde tek elimle', 'sağ ol kral/abla', 'ben kardiyoya geçeyim',
    ],
  },
  {
    title: 'Alacaklıya Kafede Denk Gelmek',
    text: 'Aylardır borcunu ödemediğin arkadaşınla en lüks kafede elinde pahalı kahveyle burun buruna geldin!',
    soloText: 'Borçlu olduğun arkadaşın seni elinde pahalı kahveyle lüks kafede yakaladı. Açıkla!',
    roles: ['Borçlu', 'Alacaklı', 'Kahveyi Ismarlayan Arkadaş', 'Barista'],
    words: [
      'arkadaşım ısmarladı bunu', 'tam IBAN atacaktım', 'maaş yatmadı daha',
      'bu ay çok sıkıştım', 'unuttum mu sanıyosun', 'elimde nakit yok',
      'taksit yapabilir miyiz', 'benim cüzdan evde', 'hatırlattığın iyi oldu', 'seni arıcaktım zaten',
    ],
  },
  {
    title: 'Toplantıda Anlamadığın Şeye "Evet" Demek',
    text: 'Müdür uzun bir şey sordu, kafan başka yerdeydi ve "evet" dedin. Meğer seni hafta sonu en zor göreve yazmış!',
    soloText: 'Dinlemediğin bir şeye "evet" dedin ve hafta sonu zor iş sana kaldı. Kırmadan geri adım at.',
    roles: ['Dalgın Çalışan', 'Sevinçli Müdür', 'Kurtulan İş Arkadaşı', 'İK'],
    words: [
      'ben onu farklı anladım', 'bağlantı koptu o an', 'şaka olarak evet dedim',
      'takvimime bakmamışım', 'hafta sonu şehir dışındayım', 'ekiple paylaşsak olur mu',
      'benim uzmanlığım değil', 'tekrar özetler misiniz', 'yanlış anlaşılmayayım', 'elimi kaldırmadım aslında',
    ],
  },
  {
    title: 'İmzası Tutmamak',
    text: 'Noterde/bankada attığın imza kimliktekiyle hiç benzemiyor. Görevli "Bu siz misiniz?" diye şüpheyle bakıyor.',
    soloText: 'İmzan kimliktekiyle hiç tutmuyor, görevli sahtekar sanıyor. İnandırmaya çalış.',
    roles: ['Şüpheli Vatandaş', 'Kuralcı Memur', 'Kefil Arkadaş', 'Güvenlik'],
    words: [
      '18 yaşında atmıştım', 'elim üşüdü biraz', 'kalem çok kayıyor',
      'bir kere daha deneyeyim', 'fotoğrafım da benzemiyo', 'saçım farklıydı o gün',
      'kimliğim orijinal valla', 'parmak izi verelim', 'gözümün içine bakın', 'şaka mı yapıyosunuz',
    ],
  },
  {
    title: 'Berber / Kuaför Bahşiş İkilemi',
    text: 'Saçın berbat oldu, hiç beğenmedin ama kuaför aynayı tutup gururla "harika oldu!" diyor ve bahşiş bekliyor.',
    soloText: 'Saçın berbat oldu ama kuaför aşırı mutlu ve bahşiş bekliyor. Kırmadan ama gerçekçi tepki ver.',
    roles: ['Ağlayacak Müşteri', 'Gururlu Kuaför', 'Yalancı Öven Arkadaş', 'Kasacı'],
    words: [
      'baya ferahlamışım', 'yıkayınca oturur herhalde', 'farklı bir tarz oldu',
      'önleri biraz kısa mı', 'uzayınca daha güzel', 'beni tanımazlar artık',
      'şapka yakışır buna', 'ben bi aynaya alışayım', 'elinize sağlık yine de', 'bozuk yok bende',
    ],
  },
  {
    title: 'Kilitli Kalan Kamera',
    text: 'Online toplantıda kamera kapalı sanıp esneyip pijamayla dolaştın, sonra biri "mikrofonun ve kameran açık" dedi!',
    soloText: 'Online toplantıda kameran açık kalmış, herkes ev halini gördü. Soğukkanlılıkla devam et.',
    roles: ['Yakalanan', 'Ciddi Yönetici', 'Fısıldayan Arkadaş', 'Müşteri'],
    words: [
      'evden çalışma konforu', 'kamera kendiliğinden açıldı', 'bir an esnedim sadece',
      'işe çok odaklanmışım', 'ekranı göremiyodum', 'kedi bastı herhalde',
      'arka planı bulanıklaştırıyorum', 'az önce bi şey olmadı', 'toplantıya dönebiliriz', 'benim internet bozuk',
    ],
  },
  {
    title: 'Taksiciyle Zoraki Tartışma',
    text: 'Taksici aşırı alakasız ve gergin bir konuda senden kesin taraf olmanı bekliyor. İnmek istiyorsun ama kırmızı ışıkta kaldınız!',
    soloText: 'Taksici garip bir konuda ısrarla fikrini soruyor, sinirlendirmeden orta yolu bul.',
    roles: ['Sakin Yolcu', 'İddialı Taksici', 'Arkada Oturan Arkadaş', 'Korna Çalan'],
    words: [
      'her iki taraf da haklı', 'valla pek anlamam', 'şu köşede insem',
      'trafik bugün fena', 'ben de tam bilmiyorum', 'haklısınız abi',
      'işte herkes farklı düşünüyor', 'kart geçiyor di mi', 'yeşil yandı galiba', 'konuyu değiştirelim mi',
    ],
  },
  {
    title: 'Doktorun Kötü Şakası',
    text: 'Tahlil sonucuna bakarken doktor "işin zor, yapacak bir şey yok" diye buz gibi şaka yaptı, sen gerçek sanıp yıkıldın!',
    soloText: 'Doktor tahlilde kötü bir şaka yaptı ve sen gerçek sanıp panikledin. Sonuç aslında tertemizmiş!',
    roles: ['Soğuk Şakacı Doktor', 'Yıkılan Hasta', 'Panikleyen Yakını', 'Hemşire'],
    words: [
      'şaka mı bu şimdi', 'kalbime iniyordu valla', 'bi an hayatım geçti',
      'ne yani turp gibi miyim', 'böyle şaka yapılır mı', 'tahlile bi daha bak',
      'bütün vasiyetimi düşündüm', 'ben bi su içeyim', 'stres yaptım boşuna', 'gülmemek için zor duruyorum',
    ],
  },
  {
    title: 'Bilette Yanlış Koltuk',
    text: 'Sinemada/uçakta birinin koltuğuna oturup mısırını açtın ama bilet sahibi gelip "orada ben oturuyorum" dedi!',
    soloText: 'Uçakta başkasının cam kenarı koltuğuna yerleşip uyudun. Sahibi geldi, tatlıca kalk.',
    roles: ['Yanlış Oturan', 'Koltuk Sahibi', 'Görevli', 'Yan Koltuk'],
    words: [
      'harfleri karıştırmışım', 'cam kenarı benim sanmıştım', 'yer değiştirebilir miyiz',
      'çok yerleşmiştim ama', 'hemen topluyorum', 'bilette başka yazıyor',
      'arkadaşımla yan yana', 'ışıklar sönünce görmedim', 'kusura bakmayın valla', 'mısır ister misiniz',
    ],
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
