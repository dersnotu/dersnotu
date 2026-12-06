import { TopicUnit } from '../types/curriculum';

export const FEN_UNITS: TopicUnit[] = [
  {
    id: 'fen-1',
    subjectId: 'fen',
    unitNumber: 1,
    unitTitle: '1. Ünite: Mevsimler ve İklim',
    topicTitle: 'Mevsimlerin Oluşumu, İklim ve Hava Olayları',
    summary:
      'Dünya’nın kendi ekseni etrafındaki dönme hareketi gece-gündüzü; 23° 27′ eksen eğikliği ile Güneş etrafındaki dolanma hareketi ise mevsimleri oluşturur. Hava olayları dar alanlarda kısa süreli değişkenleri incelerken, iklim geniş bölgelerde en az 30–35 yıllık ortalamalara dayanır.',
    goldenKey:
      'Mevsimlerin oluşumunun temel nedeni Dünya’nın Güneş’e olan mesafesinin değişmesi değil, dönme ekseninin 23° 27′ eğik olması ve yıllık dolanma hareketidir.',
    keywords: ['eksen eğikliği', '21 haziran', '21 aralık', 'ekinoks', 'iklim', 'hava olayları', 'rüzgar', 'sera etkisi'],
    concepts: [
      {
        title: 'Dönme Ekseni Eğikliği ve Yıllık Hareket',
        detail:
          '23° 27′ eksen eğikliği nedeniyle yıl boyunca Güneş ışınlarının yeryüzüne düşme açısı değişir. Dik veya dike yakın açıyla düşen ışınlar birim yüzeye daha fazla ısı enerjisi bırakır ve yaz mevsimini oluşturur.',
      },
      {
        title: 'Önemli Tarihler (Gün Dönümleri ve Ekinokslar)',
        detail:
          '21 Haziran: Güneş ışınları Yengeç Dönencesi’ne dik gelir; Kuzey Yarım Küre’de yaz, en uzun gündüz yaşanır. 21 Aralık: Güneş ışınları Oğlak Dönencesi’ne dik gelir; Kuzey Yarım Küre’de kış, en uzun gece yaşanır. 21 Mart ve 23 Eylül ekinokslarında ise tüm dünyada gece-gündüz süresi (12 saat) eşitlenir.',
      },
      {
        title: 'Hava Olayları ve Yağış Türleri',
        detail:
          'Rüzgâr daima yüksek basınç (soğuk, alçalıcı hava) alanından alçak basınç (sıcak, yükselici hava) alanına doğru eser. Gökyüzüne yakın yoğunlaşma yağmur, kar ve doluyu; yeryüzüne yakın yoğunlaşma ise çiy, kırağı ve sisi oluşturur.',
      },
      {
        title: 'İklim, Hava Olayları ve Küresel İklim Değişikliği',
        detail:
          'Meteoroloji günlük tahminlerle ilgilenirken, klimatoloji uzun yıllar süren kesin ortalama verileri inceler. Fosil yakıtların aşırı kullanımı sera gazlarını artırarak küresel ısınma ve iklim değişikliğine yol açar.',
      },
    ],
    rules: [
      {
        title: 'Yüksek Basınç → Alçak Basınç',
        expression: 'Rüzgâr Yönü',
        description: 'Soğuk bölgede hava alçalır (yüksek basınç), sıcak bölgede hava yükselir (alçak basınç).',
      },
      {
        title: '21 Haziran & 21 Aralık',
        expression: 'Gündönümleri',
        description: 'Kuzey ve Güney yarım kürelerde daima zıt mevsimler ve ters gündüz-gece uzunlukları görülür.',
      },
      {
        title: '21 Mart & 23 Eylül',
        expression: 'Gece = Gündüz (12 s)',
        description: 'Güneş ışınları öğle vakti Ekvator’a dik düşer; eksen eğikliğinin etkisi ortadan kalkar.',
      },
      {
        title: 'Klimatoloji vs Meteoroloji',
        expression: 'Kesin vs Tahmini',
        description: 'İklim en az 35 yıllık ortalama veridir (klimatolog); hava durumu anlık ve değişkendir (meteorolog).',
      },
    ],
    workedExample: {
      question:
        'Aynı gün içerisinde K şehrinde gölge boyu öğle vakti sıfır ölçülürken, L şehrinde gece süresi gündüz süresinden daha uzundur. Tarih 21 Haziran ise K ve L şehirleri hangi yarım kürelerde olabilir?',
      steps: [
        '21 Haziran’da Güneş ışınları öğle vakti Yengeç Dönencesi’ne dik düşer ve gölge boyu sıfır olur; bu nedenle K şehri Kuzey Yarım Küre’dedir.',
        '21 Haziran’da Güney Yarım Küre’de kış mevsimi başlar ve geceler gündüzlerden uzun olur; bu nedenle L şehri Güney Yarım Küre’dedir.',
      ],
      answer: 'K şehri Kuzey Yarım Küre’de (Yengeç Dönencesi), L şehri Güney Yarım Küre’dedir.',
    },
    diagramType: 'fen-seasons',
    diagramCaption: 'Dünya’nın 23°27′ eksen eğikliği, Güneş çevresindeki konumu ve mevsimler',
    questions: [
      {
        id: 'fen-1-q1',
        question:
          '21 Aralık tarihinde Kuzey Yarım Küre’de bulunan Ankara’dan Güney Yarım Küre’de bulunan Sidney’e giden bir öğrenci aşağıdaki değişimlerden hangisini gözlemler?',
        options: [
          'Kış mevsiminden yaz mevsimine geçişi',
          'Gündüz süresinin kısaldığını',
          'Güneş ışınlarının daha eğik açıyla geldiğini',
          'Gölge boyunun öğle vakti uzadığını',
        ],
        correctIndex: 0,
        explanation:
          '21 Aralık’ta Kuzey Yarım Küre’de kış yaşanırken Güney Yarım Küre’de yaz mevsimi başlar ve gündüzler daha uzundur.',
      },
      {
        id: 'fen-1-q2',
        question:
          'Aynı yatay düzlemde komşu iki bölgeden A bölgesinde havanın yükselici hareket yaptığı, B bölgesinde ise alçalıcı hareket yaptığı gözleniyor. Rüzgâr hangi yönde eser?',
        options: [
          'A’dan B’ye doğru',
          'B’den A’ya doğru',
          'Yalnızca dikey yönde',
          'Rüzgâr oluşmaz',
        ],
        correctIndex: 1,
        explanation:
          'Alçalıcı hava hareketinin olduğu B bölgesi yüksek basınç, yükselici havanın olduğu A bölgesi alçak basınçtır; rüzgâr yüksek basınçtan alçak basınca (B → A) eser.',
      },
      {
        id: 'fen-1-q3',
        question:
          'Yeryüzüne yakın soğuk cisimler üzerinde su buharının doğrudan buz kristallerine dönüşmesiyle oluşan yağış/yoğunlaşma türü hangisidir?',
        options: ['Yağmur', 'Dolu', 'Kırağı', 'Çiy'],
        correctIndex: 2,
        explanation:
          'Sıfırın altındaki sıcaklıklarda su buharının yeryüzündeki yüzeyler üzerinde doğrudan buz kristali oluşturmasına kırağı denir.',
      },
      {
        id: 'fen-1-q4',
        question: 'Aşağıdaki ifadelerden hangisi iklim ile ilgili doğru bir örnektir?',
        options: [
          'Yarın öğleden sonra kent merkezinde sağanak bekleniyor.',
          'Hafta sonu rüzgâr hızının saatte 40 km’ye çıkması öngörülüyor.',
          'Akdeniz kıyılarında yazlar sıcak ve kurak, kışlar ılık ve yağışlı geçer.',
          'Sabah saatlerinde oluşan yoğun sis ulaşımı aksattı.',
        ],
        correctIndex: 2,
        explanation:
          'Uzun yıllara dayalı genel ve değişmez hava karakteristiğini ifade eden cümle iklime aittir; diğerleri kısa süreli hava olaylarıdır.',
      },
    ],
  },
  {
    id: 'fen-2',
    subjectId: 'fen',
    unitNumber: 2,
    unitTitle: '2. Ünite: DNA ve Genetik Kod',
    topicTitle: 'DNA Yapısı, Kalıtım, Mutasyon, Adaptasyon ve Biyoteknoloji',
    summary:
      'Hücrenin yönetici molekülü DNA, nükleotid adı verilen yapı birimlerinden oluşur. Kalıtım yasaları özelliklerin nesilden nesile nasıl aktarıldığını açıklarken; mutasyon, modifikasyon ve adaptasyon canlıların çevreyle etkileşimindeki değişimleri ortaya koyar.',
    goldenKey:
      'Büyükten küçüğe kalıtsal yapılar: Kromozom > DNA > Gen > Nükleotid (KeDiGeNi). DNA’da her zaman Adenin = Timin ve Guanin = Sitozin sayısına eşittir.',
    keywords: ['dna', 'nükleotid', 'gen', 'kromozom', 'kalıtım', 'çaprazlama', 'mutasyon', 'modifikasyon', 'adaptasyon', 'biyoteknoloji'],
    concepts: [
      {
        title: 'DNA, Nükleotid ve Eşlenme',
        detail:
          'Her nükleotid fosfat, deoksiriboz şekeri ve organik bazdan (A, T, G, C) oluşur ve organik bazına göre adlandırılır. Hücre bölünmesi öncesi DNA fermuar gibi açılarak sitoplazmadan gelen serbest nükleotidlerle kendini eşler; karşılıklı iki zincirin aynı anda kopması ise onarılamaz.',
      },
      {
        title: 'Kalıtım ve Mendel Çaprazlamaları',
        detail:
          'Baskın (dominant) alel büyük harfle, çekinik (resesif) alel küçük harfle gösterilir. İki melez (Aa × Aa) çaprazlandığında %75 baskın fenotip (%25 AA, %50 Aa) ve %25 çekinik fenotip (aa) oluşur. Akraba evliliklerinde zararlı çekinik genlerin bir araya gelme ihtimali artar.',
      },
      {
        title: 'Mutasyon, Modifikasyon ve Adaptasyon',
        detail:
          'Mutasyon gen yapısındaki ani değişimdir (üreme hücrelerindeyse kalıtsaldır; Van kedisinin göz rengi, altı parmaklılık). Modifikasyon çevre etkisiyle gen işleyişinin geçici değişimidir ve kalıtsal değildir (çuha çiçeği sıcaklığı, bronzlaşma). Adaptasyon ise kalıtsal olup yaşama ve üreme şansını artırır (bukalemun renk değişimi, kaktüsün diken yaprağı).',
      },
      {
        title: 'Doğal Seçilim ve Biyoteknoloji',
        detail:
          'Doğal seçilimde çevreye uyum sağlayan güçlü bireyler hayatta kalır. Biyoteknoloji sayesinde gen aktarımı (insülin üretimi), klonlama, aşılama ve tarımda verim artırımı gibi uygulamalar yapılır.',
      },
    ],
    rules: [
      {
        title: 'Kalıtsal Sıralama',
        expression: 'Kromozom > DNA > Gen > Nükleotid',
        description: 'Büyüklük ve karmaşıklık sırası "KeDiGeNi" koduyla kolayca hatırlanır.',
      },
      {
        title: 'Baz Eşleşmesi',
        expression: 'A = T ve G = C',
        description: 'Toplam nükleotid sayısı = Toplam şeker sayısı = Toplam fosfat sayısıdır.',
      },
      {
        title: 'Mutasyon vs Modifikasyon',
        expression: 'Yapı vs İşleyiş',
        description: 'Mutasyon genin yapısını değiştirir; modifikasyon ise yalnızca genin işleyişini değiştirir.',
      },
      {
        title: 'Cinsiyet Kalıtımı',
        expression: 'XX (Dişi) · XY (Erkek)',
        description: 'Çocuğun cinsiyetini babadan gelen X veya Y kromozomu belirler; her doğumda ihtimal %50’dir.',
      },
    ],
    workedExample: {
      question:
        'Melez uzun boylu iki bezelyenin (Uu × Uu) çaprazlanması sonucunda kısa boylu (uu) bezelye oluşma olasılığı yüzde kaçtır?',
      steps: [
        'Uu × Uu çaprazlamasında olası genotipler: UU, Uu, Uu, uu şeklinde 4 durumdur.',
        'Kısa boy çekinik karakter olduğu için yalnızca "uu" genotipinde fenotipe yansır.',
        '4 durumdan 1’i kısa boylu olduğundan olasılık 1/4 = %25 olur.',
      ],
      answer: '%25',
    },
    diagramType: 'fen-dna',
    diagramCaption: 'DNA çift sarmal yapısı, A-T / G-C baz eşleşmesi ve nükleotid bileşenleri',
    questions: [
      {
        id: 'fen-2-q1',
        question:
          'Toplam 1200 nükleotidden oluşan sağlıklı bir DNA molekülünde 250 adet Adenin bazı bulunuyorsa, aynı DNA molekülünde kaç adet Guanin bazı vardır?',
        options: ['250', '350', '500', '700'],
        correctIndex: 1,
        explanation:
          'A = 250 ise T = 250 olur (A+T = 500). Kalan 1200 − 500 = 700 nükleotid G + C’dir. G = C olduğundan 700 ÷ 2 = 350 Guanin bulunur.',
      },
      {
        id: 'fen-2-q2',
        question:
          'Himalaya tavşanlarının sırtındaki beyaz tüyler tıraş edilip üzerine buz torbası konulduğunda yeni çıkan tüylerin siyah olması hangi olaya örnektir?',
        options: ['Mutasyon', 'Modifikasyon', 'Adaptasyon', 'Doğal seçilim'],
        correctIndex: 1,
        explanation:
          'Sıcaklık değişimine bağlı olarak genlerin işleyişindeki kalıtsal olmayan değişim modifikasyondur.',
      },
      {
        id: 'fen-2-q3',
        question:
          'Kutup ayılarının geniş tabanlı ayaklara ve beyaz kürke sahip olması, aynı türün bireylerinde kalıtsal olarak görülmesi hangi kavramla açıklanır?',
        options: ['Modifikasyon', 'Yapay seçilim', 'Adaptasyon', 'Mutasyon'],
        correctIndex: 2,
        explanation:
          'Canlının bulunduğu ortama uyum sağlayarak hayatta kalma ve üreme şansını artıran kalıtsal özelliklere adaptasyon denir.',
      },
      {
        id: 'fen-2-q4',
        question:
          'DNA’nın kendini eşlemesi sırasında meydana gelen aşağıdaki hatalardan hangisi hücre tarafından onarılamaz?',
        options: [
          'Bir zincirde Adenin karşısının boş kalması',
          'Karşılıklı iki zincirdeki nükleotidlerin aynı bölgede ikisinin de kopması',
          'Bir zincirde Timin yerine yanlış baz gelmesi',
          'Sitozin karşısındaki boşluğun kalması',
        ],
        correctIndex: 1,
        explanation:
          'Tek zincirdeki eksikliği hücre karşı zincire bakarak tamamlayabilir; ancak aynı noktada her iki zincirde de bilgi yoksa onarım yapılamaz.',
      },
    ],
  },
  {
    id: 'fen-3',
    subjectId: 'fen',
    unitNumber: 3,
    unitTitle: '3. Ünite: Basınç',
    topicTitle: 'Katı, Sıvı ve Gaz Basıncı — Pascal Prensibi',
    summary:
      'Birim yüzeye dik etki eden kuvvete basınç (P) denir ve birimi Pascal (Pa)’dır. Katı basıncı ağırlıkla doğru, temas yüzey alanıyla ters orantılıdır. Sıvı basıncı derinlik ve yoğunluğa bağlıdır; sıvılar basıncı her yöne eşit iletir.',
    goldenKey:
      'Düzgün kesitli (küp, silindir, prizma) bir katı cisim dikey olarak iki eşit parçaya bölünürse hem ağırlık hem yüzey alanı yarıya indiği için zemine uygulanan katı basıncı değişmez.',
    keywords: ['katı basıncı', 'sıvı basıncı', 'pascal prensibi', 'açık hava basıncı', 'torricelli', 'barometre', 'manometre'],
    concepts: [
      {
        title: 'Katı Basıncı (P = G / S)',
        detail:
          'Kuvvet (ağırlık) arttıkça basınç artar; yüzey alanı küçüldükçe basınç büyür. Bıçağın bilenmesi, krampon çivileri basıncı artırmaya; kar ayakkabısı, iş makinesi paletleri ve çok tekerlekli tırlar basıncı azaltmaya yöneliktir.',
      },
      {
        title: 'Sıvı Basıncı (P = h · d) ve Pascal Prensibi',
        detail:
          'Sıvı basıncı kabın şekline veya sıvı miktarına bağlı değildir; yalnızca sıvının derinliğine (h) ve yoğunluğuna (d) bağlıdır. Kapalı kaptaki sıvılar üzerlerine uygulanan basıncı her yöne aynen iletir (Pascal Prensibi: hidrolik fren, berber koltuğu, itfaiye merdiveni).',
      },
      {
        title: 'Açık Hava Basıncı ve Gaz Basıncı',
        detail:
          'Torricelli deniz seviyesinde 0 °C’de cıva sütununu 76 cm ölçerek açık hava basıncını (P₀) kanıtlamıştır. Deniz seviyesinden yukarılara çıkıldıkça hava yoğunluğu azaldığı için açık hava basıncı düşer. Magdeburg yarım küreleri, vantuz, pipet ve şırınga gaz basıncıyla çalışır.',
      },
    ],
    rules: [
      {
        title: 'Katı Basıncı Formülü',
        expression: 'P = F / S (N/m² = Pa)',
        description: 'Ağırlık ile doğru, temas yüzey alanı ile ters orantılıdır.',
      },
      {
        title: 'Sıvı Basıncı Bağıntısı',
        expression: 'P = h · d',
        description: 'Derinlik (h) ve sıvı yoğunluğu (d) arttıkça kabın tabanındaki sıvı basıncı artar.',
      },
      {
        title: 'Torricelli Deneyi',
        expression: '76 cm Hg (Deniz Seviyesi)',
        description: 'Cam borunun kalınlığı veya eğik tutulması sıvı yüksekliğini (h) değiştirmez; sadece sıvı cinsi ve rakım etkiler.',
      },
      {
        title: 'Ölçüm Araçları',
        expression: 'Barometre · Manometre',
        description: 'Açık hava basıncını barometre, kapalı kaplardaki gaz basıncını manometre ölçer.',
      },
    ],
    workedExample: {
      question:
        'Ağırlığı 60 N ve taban alanı 3 m² olan bir küp, aynı ağırlık ve boyutlardaki ikinci bir küple üst üste konulursa zemine uygulanan toplam katı basıncı kaç Pa olur?',
      steps: [
        'İki özdeş küp üst üste konulduğunda toplam ağırlık F = 60 + 60 = 120 N olur.',
        'Zemine temas eden yüzey alanı değişmediği için S = 3 m² kalır.',
        'Basınç P = 120 ÷ 3 = 40 Pa bulunur.',
      ],
      answer: '40 Pa',
    },
    diagramType: 'fen-pressure',
    diagramCaption: 'Katı yüzey alanı ilişkisi, sıvı derinliği (h·d) ve Pascal hidrolik sistemi',
    questions: [
      {
        id: 'fen-3-q1',
        question:
          'Aşağıdaki günlük yaşam uygulamalarından hangisi yüzey alanını genişleterek katı basıncını azaltmaya yönelik değildir?',
        options: [
          'Kamyonların arka tekerlek sayısının artırılması',
          'Kar ayakkabılarının geniş tabanlı yapılması',
          'Bıçağın keskin kısmının bilenerek inceltilmesi',
          'Traktör arka tekerleklerinin geniş olması',
        ],
        correctIndex: 2,
        explanation:
          'Bıçağın bilenmesi temas yüzey alanını küçülterek basıncı artırmayı amaçlar; diğer seçenekler basıncı azaltmak içindir.',
      },
      {
        id: 'fen-3-q2',
        question:
          'Taban alanları farklı ancak içlerinde aynı yükseklikte su bulunan üç farklı şekilli kabın tabanlarına etki eden sıvı basınçları nasıl karşılaştırılır?',
        options: [
          'Geniş kapta basınç en büyüktür.',
          'Dar kapta basınç en büyüktür.',
          'Üç kabın tabanındaki sıvı basınçları birbirine eşittir.',
          'Su miktarı fazla olan kapta basınç büyüktür.',
        ],
        correctIndex: 2,
        explanation:
          'Sıvı basıncı kabın şekline ve toplam sıvı miktarına değil, yalnızca derinlik ve yoğunluğa bağlıdır; ikisi de aynı olduğundan basınçlar eşittir.',
      },
      {
        id: 'fen-3-q3',
        question:
          'Torricelli deneyini deniz seviyesinde yapan bir öğrenci, aynı deneyi daha yüksek bir dağın zirvesinde tekrarlarsa cam borudaki cıva yüksekliği nasıl değişir?',
        options: ['Artar', 'Azalır', 'Değişmez', 'Önce artar sonra sıfırlanır'],
        correctIndex: 1,
        explanation:
          'Yükseklere çıkıldıkça atmosferdeki gaz yoğunluğu ve açık hava basıncı azaldığı için cıva sütunu 76 cm’nin altına düşer.',
      },
      {
        id: 'fen-3-q4',
        question:
          'Sanayide ağır araçları küçük bir kuvvetle kaldırabilen hidrolik liftler hangi bilimsel ilkeye göre çalışır?',
        options: [
          'Arşimet kaldırma kuvveti',
          'Pascal Prensibi',
          'Termodinamik yasası',
          'Katıların basıncı iletmesi',
        ],
        correctIndex: 1,
        explanation:
          'Kapalı kaptaki sıvının üzerine uygulanan basıncı her doğrultuda aynen iletmesine Pascal Prensibi denir.',
      },
    ],
  },
  {
    id: 'fen-4',
    subjectId: 'fen',
    unitNumber: 4,
    unitTitle: '4. Ünite: Madde ve Endüstri',
    topicTitle: 'Periyodik Sistem, Değişimler, Öz Isı ve Asit-Bazlar',
    summary:
      'Elementler artan atom numaralarına göre periyodik tabloda sıralanır. Maddenin iç yapısını değiştiren kimyasal tepkimelerde toplam kütle korunur. Asit ve bazlar pH ölçeğiyle ayırt edilirken, öz ısı maddelerin ısınma-soğuma hızını belirler.',
    goldenKey:
      'Periyodik sistemde aynı gruptaki elementler genellikle benzer kimyasal özellik gösterir (Hidrojen hariç — 1A grubunda olmasına rağmen ametaldir!).',
    keywords: ['periyodik tablo', 'metal', 'ametal', 'kimyasal tepkime', 'öz ısı', 'hal değişimi', 'asit', 'baz', 'pH'],
    concepts: [
      {
        title: 'Periyodik Sistem ve Element Sınıfları',
        detail:
          'Yatay sıralar periyot (7 adet), dikey sütunlar grup (18 adet) adını alır. Metaller parlaktır, ısı-elektriği iletir, tel-levha hâline gelir (civa hariç oda sıcaklığında katıdır). Ametaller mat ve kırılgandır, elektriği iletmez. Yarı metaller ikisinin ara özelliğini taşır (Bor, Silisyum). 8A Soygazlar ise kararlıdır ve bileşik oluşturmaz.',
      },
      {
        title: 'Fiziksel ve Kimyasal Değişimler & Tepkimeler',
        detail:
          'Hal değişimi, yırtılma, çözünme fiziksel; yanma, paslanma, mayalanma, küflenme ve asit-baz tepkimeleri kimyasaldır. Kimyasal tepkimelerde atom sayısı ve türü ile toplam kütle kesinlikle korunur; molekül sayısı değişebilir.',
      },
      {
        title: 'Öz Isı ve Isınma-Soğuma Grafikleri',
        detail:
          '1 gram maddenin sıcaklığını 1 °C artırmak için gereken ısıya öz ısı (c) denir. Öz ısısı büyük olan madde (ör. su) geç ısınır ve geç soğur. Hal değişimi sırasında saf maddelerin sıcaklığı sabit kalır.',
      },
      {
        title: 'Asitler, Bazlar ve Asit Yağmurları',
        detail:
          'Asitler suda H⁺ iyonu verir, ekşidir, mavi turnusolu kırmızıya çevirir (pH < 7). Bazlar OH⁻ iyonu verir, acı ve kaygandır, kırmızı turnusolu maviye çevirir (pH > 7). SO₂, NO₂ ve CO₂ gazlarının su buharıyla birleşmesi asit yağmurlarına neden olur.',
      },
    ],
    rules: [
      {
        title: 'Isı Formülü',
        expression: 'Q = m · c · ΔT',
        description: 'Kütle (m) ve öz ısı (c) ile sıcaklık değişimi (ΔT) ters orantılıdır.',
      },
      {
        title: 'Kütlenin Korunumu',
        expression: 'Girenler Toplamı = Ürünler',
        description: 'Kimyasal tepkimede toplam kütle, atom türü ve toplam atom sayısı her zaman sabit kalır.',
      },
      {
        title: 'pH Skalası (0 – 14)',
        expression: '0–7 Asit · 7 Nötr · 7–14 Baz',
        description: '0’a yaklaştıkça asitlik, 14’e yaklaştıkça bazlık kuvveti artar.',
      },
      {
        title: 'Belirteçler (İndikatörler)',
        expression: 'Turnusol · Fenolftalein',
        description: 'Turnusol asitte kırmızı, bazda mavi; fenolftalein asitte renksiz, bazda pembe olur.',
      },
    ],
    workedExample: {
      question:
        'Kapalı bir kapta 16 gram Metan (CH₄) gazı ile 64 gram Oksijen (O₂) gazı artansız tepkimeye girerek 44 gram Karbondioksit (CO₂) ve bir miktar Su (H₂O) oluşturuyor. Oluşan su kaç gramdır?',
      steps: [
        'Tepkimeye giren maddelerin toplam kütlesi = 16 + 64 = 80 gramdır.',
        'Kütlenin korunumu gereği ürünlerin toplam kütlesi de 80 gram olmalıdır.',
        '80 − 44 = 36 gram su oluşur.',
      ],
      answer: '36 gram',
    },
    diagramType: 'fen-matter',
    diagramCaption: 'Periyodik tablo blokları, pH cetveli ve hal değişimi ısınma grafiği',
    questions: [
      {
        id: 'fen-4-q1',
        question:
          'Periyodik tabloda 1A grubunun en üstünde yer almasına rağmen tel ve levha hâline gelemeyen, oda sıcaklığında gaz hâlde bulunan element hangisidir?',
        options: ['Lityum', 'Helyum', 'Hidrojen', 'Sodyum'],
        correctIndex: 2,
        explanation:
          'Hidrojen (H) 1A grubunda bulunmasına rağmen bir ametaldir; diğer 1A elementleri alkali metaldir.',
      },
      {
        id: 'fen-4-q2',
        question:
          'Özdeş ısıtıcılarla eşit süre ısıtılan eşit kütleli K ve L sıvılarından K’nin sıcaklığı 10 °C artarken L’nin sıcaklığı 25 °C artmıştır. Buna göre aşağıdakilerden hangisi doğrudur?',
        options: [
          'L’nin öz ısısı K’den büyüktür.',
          'K’nin öz ısısı L’den büyüktür.',
          'İki sıvı aynı maddedir.',
          'K sıvısı daha hızlı soğur.',
        ],
        correctIndex: 1,
        explanation:
          'Eşit ısı alıp eşit kütlede sıcaklığı daha az artan K sıvısının öz ısısı daha büyüktür.',
      },
      {
        id: 'fen-4-q3',
        question:
          'Aşağıdaki olaylardan hangisinde maddenin kimliği değişmez, yani olay fiziksel değişimdir?',
        options: [
          'Demirin nemli ortamda paslanması',
          'Sütün mayalanarak yoğurda dönüşmesi',
          'Şekerin çay içerisinde çözünmesi',
          'Kağıdın yanarak küle dönüşmesi',
        ],
        correctIndex: 2,
        explanation:
          'Çözünme olayında taneciklerin kimyasal yapısı değişmez; buharlaştırma ile şeker geri elde edilebilir.',
      },
      {
        id: 'fen-4-q4',
        question:
          'Bir çözeltiye fenolftalein damlatıldığında rengin pembeye döndüğü ve ele kayganlık hissi verdiği görülüyor. Bu çözelti aşağıdakilerden hangisi olabilir?',
        options: ['Limon suyu', 'Sirke ruhu', 'Sabunlu su', 'Gazoz'],
        correctIndex: 2,
        explanation:
          'Sabunlu su bazik bir maddedir; bazlar ele kayganlık hissi verir ve fenolftaleini pembe/mor renge dönüştürür.',
      },
    ],
  },
  {
    id: 'fen-5',
    subjectId: 'fen',
    unitNumber: 5,
    unitTitle: '5. Ünite: Basit Makineler',
    topicTitle: 'Kaldıraçlar, Makaralar, Eğik Düzlem, Çıkrık ve Dişliler',
    summary:
      'Basit makineler uygulanan kuvvetin yönünü, doğrultusunu veya büyüklüğünü değiştirerek iş yapma kolaylığı sağlar. Ancak hiçbir basit makine yapılan işten veya enerjiden kazanç sağlamaz; kuvvetten kazanç varsa yoldan aynı oranda kayıp vardır.',
    goldenKey:
      'Hiçbir basit makinede İŞTEN veya ENERJİDEN kazanç sağlanmaz! Kuvvetten kaç kat kazanç elde ediliyorsa yoldan (ip çekme mesafesinden) o kadar kat kayıp yaşanır.',
    keywords: ['basit makine', 'kaldıraç', 'sabit makara', 'hareketli makara', 'palanga', 'eğik düzlem', 'çıkrık', 'dişli çark'],
    concepts: [
      {
        title: 'Kaldıraç Türleri',
        detail:
          'Destek ortada (makas, tahterevalli, eşit kollu terazi): kuvvet kolu uzunluğuna göre kazanç değişir. Yük ortada (el arabası, ceviz kıracağı, gazoz açacağı): kuvvet kolu daima büyük olduğu için her zaman kuvvetten kazanç vardır. Kuvvet ortada (cımbız, maşa, tenis raketi): her zaman yoldan kazanç vardır.',
      },
      {
        title: 'Makaralar ve Palangalar',
        detail:
          'Sabit makara kuvvetten kazanç sağlamaz, yalnızca kuvvetin yönünü değiştirir (F = P). Hareketli makara yükü iki ipe paylaştırdığı için kuvvetten 2 kat kazanç sağlar ancak ipi 2 kat fazla çekmek gerekir (F = P/2). Palangalar sabit ve hareketli makaraların birleşimidir.',
      },
      {
        title: 'Eğik Düzlem, Çıkrık ve Vida',
        detail:
          'Eğik düzlemde boy (L) uzadıkça ve yükseklik (h) azaldıkça kuvvet kazancı artar (F · L = P · h). Çıkrıkta kol uzunluğu (R) silindir yarıçapından (r) büyük olduğu için kuvvetten kazanç vardır. Vida da eğik düzlem mantığıyla çalışır.',
      },
      {
        title: 'Dişli Çarklar ve Kasnaklar',
        detail:
          'Birbirine temas eden dişliler zıt yönde döner; eş merkezli dişliler aynı yönde ve eşit tur sayısında döner. Küçük dişli büyük dişliden daha fazla tur atar (n₁ · r₁ = n₂ · r₂).',
      },
    ],
    rules: [
      {
        title: 'Kaldıraç Denge Şartı',
        expression: 'F · Kuvvet Kolu = P · Yük Kolu',
        description: 'Kuvvet kolu yük kolundan büyükse kuvvetten kazanç vardır.',
      },
      {
        title: 'Eğik Düzlem',
        expression: 'F · L = P · h',
        description: 'Her zaman kuvvetten kazanç, yoldan kayıp sağlar.',
      },
      {
        title: 'Çıkrık Dengesi',
        expression: 'F · R = P · r',
        description: 'Çıkrık kolu (R) büyüdükçe yükü kaldırmak için gereken kuvvet küçülür.',
      },
      {
        title: 'Dişli Çark Tur Sayısı',
        expression: 'n₁ · r₁ = n₂ · r₂',
        description: 'Yarıçap (veya diş sayısı) ile tur sayısı ters orantılıdır.',
      },
    ],
    workedExample: {
      question:
        'Boyu 6 metre, yüksekliği 2 metre olan sürtünmesiz bir eğik düzlemde 120 N ağırlığındaki bir sandığı sabit hızla yukarı çıkarmak için en az kaç N kuvvet uygulanmalıdır?',
      steps: [
        'Eğik düzlem bağıntısı: F · L = P · h',
        'F · 6 = 120 · 2 ⇒ 6F = 240',
        'F = 240 ÷ 6 = 40 N bulunur (kuvvetten 3 kat kazanç).',
      ],
      answer: '40 N',
    },
    diagramType: 'fen-machines',
    diagramCaption: 'Kaldıraç, hareketli makara ve eğik düzlem kuvvet kazancı şeması',
    questions: [
      {
        id: 'fen-5-q1',
        question:
          'Aşağıdaki basit makinelerden hangisi kullanıldığında her zaman kuvvetten kazanç sağlarken yoldan kaybettirir?',
        options: ['Sabit makara', 'Maşa', 'El arabası', 'Cımbız'],
        correctIndex: 2,
        explanation:
          'El arabası yükün ortada olduğu kaldıraçtır; kuvvet kolu daima yük kolundan uzun olduğu için her zaman kuvvetten kazanç sağlar.',
      },
      {
        id: 'fen-5-q2',
        question:
          'Sürtünmesiz bir hareketli makara yardımıyla 80 N’luk bir yükü 3 metre yukarı çıkarmak isteyen bir işçi, ipi kaç N kuvvetle ve kaç metre çekmelidir?',
        options: [
          '80 N kuvvetle 3 m',
          '40 N kuvvetle 6 m',
          '40 N kuvvetle 3 m',
          '160 N kuvvetle 1,5 m',
        ],
        correctIndex: 1,
        explanation:
          'Tek hareketli makara kuvvetten 2 kat kazanç (80 ÷ 2 = 40 N), yoldan 2 kat kayıp (3 × 2 = 6 m) sağlar.',
      },
      {
        id: 'fen-5-q3',
        question:
          'Birbirine dıştan temas eden X (yarıçapı 3r) ve Y (yarıçapı r) dişli çarklarından X saat yönünde 2 tur döndürülürse Y hangi yönde ve kaç tur döner?',
        options: [
          'Saat yönünde 6 tur',
          'Saat yönünün tersine 6 tur',
          'Saat yönünün tersine 2 tur',
          'Saat yönünde 2/3 tur',
        ],
        correctIndex: 1,
        explanation:
          'Temas eden dişliler zıt yönde döner (saat yönünün tersi). 2 · 3r = n · r olduğundan Y dişlisi 6 tur atar.',
      },
      {
        id: 'fen-5-q4',
        question:
          'Basit makinelerle ilgili aşağıdaki ifadelerden hangisi kesinlikle doğrudur?',
        options: [
          'Aynı anda hem kuvvetten hem yoldan kazanç sağlarlar.',
          'Yapılan işten tasarruf ederek enerjiyi artırırlar.',
          'İş yapma kolaylığı sağlarlar ancak işten kazanç sağlamazlar.',
          'Sürtünme arttıkça verimleri yükselir.',
        ],
        correctIndex: 2,
        explanation:
          'Basit makineler işten veya enerjiden kazanç sağlamaz; kuvveti ya da yönü değiştirerek iş kolaylığı sunar.',
      },
    ],
  },
  {
    id: 'fen-6',
    subjectId: 'fen',
    unitNumber: 6,
    unitTitle: '6. Ünite: Enerji Dönüşümleri ve Çevre Bilimi',
    topicTitle: 'Besin Zinciri, Fotosentez, Solunum ve Madde Döngüleri',
    summary:
      'Canlılar yaşamlarını sürdürmek için enerjiye ihtiyaç duyar. Üreticiler fotosentezle Güneş enerjisini kimyasal enerjiye çevirir; tüketiciler besin zinciriyle bu enerjiyi alır ve solunumla ATP üretir. Su, karbon, oksijen ve azot döngüleri ekosistemin sürekliliğini sağlar.',
    goldenKey:
      'Ekolojik piramitte üreticilerden son tüketicilere doğru çıkıldıkça aktarılan enerji azalır (%10 kuralı), birey sayısı genellikle azalır; ancak dokularda biriken zehirli madde (biyolojik birikim) artar!',
    keywords: ['besin zinciri', 'ekolojik piramit', 'fotosentez', 'solunum', 'fermantasyon', 'madde döngüleri', 'ekolojik ayak izi'],
    concepts: [
      {
        title: 'Besin Zinciri ve Ekolojik Piramit',
        detail:
          'Zincir daima üreticilerle (bitkiler, algler, siyanobakteriler) başlar. Ayrıştırıcılar (bazı bakteri ve mantarlar) piramidin her basamağında görev alarak ölü atıkları toprağa kazandırır.',
      },
      {
        title: 'Fotosentez ve Etki Eden Faktörler',
        detail:
          'Klorofil taşıyan canlılar ışık varlığında karbondioksit ve suyu kullanarak besin (glikoz) ve oksijen üretir. Işık rengi (en hızlı mor ve kırmızı ışıkta, en yavaş yeşil ışıkta), ışık şiddeti, CO₂ miktarı ve sıcaklık fotosentez hızını etkiler.',
      },
      {
        title: 'Solunum ve Fermantasyon',
        detail:
          'Oksijenli solunum mitokondride gerçekleşir ve yüksek ATP (30–32 ATP) üretir. Oksijensiz solunum ve fermantasyonda (etimsi hamurda etil alkol, yoğurt ve yorgun kaslarda laktik asit fermantasyonu) daha az ATP (2 ATP) oluşur.',
      },
      {
        title: 'Madde Döngüleri ve Sürdürülebilir Kalkınma',
        detail:
          'Azot döngüsünde baklagil köklerindeki azot bağlayıcı bakteriler havadaki azotu toprağa bağlar. Ekolojik ayak izini küçültmek için yenilenebilir enerji ve geri dönüşüm (sıfır atık) desteklenmelidir.',
      },
    ],
    rules: [
      {
        title: 'Fotosentez Denklemi',
        expression: 'CO₂ + H₂O + Işık → Besin + O₂',
        description: 'Yalnızca ışık enerjisi ve klorofil varlığında gerçekleşir; ortamda O₂ artar.',
      },
      {
        title: 'Oksijenli Solunum',
        expression: 'Besin + O₂ → CO₂ + H₂O + ATP',
        description: 'Canlı hücrelerde gece ve gündüz kesintisiz olarak devam eder.',
      },
      {
        title: 'Piramit Yukarı Çıktıkça',
        expression: 'Enerji ↓ · Biyolojik Birikim ↑',
        description: 'Her üst basamağa yaklaşık %10 enerji aktarılırken zehirli madde birikimi artar.',
      },
      {
        title: 'Fermantasyon Ürünleri',
        expression: 'Etil Alkol & Laktik Asit',
        description: 'Hamurun mayalanmasında CO₂ çıkışı gözlenir; yoğurt yapımında laktik asit oluşur.',
      },
    ],
    workedExample: {
      question:
        'Ot → Çekirge → Kurbağa → Yılan → Kartal besin zincirinde kurbağa sayısı bir hastalık nedeniyle hızla azalırsa çekirge ve yılan nüfusları ilk aşamada nasıl etkilenir?',
      steps: [
        'Kurbağalar azaldığı için kurbağanın avladığı çekirge sayısı artar.',
        'Kurbağa ile beslenen yılanlar besin bulmakta zorlanacağı için yılan sayısı azalır.',
      ],
      answer: 'Çekirge sayısı artar, yılan sayısı azalır.',
    },
    diagramType: 'fen-energy',
    diagramCaption: 'Ekolojik enerji piramidi, fotosentez ve solunum döngüsü',
    questions: [
      {
        id: 'fen-6-q1',
        question:
          'Bir ekosistemde "Bitki → Tavşan → Tilki → Aslan" besin zincirinde dokularında en fazla biyolojik zehir birikimine sahip olması beklenen canlı hangisidir?',
        options: ['Bitki', 'Tavşan', 'Tilki', 'Aslan'],
        correctIndex: 3,
        explanation:
          'Besin zincirinin en üst basamağında yer alan son tüketici (aslan), alt basamaklardaki tüm birikimi bünyesinde toplar.',
      },
      {
        id: 'fen-6-q2',
        question:
          'Özdeş su bitkileri kullanılarak hazırlanan düzeneklerden biri mor ışıkla, diğeri yeşil ışıkla eşit mesafeden aydınlatılıyor. Çıkan oksijen gazı kabarcığı sayısı neden mor ışıkta daha fazladır?',
        options: [
          'Klorofil yeşil ışığı tamamen soğurduğu için',
          'Klorofil mor ışığı daha çok soğurup fotosentezi hızlandırdığı için',
          'Mor ışıkta solunum tamamen durduğu için',
          'Yeşil ışıkta su buharlaştığı için',
        ],
        correctIndex: 1,
        explanation:
          'Bitkiler yeşil ışığın büyük kısmını yansıtırken mor ve kırmızı dalga boylarını daha fazla soğurur; bu nedenle mor ışıkta fotosentez daha hızlıdır.',
      },
      {
        id: 'fen-6-q3',
        question:
          'Yoğun egzersiz yapan bir sporcunun çizgili kas hücrelerinde oksijen yetersizliği durumunda oluşan ve yorgunluk hissi veren madde hangisidir?',
        options: ['Etil alkol', 'Laktik asit', 'Karbonmonoksit', 'Azot gazı'],
        correctIndex: 1,
        explanation:
          'Yeterli oksijen ulaşamadığında kas hücreleri laktik asit fermantasyonu yaparak enerji üretir; biriken laktik asit yorgunluğa yol açar.',
      },
      {
        id: 'fen-6-q4',
        question:
          'Toprağa azot bağlayarak bitkilerin azot ihtiyacını karşılamasına yardımcı olan canlılar aşağıdakilerden hangisidir?',
        options: [
          'Baklagil köklerindeki azot bağlayıcı bakteriler',
          'Yalnızca etçil memeliler',
          'Klorofilsiz su yosunları',
          'Ozon tabakası gazları',
        ],
        correctIndex: 0,
        explanation:
          'Havadaki serbest azot bitkilerce doğrudan kullanılamaz; baklagil köklerindeki bakteriler ve yıldırım-şimşek olayları azotu toprağa bağlar.',
      },
    ],
  },
  {
    id: 'fen-7',
    subjectId: 'fen',
    unitNumber: 7,
    unitTitle: '7. Ünite: Elektrik Yükleri ve Elektrik Enerjisi',
    topicTitle: 'Elektriklenme, Elektroskop, Topraklama ve Enerji Dönüşümleri',
    summary:
      'Cisimler sürtünme, dokunma veya etki ile elektriklenebilir; aynı yükler birbirini iter, zıt yükler çeker. Topraklama fazla yükü toprağa aktararak güvenliği sağlar. Elektrik enerjisi günlük hayatta ısı, ışık ve hareket enerjisine dönüştürülür.',
    goldenKey:
      'Elektriklenme olaylarında yalnızca negatif yüklü elektronlar (−) hareket eder; pozitif yüklü protonlar (+) çekirdekte bulunduğu için yer değiştirmez!',
    keywords: ['elektriklenme', 'elektroskop', 'topraklama', 'paratoner', 'sigorta', 'güç santrali', 'tasarruf'],
    concepts: [
      {
        title: 'Elektriklenme Çeşitleri',
        detail:
          'Sürtünme ile elektriklenmede zıt yük oluşur (ebonit çubuk yün kumaşla eksi, cam çubuk ipek kumaşla artı yüklenir). Dokunma ile elektriklenmede toplam yük kapasitelerine göre paylaşılır ve cisimler aynı cins yüklenir. Etki (tesir) ile elektriklenmede temas olmadan yük dağılımı kutuplanır.',
      },
      {
        title: 'Elektroskop ve Topraklama',
        detail:
          'Elektroskop bir cismin yüklü olup olmadığını ve yük cinsini belirler; yapraklarındaki açıklık yük miktarıyla orantılıdır. Topraklama ise yüklü cisimlerin toprağa bağlanarak nötrlenmesini sağlar (paratoner ve yakıt tankerleri).',
      },
      {
        title: 'Elektrik Enerjisinin Dönüşümleri ve Sigorta',
        detail:
          'Ütü ve su ısıtıcısı elektriği ısıya, ampul ışık ve ısıya, elektrik motoru (matkap, mikser) hareket enerjisine çevirir. Sigorta aşırı akım geçtiğinde devreyi keserek yangını önler.',
      },
      {
        title: 'Elektrik Üretimi ve Tasarruf',
        detail:
          'Hidroelektrik, rüzgâr, güneş ve jeotermal santraller yenilenebilir; termik (kömür, doğal gaz) ve nükleer santraller yenilenemez kaynak kullanır. A sınıfı cihazlar ve LED ampuller enerji verimliliği sağlar.',
      },
    ],
    rules: [
      {
        title: 'Yüklerin Etkileşimi',
        expression: 'Aynı İter · Zıt Çeker',
        description: 'Nötr cisimlerde (+) ve (−) yük sayıları eşittir; yüklü cisimler nötr cisimleri de çeker.',
      },
      {
        title: 'Sürtünme Kuralları',
        expression: 'Ebonit (−) · Cam (+)',
        description: 'Yün kumaşa sürtülen ebonit çubuk (−), ipek kumaşa sürtülen cam çubuk (+) yüklenir.',
      },
      {
        title: 'Sigorta Bağlantısı',
        expression: 'Devreye Seri Bağlanır',
        description: 'Güvenlik için cihazın çektiği akımdan biraz yüksek değerde seçilir.',
      },
      {
        title: 'Topraklama',
        expression: 'Nötrleşme Güvenliği',
        description: 'Cisim (−) yüklüyse elektronlar toprağa gider; (+) yüklüyse topraktan cisme elektron gelir.',
      },
    ],
    workedExample: {
      question:
        'Pozitif (+) yüklü bir elektroskobun topuzuna, negatif (−) yüklü ama yük miktarı elektroskobunkinden daha fazla olan iletken bir küre dokundurulursa elektroskobun yapraklarında nasıl bir hareket gözlenir?',
      steps: [
        'Toplam yük negatif olduğu için dokunma sonrası her iki cisim de negatif (−) yüklenir.',
        'Elektroskop başlangıçta (+) iken nötrlenip sonra (−) yüklenmek zorunda olduğu için yapraklar önce tamamen kapanır, ardından tekrar açılır.',
      ],
      answer: 'Yapraklar önce tamamen kapanır, sonra tekrar açılır.',
    },
    diagramType: 'fen-electric',
    diagramCaption: 'Elektroskop çalışma prensibi, yük etkileşimi ve topraklama akışı',
    questions: [
      {
        id: 'fen-7-q1',
        question:
          'İpek kumaşa sürtülen cam çubuk pozitif (+) yükle yüklenmiştir. Bu olayla ilgili aşağıdaki açıklamalardan hangisi doğrudur?',
        options: [
          'İpek kumaştan cam çubuğa (+) yükler geçmiştir.',
          'Cam çubuktan ipek kumaşa (−) yükler (elektronlar) geçmiştir.',
          'İpek kumaş da (+) yükle yüklenmiştir.',
          'Her iki cisim nötr kalmıştır.',
        ],
        correctIndex: 1,
        explanation:
          'Elektriklenmede yalnızca negatif yükler (elektronlar) hareket eder; cam çubuk elektron verdiği için (+), ipek kumaş elektron aldığı için (−) yüklenir.',
      },
      {
        id: 'fen-7-q2',
        question:
          'Pozitif (+) yüklü bir cisim topraklandığında nötr hâle gelmesi için gerçekleşen yük hareketi nasıldır?',
        options: [
          'Cisimden toprağa (+) yükler geçer.',
          'Topraktan cisme (−) yükler gelir.',
          'Cisimden toprağa (−) yükler gider.',
          'Hiçbir yük hareketi gerçekleşmez.',
        ],
        correctIndex: 1,
        explanation:
          'Protonlar (+) hareket edemediğinden, cismi nötrlemek için topraktan cisme negatif elektronlar gelir.',
      },
      {
        id: 'fen-7-q3',
        question:
          'Aşağıdaki elektrikli ev aletlerinden hangisinin temel çalışma amacı elektrik enerjisini doğrudan hareket (kinetik) enerjisine dönüştürmektir?',
        options: ['Tost makinesi', 'Elektrikli su ısıtıcısı', 'Çamaşır makinesi motoru', 'Akkor flamanlı ampul'],
        correctIndex: 2,
        explanation:
          'Çamaşır makinesi, vantilatör ve mikser gibi cihazlar elektrik motoru sayesinde elektriği hareket enerjisine çevirir.',
      },
      {
        id: 'fen-7-q4',
        question:
          'Elektrik üretiminde çevre kirliliğini en aza indiren ve tükenmeyen yenilenebilir enerji santralleri hangi seçenekte bir arada verilmiştir?',
        options: [
          'Termik ve nükleer santral',
          'Rüzgâr, güneş ve hidroelektrik santrali',
          'Doğal gaz ve kömür santrali',
          'Fuel-oil ve jeotermal santral',
        ],
        correctIndex: 1,
        explanation:
          'Rüzgâr, güneş ve hidroelektrik (su gücü) yenilenebilir ve temiz enerji kaynaklarıdır.',
      },
    ],
  },
];
