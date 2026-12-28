import type { BeatItem, CardColorToken, DeckItem, EmotionItem, GameMode, SpeedSetting, TipItem } from '../types/game';

export const BEATS: BeatItem[] = [
  { id: 'lofi', name: 'Kafe Lo-Fi & Rahatlık', desc: 'Stresi azaltan yumuşak ritim', bpm: 76, icon: '☕', type: 'lofi' },
  { id: 'metronome', name: 'Akıcılık & Nefes Metronomu', desc: 'Hece ve cümle temposu kurdurur', bpm: 68, icon: '🪵', type: 'metronome' },
  { id: 'breath', name: 'Derin Nefes & Sakin Dalga', desc: 'Yavaş nefes alıp konuşma için', bpm: 60, icon: '🌊', type: 'breath' },
  { id: 'funk', name: 'Hızlı Doğaçlama Ritmi', desc: 'Enerjik sohbet ve hızlı refleks', bpm: 98, icon: '⚡', type: 'funk' },
  { id: 'ambient', name: 'Tiyatro Sahne Spotu', desc: 'Duygu oyunları için sıcak fon', bpm: 64, icon: '🎭', type: 'ambient' },
  { id: 'silent', name: 'Sessiz Sahne (Sadece Sayaç)', desc: 'Fon sesi olmadan saf odak', bpm: 0, icon: '🔇', type: 'silent' },
];

export const DECKS: DeckItem[] = [
  {
    id: 'gunluk',
    title: '☕ 2026 Günlük Hayat',
    sub: 'Kafe, kurye, sokak, esnaf diyalogları',
    words: [
      'valla bak', 'bi saniye', 'harbi diyorum', 'bi tık pahalı', 'boş ver ya',
      'şaka mı bu', 'eyvallah', 'kart geçiyo di mi', 'konum atsana', 'şarjım bitiyo',
      'ne alaka', 'aynen öyle', 'kolay gelsin', 'bi bakıver', 'zahmet olcak',
      'sıkıntı yok', 'pardon ya', 'yok artık', 'bana uyar', 'benlik değil',
      'kafam yandı', 'aşırı iyi', 'sıfır şaka', 'bi dakka dur',
    ],
    scenarios: [
      { role: '📦 Kuryeyle Telefon', text: 'Kurye siparişi yan binanın kapısına bırakıp gitmiş. Arayıp kırmadan geri getirmesini istiyorsun.' },
      { role: '💈 Kuaför / Berber Koltuğu', text: '"Sadece uçlarından toparlayalım" dedin ama baya kısa kesti. Aynaya bakıp durumu tatlı tatlı kurtar.' },
      { role: '☕ Kafe Siparişi', text: 'Masadaki QR menü bi türlü açılmıyor, internet de çekmiyor. Baristaya seslenip hem şifre iste hem kahve söyle.' },
      { role: '🛒 Market Kasası', text: 'Elinde bir sürü ürün var, kasiyer "poşet ister misin" dedi ama cebinden bez çantayı çıkaramıyorsun. Arkada sıra var!' },
      { role: '🚕 Taksi / Dolmuş', text: 'Yanlış sokağı tarif ettin, iki sokak geride inmen gerekiyormuş. Şoföre mahcup olmadan durmasını söyle.' },
    ],
  },
  {
    id: 'is_okul',
    title: '💻 İş, Okul & Online Toplantı',
    sub: 'Zoom/Meet kazaları, sunum, ofis sohbeti',
    words: [
      'mikrofonun kapalı', 'sesim geliyo mu', 'ekran dondu', 'bi tık yoğunum', 'hemen bakıyorum',
      'link saldım', 'mail düştü mü', 'kafam almıyo', 'kahve lazım', 'bugün çok uzadı',
      'yapay zekaya sordum', 'toplantıdan düşmüşüm', 'net söylüyorum', 'hallederiz ya', 'bi özet geçsen',
      'not aldım', 'ekran paylaşımı', 'sonra paslaşalım', 'tamamdır kanka', 'kafayı yedim',
    ],
    scenarios: [
      { role: '🎙️ Açık Kalan Mikrofon', text: 'Online toplantıda mikrofonun açık kalmış, yanındakine "bu sunum da hiç bitmedi" dedin. Herkes duydu, durumu toparla!' },
      { role: '📚 Grup Ödevi Krizi', text: 'Sunuma 2 saat kaldı, gruptan biri hâlâ kendi slaytını atmamış. Sesli mesaj bırakıp tatlı sert uyar.' },
      { role: '☕ Ofis Mutfağı', text: 'Müdürle kahve makinesinin önünde denk geldin. Garip sessizliği bozmak için iki dakikalık doğal sohbet aç.' },
      { role: '📶 İnternet Kesintisi', text: 'Tam önemli bir şey anlatırken görüntün dondu. 20 saniye sonra bağlanıp kaldığın yerden rahatça devam et.' },
    ],
  },
  {
    id: 'arkadas',
    title: '😂 Arkadaş Ortamı & Geyik',
    sub: 'Buluşma, WhatsApp grubu, tatil planı',
    words: [
      'yoldayım kanka', 'hesabı bölüşelim', 'IBAN atıyorum', 'storyde gördüm', 'olay bitti',
      'kasma bu kadar', 'modum düştü', 'çok yükseldim', 'yok artık daha neler', 'harbi mi diyosun',
      'bi çay koy', 'nerde kaldın', 'bana ne ya', 'olur öyle', 'kafama göre',
      'açlıktan ölüyorum', 'neyse uzatma', 'sana güveniyom', 'bi şey dicem', 'gülmekten öldüm',
    ],
    scenarios: [
      { role: '⏰ 45 Dakika Geç Kalan Arkadaş', text: 'Buluşmaya 45 dakika geç kaldı ve hâlâ "5 dakikaya ordayım" yazıyo. Aradığında sitem et ama güldür.' },
      { role: '📱 Yanlış Gruba Atılan SS', text: 'Arkadaşının dediğini ekran görüntüsü alıp başka gruba atacakken yanlışlıkla tam o grubun içine attın. Kıvır bakalım!' },
      { role: '🍕 Hesap Ödeme Anı', text: 'Herkes "ben sadece salata yedim" diyo ama ortaya bir sürü şey söylenmiş. Hesabı adilce ve kavgasız bölüştür.' },
      { role: '🎬 Film / Dizi Önerisi', text: 'Arkadaşın "boş ver dışarı çıkmayalım" diyo ama senin aşırı çıkasın var. İki dakikada ikna et.' },
    ],
  },
  {
    id: 'aile_komsu',
    title: '🏠 Aile, Ev & Komşu Diyalogları',
    sub: 'Anne-baba telefonu, apartman, usta',
    words: [
      'anne bi dur', 'tamam hallettim', 'yemek yedim', 'kapıyı çaldılar', 'bi el atsana',
      'şimdi çıkıyorum', 'anahtarı unuttum', 'komşuya ayıp olcak', 'usta gelmedi', 'fatura uçmuş',
      'kargom geldi mi', 'sen merak etme', 'bi dakka dinle', 'haklısın valla', 'bi şey olmaz',
      'üşümedim anne', 'şarjdaydı telefon', 'duymamışım', 'gelince anlatırım', 'tamam tamam',
    ],
    scenarios: [
      { role: '📞 14 Cevapsız Arama', text: 'Telefonun sessizde kalmış, annen 14 kere aramış. Geri arayıp "iyiyim bi şey yok" diye sakinleştir.' },
      { role: '🔧 Tesisatçı / İnternet Ustası', text: 'Usta "10 ile 18 arası geliriz" dedi, saat 17.50 oldu hâlâ yok. Müşteri hizmetlerini arayıp derdini anlat.' },
      { role: '🏢 Apartman Merdiveni', text: 'Üst komşunun köpeği/çocuğu gece biraz ses yapmış. Sabah asansörde karşılaştınız, kırıcı olmadan tatlıca söyle.' },
      { role: '🛍️ İkinci El Satış', text: 'Uygulamadan eski kulaklığını satıyorsun. Alıcı yüz yüze buluşunca yarı fiyat teklif etti, nazikçe reddet.' },
    ],
  },
];

export const EMOTIONS: EmotionItem[] = [
  { label: '😌 Aşırı Rahat & Sakin', hint: 'Omuzları indir, hiç acelen yokmuş gibi konuş' },
  { label: '🤫 Sır Verir Gibi Fısıldayarak', hint: 'Kimse duymasın ister gibi alçak sesle ama net' },
  { label: '🤯 Şok Olmuş & İnanamaz Halde', hint: 'Gözleri aç, vurguları yükselt' },
  { label: '🎙️ Podcast Çeker Gibi Karizmatik', hint: 'Tane tane, kendinden emin akıcı ton' },
  { label: '😒 Hafif Bıkmış & Bezmiş', hint: 'İç çekerek ama tatlı tatlı sitem ederek' },
  { label: '🤩 Aşırı Heyecanlı & Enerjik', hint: 'Sanki piyango çıkmış gibi coşkulu' },
  { label: '🏃 Acelesi Varmış Gibi (Ama Net)', hint: 'Taksiyi kaçıracakmışsın gibi ama kelimeleri yutmadan' },
  { label: '🥰 Çok Tatlı & Gönül Alır Gibi', hint: 'Gülümseyerek, karşındakini yumuşatarak' },
];

export const BREATH_PHRASES: string[] = [
  'Bi saniye dur · hemen bakıyorum şimdi.',
  'Valla hiç fark etmedim · kusura bakma ya.',
  'Aslında fena fikir değil · bi düşünelim bunu.',
  'Yoldayım şu an · on dakka sonra ordayım.',
  'Şarjım bitmek üzere · seni birazdan arayım.',
  'Benim için hiç sıkıntı yok · sen nasıl istersen.',
  'Harbi diyorum · böylesini ilk defa gördüm.',
  'Bi kahve içsek · bütün yorgunluğum geçerdi valla.',
  'Mikrofonun kapalı kalmış · duyamıyoruz seni.',
  'Kafam biraz dolu bugün · yarın sakin sakin konuşalım.',
  'Tam kapıdan çıkıyodum · anahtarı içerde unuttum.',
  'Boş ver takılma · her şey bi şekilde hallolur.',
];

export const TIPS: TipItem[] = [
  {
    title: '1. İlk Kelimeden Önce Küçük Nefes',
    body: 'Cümleye sıkışık göğüsle başlama. Kart yandığında yarım saniye burundan rahat nefes alıp verirken ilk kelimeyi yumuşak başlat.',
  },
  {
    title: '2. "Baskısız Mod" ile Başla',
    body: 'Acele etmek zorunda değilsin. Akışı "Kendi Hızında (Baskısız)" yap; cümleni tamamlayınca Sonraki Kart butonuna dokun.',
  },
  {
    title: '3. Kusursuz Cümle Aramak Yok',
    body: 'Günlük hayatta herkes "şey, yani, bi saniye, nasıl desem" der. Bunları dolgu olarak rahatça kullanmak akışı açar.',
  },
  {
    title: '4. Duygu Değiştirerek Kasları Aç',
    body: 'Duygu Çarkı modunda aynı cümleyi fısıldayarak ya da abartılı neşeyle söylemek konuşma üzerindeki gerginliği kırar.',
  },
  {
    title: '5. Kendi Sesine Alış',
    body: 'Ses kaydını açıp kendini dinlemek ilk başta garip gelse de birkaç tur sonra sesinle barışmanı ve akıcılığını görmeni sağlar.',
  },
];

export const MODE_META: Record<GameMode, { label: string; stageTitle: string; desc: string }> = {
  senaryo: {
    label: 'Doğaçlama',
    stageTitle: 'Doğaçlama Tiyatro',
    desc: 'Günlük bir olay gelir, alttaki konuşma kalıplarını kullanarak tiyatro gibi doğaçlarsın.',
  },
  kopru: {
    label: 'Kelime Köprüsü',
    stageTitle: 'Kelime Köprüsü',
    desc: 'Renkli kartlar sırayla yanar. Yanan her ifadeyi tek bir akıcı konuşmada birbirine bağlarsın.',
  },
  duygu: {
    label: 'Duygu Çarkı',
    stageTitle: 'Duygu Çarkı',
    desc: 'Aynı günlük olayı saniyeler içinde değişen duygu ve ses tonlarıyla söylersin.',
  },
  nefes: {
    label: 'Nefes & Akış',
    stageTitle: 'Nefes & Akış',
    desc: 'Nefes duraklarıyla (·) kısa ve doğal cümleleri rahat, takılmadan söyleme pratiği.',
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
