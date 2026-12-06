import { TopicUnit } from '../types/curriculum';

export const DIN_UNITS: TopicUnit[] = [
  {
    id: 'din-1',
    subjectId: 'din',
    unitNumber: 1,
    unitTitle: '1. Ünite: Kader İnancı',
    topicTitle: 'Kader, Kaza, Evrensel Yasalar ve Tevekkül',
    summary:
      'İslam inancında kader, Allah’ın evrendeki her şeyi bir ölçü ve düzen içinde planlamasıdır; kaza ise bu planın zamanı geldiğinde gerçekleşmesidir. İnsan, aklı ve cüz’î iradesiyle yaptığı seçimlerden sorumludur.',
    goldenKey:
      'Tevekkül, hiçbir çaba göstermeden beklemek değildir. Önce tüm sebeplere sarılmak ve elinden gelen gayreti göstermek, ardından sonucu Allah’a bırakmaktır.',
    keywords: ['kader', 'kaza', 'fiziksel yasa', 'biyolojik yasa', 'toplumsal yasa', 'irade', 'tevekkül', 'ömür', 'rızık'],
    concepts: [
      {
        title: 'Kader ve Kaza Kavramları',
        detail:
          'Kader ölçü, düzen ve planlama anlamına gelirken; kaza, takdir edilen olayların yeri ve zamanı geldiğinde meydana gelmesidir. Evrendeki kusursuz denge kader kavramının bir yansımasıdır.',
      },
      {
        title: 'Evrendeki Yasalar (Sünnetullah)',
        detail:
          'Allah evreni üç temel yasa üzerine kurmuştur: Madde ve enerjiye bağlı değişmeyen Fiziksel Yasalar (suyun kaldırma kuvveti, yer çekimi), canlıların doğumu, büyümesi ve üremesiyle ilgili Biyolojik Yasalar ve insanlar arası adalet, yardımlaşma gibi ilişkileri düzenleyen Toplumsal Yasalar.',
      },
      {
        title: 'İrade ve Sorumluluk',
        detail:
          'Allah’ın sınırsız iradesi Küllî İrade, insana verilen seçme özgürlüğü ise Cüz’î İrade’dir. İnsan doğum yeri veya fiziksel özelliklerinden değil, kendi özgür seçimleriyle yaptığı davranışlardan sorumludur.',
      },
      {
        title: 'Ayetel Kürsi ve Hz. Musa',
        detail:
          'Bakara suresinin 255. ayeti olan Ayetel Kürsi, Allah’ın birliğini, kudretini ve her şeyi kuşatan ilmini anlatır. Hz. Musa ise Firavun’un zulmüne karşı tevhid mücadelesi vermiş ve sabırla sorumluluğunu yerine getirmiştir.',
      },
    ],
    rules: [
      {
        title: 'Fiziksel Yasalar',
        expression: 'Madde & Enerji',
        description: 'Deney ve gözleme dayanır; evrenseldir ve her yerde aynı sonucu verir (ör. suyun 100°C’de kaynaması).',
      },
      {
        title: 'Biyolojik Yasalar',
        expression: 'Canlılık & Gelişim',
        description: 'Bitki, hayvan ve insanların yaşam döngüsü, beslenmesi ve üremesiyle ilgilidir.',
      },
      {
        title: 'Toplumsal Yasalar',
        expression: 'Adalet & Dayanışma',
        description: 'Toplumların huzur, barış ve refah içinde yaşamasını sağlayan ahlaki ve sosyal ilkelerdir.',
      },
      {
        title: 'Ömür, Ecel ve Rızık',
        expression: 'Emek → Kazanç',
        description: 'Rızık Allah tarafından verilir; ancak insanın helal yoldan çalışıp emek harcaması gerekir.',
      },
    ],
    workedExample: {
      question:
        'Bir çiftçinin tarlasını zamanında sürüp tohum ekmesi, sulaması ve ardından bol ürün vermesi için dua etmesi hangi kavramla en doğru biçimde açıklanır?',
      steps: [
        'Çiftçi üzerine düşen tüm fiziksel ve biyolojik hazırlıkları eksiksiz yapmıştır.',
        'Çaba ve tedbir aşamasından sonra sonucu Allah’tan beklemiştir.',
        'Çaba + Dua ve güven birleşimi doğrudan tevekkül anlayışını ifade eder.',
      ],
      answer: 'Tevekkül',
    },
    diagramType: 'din-pillars',
    diagramCaption: 'Evrensel yasalar, irade ve tevekkül ilişkisi kavram haritası',
    questions: [
      {
        id: 'din-1-q1',
        question:
          'Kur’an-ı Kerim’de "O, geceyi, gündüzü, güneşi ve ayı yaratandır. Her biri bir yörüngede yüzmektedir." ayeti evrendeki hangi yasaya doğrudan örnek oluşturur?',
        options: ['Toplumsal yasalar', 'Fiziksel yasalar', 'Biyolojik yasalar', 'Hukuksal yasalar'],
        correctIndex: 1,
        explanation:
          'Gezegenlerin hareketi, gece ve gündüzün oluşumu madde ve gök cisimleriyle ilgili olduğu için fiziksel yasalar kapsamındadır.',
      },
      {
        id: 'din-1-q2',
        question:
          'Aşağıdaki ifadelerden hangisi İslam’daki doğru kader ve sorumluluk anlayışıyla çelişir?',
        options: [
          'İnsan aklıyla iyi ve kötüyü ayırt edebilir.',
          'Emek harcamadan rızık beklemek doğru değildir.',
          'İnsan yaptığı hataları kaderine bağlayıp sorumluluktan kaçabilir.',
          'Sağlığını korumak için tedbir almak tevekkülün bir parçasıdır.',
        ],
        correctIndex: 2,
        explanation:
          'İnsan cüz’î iradeye sahip olduğu için kendi tercihlerinin sorumluluğunu üstlenmelidir; hataları kadere yüklemek yanlış bir kader anlayışıdır.',
      },
      {
        id: 'din-1-q3',
        question:
          'Gelir dağılımının adaletli olduğu toplumlarda suç oranlarının azalması ve güven ortamının güçlenmesi hangi yasa ile açıklanır?',
        options: ['Biyolojik yasa', 'Fiziksel yasa', 'Kimyasal yasa', 'Toplumsal yasa'],
        correctIndex: 3,
        explanation:
          'Adalet, eşitlik ve toplumsal huzur insanlar arası ilişkileri düzenleyen toplumsal yasaların konusudur.',
      },
      {
        id: 'din-1-q4',
        question: 'Ayetel Kürsi ile ilgili aşağıda verilen bilgilerden hangisi doğrudur?',
        options: [
          'Maun suresinin ilk beş ayetidir.',
          'Allah’ın sıfatlarını, birliğini ve yüce kudretini anlatır.',
          'Yalnızca zekat verilecek kişileri sıralar.',
          'Kısa sureler arasında yer alan üç ayetlik bir suredir.',
        ],
        correctIndex: 1,
        explanation:
          'Ayetel Kürsi Bakara suresinin 255. ayetidir ve Allah’ın eşsiz ilmini, kudretini ve birliğini vurgular.',
      },
    ],
  },
  {
    id: 'din-2',
    subjectId: 'din',
    unitNumber: 2,
    unitTitle: '2. Ünite: Zekât ve Sadaka',
    topicTitle: 'Paylaşma, Zekât İbadeti ve Toplumsal Dayanışma',
    summary:
      'İslam dini malın sadece belirli kişilerde toplanmasını değil, ihtiyaç sahipleriyle paylaşılmasını öğütler. Zekât, dinen zengin sayılan Müslümanların yılda bir kez mallarının belirli bir oranını ihtiyaç sahiplerine vermesidir.',
    goldenKey:
      'Zekât ibadeti farzdır ve nisap miktarı mala sahip olma şartı aranır; sadaka ise miktar, zaman ve zenginlik şartı olmaksızın yapılan her türlü iyiliği kapsar.',
    keywords: ['zekât', 'sadaka', 'infak', 'fitre', 'sadaka-i cariye', 'nisap', 'maun suresi', 'hz. şuayb'],
    concepts: [
      {
        title: 'Zekâtın Şartları ve Oranları',
        detail:
          'Zekât verecek kişinin akıllı, ergenlik çağına ulaşmış ve temel ihtiyaçları dışında nisap miktarı (80,18 g veya 85 g altın değerinde) mala bir yıl boyunca sahip olması gerekir.',
      },
      {
        title: 'Sadaka ve Sadaka-i Cariye',
        detail:
          'Güzel söz söylemekten tebessüm etmeye, ağaç dikmekten maddi yardıma kadar her iyilik sadakadır. Okul, çeşme, hastane veya faydalı eser bırakmak ise kişinin vefatından sonra da sevabı devam eden Sadaka-i Cariye’dir.',
      },
      {
        title: 'Zekât Kimlere Verilir?',
        detail:
          'Tevbe suresinin 60. ayetine göre yoksullar, düşkünler, zekât memurları, kalbi İslam’a ısındırılmak istenenler, özgürlüğünü yitirenler, borçlular, Allah yolunda çalışanlar ve yolda kalmış yolculara verilir. Anne, baba, eş ve çocuklara zekât verilmez.',
      },
      {
        title: 'Hz. Şuayb ve Maun Suresi',
        detail:
          'Medyen halkına gönderilen Hz. Şuayb, ölçü ve tartıda hile yapılmaması için mücadele etmiştir. Maun suresi ise yetimi itip kakan ve gösteriş için ibadet eden kimseleri uyarır.',
      },
    ],
    rules: [
      {
        title: 'Altın, Gümüş, Para ve Ticaret Malı',
        expression: '1 / 40 (%2,5)',
        description: 'Nisap miktarına ulaşıp üzerinden bir kameri yıl geçince kırkta bir oranında verilir.',
      },
      {
        title: 'Toprak Ürünleri (Öşür)',
        expression: '1 / 10 veya 1 / 20',
        description: 'Sulama masrafı yoksa onda bir (%10), emek ve masrafla sulanıyorsa yirmide bir (%5) verilir.',
      },
      {
        title: 'Küçükbaş & Büyükbaş Hayvan',
        expression: '40’ta 1 · 30’da 1',
        description: 'Koyun-keçide 40’ta 1; sığır-mandada 30’da 1; devede her 5 deve için 1 koyun verilir.',
      },
      {
        title: 'Fitre (Fıtır Sadakası)',
        expression: 'Ramazan Bayramı',
        description: 'Dinen zengin sayılanların kendileri ve bakmakla yükümlü oldukları kişiler için verdiği vacip sadakadır.',
      },
    ],
    workedExample: {
      question:
        'Ticaret amacıyla elinde 200.000 TL değerinde mal bulunduran ve üzerinden bir yıl geçen Ahmet Bey’in ödemesi gereken en az zekât tutarı kaç TL’dir?',
      steps: [
        'Ticaret mallarında zekât oranı 1/40 (%2,5) olarak hesaplanır.',
        '200.000 ÷ 40 = 5.000 TL bulunur.',
      ],
      answer: '5.000 TL',
    },
    diagramType: 'din-pillars',
    diagramCaption: 'İnfak, zekât oranları ve toplumsal dayanışma halkası',
    questions: [
      {
        id: 'din-2-q1',
        question:
          'Vefatından sonra da insanlara fayda sağlamaya devam eden okul, köprü veya su kuyusu gibi kalıcı hayır işleri hangi kavramla adlandırılır?',
        options: ['Fitre', 'Nisap', 'Sadaka-i cariye', 'Öşür'],
        correctIndex: 2,
        explanation:
          'İnsanın ölümünden sonra bile amel defterine sevap yazılmaya devam eden kesintisiz iyiliklere sadaka-i cariye denir.',
      },
      {
        id: 'din-2-q2',
        question: 'Aşağıdaki kişilerden hangisine zekât verilmesi dinen uygun değildir?',
        options: [
          'Borcunu ödemekte zorlanan komşuya',
          'Yolda kalmış muhtaç bir yolcuya',
          'Maddi durumu iyi olmayan kardeşe',
          'Bakmakla yükümlü olunan büyükanneye',
        ],
        correctIndex: 3,
        explanation:
          'Anne, baba, büyükanne, büyükbaba, eş, çocuk ve torunlara zekât verilmez; onların geçimi zaten kişinin sorumluluğundadır.',
      },
      {
        id: 'din-2-q3',
        question:
          'Hz. Şuayb’ın Medyen ve Eyke halkına yaptığı en önemli uyarılardan biri aşağıdakilerden hangisidir?',
        options: [
          'Ölçü ve tartıda adaletli davranmak',
          'Yalnızca hayvancılıkla uğraşmak',
          'Ticaret yollarını tamamen kapatmak',
          'Zekâtı sadece altın olarak vermek',
        ],
        correctIndex: 0,
        explanation:
          'Hz. Şuayb, toplumda yaygınlaşan ölçü ve tartı hilelerine karşı çıkmış, dürüst ticareti savunmuştur.',
      },
      {
        id: 'din-2-q4',
        question:
          'Yağmur suyuyla, ekstra sulama masrafı yapılmadan yetişen 5 ton buğdayın zekâtı kaç kilogramdır?',
        options: ['250 kg', '500 kg', '125 kg', '1000 kg'],
        correctIndex: 1,
        explanation:
          'Sulama masrafı olmadan yetişen toprak ürünlerinde zekât oranı 1/10 (%10) olduğundan 5000 kg × 1/10 = 500 kg olur.',
      },
    ],
  },
  {
    id: 'din-3',
    subjectId: 'din',
    unitNumber: 3,
    unitTitle: '3. Ünite: Din ve Hayat',
    topicTitle: 'Din, Birey, Toplum ve Zarurat-ı Hamse',
    summary:
      'Din, akıl sahibi bireyleri kendi özgür iradeleriyle iyiye ve doğruya yönlendiren ilahi kurallar bütünüdür. İslam’ın temel gayesi bireyin ve toplumun beş temel değerini güvence altına almaktır.',
    goldenKey:
      'İslam hukukunda "Zarurat-ı Hamse" olarak bilinen beş temel korunma ilkesi: Can, Akıl, Nesil, Mal ve Dinin korunmasıdır.',
    keywords: ['zarurat-ı hamse', 'can', 'akıl', 'nesil', 'mal', 'din', 'hz. yusuf', 'asr suresi'],
    concepts: [
      {
        title: 'Din ve Birey İlişkisi',
        detail:
          'İnanç duygusu insanın doğuştan getirdiği fıtrî bir ihtiyaçtır. Din insana yaşam amacı kazandırır, zorluklar karşısında sabır ve umut verir.',
      },
      {
        title: 'Dinin Koruduğu Beş Temel İlke',
        detail:
          'Canın korunması (yaşam hakkı, iş güvenliği), Aklın korunması (zararlı alışkanlıklardan uzak durma), Neslin korunması (aile kurumu), Malın korunması (helal kazanç, hırsızlık yasağı) ve Dinin korunması (tevhid ve doğru bilgi).',
      },
      {
        title: 'Hz. Yusuf’un Hayatı',
        detail:
          'Kardeşlerinin kıskançlığına, kuyuya atılmaya ve haksız yere hapse girmeye rağmen iffetini ve sabrını koruyan Hz. Yusuf, sonunda affediciliği ve adaletiyle örnek olmuştur.',
      },
      {
        title: 'Asr Suresinin Mesajı',
        detail:
          'Zamana yemin ederek başlayan Asr suresi; iman etmeyi, salih amel işlemeyi, birbirine hakkı ve sabrı tavsiye etmeyi kurtuluşun ölçütü olarak sunar.',
      },
    ],
    rules: [
      {
        title: 'Canın Korunması',
        expression: 'Yaşam Hakkı',
        description: 'Can güvenliğini tehlikeye atan şiddet, ihmal ve kan davası gibi davranışları yasaklar.',
      },
      {
        title: 'Aklın Korunması',
        expression: 'Bilinçli Yaşam',
        description: 'Alkol, uyuşturucu ve aklı örten tüm zararlı maddeler insan onurunu korumak için yasaklanmıştır.',
      },
      {
        title: 'Neslin ve Malın Korunması',
        expression: 'Aile & Helal Emek',
        description: 'Sağlıklı aile yapısını ve alın terine dayalı meşru mülkiyet hakkını savunur.',
      },
      {
        title: 'Dinin Korunması',
        expression: 'Sahih Bilgi',
        description: 'Hurafe ve batıl inanışlardan uzaklaşıp Kur’an ve sünnete dayalı sağlam inancı esas alır.',
      },
    ],
    workedExample: {
      question:
        'Bir trafik kuralı olan emniyet kemeri takma zorunluluğu ve iş yerlerinde baret kullanılması İslam’ın korumayı amaçladığı beş temel ilkeden hangisiyle doğrudan örtüşür?',
      steps: [
        'Alınan önlemler yaralanmaları ve hayati tehlikeleri önlemeye yöneliktir.',
        'Hayat hakkını güvence altına alan ilke canın korunmasıdır.',
      ],
      answer: 'Canın korunması',
    },
    diagramType: 'din-pillars',
    diagramCaption: 'İslam’ın güvence altına aldığı beş temel değer (Zarurat-ı Hamse)',
    questions: [
      {
        id: 'din-3-q1',
        question:
          'İslam’da zararlı alışkanlıklardan ve bağımlılık yapan maddelerden uzak durulmasının emredilmesi öncelikle hangi temel değerin korunmasına yöneliktir?',
        options: ['Malın korunması', 'Aklın korunması', 'Dinin korunması', 'Neslin korunması'],
        correctIndex: 1,
        explanation:
          'Alkol ve uyuşturucu gibi maddeler sağlıklı düşünme yeteneğini bozduğu için yasaklanması doğrudan aklın korunması ilkesiyle ilgilidir.',
      },
      {
        id: 'din-3-q2',
        question:
          'Asr suresine göre insanın ziyandan kurtulabilmesi için aşağıdaki özelliklerden hangisi birlikte vurgulanmıştır?',
        options: [
          'Zenginlik, şöhret ve güç sahibi olmak',
          'İman, salih amel, hakkı ve sabrı tavsiye etmek',
          'Yalnızca tek başına ibadet edip toplumdan uzaklaşmak',
          'Sadece geçmiş toplumların tarihini ezberlemek',
        ],
        correctIndex: 1,
        explanation:
          'Asr suresinde kurtuluşa erenlerin iman edip salih amel işleyenler ile birbirlerine hakkı ve sabrı tavsiye edenler olduğu bildirilir.',
      },
      {
        id: 'din-3-q3',
        question:
          'Hz. Yusuf’un kendisine kötülük yapan kardeşlerini yıllar sonra Mısır’da bağışlaması hangi erdemli davranışa en güçlü örnektir?',
        options: ['Affedicilik ve hoşgörü', 'Kibirlenme', 'Kararsızlık', 'Gösteriş'],
        correctIndex: 0,
        explanation:
          'Hz. Yusuf, eline güç geçmesine rağmen intikam almamış, kardeşlerini affederek büyüklük göstermiştir.',
      },
      {
        id: 'din-3-q4',
        question:
          'İnsanların emeğinin karşılığını alabilmesi, haksız kazanç ve kumarın yasaklanması hangi temel ilke kapsamında değerlendirilir?',
        options: ['Aklın korunması', 'Dinin korunması', 'Malın korunması', 'Canın korunması'],
        correctIndex: 2,
        explanation:
          'Kumar, faiz, hırsızlık ve gasp gibi haksız kazanç yollarının yasaklanması malın korunması ilkesinin gereğidir.',
      },
    ],
  },
  {
    id: 'din-4',
    subjectId: 'din',
    unitNumber: 4,
    unitTitle: '4. Ünite: Hz. Muhammed’in Örnekliği',
    topicTitle: 'Doğruluk, Merhamet, İstişare ve Adalet',
    summary:
      'Hz. Muhammed (s.a.v.) tüm insanlık için en güzel örnek (Üsve-i Hasene) olarak tanıtılır. Hayatının her döneminde güvenilirliği, danışmaya verdiği önemi, kararlılığı ve merhametiyle topluma rehberlik etmiştir.',
    goldenKey:
      'Peygamberlik öncesinde bile Mekke halkının kendisine "Muhammedü’l-Emîn" (Güvenilir Muhammed) demesi, doğruluğunun en somut kanıtıdır.',
    keywords: ['üsve-i hasene', 'el-emîn', 'istişare', 'merhamet', 'adalet', 'cesaret', 'kureyş suresi'],
    concepts: [
      {
        title: 'Doğruluk ve Güvenilirlik (Sıdk ve Emanet)',
        detail:
          'Hz. Muhammed şaka yaparken dahi yalan söylememiş, kendisine bırakılan emanetleri sahipleri kendisine düşman olsa bile eksiksiz teslim etmiştir.',
      },
      {
        title: 'Danışmaya Önem Vermesi (İstişare)',
        detail:
          'Bedir, Uhud ve Hendek savaşları başta olmak üzere toplumu ilgilendiren pek çok konuda arkadaşlarının fikrini almış ve ortak karara uymuştur.',
      },
      {
        title: 'Merhamet, Hoşgörü ve Hak Gözetme',
        detail:
          'Çocuklara, yaşlılara, kadınlara, yoksullara ve hatta hayvanlara karşı son derece şefkatli davranmış; adalet konusunda yakın akrabasına bile ayrıcalık tanımamıştır.',
      },
      {
        title: 'Kureyş Suresi',
        detail:
          'Kureyş kabilesine yaz-kış ticaret yolculuklarında sağlanan güven ve nimetleri hatırlatarak bu nimetlerin sahibine kulluk etmeleri gerektiğini bildirir.',
      },
    ],
    rules: [
      {
        title: 'İstişare (Danışma)',
        expression: 'Ortak Akıl',
        description: 'Hendek Savaşı’nda Selman-ı Farisi’nin hendek kazma önerisini kabul etmesi en bilinen örnektir.',
      },
      {
        title: 'Adalet ve Eşitlik',
        expression: 'Ayrıcalıksız Hukuk',
        description: 'Suç işleyen kim olursa olsun kanun önünde eşit tutulması gerektiğini vurgulamıştır.',
      },
      {
        title: 'Kararlılık ve Cesaret',
        expression: 'Taif ve Mekke Süreci',
        description: 'Zorluk ve baskılara rağmen insanları hakka davet etmekten asla vazgeçmemiştir.',
      },
      {
        title: 'Kureyş Suresi Teması',
        expression: 'Güven & Rızık',
        description: 'Açlıktan kurtaran ve korkudan emin kılan Kâbe’nin Rabbine şükür ve ibadet çağrısıdır.',
      },
    ],
    workedExample: {
      question:
        'Hz. Muhammed’in Uhud Savaşı öncesinde kendi görüşü şehirde savunma yapmak olduğu hâlde arkadaşlarının çoğunluğunun isteği üzerine meydan savaşına karar vermesi hangi özelliğini gösterir?',
      steps: [
        'Kendi fikrinde ısrar etmek yerine toplumun çoğunluğunun görüşünü dikkate almıştır.',
        'Bir konuda başkalarının fikrine başvurup ortak karar alma tutumuna istişare denir.',
      ],
      answer: 'İstişareye (danışmaya) önem vermesi',
    },
    diagramType: 'din-pillars',
    diagramCaption: 'Hz. Muhammed’in örnek ahlaki vasıfları',
    questions: [
      {
        id: 'din-4-q1',
        question:
          'Hz. Muhammed’in "Kızım Fatıma dahi hırsızlık yapsa cezasını veririm." sözü aşağıdaki hangi erdemle doğrudan ilişkilidir?',
        options: ['Adaletli olması', 'İstişareye açık olması', 'Merhametli olması', 'Zamanı iyi yönetmesi'],
        correctIndex: 0,
        explanation:
          'Kendi yakınına bile ayrıcalık tanımayacağını bildirmesi mutlak adalet ilkesini gösterir.',
      },
      {
        id: 'din-4-q2',
        question:
          'Mekkelilerin İslam’a karşı çıktıkları günlerde bile değerli eşyalarını Hz. Muhammed’e emanet etmeye devam etmeleri onun hangi yönünü kanıtlar?',
        options: ['Cömertliğini', 'Güvenilirliğini', 'Sabrını', 'Cesaretini'],
        correctIndex: 1,
        explanation:
          'İnanç yönünden karşı çıkanların bile mallarını emanet etmesi onun Muhammedü’l-Emîn sıfatının bir göstergesidir.',
      },
      {
        id: 'din-4-q3',
        question:
          'Hendek Savaşı öncesinde Selman-ı Farisi’nin savunma hendeği kazılması teklifinin benimsenmesi Peygamberimizin hangi özelliğinin sonucudur?',
        options: ['İstişareye önem vermesinin', 'Affediciliğinin', 'Cömertliğinin', 'Karamsarlığının'],
        correctIndex: 0,
        explanation:
          'Arkadaşlarının görüşlerini dinleyip isabetli olanı uygulamaya koyması istişareye verdiği önemi ortaya koyar.',
      },
      {
        id: 'din-4-q4',
        question: 'Kureyş suresinde Kureyş kabilesine verilen hangi iki büyük nimet özellikle hatırlatılır?',
        options: [
          'Zenginlik ve tarım arazileri',
          'Açlıktan doyurulmaları ve korkudan güvende kılınmaları',
          'Çok sayıda ordu ve kale sahibi olmaları',
          'Deniz ticareti ve madenler',
        ],
        correctIndex: 1,
        explanation:
          'Surede Allah’ın Kureyş’i açlıktan doyurduğu ve korkudan emin (güvende) kıldığı vurgulanır.',
      },
    ],
  },
  {
    id: 'din-5',
    subjectId: 'din',
    unitNumber: 5,
    unitTitle: '5. Ünite: Kur’an-ı Kerim ve Özellikleri',
    topicTitle: 'İslam’ın Temel Kaynakları ve Kur’an’ın Ana Konuları',
    summary:
      'İslam dininin iki ana kaynağı Kur’an-ı Kerim ve Hz. Muhammed’in sünnetidir. Kur’an, insanlığa doğru yolu gösteren son ilahi kitap olarak inanç, ibadet, ahlak, sosyal hayat ve peygamber kıssalarını ele alır.',
    goldenKey:
      'Kur’an-ı Kerim yalnızca belirli bir topluma veya döneme değil, kıyamete kadar tüm insanlığa hitap eden evrensel ve değişmemiş son ilahi kitaptır.',
    keywords: ['kur’an', 'sünnet', 'inanç', 'ibadet', 'ahlak', 'muamelat', 'kıssa', 'evrensellik'],
    concepts: [
      {
        title: 'İslam’ın Temel Kaynakları',
        detail:
          'Birinci kaynak Allah’ın kelamı olan Kur’an-ı Kerim; ikinci kaynak ise Kur’an’ı açıklayan ve hayata geçiren Hz. Muhammed’in söz, fiil ve onaylarını içeren Sünnettir.',
      },
      {
        title: 'Kur’an’ın Ana Konuları',
        detail:
          'İnanç (tevhid, melekler, kitaplar, peygamberler, ahiret, kader), İbadet (namaz, oruç, zekât, hac), Ahlak (dürüstlük, sevgi, saygı), Sosyal Hayat/Muamelat (ticaret, aile, hukuk) ve Kıssalar (geçmiş peygamberlerin ibretlik öyküleri).',
      },
      {
        title: 'Kur’an-ı Kerim’in Temel Özellikleri',
        detail:
          'İnsanı düşünmeye, akletmeye ve araştırmaya teşvik eder. İyiye ve güzele yönlendirir, kötülüklerden sakındırır, evrensel mesajlar taşır.',
      },
    ],
    rules: [
      {
        title: 'İnanç (İtikat)',
        expression: 'Tevhid Temeli',
        description: 'Allah’ın varlığı, birliği ve iman esaslarını akıl ve kalp bütünlüğüyle açıklar.',
      },
      {
        title: 'İbadet & Ahlak',
        expression: 'Kulluk & Erdem',
        description: 'Kulluk görevlerinin yanı sıra adalet, merhamet, dürüstlük ve anne-babaya saygıyı öğütler.',
      },
      {
        title: 'Sosyal Hayat (Muamelat)',
        expression: 'Toplumsal Düzen',
        description: 'Komşuluk hakları, borç-alacak düzeni, miras ve sözleşme adabını düzenler.',
      },
      {
        title: 'Kıssalar',
        expression: 'Tarihten İbret',
        description: 'Geçmiş peygamberlerin ve toplumların yaşadıklarından ders çıkarılmasını amaçlar.',
      },
    ],
    workedExample: {
      question:
        '"Ey iman edenler! Alışveriş yaptığınızda borçlanırsanız onu yazın..." ayeti Kur’an-ı Kerim’in ana konularından hangisiyle doğrudan ilgilidir?',
      steps: [
        'Ayet ticari borçlanmaların kayıt altına alınmasını düzenlemektedir.',
        'İnsanlar arası ticari ve hukuki ilişkiler sosyal hayat (muamelat) başlığına girer.',
      ],
      answer: 'Sosyal hayat (Muamelat)',
    },
    diagramType: 'din-pillars',
    diagramCaption: 'İslam’ın temel kaynakları ve Kur’an-ı Kerim’in ana konuları',
    questions: [
      {
        id: 'din-5-q1',
        question:
          'Hz. Muhammed’in Kur’an-ı Kerim’i açıklayan ve günlük hayatta uygulanışını gösteren söz, davranış ve onaylarının bütününe ne ad verilir?',
        options: ['Kıssa', 'Sünnet', 'Nisap', 'Muamelat'],
        correctIndex: 1,
        explanation:
          'Peygamberimizin söz, fiil ve takrirlerinden (onaylarından) oluşan bütüne sünnet denir; İslam’ın ikinci temel kaynağıdır.',
      },
      {
        id: 'din-5-q2',
        question:
          '"İyilikle kötülük bir olmaz. Sen (kötülüğü) en güzel olan davranışla sav." ayeti Kur’an’ın hangi ana konusuna örnek verilebilir?',
        options: ['İbadet', 'Ahlak', 'Kıssa', 'Miras hukuku'],
        correctIndex: 1,
        explanation:
          'İnsanlar arası ilişkilerde kötülüğe iyilikle karşılık vermek ahlaki değerler kapsamındadır.',
      },
      {
        id: 'din-5-q3',
        question:
          'Kur’an-ı Kerim’de geçmiş peygamberlerin ve kavimlerin hayatlarının anlatılmasının temel amacı aşağıdakilerden hangisidir?',
        options: [
          'Sadece kronolojik tarih bilgisi vermek',
          'İnsanların ders ve ibret almasını sağlamak',
          'Coğrafi yer adlarını öğretmek',
          'Edebiyat kurallarını sıralamak',
        ],
        correctIndex: 1,
        explanation:
          'Kur’an kıssaları tarih kitabı gibi değil, insanların doğru ile yanlışı görerek ibret alması amacıyla anlatılır.',
      },
      {
        id: 'din-5-q4',
        question:
          'Kur’an-ı Kerim’in sık sık "Aklınızı kullanmaz mısınız?", "Düşünmez misiniz?" diye sorması neyi gösterir?',
        options: [
          'Bilgi ve akıl yürütmeye büyük önem verdiğini',
          'Yalnızca ezber yapılmasını istediğini',
          'Sadece belirli bir meslek grubuna indiğini',
          'Araştırma yapmayı yasakladığını',
        ],
        correctIndex: 0,
        explanation:
          'Kur’an insanı evreni incelemeye, aklını kullanmaya ve bilinçli bir şekilde iman etmeye çağırır.',
      },
    ],
  },
];
