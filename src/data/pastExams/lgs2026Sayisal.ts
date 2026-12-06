import { LgsPastQuestion } from '../../types/pastExams';

export const LGS_2026_SAYISAL_QUESTIONS: LgsPastQuestion[] = [
  // ================= MATEMATİK (1 - 20) =================
  {
    id: 'lgs-2026-mat-01',
    year: 2026,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 1,
    kazanim: 'Tam kare pozitif tam sayılar',
    question:
      'Aşağıdaki doğal sayılardan hangisi bir pozitif tam sayının karesine eşit değildir?',
    options: ['49', '81', '125', '144'],
    correctIndex: 2,
  },
  {
    id: 'lgs-2026-mat-02',
    year: 2026,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 2,
    kazanim: 'Kareli zeminde doğruya göre yansıma dönüşümü',
    visual: {
      type: 'svg-diagram',
      variant: 'reflection-grid',
      title: 'Birim Kareli Zemin ve d Doğrusu',
      caption: 'd doğrusu düşey eksen boyunca çizilmiştir. P noktası d doğrusunun 3 birim solundadır.',
      aiDescription:
        'Birim kareli zeminde dikey d doğrusu yer almaktadır. P noktası d doğrusunun 3 birim solunda ve tabandan 4. yatay çizgi üzerindedir. K noktası d doğrusunun 2 birim sağında aynı hizada, L noktası d doğrusunun 3 birim sağında aynı hizada, M noktası d doğrusunun 3 birim sağında 1 birim yukarıda, N noktası ise d doğrusunun 4 birim sağında aynı hizadadır.',
    },
    question:
      'Birim kareli zeminde verilen P noktasının d doğrusuna göre yansıması olan nokta aşağıdakilerden hangisidir?',
    options: ['K', 'L', 'M', 'N'],
    correctIndex: 1,
  },
  {
    id: 'lgs-2026-mat-03',
    year: 2026,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 3,
    kazanim: 'Birinci dereceden bir bilinmeyenli rasyonel denklem',
    question:
      '(2x − 3) / 5 = (x + 1) / 3 denklemini sağlayan x değeri aşağıdakilerden hangisidir?',
    options: ['10', '12', '14', '16'],
    correctIndex: 2,
  },
  {
    id: 'lgs-2026-mat-04',
    year: 2026,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 4,
    kazanim: 'Tam kare özdeşliklerinin alanla modellenmesi',
    visual: {
      type: 'svg-diagram',
      variant: 'square-identity',
      title: 'Kare ve Dikdörtgen Alan Modeli',
      caption: 'Büyük kare 4 bölgeden oluşmaktadır: alanı 4x² cm² olan bir kare, alanı 25 cm² olan bir kare ve iki eş dikdörtgen.',
      aiDescription:
        'Kenar uzunlukları (2x + 5) cm olan büyük bir karenin içi 4 parçaya bölünmüştür: sol üstte 2x cm x 2x cm boyutunda alanı 4x² cm² olan kare, sağ altta 5 cm x 5 cm boyutunda alanı 25 cm² olan kare ve iki adet 2x cm x 5 cm boyutunda eş dikdörtgen (her biri 10x cm²).',
    },
    question:
      'Yukarıdaki modelde büyük karenin alanı (4x² + 20x + 25) cm² olduğuna göre, bu büyük karenin çevre uzunluğu santimetre cinsinden aşağıdakilerden hangisidir?',
    options: ['4x + 10', '8x + 10', '8x + 20', '16x + 20'],
    correctIndex: 2,
  },
  {
    id: 'lgs-2026-mat-05',
    year: 2026,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 5,
    kazanim: 'Alan bölme üzerinden basit olayların olasılığı',
    question:
      'Kenar uzunlukları 6 m ve 8 m olan dikdörtgen şeklindeki bir bahçenin içine, tabanı 6 m ve yüksekliği 4 m olan üçgen biçiminde bir çiçeklik yapılmıştır. Bahçeye rastgele atılan bir topun çiçeklik bölgesine düşme olasılığı kaçtır?',
    options: ['1 / 6', '1 / 4', '1 / 3', '3 / 8'],
    correctIndex: 1,
  },
  {
    id: 'lgs-2026-mat-06',
    year: 2026,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 6,
    kazanim: 'Kareköklü ifadelerde toplama ve çıkarma işlemleri',
    question:
      'Doğrusal bir pistteki A noktasından harekete başlayan bir robot, önce √50 m ileri gidiyor, ardından √18 m geri geliyor ve son olarak √98 m daha ileri giderek duruyor. Buna göre robotun son durumda A noktasına uzaklığı kaç metredir?',
    options: ['7√2', '8√2', '9√2', '11√2'],
    correctIndex: 2,
  },
  {
    id: 'lgs-2026-mat-07',
    year: 2026,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 7,
    kazanim: 'Birinci dereceden bir bilinmeyenli eşitsizlikler',
    question:
      'Bir sağlıklı yaşam uygulamasında günlük hedefin tamamlanması için toplam adım sayısının en az 4000, en fazla 12000 olması gerekmektedir. Sabah 1500 adım atan Kerem’in gün içinde atması gereken kalan adım sayısı x ile gösterildiğine göre x hangi eşitsizliği sağlamalıdır?',
    options: [
      '2500 < x < 10500',
      '2500 ≤ x ≤ 10500',
      '4000 ≤ x ≤ 12000',
      '1500 ≤ x ≤ 10500',
    ],
    correctIndex: 1,
  },
  {
    id: 'lgs-2026-mat-08',
    year: 2026,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 8,
    kazanim: 'Cebirsel ifadelerle alan ve fark özdeşliği',
    visual: {
      type: 'svg-diagram',
      variant: 'cut-prism',
      title: 'Kare Levhadan Parça Çıkarılması',
      caption: 'Kenar uzunluğu (2x + 4) cm olan kare levhadan köşeden (x + 1) cm kenarlı kare kesiliyor.',
      aiDescription:
        'Bir kenarı (2x + 4) cm olan büyük kare levhanın sağ üst köşesinden bir kenarı (x + 1) cm olan küçük kare parça kesilip çıkarılıyor.',
    },
    question:
      'Kenar uzunluğu (2x + 4) cm olan kare biçimindeki bir metal levhanın bir köşesinden, kenar uzunluğu (x + 1) cm olan kare parça kesilip çıkarılıyor. Kalan parçanın bir yüzünün alanı santimetrekare cinsinden aşağıdakilerden hangisidir?',
    options: [
      '3x² + 14x + 15',
      '3x² + 18x + 17',
      'x² + 6x + 9',
      '3x² + 14x + 17',
    ],
    correctIndex: 0,
  },
  {
    id: 'lgs-2026-mat-09',
    year: 2026,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 9,
    kazanim: 'Çok büyük ve çok küçük sayıların bilimsel gösterimi',
    question:
      'Bir elektrikli aracın tam dolu bataryası 6,4 × 10⁴ Wh enerji depolamaktadır. Bu araç ortalama olarak her 1 kilometrede 1,6 × 10² Wh enerji tükettiğine göre tam dolu batarya ile kaç kilometre yol alabilir?',
    options: ['40', '250', '400', '4000'],
    correctIndex: 2,
  },
  {
    id: 'lgs-2026-mat-10',
    year: 2026,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 10,
    kazanim: 'Dik üçgende Pisagor bağıntısı ve üçgenlerde benzerlik',
    visual: {
      type: 'svg-diagram',
      variant: 'similar-triangles',
      title: 'Benzer Dik Üçgenler: ABC ~ DEF',
      caption: 'ABC dik üçgeninde dik kenarlar 6 cm ve 8 cm; DEF üçgeninde kısa dik kenar 9 cm’dir.',
      aiDescription:
        'ABC ve DEF benzer dik üçgenlerdir (B ve E açıları 90°). ABC üçgeninde AB = 6 cm, BC = 8 cm’dir. DEF üçgeninde DE = 9 cm olup iki üçgen benzerdir.',
    },
    question:
      'Yukarıdaki ABC ve DEF dik üçgenleri benzerdir (ABC ~ DEF). AB = 6 cm, BC = 8 cm ve DE = 9 cm olduğuna göre DEF üçgeninin çevresi kaç santimetredir?',
    options: ['30', '36', '40', '45'],
    correctIndex: 1,
  },
  {
    id: 'lgs-2026-mat-11',
    year: 2026,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 11,
    kazanim: 'EBOB - EKOK ve günlük hayat paketleme problemleri',
    question:
      'Bir tarım deposunda 116 kg elma ve 140 kg armut bulunmaktadır. Paketleme öncesinde yapılan kontrolde elmaların 8 kg’ının, armutların ise 14 kg’ının çürük olduğu görülüp ayrılıyor. Kalan sağlam meyveler hiç artmayacak ve birbirine karıştırılmayacak şekilde eşit kütleli en büyük poşetlere doldurulursa toplam kaç poşet elde edilir?',
    options: ['11', '12', '13', '15'],
    correctIndex: 2,
  },
  {
    id: 'lgs-2026-mat-12',
    year: 2026,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 12,
    kazanim: 'Kareköklü sayıların yaklaşık değeri',
    question:
      'Bir elektrikli bisiklet her 1 km sürüşte √15 birim batarya enerjisi harcamaktadır. Başlangıçta 32 birim enerjisi olan bu bisikletle 8 km yol gidildiğinde kalan enerji miktarı hangi iki ardışık tam sayı arasında olur?',
    options: ['0 ile 1', '1 ile 2', '2 ile 3', '3 ile 4'],
    correctIndex: 1,
  },
  {
    id: 'lgs-2026-mat-13',
    year: 2026,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 13,
    kazanim: 'Tam sayıların negatif kuvvetleri ve üslü işlemler',
    question:
      'Bir baskı makinesinin mürekkep haznesinde 2⁶ birim mürekkep vardır. Makine her büyük harf baskısında 2⁻² birim, her küçük harf baskısında ise 2⁻³ birim mürekkep kullanmaktadır. Bu makineyle 64 büyük harf ve 128 küçük harf basıldıktan sonra haznede kaç birim mürekkep kalır?',
    options: ['2³', '2⁴', '2⁵', '2⁶'],
    correctIndex: 2,
  },
  {
    id: 'lgs-2026-mat-14',
    year: 2026,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 14,
    kazanim: 'Doğrunun eğimi ve eşitsizlik aralığı',
    visual: {
      type: 'svg-diagram',
      variant: 'seesaw-slope',
      title: 'Güvenli Rampa Eğim Modeli',
      caption: 'Yatay uzunluk 240 cm, dikey yükseklik h cm olan dik üçgen rampa.',
      aiDescription:
        'Yatay kenarı 240 cm ve dikey yüksekliği h cm olan bir dik üçgen rampa çizilmiştir.',
    },
    question:
      'Yatay uzunluğu 240 cm olan şekildeki rampanın güvenlik standardına göre eğiminin en az %25, en fazla %40 olması gerekmektedir. Buna göre dikey yükseklik h (cm) hangi aralıkta olmalıdır?',
    options: ['48 ≤ h ≤ 80', '60 ≤ h ≤ 96', '60 ≤ h ≤ 100', '72 ≤ h ≤ 96'],
    correctIndex: 1,
  },
  {
    id: 'lgs-2026-mat-15',
    year: 2026,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 15,
    kazanim: 'Aritmetik ortalama ve doğrusal eşitsizlik',
    question:
      'Elif ilk üç matematik sınavından sırasıyla 72, 80 ve 78 puan almıştır. Elif’in dört sınav sonunda ortalamasının en az 75 ve en fazla 82 olması için 4. sınavdan alması gereken y puanı hangi aralıkta olmalıdır?',
    options: ['68 ≤ y ≤ 94', '70 ≤ y ≤ 96', '70 ≤ y ≤ 98', '72 ≤ y ≤ 98'],
    correctIndex: 2,
  },
  {
    id: 'lgs-2026-mat-16',
    year: 2026,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 16,
    kazanim: 'Üçgen eşitsizliği ve kenar-çevre ilişkisi',
    visual: {
      type: 'svg-diagram',
      variant: 'divided-equilateral',
      title: 'ABCD Dörtgeni ve AC Köşegeni',
      caption: 'AB = 7 cm, BC = 5 cm, AD = 9 cm, DC = 4 cm ve ortak kenar AC = x cm (tam sayı).',
      aiDescription:
        'AC köşegeni ile ABC ve ADC üçgenlerine ayrılmış ABCD dörtgeni. AB = 7 cm, BC = 5 cm, AD = 9 cm, DC = 4 cm ve AC = x cm’dir.',
    },
    question:
      'Şekildeki ABCD dörtgeninde AB = 7 cm, BC = 5 cm, AD = 9 cm ve DC = 4 cm’dir. Ortak kenar AC = x bir tam sayı olduğuna göre ABC üçgeninin çevresinin alabileceği en küçük değer kaç santimetredir?',
    options: ['15', '17', '18', '19'],
    correctIndex: 2,
  },
  {
    id: 'lgs-2026-mat-17',
    year: 2026,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 17,
    kazanim: 'Doğrusal ilişkiler ve konum-zaman grafiği yorumlama',
    visual: {
      type: 'svg-diagram',
      variant: 'motion-graph',
      title: 'İki Bisikletlinin Konum-Zaman Grafiği',
      caption: 'A bisikletlisi 0 km’den, B bisikletlisi 300 km’den aynı anda birbirine doğru hareket edip 3. saatte 180. km’de karşılaşır.',
      aiDescription:
        'Yatay eksen zaman (saat), dikey eksen A başlangıç noktasına uzaklık (km). A doğrusu (0,0) noktasından (3, 180) noktasına yükseliyor. B doğrusu (0, 300) noktasından (3, 180) noktasına alçalıyor.',
    },
    question:
      'Aralarındaki mesafe 300 km olan iki şehirden birbirine doğru sabit hızlarla aynı anda yola çıkan A ve B bisikletlilerinin 3. saat sonunda 180. km’de karşılaştıkları yukarıdaki grafikte gösterilmiştir. Hareket başladıktan 2 saat sonra iki bisikletli arasındaki mesafe kaç kilometre olur?',
    options: ['80', '100', '120', '140'],
    correctIndex: 1,
  },
  {
    id: 'lgs-2026-mat-18',
    year: 2026,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 18,
    kazanim: 'Denklem çözme ve üçgen eşitsizliği birleşimi',
    question:
      'Kenar uzunlukları (2x + 3) cm ve (x + 1) cm olan dikdörtgen şeklindeki bir tel çerçevenin çevresi 50 cm’dir. Bu çerçevenin bir uzun ve bir kısa kenarı uzunluğunda iki çubuk kesiliyor. Bu iki çubukla bir üçgen oluşturmak için seçilecek, kenarı tam sayı olan 3. çubukla kurulabilecek üçgenin çevresi en az kaç santimetre olur?',
    options: ['33', '34', '35', '36'],
    correctIndex: 2,
  },
  {
    id: 'lgs-2026-mat-19',
    year: 2026,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 19,
    kazanim: 'Daire grafiği ve sütun grafiği veri dönüşümü',
    visual: {
      type: 'pie-chart',
      title: 'Dağıtıma Çıkan 720 Kolinin Okullara Göre Dağılımı',
      slices: [
        { label: 'K Okulu', displayValue: '120°', proportion: 120 / 360, color: '#6366f1' },
        { label: 'L Okulu', displayValue: '150°', proportion: 150 / 360, color: '#10b981' },
        { label: 'M Okulu', displayValue: '90°', proportion: 90 / 360, color: '#f59e0b' },
      ],
      caption: 'Teslim edilen sağlam koli sayıları: K Okulu 225, L Okulu 280, M Okulu 165 adet.',
      aiDescription:
        'Toplam 720 koli daire grafiğinde K Okulu 120°, L Okulu 150°, M Okulu 90° olarak gösterilmiştir. Dağıtım sonunda teslim edilen sağlam koliler: K = 225, L = 280, M = 165.',
    },
    question:
      'Yukarıdaki daire grafiğinde depodan çıkan 720 kolinin üç okula göre dağılımı verilmiştir. Taşıma sonunda K okuluna 225, L okuluna 280 ve M okuluna 165 koli sağlam ulaştığına göre yolda kaybolan veya hasar gören toplam koli sayısı kaçtır?',
    options: ['40', '45', '50', '55'],
    correctIndex: 2,
  },
  {
    id: 'lgs-2026-mat-20',
    year: 2026,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 20,
    kazanim: 'Dik dairesel silindirin yüzey alanı',
    visual: {
      type: 'svg-diagram',
      variant: 'combined-cylinders',
      title: 'Üst Üste Yerleştirilmiş İki Silindir',
      caption: 'Büyük silindir: R = 6 cm, H = 8 cm. Küçük silindir: r = 3 cm, h = 5 cm (π = 3).',
      aiDescription:
        'Taban yarıçapı 6 cm ve yüksekliği 8 cm olan büyük dik dairesel silindirin üst yüzeyinin merkezine, taban yarıçapı 3 cm ve yüksekliği 5 cm olan küçük dik dairesel silindir yapıştırılmıştır. π = 3 alınacaktır.',
    },
    question:
      'Şekildeki bileşik cisim, taban yarıçapı 6 cm ve yüksekliği 8 cm olan büyük dik silindirin üzerine taban yarıçapı 3 cm ve yüksekliği 5 cm olan küçük dik silindirin yapıştırılmasıyla oluşturulmuştur. Tüm dış yüzey alanı kaç santimetrekaredir? (π = 3 alınız.)',
    options: ['540', '567', '594', '621'],
    correctIndex: 2,
  },

  // ================= FEN BİLİMLERİ (1 - 20) =================
  {
    id: 'lgs-2026-fen-01',
    year: 2026,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 1,
    kazanim: 'DNA ve nükleotit yapısı',
    visual: {
      type: 'svg-diagram',
      variant: 'nucleotide',
      title: 'Nükleotit Modeli',
      caption: '1: Fosfat, 2: Deoksiriboz Şekeri, 3: Organik Baz (Guanin).',
      aiDescription:
        'Şemada 1 numaralı daire fosfatı, 2 numaralı beşgen deoksiriboz şekerini, 3 numaralı yapı ise Guanin organik bazını göstermektedir.',
    },
    question:
      'Şekildeki nükleotit modeli ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?',
    options: [
      '2 numaralı yapı tüm nükleotitlerde ortak bulunan deoksiriboz şekeridir.',
      '1 numaralı fosfat doğrudan 3 numaralı organik baza bağlanır.',
      'Bu nükleotit, taşıdığı 3 numaralı baza göre Guanin nükleotidi olarak adlandırılır.',
      'Karşı zincirde bu nükleotidin karşısına Sitozin nükleotidi gelir.',
    ],
    correctIndex: 1,
  },
  {
    id: 'lgs-2026-fen-02',
    year: 2026,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 2,
    kazanim: 'Bezelyelerde çaprazlama ve kalıtım olasılıkları',
    question:
      'Bezelyelerde mor çiçek aleli (M), beyaz çiçek aleline (m) baskındır. Bir araştırmacı 1. çaprazlamada iki melez mor çiçekli bezelyeyi (Mm × Mm), 2. çaprazlamada ise melez mor çiçekli ile beyaz çiçekli bezelyeyi (Mm × mm) çaprazlıyor. Bu iki çaprazlama sonucunda beyaz çiçekli bezelye oluşma olasılıkları sırasıyla aşağıdakilerden hangisidir?',
    options: ['%25 ve %50', '%50 ve %25', '%25 ve %75', '%75 ve %50'],
    correctIndex: 0,
  },
  {
    id: 'lgs-2026-fen-03',
    year: 2026,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 3,
    kazanim: 'Mutasyon ve modifikasyon ayrımı',
    question:
      'Aynı genetik yapıya sahip iki çuha çiçeğinden biri 15 °C sıcaklıkta kırmızı, diğeri 30 °C sıcaklıkta beyaz çiçek açmaktadır. Beyaz çiçekli bitkiden alınan tohumlar 15 °C’de yetiştirildiğinde yeniden kırmızı çiçekler oluştuğu gözleniyor. Bu durumla ilgili aşağıdaki yorumlardan hangisi doğrudur?',
    options: [
      'Sıcaklık değişimi bitkinin gen yapısında kalıcı bir mutasyon oluşturmuştur.',
      'Ortam sıcaklığı genlerin işleyişini değiştirdiği için kalıtsal olmayan bir modifikasyon gerçekleşmiştir.',
      'Bitki bulunduğu ortama uyum sağlayarak yeni bir adaptasyon kazanmıştır.',
      'Kırmızı ve beyaz çiçek oluşumu doğal seçilim sonucunda meydana gelmiştir.',
    ],
    correctIndex: 1,
  },
  {
    id: 'lgs-2026-fen-04',
    year: 2026,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 4,
    kazanim: 'Besin ağı ve enerji akışı analizi',
    visual: {
      type: 'table',
      title: 'Ekosistemdeki Beslenme İlişkileri',
      headers: ['Canlı Türü', 'Besin Kaynağı'],
      rows: [
        ['Yeşil Bitki', 'Güneş ışığı kullanarak kendi besinini üretir'],
        ['Çekirge', 'Sadece yeşil bitkilerle beslenir'],
        ['Kurbağa', 'Sadece çekirgelerle beslenir'],
        ['Tarla Faresi', 'Yeşil bitkiler ve çekirgelerle beslenir'],
        ['Atmaca', 'Kurbağa ve tarla faresi ile beslenir'],
      ],
      aiDescription:
        'Tabloya göre: Yeşil bitki üreticidir. Çekirge sadece yeşil bitki yer. Kurbağa sadece çekirge yer. Tarla faresi yeşil bitki ve çekirge yer. Atmaca kurbağa ve tarla faresi yer.',
    },
    question:
      'Tablodaki besin ağına göre hem otçul hem etçil (hepçil) özellik gösteren canlı ve yalnızca etçil olarak beslenen ikililer aşağıdakilerden hangisidir?',
    options: [
      'Hepçil: Çekirge | Yalnızca Etçil: Kurbağa ve Tarla Faresi',
      'Hepçil: Tarla Faresi | Yalnızca Etçil: Kurbağa ve Atmaca',
      'Hepçil: Kurbağa | Yalnızca Etçil: Çekirge ve Atmaca',
      'Hepçil: Atmaca | Yalnızca Etçil: Tarla Faresi ve Kurbağa',
    ],
    correctIndex: 1,
  },
  {
    id: 'lgs-2026-fen-05',
    year: 2026,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 5,
    kazanim: 'Işık renginin fotosentez hızına etkisi',
    visual: {
      type: 'svg-diagram',
      variant: 'engelmann-experiment',
      title: 'Prizma Işığı ve Oksijen Sever Bakteriler',
      caption: 'İpliksi alg üzerine mor, mavi, yeşil, sarı ve kırmızı ışık düşürüldüğünde bakterilerin birikim yoğunluğu.',
      aiDescription:
        'Engelmann deney düzeneğinde prizmadan geçen beyaz ışık mor, mavi, yeşil, sarı ve kırmızı renklere ayrılarak ipliksi alg üzerine düşürülüyor. Oksijen seven bakterilerin en çok mor-mavi ve kırmızı ışık bölgelerinde toplandığı, yeşil ışık bölgesinde ise çok az olduğu görülüyor.',
    },
    question:
      'Şekildeki deneyde oksijen seven bakterilerin en çok mor-mavi ve kırmızı ışık bölgelerinde toplanmasının temel nedeni aşağıdakilerden hangisidir?',
    options: [
      'Alglerin yeşil ışığı tamamen soğurarak yüksek ısı üretmesi',
      'Mor-mavi ve kırmızı ışıkta fotosentez hızının ve üretilen oksijen miktarının en yüksek olması',
      'Bakterilerin yalnızca kırmızı ışık altında solunum yapabilmesi',
      'Yeşil ışıkta su buharlaşmasının bakterileri uzaklaştırması',
    ],
    correctIndex: 1,
  },
  {
    id: 'lgs-2026-fen-06',
    year: 2026,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 6,
    kazanim: 'Madde döngüleri: Karbon döngüsü',
    visual: {
      type: 'svg-diagram',
      variant: 'carbon-cycle',
      title: 'Karbon Döngüsü Şeması',
      caption: '1: Atmosferden bitkilere, 2: Canlılardan atmosfere, 3: Fosil yakıtlardan atmosfere, 4: Ayrıştırıcılardan atmosfere.',
      aiDescription:
        'Karbon döngüsü şemasında: 1 numaralı ok atmosferdeki CO2 gazının yeşil bitkilere geçişini (fotosentez); 2 numaralı ok canlıların solunumuyla atmosfere CO2 verilmesini; 3 numaralı ok fabrika ve araçların fosil yakıt yakmasıyla atmosfere CO2 salımını; 4 numaralı ok ayrıştırıcıların atmosfere CO2 vermesini göstermektedir.',
    },
    question:
      'Karbon döngüsü şemasında numaralandırılmış olaylardan hangisi atmosferdeki karbondioksit (CO₂) miktarının azalmasını sağlar?',
    options: ['1 (Fotosentez)', '2 (Solunum)', '3 (Fosil yakıt yanması)', '4 (Ayrıştırma)'],
    correctIndex: 0,
  },
  {
    id: 'lgs-2026-fen-07',
    year: 2026,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 7,
    kazanim: 'Kaynakların tasarruflu kullanımı ve geri dönüşüm',
    question:
      'Aşağıdaki uygulamalardan hangisi ham madde tüketimini azaltmaya yönelik "yeniden kullanım" örneği iken diğerlerinden farklı olarak fiziksel/kimyasal bir dönüşüm sürecine (geri dönüşüm fabrikasına) gerek duymaz?',
    options: [
      'Atık cam şişelerin eritilip yeniden cam kavanoz üretilmesi',
      'Kullanılmış alüminyum kutuların preslenip eritilerek bisiklet jantı yapılması',
      'Boşalan cam salça kavanozunun yıkanıp evde kuru bakliyat saklamak için kullanılması',
      'Eski gazete kağıtlarının hamur haline getirilip karton kutuya dönüştürülmesi',
    ],
    correctIndex: 2,
  },
  {
    id: 'lgs-2026-fen-08',
    year: 2026,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 8,
    kazanim: 'Mevsimlerin oluşumu ve güneş ışınlarının geliş açısı',
    visual: {
      type: 'svg-diagram',
      variant: 'seasons-sunlight',
      title: '21 Haziran Konumu ve Dönenceler',
      caption: 'K noktası Yengeç Dönencesi, L noktası Ekvator, M noktası Oğlak Dönencesi üzerindedir.',
      aiDescription:
        'Dünya’nın 21 Haziran konumunda Kuzey Yarım Küre Güneş’e dönüktür. K noktası Yengeç Dönencesi’nde, L noktası Ekvator’da, M noktası Oğlak Dönencesi’ndedir.',
    },
    question:
      'Dünya’nın 21 Haziran konumunda öğle vakti K, L ve M noktalarında birim yüzeye düşen güneş enerjisi miktarlarının büyükten küçüğe sıralanışı aşağıdakilerden hangisidir?',
    options: ['K > L > M', 'M > L > K', 'L > K > M', 'K = M > L'],
    correctIndex: 0,
  },
  {
    id: 'lgs-2026-fen-09',
    year: 2026,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 9,
    kazanim: 'Katı basıncını etkileyen değişkenler',
    visual: {
      type: 'table',
      title: 'Özdeş Küplerle Kum Zemin Deneyi',
      headers: ['Düzenek', 'Kullanılan Özdeş Küp Sayısı', 'Kumda Temas Eden Küp Sayısı', 'Kumdaki Batma Derinliği'],
      rows: [
        ['1. Düzenek', '2 küp', '2 küp (yan yana)', 'h'],
        ['2. Düzenek', '2 küp', '1 küp (üst üste)', '2h'],
        ['3. Düzenek', '4 küp', '2 küp (ikişerli sütun)', '2h'],
      ],
      aiDescription:
        'Özdeş küplerle yapılan kum deneyinde: 1. düzenekte 2 küp yan yana, temas alanı 2S, batma derinliği h. 2. düzenekte 2 küp üst üste, temas alanı S, batma derinliği 2h. 3. düzenekte 4 küp ikişerli 2 sütun halinde, temas alanı 2S, batma derinliği 2h.',
    },
    question:
      'Katı basıncının yalnızca ağırlığa bağlı olduğunu kanıtlamak isteyen bir öğrenci tablodaki düzeneklerden hangi ikisini birlikte kullanmalıdır?',
    options: ['1 ve 2', '1 ve 3', '2 ve 3', 'Yalnız 2'],
    correctIndex: 1,
  },
  {
    id: 'lgs-2026-fen-10',
    year: 2026,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 10,
    kazanim: 'Sıvı basıncı ve derinlik ilişkisi',
    question:
      'İçi hava dolu esnek bir balon, alt kısmı açık hafif bir tel kafes içine sabitlenip içi su dolu derin bir havuzun 1 m derinliğinden 4 m derinliğine indiriliyor. Balon aşağı indirildikçe hacminin küçüldüğü gözleniyor. Bu gözlemle aşağıdakilerden hangisi doğrudan kanıtlanır?',
    options: [
      'Sıvı basıncı kabın taban alanına bağlıdır.',
      'Sıvının derinliği arttıkça sıvının uyguladığı basınç artar.',
      'Katılar üzerlerine uygulanan kuvveti aynı yönde iletir.',
      'Açık hava basıncı suyun içinde tamamen sıfırlanır.',
    ],
    correctIndex: 1,
  },
  {
    id: 'lgs-2026-fen-11',
    year: 2026,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 11,
    kazanim: 'Sabit ve hareketli makaralarda kuvvet kazancı',
    visual: {
      type: 'svg-diagram',
      variant: 'pulley-system',
      title: 'K ve L Makara Düzenekleri',
      caption: 'K: Tek sabit makara ile 60 N yük | L: Tek hareketli makara ile 60 N yük (sürtünme ve makara ağırlığı önemsiz).',
      aiDescription:
        'K düzeneğinde tavana asılı sabit makara ile 60 N yük F1 kuvvetiyle çekiliyor. L düzeneğinde 60 N yük hareketli makaraya asılı olup ipin bir ucu tavana bağlı, diğer ucu F2 kuvvetiyle yukarı çekiliyor.',
    },
    question:
      'Sürtünmelerin ve makara ağırlıklarının önemsenmediği K ve L düzenekleriyle 60 N ağırlığındaki özdeş yükler dengelenmiştir. Bu düzeneklerle ilgili aşağıdakilerden hangisi doğrudur?',
    options: [
      'K düzeneğinde F₁ = 30 N olup kuvvetten 2 kat kazanç sağlanır.',
      'L düzeneğinde F₂ = 30 N olup yükü 1 m yükseltmek için ip 2 m çekilmelidir.',
      'Her iki düzenekte de kuvvetin yönü değiştirilmiştir.',
      'L düzeneğinde işten 2 kat kazanç sağlanmıştır.',
    ],
    correctIndex: 1,
  },
  {
    id: 'lgs-2026-fen-12',
    year: 2026,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 12,
    kazanim: 'Kaldıraçlarda destek konumunun kuvvete etkisi',
    visual: {
      type: 'svg-diagram',
      variant: 'lever-fulcrum',
      title: 'Eşit Bölmeli Kaldıraç Çubuğu',
      caption: 'P yükü sol uçta, F kuvveti sağ uçta, destek noktası çubuk üzerinde kaydırılabilmektedir.',
      aiDescription:
        '6 eşit bölmeli ağırlıksız kaldıraç çubuğunun sol ucunda P yükü, sağ ucunda aşağı yönlü F kuvveti vardır. Destek noktası başlangıçta tam ortada (3. bölmede) yer almaktadır.',
    },
    question:
      'Şekildeki eşit bölmeli çubukta yükü daha küçük bir F kuvvetiyle dengelemek için destek noktası hangi yönde kaydırılmalıdır ve bunun nedeni nedir?',
    options: [
      'Yüke yaklaştırılmalıdır; böylece kuvvet kolu yük kolundan büyük olur.',
      'Kuvvete yaklaştırılmalıdır; böylece kuvvet kolu uzar.',
      'Tam ortaya sabitlenmelidir; böylece yoldan kazanç sağlanır.',
      'Yükün altına konmalıdır; böylece kuvvetin yönü değişmez.',
    ],
    correctIndex: 0,
  },
  {
    id: 'lgs-2026-fen-13',
    year: 2026,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 13,
    kazanim: 'Etki ile elektriklenme ve yük dağılımı',
    visual: {
      type: 'svg-diagram',
      variant: 'electroscope-spheres',
      title: 'Birbirine Temas Eden Nötr X ve Y Küreleri',
      caption: 'Eksi (−) yüklü çubuk X küresine yaklaştırılıyor (dokundurulmadan), ardından küreler yalıtkan saplarından ayrılarak çubuk uzaklaştırılıyor.',
      aiDescription:
        'Yalıtkan ayaklar üzerindeki birbirine temas eden nötr iletken X ve Y kürelerinin soluna, X küresine dokundurmadan eksi (−) yüklü plastik çubuk yaklaştırılıyor. Çubuk oradayken X ve Y küreleri yalıtkan saplarından tutulup ayrılıyor, sonra çubuk uzaklaştırılıyor.',
    },
    question:
      'İşlemler tamamlandıktan sonra X ve Y kürelerinin son elektrik yükleri sırasıyla aşağıdakilerden hangisi gibi olur?',
    options: [
      'X: Pozitif (+), Y: Negatif (−)',
      'X: Negatif (−), Y: Pozitif (+)',
      'X: Nötr, Y: Negatif (−)',
      'X: Pozitif (+), Y: Pozitif (+)',
    ],
    correctIndex: 0,
  },
  {
    id: 'lgs-2026-fen-14',
    year: 2026,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 14,
    kazanim: 'Topraklama olayının işleyişi',
    question:
      'Pozitif (+) yüklü iletken bir küre, topraklama kablosu ile yerküreye bağlandığında nötr hale geçmektedir. Bu nötrlenme sırasında gerçekleşen yük hareketi aşağıdakilerden hangisidir?',
    options: [
      'Kürenin içindeki pozitif (+) yükler toprağa akar.',
      'Topraktan iletken küreye doğru negatif (−) yükler (elektronlar) geçer.',
      'Kürenin içindeki hem pozitif hem negatif yükler toprağa geçer.',
      'Topraktan küreye yalnızca pozitif (+) yükler aktarılır.',
    ],
    correctIndex: 1,
  },
  {
    id: 'lgs-2026-fen-15',
    year: 2026,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 15,
    kazanim: 'Elektriklenmenin teknolojideki uygulamaları',
    question:
      'Bir fotokopi makinesinde silindirik tambur pozitif (+) yükle yüklenir, yazdırılacak harflerin olduğu bölgelerdeki pozitif yük korunurken boş kısımlar nötrlenir. Ardından tambura püskürtülen negatif (−) yüklü toner tozları yalnızca harf bölgelerine yapışır. Bu teknolojinin temel çalışma ilkesi aşağıdakilerden hangisidir?',
    options: [
      'Aynı cins elektrik yüklerinin birbirini itmesi',
      'Zıt elektrik yüklerinin birbirini çekmesi',
      'Sürtünme ile yalnızca metallerin elektriklenmesi',
      'Topraklamanın elektrik akımını hızlandırması',
    ],
    correctIndex: 1,
  },
  {
    id: 'lgs-2026-fen-16',
    year: 2026,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 16,
    kazanim: 'Periyodik sistemde elementlerin sınıflandırılması',
    visual: {
      type: 'svg-diagram',
      variant: 'periodic-snippet',
      title: 'Periyodik Tablo Kesiti',
      caption: 'X: 1. periyot 1A grubu | Y: 2. periyot 8A grubu | Z: 3. periyot 2A grubu.',
      aiDescription:
        'Periyodik tablonun ilk 3 periyodundan kesitte X elementi 1. periyot 1A grubunda (Hidrojen), Y elementi 2. periyot 8A grubunda (Neon), Z elementi 3. periyot 2A grubunda (Magnezyum) yer almaktadır.',
    },
    question:
      'Periyodik tablo kesitinde yerleri gösterilen X, Y ve Z elementleriyle ilgili aşağıdakilerden hangisi doğrudur?',
    options: [
      'X ve Z aynı element sınıfında yer alır ve ikisi de metaldir.',
      'X bir ametal, Y bir soygaz ve Z bir metaldir.',
      'Atom numarası en büyük olan element Y’dir.',
      'Y ve Z aynı periyotta bulunduğu için benzer kimyasal özellik gösterir.',
    ],
    correctIndex: 1,
  },
  {
    id: 'lgs-2026-fen-17',
    year: 2026,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 17,
    kazanim: 'Fiziksel ve kimyasal değişimlerin ayırt edilmesi',
    question:
      'Bir öğrenci deney tüpündeki hidroklorik asit (HCl) çözeltisinin içine çinko metal parçaları attığında gaz kabarcıklarının çıktığını, tüpün ısındığını ve zamanla çinko parçalarının aşınarak yeni bir tuz çözeltisi oluşturduğunu gözlemliyor. Bu deneyle ilgili aşağıdakilerden hangisi doğrudur?',
    options: [
      'Çinko yalnızca şekil değiştirdiği için fiziksel değişim gerçekleşmiştir.',
      'Yeni maddeler (gaz ve tuz) oluştuğu için kimyasal değişim gerçekleşmiştir.',
      'Tüpün ısınması fiziksel hal değişiminin tek kanıtıdır.',
      'Asit-metal tepkimelerinde atomların türü değişir.',
    ],
    correctIndex: 1,
  },
  {
    id: 'lgs-2026-fen-18',
    year: 2026,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 18,
    kazanim: 'Asit-baz ayıracı ve pH ölçeği yorumlama',
    visual: {
      type: 'table',
      title: 'Kırmızı Lahana Ayıracı Test Sonuçları',
      headers: ['Çözelti', 'pH Değeri / Özelliği', 'Kırmızı Lahana Damlatılınca Renk'],
      rows: [
        ['Sirke', 'pH = 3 (Asit)', 'Pembe / Kırmızı'],
        ['Saf Su', 'pH = 7 (Nötr)', 'Mor'],
        ['Sabunlu Su', 'pH = 10 (Baz)', 'Yeşil'],
        ['K Sıvısı', 'Bilinmiyor', 'Pembe / Kırmızı'],
        ['L Sıvısı', 'Bilinmiyor', 'Yeşil'],
      ],
      aiDescription:
        'Tabloya göre kırmızı lahana suyu asitlerde pembe/kırmızı, nötr ortamda mor, bazlarda yeşil renk verir. K sıvısına damlatıldığında pembe/kırmızı, L sıvısına damlatıldığında yeşil renk oluşmuştur.',
    },
    question:
      'Tablodaki gözlem sonuçlarına göre K ve L sıvıları hakkında aşağıdakilerden hangisi söylenebilir?',
    options: [
      'K sıvısı bazdır ve elektrik akımını iletmez.',
      'K sıvısının pH değeri 7’den küçük, L sıvısının pH değeri 7’den büyüktür.',
      'L sıvısı mavi turnusol kağıdını kırmızıya çevirir.',
      'K ve L sıvıları karıştırılırsa kesinlikle bazik bir çözelti elde edilir.',
    ],
    correctIndex: 1,
  },
  {
    id: 'lgs-2026-fen-19',
    year: 2026,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 19,
    kazanim: 'Öz ısı, kütle ve sıcaklık değişimi ilişkisi',
    visual: {
      type: 'table',
      title: 'Özdeş Isıtıcılarla Isıtılan Saf Sıvılar',
      headers: ['Sıvı', 'Kütle (g)', 'İlk Sıcaklık (°C)', '5 Dk Sonraki Sıcaklık (°C)'],
      rows: [
        ['Su', '200 g', '20 °C', '30 °C'],
        ['Zeytinyağı', '200 g', '20 °C', '40 °C'],
      ],
      aiDescription:
        'Eşit kütleli (200 g) su ve zeytinyağı aynı ilk sıcaklıktan (20 °C) özdeş ısıtıcılarla 5 dakika ısıtıldığında suyun sıcaklığı 30 °C’ye (ΔT = 10 °C), zeytinyağının sıcaklığı 40 °C’ye (ΔT = 20 °C) çıkıyor.',
    },
    question:
      'Tablodaki veriler incelendiğinde eşit kütleli su ve zeytinyağına eşit ısı verilmesine rağmen zeytinyağının sıcaklığının daha fazla artmasının nedeni aşağıdakilerden hangisidir?',
    options: [
      'Zeytinyağının öz ısısının suyun öz ısısından küçük olması',
      'Zeytinyağının kaynama noktasının sudan düşük olması',
      'Suyun ısıtıcıdan daha az ısı enerjisi alması',
      'Zeytinyağının yoğunluğunun sudan büyük olması',
    ],
    correctIndex: 0,
  },
  {
    id: 'lgs-2026-fen-20',
    year: 2026,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 20,
    kazanim: 'Hâl değişimi ve ısınma tablosu yorumlama',
    visual: {
      type: 'table',
      title: 'Saf X Katısının Özdeş Isıtıcıyla Isıtılma Tablosu',
      headers: ['Zaman (dk)', '0', '2', '4', '6', '8', '10', '12'],
      rows: [
        ['Sıcaklık (°C)', '15', '35', '55', '55', '55', '75', '95'],
      ],
      aiDescription:
        'Başlangıçta 15 °C katı halde bulunan saf X maddesi özdeş ısıtıcıyla ısıtıldığında 4. dakikadan 8. dakikaya kadar sıcaklığı 55 °C’de sabit kalıyor, ardından 10. dk’da 75 °C ve 12. dk’da 95 °C oluyor.',
    },
    question:
      'Başlangıçta katı halde bulunan saf X maddesinin ısınma tablosuna göre aşağıdaki ifadelerden hangisi yanlıştır?',
    options: [
      'X maddesinin erime sıcaklığı 55 °C’dir.',
      '4. ile 8. dakikalar arasında madde katı-sıvı karışımı halindedir.',
      'Madde 6. dakikada ısı almayı durdurduğu için sıcaklığı sabit kalmıştır.',
      'Katı haldeki öz ısısı ile sıvı haldeki öz ısısı birbirine eşittir (2 dakikada 20 °C artış).',
    ],
    correctIndex: 2,
  },
];
