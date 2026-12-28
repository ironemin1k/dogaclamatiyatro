import type {
  AmbienceMeta,
  AmbienceType,
  CardColorToken,
  DeckItem,
  EmotionCategory,
  EmotionItem,
  GameMode,
  SpeedSetting,
  TipItem,
} from '../types/game';

export const AMBIENCE_META: Record<AmbienceType, AmbienceMeta> = {
  cafe_restaurant: {
    id: 'cafe_restaurant',
    label: 'Restoran & Kafe Kalabalığı',
    shortLabel: 'Kafe / Restoran',
    icon: '☕',
  },
  street_traffic: {
    id: 'street_traffic',
    label: 'Şehir & Sokak Akışı',
    shortLabel: 'Sokak / Trafik',
    icon: '🌆',
  },
  office_zoom: {
    id: 'office_zoom',
    label: 'Ofis & Klavye Ortamı',
    shortLabel: 'Ofis',
    icon: '💻',
  },
  market_queue: {
    id: 'market_queue',
    label: 'Market & Kasa Ortamı',
    shortLabel: 'Market',
    icon: '🛒',
  },
  salon_barber: {
    id: 'salon_barber',
    label: 'Kuaför & Berber Salonu',
    shortLabel: 'Berber / Kuaför',
    icon: '💈',
  },
  home_apartment: {
    id: 'home_apartment',
    label: 'Ev & Apartman Sessizliği',
    shortLabel: 'Ev Ortamı',
    icon: '🏠',
  },
  friends_gathering: {
    id: 'friends_gathering',
    label: 'Teras & Arkadaş Muhabbeti',
    shortLabel: 'Ortam Sesi',
    icon: '🫖',
  },
  phone_line: {
    id: 'phone_line',
    label: 'Sakin Oda & Telefon',
    shortLabel: 'Telefon',
    icon: '📞',
  },
};

export const DECKS: DeckItem[] = [
  {
    id: 'gunluk',
    title: '☕ Günlük Hayat, Kafe & Sokak',
    sub: 'Restoran, kurye, esnaf, market, trafik',
    words: [
      'valla bak', 'bi saniye', 'harbi diyorum', 'bi tık pahalı', 'boş ver ya',
      'şaka mı bu', 'eyvallah', 'kart geçiyo di mi', 'konum atsana', 'şarjım bitiyo',
      'ne alaka', 'aynen öyle', 'kolay gelsin', 'bi bakıver', 'zahmet olcak',
      'sıkıntı yok', 'pardon ya', 'yok artık', 'bana uyar', 'benlik değil',
      'kafam yandı', 'aşırı iyi', 'sıfır şaka', 'bi dakka dur', 'fiş alabilir miyim',
      'acelesi yok', 'üstünde kalsın', 'burada mı içecektiniz', 'temassız çekelim',
      'hemen getiriyorum', 'gözümün önündeydi', 'az önce oradaydı', 'nasıl yani',
      'hiç sorma', 'fena değilmiş', 'tam isabet', 'geçmiş olsun', 'elinize sağlık',
      'ben bi düşüneyim', 'şu köşede ineyim', 'poşet istemem', 'internet çekmiyo',
      'şifre neydi acaba', 'sıraya geçtim', 'açıkçası şöyle', 'çok mantıklı',
      'aklıma gelmedi', 'fark etmez bana', 'bi çay alayım', 'afiyet olsun',
      'kalabalık baya', 'yeni mi açıldı', 'baya bekledik', 'neyse sağlık olsun',
      'tadı değişikmiş', 'bi peçete daha', 'hepsi bu kadar', 'görmemişim kusura bakma',
    ],
    scenarios: [
      {
        role: '📱 Restoranda QR Menü Okumuyor',
        text: 'Restorandasın, masadaki QR kodu telefon bi türlü okumuyor, internet de çekmiyor. Garsonu çağırıp hem şifre iste hem de menüyü sor.',
        ambience: 'cafe_restaurant',
      },
      {
        role: '☕ Yanlış Kahve Siparişi',
        text: 'Buzlu şekersiz latte söyledin ama sıcak vanilyalı getirmişler. Baristaya kırmadan, gülümseyerek durumu anlatıp değiştirt.',
        ambience: 'cafe_restaurant',
      },
      {
        role: '📦 Yan Binaya Giden Kurye',
        text: 'Kurye siparişi yan binanın kapısına bırakıp gitmiş. Arayıp hem teşekkür et hem de kırmadan geri getirmesini iste.',
        ambience: 'phone_line',
      },
      {
        role: '💈 Kuaför / Berber Koltuğu',
        text: '"Sadece uçlarından toparlayalım" dedin ama baya kısa kesti. Aynaya bakıp durumu tatlı tatlı kurtar ve esprili bir yorum yap.',
        ambience: 'salon_barber',
      },
      {
        role: '🛒 Market Kasası Krizi',
        text: 'Elinde bir sürü ürün var, kasiyer "poşet ister misin" dedi ama cebinden bez çantayı çıkaramıyorsun. Arkada upuzun sıra var!',
        ambience: 'market_queue',
      },
      {
        role: '🚕 Taksi / Dolmuşta Yanlış Tarif',
        text: 'Yanlış sokağı tarif ettin, iki sokak geride inmen gerekiyormuş. Şoföre mahcup olmadan durmasını ve ücreti konuş.',
        ambience: 'street_traffic',
      },
      {
        role: '🍽️ Restoranda Başka Masanın Yemeği',
        text: 'Yemek geldi, tam ilk lokmayı alacaksın ki garson aslında yan masanın siparişini getirdiğini söyledi. Tatlıca toparla!',
        ambience: 'cafe_restaurant',
      },
      {
        role: '💳 Kart Okumayan Kasa',
        text: 'Kafede hesabı ödeyeceksin, kart iki kez "red" verdi. Arkada bekleyenler var, mobilden limit açmaya çalışırken durumu idare et.',
        ambience: 'cafe_restaurant',
      },
      {
        role: '🛍️ Kıyafet Kabininde Beden Sıkıntısı',
        text: 'Kabin içindesin, üstüne giydiğin ceket dar geldi ve çıkmıyor. Dışarıdaki görevliden bir büyük beden iste.',
        ambience: 'market_queue',
      },
      {
        role: '🚌 Otobüs Durağında Yol Tarifi',
        text: 'Turist veya şehre yeni gelmiş biri sana bilmediğin bir sokağı sordu. Panik yapmadan yardımcı olmaya çalış.',
        ambience: 'street_traffic',
      },
      {
        role: '🥐 Fırında Son Simit',
        text: 'Sabah fırında tek bir sıcak simit kalmış, yanındakiyle aynı anda elinizi uzattınız. Nezaketle pazarlık et.',
        ambience: 'market_queue',
      },
      {
        role: '🧾 Hesapta Fazla Kalem',
        text: 'Restoranda hesap geldi ama hiç içmediğiniz iki soda da yazılmış. Garsonu çağırıp kibar ve net şekilde düzeltilmesini iste.',
        ambience: 'cafe_restaurant',
      },
    ],
  },
  {
    id: 'is_okul',
    title: '💻 İş, Okul & Online Toplantı',
    sub: 'Meet kazaları, sunum, ofis sohbeti, deadline',
    words: [
      'mikrofonun kapalı', 'sesim geliyo mu', 'ekran dondu', 'bi tık yoğunum', 'hemen bakıyorum',
      'link saldım', 'mail düştü mü', 'kafam almıyo', 'kahve lazım', 'bugün çok uzadı',
      'yapay zekaya sordum', 'toplantıdan düşmüşüm', 'net söylüyorum', 'hallederiz ya', 'bi özet geçsen',
      'not aldım', 'ekran paylaşımı', 'sonra paslaşalım', 'tamamdır hocam', 'kafayı yedim',
      'takvimim dolu', 'revize geldi', 'yarına yetişir mi', 'akşam bi bakarım', 'bu kısım net değil',
      'şirket hattı', 'kayıt alınıyor', 'kamerayı kapattım', 'mesajını yeni gördüm', 'acil değilse',
      'bi toplantı daha', 'excel patladı', 'slayt kaymış', 'pdf olarak at', 'yorumlarda belirttim',
      'pazartesiye atalım', 'cuma akşamı olmaz', 'mola verelim mi', 'kahve molası', 'asansör gelmedi',
      'sunum sırası bende', 'çok güzel soru', 'oraya gelecektim', 'küçük bi detay', 'aklımda tutayım',
      'hemen güncelledim', 'arka plan bulanık', 'kulaklık bağlanmadı', 'şarj aleti olan var mı', 'bi nefes alayım',
    ],
    scenarios: [
      {
        role: '🎙️ Açık Kalan Mikrofon',
        text: 'Online toplantıda mikrofonun açık kalmış, yanındakine "bu sunum da hiç bitmedi" dedin. Herkes duydu, durumu soğukkanlılıkla toparla!',
        ambience: 'office_zoom',
      },
      {
        role: '📚 Grup Ödevi Krizi',
        text: 'Sunuma 2 saat kaldı, gruptan biri hâlâ kendi slaytını atmamış. Sesli mesaj bırakıp tatlı sert uyar ve çözüm öner.',
        ambience: 'phone_line',
      },
      {
        role: '☕ Ofis Mutfağında Sessizlik',
        text: 'Müdürle kahve makinesinin önünde denk geldin. Garip sessizliği bozmak için iki dakikalık doğal bir sohbet aç.',
        ambience: 'office_zoom',
      },
      {
        role: '📶 İnternet Kesintisi',
        text: 'Tam en kritik maddeyi anlatırken görüntün dondu. 20 saniye sonra bağlanıp gülerek kaldığın yerden devam et.',
        ambience: 'office_zoom',
      },
      {
        role: '💻 Yanlış Ekran Paylaşımı',
        text: 'Toplantıda sunumu açayım derken açık kalan tatil sitesi/alışveriş sepetini paylaştın. Hızlıca espriyle kapatıp konuya dön.',
        ambience: 'office_zoom',
      },
      {
        role: '📧 Yanlış Kişiye Giden Mail',
        text: 'İş arkadaşına atacağın sitemli mesajı yanlışlıkla yöneticiye gönderdin. Yüz yüze konuşup olayı yumuşat.',
        ambience: 'office_zoom',
      },
      {
        role: '🎤 Hazırlıksız Sunum',
        text: 'Toplantıda bir anda "Söz sende, biraz özetler misin?" dediler. Hiç notun yok ama konuya hakimsin gibi akıcı başla.',
        ambience: 'office_zoom',
      },
      {
        role: '🕒 Geç Kalınan Mülakat',
        text: 'Trafik yüzünden iş görüşmesine 10 dakika geç kaldın. İçeri girip özür dilerken özgüvenini kaybetmeden kendini tanıt.',
        ambience: 'street_traffic',
      },
      {
        role: '🎧 Kahvecide Çalışma',
        text: 'Kafede laptopunla çalışıyorsun ama yan masa aşırı yüksek sesle konuşuyor. Beş dakika sonra toplantın var, nazikçe söyle.',
        ambience: 'cafe_restaurant',
      },
      {
        role: '📝 Hoca / Eğitmenle Konuşma',
        text: 'Ödevin teslim tarihini 1 gün uzatmak için hocanın odasına girdin. Bahane üretmeden dürüst ve ikna edici konuş.',
        ambience: 'office_zoom',
      },
    ],
  },
  {
    id: 'arkadas',
    title: '😂 Arkadaş Ortamı & Geyik',
    sub: 'Buluşma, WhatsApp grubu, hesap, tatil planı',
    words: [
      'yoldayım kanka', 'hesabı bölüşelim', 'IBAN atıyorum', 'storyde gördüm', 'olay bitti',
      'kasma bu kadar', 'modum düştü', 'çok yükseldim', 'yok artık daha neler', 'harbi mi diyosun',
      'bi çay koy', 'nerde kaldın', 'bana ne ya', 'olur öyle', 'kafama göre',
      'açlıktan ölüyorum', 'neyse uzatma', 'sana güveniyom', 'bi şey dicem', 'gülmekten öldüm',
      'kimseye söyleme', 'spoiler verme', 'dedikodu var', 'saçmalama artık', 'aşırı komik',
      'bunu kesin izle', 'kafayı yicem', 'ben demiştim', 'bi daha asla', 'sabaha kadar otururuz',
      'taksi çağıralım', 'şarj kablosu var mı', 'bi fotoğraf çekin', 'konuşma aramızda', 'olur bi şeyler',
      'tüm plan iptal', 'son dakika oldu', 'ne giysem acaba', 'geç kaldım zaten', 'çok yoruldum ya',
      'bi kahve patlatalım', 'buralar değişmiş', 'eski tadı yok', 'iyi ki geldik', 'kendi bilir',
      'bunu unutma', 'laf aramızda', 'ağzımdan kaçtı', 'valla hatırlamıyorum', 'şansına küs',
      'yemeksepetinden söyleyelim', 'ben de geleyim', 'yarın hallederiz', 'o iş bende', 'söz veriyorum',
    ],
    scenarios: [
      {
        role: '⏰ 45 Dakika Geç Kalan Arkadaş',
        text: 'Buluşmaya 45 dakika geç kaldı ve hâlâ "5 dakikaya ordayım" yazıyo. Aradığında sitem et ama güldür.',
        ambience: 'friends_gathering',
      },
      {
        role: '📱 Yanlış Gruba Atılan SS',
        text: 'Arkadaşının dediğini ekran görüntüsü alıp başka gruba atacakken yanlışlıkla tam o grubun içine attın. Kıvır bakalım!',
        ambience: 'friends_gathering',
      },
      {
        role: '🍕 Hesap Ödeme Anı',
        text: 'Herkes "ben sadece salata yedim" diyo ama ortaya bir sürü şey söylenmiş. Hesabı adilce ve kavgasız bölüştür.',
        ambience: 'cafe_restaurant',
      },
      {
        role: '🎬 Evde Mi Kalsak Çıksak Mı?',
        text: 'Arkadaşın "boş ver dışarı çıkmayalım" diyo ama senin aşırı çıkasın var. İki dakikada ikna et.',
        ambience: 'friends_gathering',
      },
      {
        role: '🎬 Dizi Spoiler Kazası',
        text: 'Arkadaşın daha yeni başladığı dizinin en büyük final sürprizini yanlışlıkla ağzından kaçırdın. Hasarı azaltmaya çalış!',
        ambience: 'friends_gathering',
      },
      {
        role: '🏖️ İptal Edilen Tatil',
        text: 'Aylardır planladığınız hafta sonu kaçamağına son gün gelemeyeceğini söylemen lazım. Ekibi kırmadan ikna et.',
        ambience: 'phone_line',
      },
      {
        role: '🎁 Ortak Hediye Krizi',
        text: 'Doğum günü partisine gidiyorsunuz ama ortak alacağınız hediyeyi almayı tamamen unuttun. Yolda çözüm üret.',
        ambience: 'street_traffic',
      },
      {
        role: '🚗 Arabada Müzik Sırası',
        text: 'Uzun yoldasınız, arkadaşın hep çok melankolik şarkılar açıyor. Kırmadan kontrolü devralıp havayı değiştir.',
        ambience: 'street_traffic',
      },
      {
        role: '📸 Kötü Çıkan Fotoğraf',
        text: 'Arkadaşın seni gözlerin yarı kapalı çıkmış halde storye atmış. Hemen arayıp tatlıca sildir.',
        ambience: 'phone_line',
      },
      {
        role: '🎲 Oyun Gecesi İtirazı',
        text: 'Masa oyununda arkadaşın bariz kural uydurup kazandı. Ortamı bozmadan ama hakkını da yedirmeden itiraz et.',
        ambience: 'friends_gathering',
      },
      {
        role: '☕ Çay Bahçesinde Eski Anı',
        text: 'Yıllardır görmediğin bir okul arkadaşınla denk geldin. İlk 1 dakikada hem şaşır hem samimi sohbet aç.',
        ambience: 'friends_gathering',
      },
      {
        role: '🍔 Gece Yarısı Acıkması',
        text: 'Evde otururken gece saat 01.00 oldu ve aşırı acıktın. "Diyetteyim" diyen ev arkadaşını siparişe ikna et.',
        ambience: 'home_apartment',
      },
    ],
  },
  {
    id: 'aile_komsu',
    title: '🏠 Aile, Ev & Komşu Diyalogları',
    sub: 'Anne-baba telefonu, apartman, usta, kargo',
    words: [
      'anne bi dur', 'tamam hallettim', 'yemek yedim', 'kapıyı çaldılar', 'bi el atsana',
      'şimdi çıkıyorum', 'anahtarı unuttum', 'komşuya ayıp olcak', 'usta gelmedi', 'fatura uçmuş',
      'kargom geldi mi', 'sen merak etme', 'bi dakka dinle', 'haklısın valla', 'bi şey olmaz',
      'üşümedim anne', 'şarjdaydı telefon', 'duymamışım', 'gelince anlatırım', 'tamam tamam',
      'dolapta ne var', 'çay demlendi mi', 'çöpleri çıkardım', 'ayakkabıyı içeri al', 'kapı açık kalmış',
      'fişi çekmişim', 'kombiyi biraz kıs', 'aidatı yatırdım', 'asansör yine bozuk', 'yöneticiye söylerim',
      'misafir gelecekmiş', 'ben bulaşığı hallederim', 'iki ekmek al', 'bozuk para var mı', 'zil çaldı',
      'üst kat yine taşınıyor', 'sabaha kadar uyuyamadım', 'bi tabak fazla koy', 'söz ararım', 'yollar açıktı',
      'kalın giyindim', 'yatmadan önce', 'erkenden kalkacağım', 'hava baya soğumuş', 'kargo şubede kalmış',
      'baban da soruyor', 'yarın uğrarım', 'eve yeni girdim', 'bi şey eksik mi', 'olur tabii',
    ],
    scenarios: [
      {
        role: '📞 14 Cevapsız Arama',
        text: 'Telefonun sessizde kalmış, annen 14 kere aramış. Geri arayıp "iyiyim bi şey yok" diye sakinleştir.',
        ambience: 'phone_line',
      },
      {
        role: '🔧 Gelmeyen Tesisatçı',
        text: 'Usta "10 ile 18 arası geliriz" dedi, saat 17.50 oldu hâlâ yok. Müşteri hizmetlerini arayıp derdini anlat.',
        ambience: 'phone_line',
      },
      {
        role: '🏢 Apartman Asansörü',
        text: 'Üst komşunun köpeği/çocuğu gece biraz ses yapmış. Sabah asansörde karşılaştınız, kırıcı olmadan tatlıca söyle.',
        ambience: 'home_apartment',
      },
      {
        role: '🛍️ İkinci El Pazarlığı',
        text: 'Uygulamadan eski kulaklığını satıyorsun. Alıcı yüz yüze buluşunca yarı fiyat teklif etti, nazikçe reddet.',
        ambience: 'street_traffic',
      },
      {
        role: '🔑 Dışarıda Kalma Anı',
        text: 'Çöpü atmaya çıktın ve kapı arkandan kapandı, anahtar içeride! Karşı komşunun kapısını çalıp telefonunu iste.',
        ambience: 'home_apartment',
      },
      {
        role: '🍲 Sürpriz Akşam Misafiri',
        text: 'Ailen "yarım saate oradayız" diye aradı ama evde sadece makarna ve yumurta var. Hem sakin kal hem durumu kotar.',
        ambience: 'home_apartment',
      },
      {
        role: '📦 Yanlış Kargo Açılışı',
        text: 'Komşunun kargosu senin kapına bırakılmış ve yanlışlıkla bantı açmışsın. Kapısına gidip mahcup olmadan özür dile.',
        ambience: 'home_apartment',
      },
      {
        role: '💰 Aidat Zammı Tartışması',
        text: 'Apartman toplantısında aidatın iki katına çıkacağı açıklandı. Komşulara mantıklı ama sakin bir itiraz konuşması yap.',
        ambience: 'home_apartment',
      },
      {
        role: '📺 Kumanda / Teknoloji Desteği',
        text: 'Baban telefonda "televizyon bozuldu, sadece karıncalı ekran var" diyor. Uzaktan sakin sakin HDMI tuşunu buldur.',
        ambience: 'phone_line',
      },
      {
        role: '🚗 Park Yeri Meselesi',
        text: 'Komşun arabayı tam senin çıkmanı engelleyecek şekilde bırakmış. Karşılaşınca kavgasız ama net şekilde rica et.',
        ambience: 'street_traffic',
      },
    ],
  },
  {
    id: 'tuhaf_anlar',
    title: '🎭 Tuhaf & Beklenmedik Anlar',
    sub: 'İsmi unutma, canlı yayın, yanlış masa, absürt tesadüf',
    words: [
      'seni bir yerden çıkarıyorum', 'dünya gerçekten küçük', 'hiç beklemiyordum', 'bir an donup kaldım',
      'aslında tam tersi', 'aklım başka yerdeydi', 'büyük tesadüf', 'ne diyeceğimi bilemedim',
      'şaşırdım doğrusu', 'kamerayı görünce', 'ilk defa başıma geldi', 'bir yanlışlık oldu',
      'yüzün çok tanıdık', 'yanlış anlaşılmasın', 'bir saniye durun', 'tam olarak öyle değil',
      'bunu beklemiyorduk', 'hayatımda ilk kez', 'gülmeyin ama', 'ciddi söylüyorum',
      'bir anlık refleks', 'normalde böyle değilim', 'bugün bende bi haller var', 'kimseye çaktırma',
      'sadece meraktan', 'konu buraya nasıl geldi', 'işin garip tarafı', 'şimdi şöyle anlatayım',
      'inandırıcı gelmiyor biliyorum', 'keşke şaka olsa', 'hemen açıklıyorum', 'sözümü bitirmedim',
      'durum göründüğü gibi değil', 'mantıklı bi açıklaması var', 'inan bana', 'az sonra göreceğiz',
      'ben de anlamadım', 'farkında bile değilmişim', 'kendimi tutamadım', 'burası neresi',
      'yanlış kata çıkmışım', 'yüzümü nereye saklasam', 'bir anda sessizlik oldu', 'herkes bana baktı',
      'tam zamanında geldin',
    ],
    scenarios: [
      {
        role: '👋 İsmini Unuttuğun Tanıdık',
        text: 'Sokakta biri koşup sana sarıldı, "Naber görüşmeyeli!" dedi ama sen kim olduğunu zerre hatırlamıyorsun. Çaktırmadan öğrenmeye çalış.',
        ambience: 'street_traffic',
      },
      {
        role: '🎤 Sokak Röportajı Baskını',
        text: 'Yürürken bir anda önüne mikrofon uzattılar ve canlı yayında "Ekonomi ve gelecek hakkında ne düşünüyorsunuz?" dediler.',
        ambience: 'street_traffic',
      },
      {
        role: '🎂 Yanlış Doğum Günü',
        text: 'Kafede bir masaya gidip "Sürpriz!" diye bağırdın ama meğer arkadaşların yan kattaymış. Ortamı alkışlarla kurtar!',
        ambience: 'cafe_restaurant',
      },
      {
        role: '🎁 Beğenilmeyen Hediye',
        text: 'Çok sevdiğin biri sana hayatında gördüğün en garip ve kullanışsız hediyeyi aldı. Kırmadan aşırı mutlu olmuş gibi teşekkür et.',
        ambience: 'friends_gathering',
      },
      {
        role: '🛗 Asansörde Yanlış Şaka',
        text: 'Kapkaranlıkta asansörde yanındakine arkadaşın sanıp espri yaptın, meğer hiç tanımadığın biriymiş. İki kat boyunca durumu idare et.',
        ambience: 'home_apartment',
      },
      {
        role: '☕ Garsonu Arkadaş Sanmak',
        text: 'Restoranda elinde tepsiyle yürüyen garsona yanlışlıkla "Kanka naber" diye seslendin. Boşluğu doldur!',
        ambience: 'cafe_restaurant',
      },
      {
        role: '📱 Açık Kalmış Bluetooth',
        text: 'Evde müzik dinlediğini sanarken telefonunun salondaki hoparlöre bağlandığını fark ettin. Ailenin yanına girip normal davran.',
        ambience: 'home_apartment',
      },
      {
        role: '💇 İlk Kez Gittiğin Kuaför',
        text: 'Kuaförde saçını kestirirken usta birden "Sen bana güven, ben bambaşka bir şey yapacağım" dedi. Nazikçe frenle!',
        ambience: 'salon_barber',
      },
      {
        role: '📦 Kargoda Yanlış Kutu',
        text: 'Kırtasiye siparişi beklerken kutudan dev bir kedi tırmalama tahtası çıktı. Müşteri hizmetlerine olayı anlat.',
        ambience: 'phone_line',
      },
      {
        role: '🛒 Yanlış Alışveriş Arabası',
        text: 'Markette 10 dakikadır başkasının arabasını sürdüğünü fark ettin, içine de kendi eşyalarını atmışsın. Sahibine açıkla!',
        ambience: 'market_queue',
      },
    ],
  },
  {
    id: 'ikna_pazarlik',
    title: '💼 İkna, Pazarlık & Zor Konuşmalar',
    sub: 'Sınır koyma, iade, zam konuşması, ikna sanatı',
    words: [
      'açık konuşmak gerekirse', 'sizi anlıyorum ama', 'ortak bi yol bulalım', 'benim açımdan bakarsanız',
      'dürüst olacağım', 'haklı olduğunuz noktalar var', 'bunun yerine şöyle yapalım', 'net bi sınır çizeyim',
      'bu bana pek uymuyor', 'yeniden değerlendirelim', 'şartları gözden geçirelim', 'zaman ayırdığınız için sağ olun',
      'sizin için de uygunsa', 'somut bi adım atalım', 'bu konuda hassasım', 'alternatif ne sunabilirsiniz',
      'beklentim şu yöndeydi', 'karşılıklı fayda', 'sürdürülebilir değil', 'büyük resmi düşünürsek',
      'şunu netleştirelim', 'adım adım gidelim', 'bana biraz süre verin', 'memnuniyetle dinliyorum',
      'fiyat biraz yüksek geldi', 'indirim şansımız var mı', 'garanti kapsamında mı', 'iade hakkımı kullanacağım',
      'sözleşmede yazan bu', 'detayları konuşalım', 'kırmadan söylemek istiyorum', 'kendimi ifade edeyim',
      'şeffaf olalım', 'bu hafta mümkün değil', 'hayır demem gerekiyor', 'buna gerçekten ihtiyacım yok',
      'kararım kesin', 'teşekkür ederim ama istemiyorum', 'başka bir seçenek', 'tekrar bakalım',
      'uzlaşabiliriz bence', 'ikimiz için de adil olsun', 'burada durmak istiyorum', 'bunu hak ettiğimi düşünüyorum',
      'planımı paylaşayım',
    ],
    scenarios: [
      {
        role: '📞 Abonelik İptal Ettirme',
        text: 'Kullanmadığın bir spor salonu veya dijital üyeliği iptal ettirmek için aradın. Temsilci sürekli indirim teklif ediyor ama kararlısın!',
        ambience: 'phone_line',
      },
      {
        role: '🛍️ Bozuk Ürün İadesi',
        text: 'Yeni aldığın kulaklık ertesi gün tek taraftan ses vermeyi kesti. Mağazaya gidip sakin ama kararlı şekilde iade/değişim iste.',
        ambience: 'market_queue',
      },
      {
        role: '💼 Zam / Sorumluluk Konuşması',
        text: 'Son 6 aydır ekstra iş yükü aldın. Yöneticinle oturup kasmadan, somut örneklerle hakkın olan artışı talep et.',
        ambience: 'office_zoom',
      },
      {
        role: '🙅 Nazikçe "Hayır" Demek',
        text: 'Çok sevdiğin bir arkadaşın senden yoğun bir haftada büyük bir iyilik istiyor ama yetiştiremezsin. Suçluluk duymadan sınır koy.',
        ambience: 'cafe_restaurant',
      },
      {
        role: '🏠 Kira Pazarlığı',
        text: 'Ev sahibi yeni dönem için beklediğinin çok üstünde artış istedi. Piyasadan örnekler verip orta yolu bulmaya çalış.',
        ambience: 'phone_line',
      },
      {
        role: '🚗 Oto Tamirci Konuşması',
        text: 'Usta sadece yağ değişimi için girdiğin araçta bir sürü ekstra parça saydı. Gerçekten acil olanları ayırıp pazarlık et.',
        ambience: 'street_traffic',
      },
      {
        role: '🏨 Otel Odası Şikayeti',
        text: 'Deniz manzaralı oda ayırtmıştın ama pencere duvarı görüyor. Resepsiyona gidip hem kibar hem net şekilde oda değişimi iste.',
        ambience: 'cafe_restaurant',
      },
      {
        role: '🤝 Freelance Fiyat Konuşması',
        text: 'Müşteri "Bu iş 10 dakikanı alır, bütçemiz düşük" dedi. Emeğinin değerini kırmadan ama netçe savun.',
        ambience: 'office_zoom',
      },
      {
        role: '🎟️ İade Edilemeyen Bilet',
        text: 'Ani bir sağlık durumu yüzünden etkinliğe gidemiyorsun. Gişedeki görevliyi esnek davranıp tarih değiştirmeye ikna et.',
        ambience: 'market_queue',
      },
      {
        role: '💈 Fazla Ücret Sürprizi',
        text: 'Fiyat listesindeki rakamla kasada istenen rakam tutmuyor. Kavga çıkarmadan durumu netleştir ve doğru fiyatı öde.',
        ambience: 'salon_barber',
      },
    ],
  },
];

export const EMOTION_CATEGORY_LABELS: Record<EmotionCategory, string> = {
  enerji: 'Enerji & Tempo',
  sosyal: 'Sosyal & Tonlama',
  komedi: 'Mizah & Oyun',
  dramatik: 'Derinlik & Dram',
};

export const EMOTIONS: EmotionItem[] = [
  // Enerji & Tempo
  { label: '😌 Aşırı Rahat & Sakin', hint: 'Omuzları indir, hiç acelen yokmuş gibi yumuşak ve rahat konuş', category: 'enerji' },
  { label: '🤩 Aşırı Heyecanlı & Enerjik', hint: 'Sanki piyango çıkmış gibi coşkulu, hızlı ve parlak bir sesle', category: 'enerji' },
  { label: '🏃 Acelesi Varmış Gibi', hint: 'Taksiyi kaçıracakmışsın gibi tempolu ama kelimeleri yutmadan', category: 'enerji' },
  { label: '😴 Yeni Uyanmış & Uykulu', hint: 'Gözler yarı kapalı, yavaş yavaş ve esnemeli bir ritimle', category: 'enerji' },
  { label: '⚡ Hiper-Odaklı & Net', hint: 'Kısa, keskin, gereksiz dolgu olmayan yüksek enerjili akış', category: 'enerji' },
  { label: '🧘 Bilge & Ağırdan Alan', hint: 'Her cümlenin arasına anlamlı durak koyarak ağırbaşlı konuş', category: 'enerji' },
  { label: '🥶 Soğukkanlı & Duygusuz', hint: 'Hiç etkilenmemiş gibi düz, sakin ve kontrollü ton', category: 'enerji' },

  // Sosyal & Tonlama
  { label: '🤫 Sır Verir Gibi Fısıldayarak', hint: 'Kimse duymasın ister gibi alçak sesle ama harfler net', category: 'sosyal' },
  { label: '🎙️ Podcast Çeker Gibi Karizmatik', hint: 'Tane tane, sıcak, mikrofona konuşuyormuş gibi özgüvenli', category: 'sosyal' },
  { label: '🥰 Çok Tatlı & Gönül Alır Gibi', hint: 'Gülümseyerek, karşındakini yumuşatan şefkatli bir tonda', category: 'sosyal' },
  { label: '🤝 Diplomasi Uzmanı Gibi', hint: 'Kimseyi kırmadan, son derece dengeli, yapıcı ve nazik', category: 'sosyal' },
  { label: '😎 Aşırı Cool & Umursamaz', hint: 'Her şey kontrolündeymiş gibi havalı ve hafif rahat tavır', category: 'sosyal' },
  { label: '🥺 Çekingen & Mahcup', hint: 'Biraz tereddütlü, izin ister gibi yumuşak ve narin ton', category: 'sosyal' },
  { label: '👑 Patron / Lider Gibi Otoriter', hint: 'Kararlı, tok sesli, ne istediğini tam bilen duruş', category: 'sosyal' },

  // Mizah & Oyun
  { label: '😒 Hafif Bıkmış & Bezmiş', hint: 'İç çekerek ama komik ve tatlı tatlı sitem ederek', category: 'komedi' },
  { label: '🤨 Şüpheci & İnceleyici', hint: 'Sanki sana yalan söyleniyormuş gibi tek kaş kalkık ton', category: 'komedi' },
  { label: '😏 İnce Alaycı (İronik)', hint: 'Dediğinin tam tersini ima eden muzip gülümsemeyle', category: 'komedi' },
  { label: '📺 Canlı Haber Spikeri', hint: 'Sıradan olayı son dakika haberi gibi ciddi ve hızlı aktar', category: 'komedi' },
  { label: '⚽ Maç Spikeri Coşkusuyla', hint: 'Küçük bir detayı 90. dakika golü gibi anlat!', category: 'komedi' },
  { label: '🕵️ Dedektif Gibi Meraklı', hint: 'İpuçlarını birleştirir gibi gizemli ve sorgulayıcı ton', category: 'komedi' },
  { label: '🎭 Abartılı Yeşilçam Oyuncusu', hint: 'El kol devrede, büyük vurgular, romantik-komik melodram', category: 'komedi' },

  // Derinlik & Dram
  { label: '🤯 Şok Olmuş & İnanamaz Halde', hint: 'Gözleri aç, vurguları yükselt, şaşkınlığı sonuna kadar yaşa', category: 'dramatik' },
  { label: '😬 Gergin Ama Kibar Kalmaya Çalışan', hint: 'İçten içe gerilsen de yüzünde gülümsemeyi korumaya çalış', category: 'dramatik' },
  { label: '😔 Hayal Kırıklığına Uğramış', hint: 'Sesi biraz düşür, beklediğini bulamamış gibi içten konuş', category: 'dramatik' },
  { label: '😤 İçi Kabarmış & Sabrı Taşmak Üzere', hint: 'Bağırmadan ama bastırılmış bir ciddiyet ve baskıyla', category: 'dramatik' },
  { label: '🥺 Nostaljik & Duygulanmış', hint: 'Eski bir anıyı hatırlamış gibi sıcak, hafif hüzünlü ton', category: 'dramatik' },
  { label: '😱 Panik İçinde Ama Çaktırmayan', hint: 'İçeride alarm çalıyor ama dışarıya sakin görünmeye çalış', category: 'dramatik' },
  { label: '✨ Derinden Rahatlamış & Minnettar', hint: 'Büyük bir yük kalkmış gibi içten bir ferahlıkla', category: 'dramatik' },
];

export const TIPS: TipItem[] = [
  {
    title: '1. "Evet, ve..." Kuralı',
    body: 'Doğaçlamanın altın kuralı gelen durumu reddetmek değil, kabul edip üstüne bir küçük detay eklemektir. "Yok öyle değil" demek yerine olayı büyüt.',
  },
  {
    title: '2. Kusursuz Cümle Aramak Yok',
    body: 'Günlük hayatta herkes "şey, yani, bi saniye, açıkçası" der. Bunlar hata değil, konuşmanın doğal ritmidir. Kasmadan akmaya devam et.',
  },
  {
    title: '3. Ortam Sesini Kullan',
    body: 'Her senaryo kendi arka plan atmosferiyle (restoran, sokak, ofis, market...) otomatik açılır. Gözlerini kapatıp iki saniye o mekandaymış gibi hissetmek oyunculuğu anında açar.',
  },
  {
    title: '4. Duygu Değiştirerek Esneklik Kazan',
    body: 'Duygu Çarkı modunda aynı olayı fısıldayarak, maç spikeri gibi ya da aşırı sakin söylemek ses tonundaki gerginliği saniyeler içinde kırar.',
  },
  {
    title: '5. Kendi Ses Kaydını Dinle',
    body: 'Ses kaydını açıp kendini dinlemek ilk başta garip gelse de birkaç tur sonra doğal akışını ve gelişimini net biçimde duymanı sağlar.',
  },
];

export const MODE_META: Record<GameMode, { label: string; stageTitle: string; desc: string }> = {
  senaryo: {
    label: 'Doğaçlama',
    stageTitle: 'Doğaçlama Tiyatro',
    desc: 'Günlük bir olay gelir, arka planda o mekanın hafif sesi açılır; kartlardaki ifadeleri kullanarak canlandırırsın.',
  },
  kopru: {
    label: 'Kelime Köprüsü',
    stageTitle: 'Kelime Köprüsü',
    desc: 'Renkli kartlar sırayla yanar. Yanan her ifadeyi tek bir akıcı konuşmada birbirine bağlarsın.',
  },
  duygu: {
    label: 'Duygu Çarkı',
    stageTitle: 'Duygu Çarkı',
    desc: 'Aynı günlük olayı 28 farklı duygu ve ses tonuyla saniyeler içinde değiştirerek oynarsın.',
  },
};

export const CARD_COLORS: CardColorToken[] = ['orange', 'cyan', 'yellow', 'green'];

export const CARD_COLOR_CLASSES: Record<CardColorToken, string> = {
  orange: 'bg-[#ff8f24] text-[#241000]',
  cyan: 'bg-[#24c9f7] text-[#05202b]',
  yellow: 'bg-[#ffd426] text-[#291c00]',
  green: 'bg-[#18d470] text-[#032613]',
};

export const PRAISE_TITLES = [
  'Harika Aktı!',
  'Sahne Tam Seninmiş Gibiydi!',
  'Süper Doğaçlama!',
  'Alkışlar Sana!',
  'Tam Tadında Oldu!',
];

export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getStepDurationMs(speed: SpeedSetting): number {
  if (speed === 'slow') return 8000;
  if (speed === 'fast') return 3500;
  return 5500;
}
