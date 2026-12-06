import { TopicUnit } from '../types/curriculum';

export const TURKCE_UNITS: TopicUnit[] = [
  {
    id: 'tur-1',
    subjectId: 'turkce',
    unitNumber: 1,
    unitTitle: '1. Ünite: Sözcükte Anlam',
    topicTitle: 'Anlam Türleri, Sözcük İlişkileri, Deyimler ve Söz Sanatları',
    summary:
      'Sözcükler cümle içindeki kullanımlarına göre gerçek, mecaz veya terim anlam kazanır. Çok anlamlılık, somut-soyut, nicel-nitel, sesteşlik, dolaylama, ad aktarması, deyim-atasözü ve söz sanatları LGS anlam bilgisinin temelini oluşturur.',
    goldenKey:
      'Ölçülebilen, sayılabilen özellikler NİCEL anlamdır ("Geniş bir oda"); ölçülemeyen durumlar NİTEL anlamdır ("Geniş bir hayal gücü"). Bağlama göre aynı kelime hem nicel hem nitel olabilir!',
    keywords: ['gerçek anlam', 'mecaz anlam', 'terim anlam', 'somut soyut', 'nicel nitel', 'deyim', 'söz sanatları'],
    concepts: [
      {
        title: 'Gerçek, Mecaz ve Terim Anlam',
        detail:
          'Gerçek anlam sözcüğün akla gelen ilk ve temel anlamıdır. Mecaz anlam sözcüğün gerçek anlamından tamamen uzaklaşarak kazandığı yeni anlamdır ("Bu sözlerin kalbimi kırdı"). Terim anlam ise bilim, sanat veya spor dalına özgü kavramlardır (nota, penaltı, sıfat, üçgen).',
      },
      {
        title: 'Sözcükler Arası Anlam İlişkileri',
        detail:
          'Eş anlamlı (anlamdaş: siyah-kara), zıt anlamlı (savaş-barış; olumsuzluk zıtlık değildir: git-gitme zıt değil!), sesteş (yazılış aynı anlam farklı: yüz, gül, çay), ikileme, pekiştirme ve yansıma (şırıl, pat) sözcükler.',
      },
      {
        title: 'Dolaylama, Ad Aktarması ve Kalıplaşmış İfadeler',
        detail:
          'Dolaylama tek sözcükle anlatılabilecek kavramı birden çok sözcükle süslemektir (file bekçisi = kaleci, yavru vatan = Kıbrıs). Ad aktarması benzetme amacı olmadan bir sözü başka bir söz yerine kullanmaktır ("Tabağını bitirdi", "Ankara bu karara sevindi"). Deyimler genellikle mastar ekli ve anlık durum bildirirken atasözleri öğüt ve genel kural verir.',
      },
      {
        title: 'Söz Sanatları (Edebî Sanatlar)',
        detail:
          'Benzetme (Teşbih), Kişileştirme (Teşhis: insan dışı varlığa insan özelliği verme), Konuşturma (İntak), Abartma (Mübalağa) ve Karşıtlık (Tezat).',
      },
    ],
    rules: [
      {
        title: 'Olumsuz ≠ Zıt Anlam',
        expression: 'gelmek ≠ gelmemek (Zıt değildir!)',
        description: 'Bir sözcüğün zıddı onun -me/-ma eki almış olumsuz biçimi değildir (gelmek ↔ gitmek).',
      },
      {
        title: 'Ad Aktarması (Mecaz-ı Mürsel)',
        expression: 'Benzetme Amacı Yoktur',
        description: '"Sobayı yak" (odunu), "Mehmet Akif’i okuyorum" (şiirlerini) örnekleri ad aktarmasıdır.',
      },
      {
        title: 'Kişileştirme & Konuşturma',
        expression: 'İntak varsa Teşhis de vardır',
        description: 'Konuşturulan her varlık aynı zamanda kişileştirilmiş sayılır.',
      },
    ],
    workedExample: {
      question: '"Sert bakışları sınıftaki herkesi bir anda susturdu." cümlesinde "sert" sözcüğü hangi anlamda kullanılmıştır?',
      steps: [
        'Sert kelimesinin gerçek anlamı dokunulduğunda kolayca eğilip bükülmeyen cisim özelliğidir.',
        'Burada "sert bakış" kırıcı, öfkeli veya katı anlamında soyutlaşarak kullanıldığı için mecaz anlamdır.',
      ],
      answer: 'Mecaz anlam',
    },
    diagramType: 'turkce-meaning',
    diagramCaption: 'Sözcükte anlam katmanları: Gerçek · Mecaz · Terim ve Anlam İlişkileri',
    questions: [
      {
        id: 'tur-1-q1',
        question:
          'Aşağıdaki cümlelerin hangisinde "soğuk" sözcüğü NİCEL anlamda kullanılmıştır?',
        options: [
          'Misafirlere oldukça soğuk davrandı.',
          'Bu soğuk espriye kimse gülmedi.',
          'Gece hava sıfırın altında beş dereceye düşecek kadar soğuktu.',
          'İki arkadaş arasına soğuk bir sessizlik girdi.',
        ],
        correctIndex: 2,
        explanation:
          'Sıcaklık termometre ile ölçülebildiği için C seçeneğindeki "soğuk" sözcüğü nicel anlamlıdır; diğerleri mecaz/niteldir.',
      },
      {
        id: 'tur-1-q2',
        question:
          '"Yüzlerce yıldan beri yalnız duran ihtiyar çınar, rüzgârla fısıldaşarak geçmişi anımsıyordu." cümlesinde hangi söz sanatları kullanılmıştır?',
        options: [
          'Abartma ve Karşıtlık',
          'Kişileştirme ve Benzetme',
          'Kişileştirme',
          'Konuşturma ve Abartma',
        ],
        correctIndex: 2,
        explanation:
          'Çınar ağacına "yalnız durma, fısıldaşma ve anımsama" gibi insana ait özellikler yüklendiği için kişileştirme yapılmıştır.',
      },
      {
        id: 'tur-1-q3',
        question:
          'Aşağıdaki cümlelerin hangisinde "ad aktarması" vardır?',
        options: [
          'Altın kalpli insanlarla çalışmak çok güzeldir.',
          'Maçın son dakikasında tüm stat ayağa kalktı.',
          'Aslan gibi güçlü bir savunmamız vardı.',
          'Beyaz altın hasadı bu yıl erken başladı.',
        ],
        correctIndex: 1,
        explanation:
          '"Tüm stat" sözüyle stadyumdaki seyirciler kastedildiği için benzetme amacı gütmeyen ad aktarması yapılmıştır.',
      },
      {
        id: 'tur-1-q4',
        question:
          'Aşağıdaki cümlelerin hangisinde altı çizili veya vurgulanan terim anlamlı bir sözcük kullanılmıştır?',
        options: [
          'Tiyatroda ikinci perdenin dekoru çok beğenildi.',
          'Olaylara farklı bir pencereden bakmayı denemelisin.',
          'Sıcak bir çay içince içimiz ısındı.',
          'Yolun sonuna doğru hızımızı düşürdük.',
        ],
        correctIndex: 0,
        explanation:
          'Tiyatro sanatına özgü "perde" ve "dekor" kavramları terim anlamlıdır.',
      },
    ],
  },
  {
    id: 'tur-2',
    subjectId: 'turkce',
    unitNumber: 2,
    unitTitle: '2. Ünite: Cümlede Anlam',
    topicTitle: 'Anlam İlişkileri, Öznel/Nesnel, Örtülü Anlam ve Kavramlar',
    summary:
      'Cümleler arasındaki neden-sonuç, amaç-sonuç ve koşul ilişkileri; anlatımın nesnelliği veya öznelliği; içerik ve üslup ayrımı ile sitem, hayıflanma, pişmanlık, azımsama, küçümseme, varsayım ve örtülü anlam kavramları incelenir.',
    goldenKey:
      'Neden-sonuçta her iki yargı da gerçekleşmiştir ("Yağmur yağdığı için ıslık çalmadık"). Amaç-sonuçta ise eylemin gerekçesi henüz gerçekleşmemiş bir hedeftir ("Başarılı olmak için çok çalışıyor" — "-mek için" / "-mek üzere").',
    keywords: ['neden-sonuç', 'amaç-sonuç', 'koşul', 'öznel nesnel', 'örtülü anlam', 'hayıflanma', 'pişmanlık', 'üslup'],
    concepts: [
      {
        title: 'Neden-Sonuç, Amaç-Sonuç ve Koşul-Şart',
        detail:
          'Neden-sonuç "niçin/neden?" sorusuna, amaç-sonuç "hangi amaçla?" sorusuna, koşul-şart ise "-se/-sa, -dıkça, şartıyla" ekleriyle bir durumun gerçekleşme şartına yanıt verir.',
      },
      {
        title: 'İçerik vs Üslup & Öznel vs Nesnel',
        detail:
          'İçerik "Yazar ne anlatıyor?" sorusuna, Üslup "Yazar nasıl anlatıyor?" (dili akıcı, kısa cümleler kurmuş vb.) sorusuna cevap verir. Kanıtlanabilir yargılar nesnel, kişisel görüşler özneldir.',
      },
      {
        title: 'İnce Anlam Kavramları',
        detail:
          'Pişmanlık: yaptığı hataya üzülmek ("Keşke o sözü söylemeseydim"); Hayıflanma: yapmadığı/kaçırdığı bir fırsata üzülmek ("Keşke gençken daha çok okusaydım"). Sitem: kırgınlığı kişinin yüzüne söylemek; Yakınma: başkasına şikâyet etmek. Azımsama: miktarı az bulmak; Küçümseme: değer vermemek. Kanıksama: alışmak; Yadsıma: inkâr etmek. Örtülü anlam: doğrudan söylenmeyip cümleden dolaylı çıkarılan anlamdır ("Artık ben de erken kalkıyorum" → Eskiden geç kalkıyordum).',
      },
    ],
    rules: [
      {
        title: 'Pişmanlık vs Hayıflanma',
        expression: 'Yapılan Hata ↔ Kaçırılan Fırsat',
        description: 'Yaptığın bir şeyden üzülüyorsan pişmanlık, yapamadığın şeyden üzülüyorsan hayıflanmadır.',
      },
      {
        title: 'Azımsama vs Küçümseme',
        expression: 'Miktar ↔ Değer/Nitelik',
        description: '"Bu kadar maaşla geçinilmez" (azımsama); "Sen mi bu yarışı kazanacaksın?" (küçümseme).',
      },
      {
        title: 'Örtülü Anlam İpuçları',
        expression: 'da/de · artık · yine · eskisi gibi',
        description: '"Ahmet de sınava girdi" cümlesinin örtülü anlamı: Başkaları da sınava girmiştir.',
      },
      {
        title: 'Doğrudan vs Dolaylı Anlatım',
        expression: '"... dedi." vs "... söyledi."',
        description: 'Başkasının sözü hiç değiştirilmeden aktarılırsa doğrudan, değiştirilerek aktarılırsa dolaylıdır.',
      },
    ],
    workedExample: {
      question: '"Yazar, son romanında çocukluk anılarını sade ve akıcı bir dille kaleme almış." cümlesi içerik ve üslup açısından nasıl değerlendirilir?',
      steps: [
        '"Çocukluk anılarını" kısmı eserin konusunu (içerik) belirtir.',
        '"Sade ve akıcı bir dille" kısmı anlatım biçimini (üslup) belirtir.',
      ],
      answer: 'Hem içerik hem üslup özelliği taşır.',
    },
    diagramType: 'turkce-meaning',
    diagramCaption: 'Neden-Sonuç / Amaç-Sonuç / Koşul ayrımı ve ince duygu kavramları',
    questions: [
      {
        id: 'tur-2-q1',
        question:
          'Aşağıdaki cümlelerin hangisinde "amaç-sonuç" ilişkisi vardır?',
        options: [
          'Hava çok soğuk olduğu için montunu giydi.',
          'Yeni bir dil öğrenmek üzere kursa yazıldı.',
          'Düzenli uyursan gün içinde dinç olursun.',
          'Biletler tükendiğinden konsere giremedik.',
        ],
        correctIndex: 1,
        explanation:
          '"Yeni bir dil öğrenmek üzere" ifadesi henüz gerçekleşmemiş bir amacı bildirdiği için amaç-sonuçtur.',
      },
      {
        id: 'tur-2-q2',
        question:
          '"Doğum günümü hatırlayıp bir mesaj bile atmadın." cümlesine hâkim olan duygu aşağıdakilerden hangisidir?',
        options: ['Yakınma', 'Sitem', 'Varsayım', 'Kanıksama'],
        correctIndex: 1,
        explanation:
          'Bir kişiye duyulan kırgınlığın doğrudan o kişinin kendisine söylenmesine sitem denir.',
      },
      {
        id: 'tur-2-q3',
        question:
          '"Kardeşim bu yıl da okul takımına seçilmeyi başardı." cümlesindeki örtülü anlam aşağıdakilerden hangisidir?',
        options: [
          'Okul takımı turnuvayı kazanmıştır.',
          'Kardeşi önceki yıllarda da okul takımına seçilmiştir.',
          'Kardeşi sadece basketbol oynamaktadır.',
          'Okul takımında yeni öğrenciler yoktur.',
        ],
        correctIndex: 1,
        explanation:
          '"Bu yıl da" ifadesi daha önceki yıllarda da aynı başarının yaşandığını dolaylı olarak anlatır.',
      },
      {
        id: 'tur-2-q4',
        question:
          'Aşağıdakilerden hangisi yalnızca ÜSLUP bildiren bir cümledir?',
        options: [
          'Şair bu kitabında memleket özlemini işlemiş.',
          'Eser, devrik cümleler ve benzetmelerle zenginleştirilmiş.',
          'Roman, 19. yüzyıl Anadolu köy yaşamını anlatıyor.',
          'Hikâyede iki kardeşin mücadelesi ele alınıyor.',
        ],
        correctIndex: 1,
        explanation:
          'Devrik cümle ve benzetme kullanımı yazarın anlatım tarzını (üslubunu) ifade eder; diğerleri konudur (içerik).',
      },
    ],
  },
  {
    id: 'tur-3',
    subjectId: 'turkce',
    unitNumber: 3,
    unitTitle: '3. Ünite: Parçada Anlam',
    topicTitle: 'Ana Düşünce, Paragraf Yapısı, Anlatım Teknikleri ve Hikâye Unsurları',
    summary:
      'Paragraf bir tek ana düşünce etrafında örülür. Konu "ne anlatılıyor?", ana düşünce "hangi mesaj veriliyor?" sorusuna yanıt verir. Anlatım biçimleri, düşünceyi geliştirme yolları, paragrafı ikiye bölme, akışı bozan cümle ve bakış açıları bu ünitede yer alır.',
    goldenKey:
      'Yardımcı düşünce ("değinilmemiştir / ulaşılamaz") sorularında önce seçeneklerdeki anahtar kelimeleri oku, ardından metinde eleme yaparak tek seferde doğru cevaba ulaş!',
    keywords: ['ana düşünce', 'konu', 'akışı bozan cümle', 'anlatım biçimleri', 'düşünceyi geliştirme', 'bakış açısı'],
    concepts: [
      {
        title: 'Konu, Başlık, Ana Düşünce ve Yapı',
        detail:
          'Giriş cümlesi bağlaçla ("ama, fakat, bu yüzden") başlamaz. İkinci bir konuya geçilen yerden paragraf ikiye bölünür. Paragrafın bütününden kopuk duran cümle akışı bozar.',
      },
      {
        title: 'Anlatım Biçimleri ve Düşünceyi Geliştirme Yolları',
        detail:
          'Anlatım Biçimleri: Öyküleme (olay akışı), Betimleme (zihinde resim çizme), Açıklama (bilgi verme), Tartışma (karşıt fikri çürütüp kendi fikrini savunma). Düşünceyi Geliştirme Yolları: Tanımlama ("... nedir?" cevabı), Karşılaştırma, Örneklendirme, Tanık Gösterme (uzman sözü/alıntı), Sayısal Verilerden Yararlanma ve Benzetme.',
      },
      {
        title: 'Hikâye Unsurları ve Anlatıcı Bakış Açıları',
        detail:
          'Unsurlar: Olay, Kişiler, Yer, Zaman. Bakış Açıları: Kahraman (1. tekil/çoğul anlatım, "ben/biz"), Gözlemci (3. tekil, yalnızca dıştan görülenler), İlahi/Hâkim (3. tekil, kahramanların içinden geçenleri ve geleceği bilen anlatıcı).',
      },
    ],
    rules: [
      {
        title: 'Tanık Gösterme vs Örneklendirme',
        expression: 'İsim + Söz (Alıntı) = Tanık Gösterme',
        description: 'Sadece yazar adı anılırsa örneklendirme; o yazarın cümlesine de yer verilirse tanık gösterme olur.',
      },
      {
        title: 'Öyküleme vs Betimleme',
        expression: 'Hareket/Zaman ↔ Durağan Tasvir',
        description: 'Olay ve hareket ön plandaysa öyküleme; sıfatlarla görüntü çiziliyorsa betimlemedir.',
      },
      {
        title: 'İlahi Bakış Açısı İpucu',
        expression: 'Zihin Okuma ("... diye düşündü, içi burkuldu")',
        description: 'Anlatıcı karakterin kalbinden ve zihninden geçenleri biliyorsa ilahi (tanrısal) bakış açısıdır.',
      },
    ],
    workedExample: {
      question:
        '"(1) Kitap okumak kelime dağarcığını genişletir. (2) Düzenli okuyan bireyler düşüncelerini daha etkili ifade eder. (3) Türkiye’de geçen yıl basılan dergi sayısı bir önceki yıla göre arttı. (4) Ayrıca okuma alışkanlığı empati kurma becerisini de güçlendirir." Numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
      steps: [
        '1, 2 ve 4. cümleler kitap okumanın bireye kazandırdığı bilişsel ve iletişim faydalarını anlatmaktadır.',
        '3. cümle ise dergi basım istatistiğine geçerek paragrafın anlam akışını bozmaktadır.',
      ],
      answer: '3. cümle',
    },
    diagramType: 'turkce-meaning',
    diagramCaption: 'Paragrafın yapısı, 4 anlatım tekniği ve 3 anlatıcı bakış açısı',
    questions: [
      {
        id: 'tur-3-q1',
        question:
          '"İyi bir eleştiri, yalnızca eksikleri sıralamak değildir; eserin güçlü yönlerini de görünür kılmalıdır. Nitekim Nurullah Ataç: ‘Eleştirmen, okura yol gösteren bir fenerdir.’ der." Bu parçada hangi düşünceyi geliştirme yolu ağır basmaktadır?',
        options: [
          'Sayısal verilerden yararlanma',
          'Tanık gösterme',
          'Karşılaştırma',
          'Kişileştirme',
        ],
        correctIndex: 1,
        explanation:
          'Yazar görüşünü desteklemek için Nurullah Ataç’ın sözünü doğrudan alıntılayarak tanık gösterme yapmıştır.',
      },
      {
        id: 'tur-3-q2',
        question:
          '"Sabahın serinliğinde taş avluya çıktı. İçinde tarifi zor bir huzur ve yarım kalmış bir bekleyiş vardı. Yıllar sonra döneceğini biliyor, bu düşünceden güç alıyordu." Bu metindeki bakış açısı nedir?',
        options: [
          'Kahraman bakış açısı',
          'Gözlemci bakış açısı',
          'İlahi (Hâkim) bakış açısı',
          'Belgesel bakış açısı',
        ],
        correctIndex: 2,
        explanation:
          '3. tekil anlatımla birlikte karakterin iç dünyasındaki huzur ve düşünceleri aktardığı için ilahi bakış açısıdır.',
      },
      {
        id: 'tur-3-q3',
        question:
          'Paragrafın giriş cümlesi aşağıdakilerden hangisi OLAMAZ?',
        options: [
          'İletişim, insanlığın varoluşundan bu yana gelişim göstermiştir.',
          'Ancak bu teknolojik dönüşümün bazı yan etkileri de ortaya çıkmıştır.',
          'Sağlıklı beslenme bağışıklık sisteminin en büyük destekçisidir.',
          'Doğa yürüyüşleri zihinsel yorgunluğu azaltmanın etkili bir yoludur.',
        ],
        correctIndex: 1,
        explanation:
          '"Ancak" bağlacı ve "bu teknolojik dönüşüm" göndermesi kendisinden önce bir cümle olduğunu gösterdiği için giriş cümlesi olamaz.',
      },
      {
        id: 'tur-3-q4',
        question:
          'Bir metinde "Deney, bir hipotezi doğrulamak veya çürütmek amacıyla kontrollü şartlarda yapılan gözlemdir." cümlesiyle hangi yöntem kullanılmıştır?',
        options: ['Tanımlama', 'Öyküleme', 'Benzetme', 'Abartma'],
        correctIndex: 0,
        explanation: '"Deney nedir?" sorusuna net bir karşılık verdiği için tanımlama yapılmıştır.',
      },
    ],
  },
  {
    id: 'tur-4',
    subjectId: 'turkce',
    unitNumber: 4,
    unitTitle: '4. Ünite: Tablo, Grafik ve Görsel Yorumlama',
    topicTitle: 'İnfografik, Grafik, Kroki ve Görsel Okuma',
    summary:
      'Görsel yorumlama sorularında tablo, sütun/çizgi/pasta grafik, kroki, afiş ve infografiklerde verilen veriler dikkatle okunur; görselde doğrudan bulunmayan yorum veya varsayımlar elenir.',
    goldenKey:
      'Grafik ve infografik sorularında "kesinlikle çıkarılabilir" yargıları bulurken kendi genel kültürünü değil, yalnızca grafikte/görselde sunulan sayıları ve ilişkileri esas al!',
    keywords: ['tablo okuma', 'infografik', 'kroki', 'afiş', 'görsel yorumlama', 'grafik'],
    concepts: [
      {
        title: 'Tablo ve Grafik Okuma',
        detail:
          'Eksen adları, birimler (bin, %, kişi) ve dipnotlar mutlaka kontrol edilmelidir. Artış miktarı ile artış oranı kavramları birbirine karıştırılmamalıdır.',
      },
      {
        title: 'Kroki, Harita ve İnfografikler',
        detail:
          'Krokilerde yön oku (Kuzey-Güney-Doğu-Batı) ve başlangıç noktası takip edilmelidir. İnfografiklerde simgeler ile başlıklar eşleştirilerek alt maddeler değerlendirilir.',
      },
    ],
    rules: [
      {
        title: 'Kesinlik İlkesi',
        expression: 'Veri Yoksa Yorum Yok',
        description: 'Grafikte 2024 verisi varsa 2025 hakkında kesin tahmin yapılamaz.',
      },
      {
        title: 'Birim Kontrolü',
        expression: 'Adet vs Yüzde (%)',
        description: 'Yüzde oranı yüksek olan grubun kişi sayısı toplam azsa daha düşük olabilir.',
      },
    ],
    workedExample: {
      question:
        'Bir kütüphane grafiğinde 2022 yılında 400, 2023 yılında 500, 2024 yılında 650 kitap ödünç verildiği görülüyor. Bu verilere göre "Kitap okuma oranı her yıl bir önceki yıla göre aynı miktarda artmıştır." yargısı doğru mudur?',
      steps: [
        '2022 → 2023 artışı: 500 − 400 = 100 kitap.',
        '2023 → 2024 artışı: 650 − 500 = 150 kitap.',
        'Artış miktarları eşit olmadığı için (100 ≠ 150) yargı yanlıştır.',
      ],
      answer: 'Yanlıştır; artış miktarı son yıl daha fazladır.',
    },
    diagramType: 'turkce-visual',
    diagramCaption: 'Sütun grafik, pasta dağılım ve kroki yön pusulası okuma rehberi',
    questions: [
      {
        id: 'tur-4-q1',
        question:
          'Bir afişte "Geri dönüştürülen her 1 ton kâğıt, 17 yetişkin ağacın kesilmesini önler." bilgisi yer almaktadır. Bu afişin temel amacı nedir?',
        options: [
          'Mobilya satışlarını artırmak',
          'Kâğıt geri dönüşümünün ormanları korumadaki önemine dikkat çekmek',
          'Ağaç dikim maliyetlerini hesaplamak',
          'Kâğıt kullanımını tamamen yasaklamak',
        ],
        correctIndex: 1,
        explanation:
          'Geri dönüşüm ile kurtarılan ağaç sayısını vurgulayarak çevre bilinci oluşturmak amaçlanmıştır.',
      },
      {
        id: 'tur-4-q2',
        question:
          'Krokide Belediye binası Meydan’ın kuzeyinde, Kütüphane ise Meydan’ın doğusundadır. Kütüphaneden çıkan biri Belediye binasına en kısa yoldan hangi yöne doğru yürümelidir?',
        options: ['Güneydoğu', 'Kuzeybatı', 'Güneybatı', 'Kuzeydoğu'],
        correctIndex: 1,
        explanation:
          'Doğudaki Kütüphaneden kuzeydeki Belediye binasına gitmek için kuzeye ve batıya, yani Kuzeybatı yönüne yürünür.',
      },
      {
        id: 'tur-4-q3',
        question:
          'Bir infografikte bir ülkenin 2020–2024 arası elektrikli araç satış sayıları verilmiştir. Bu infografikten aşağıdakilerden hangisine KESİNLİKLE ulaşılamaz?',
        options: [
          'En fazla satışın hangi yılda yapıldığına',
          '2020 ile 2024 satışları arasındaki farka',
          '2026 yılında kaç araç satılacağına',
          'Satışların yıllara göre artış eğilimine',
        ],
        correctIndex: 2,
        explanation: 'Grafikte bulunmayan gelecek bir yıla (2026) ait kesin satış sayısına ulaşılamaz.',
      },
      {
        id: 'tur-4-q4',
        question:
          'Yüzde grafiğinde A okulunun %60’ı, B okulunun %40’ı spor kulübüne üyedir. Bu veriden yola çıkarak "A okulunda kulübe üye öğrenci sayısı B okulundan fazladır." diyebilir miyiz?',
        options: [
          'Evet, %60 her zaman %40’tan büyüktür.',
          'Hayır, okulların toplam öğrenci sayıları bilinmeden sayısal kıyas yapılamaz.',
          'Evet, iki okul eşit büyüklüktedir.',
          'Hayır, A okulunda spor kulübü yoktur.',
        ],
        correctIndex: 1,
        explanation:
          'Toplam mevcutlar verilmediği için yüzde oranlarından kesin kişi sayısı karşılaştırması yapılamaz.',
      },
    ],
  },
  {
    id: 'tur-5',
    subjectId: 'turkce',
    unitNumber: 5,
    unitTitle: '5. Ünite: Fiilimsi (Eylemsi)',
    topicTitle: 'İsim-Fiil, Sıfat-Fiil (Ortaç) ve Zarf-Fiil (Bağ-Fiil)',
    summary:
      'Fiil kök veya gövdelerine belirli ekler getirilerek cümlede isim, sıfat veya zarf görevinde kullanılan sözcüklere fiilimsi denir. Fiilimsiler kip ve şahıs eki almaz ancak fiil gibi "-me/-ma" olumsuzluk ekini alabilir.',
    goldenKey:
      'Çekimli fiil ile fiilimsiyi karıştırma! Cümlenin yüklemindeki "-mez, -ar, -ecek, -miş" kip ekleridir; isimden önce gelip niteleme yapanlar ise sıfat-fiildir ("Gelecek yıl" → sıfat-fiil, "Yarın gelecek." → çekimli fiil).',
    keywords: ['fiilimsi', 'isim-fiil', 'sıfat-fiil', 'zarf-fiil', 'kalıcı ad', 'adlaşmış sıfat-fiil'],
    concepts: [
      {
        title: 'İsim-Fiil (Mastar): -ma, -ış, -mak',
        detail:
          'Fiilleri cümlede ad görevine geçirir ("Şiir okumak zihnimi dinlendirir"). Bazı sözcükler zamanla eylem anlamını yitirip kalıcı ad olur (dolma, sarma, dondurma, çakmak, ekmek) ve olumsuzluk eki almaz.',
      },
      {
        title: 'Sıfat-Fiil (Ortaç): -an, -ası, -mez, -ar, -dik, -ecek, -miş',
        detail:
          'Fiilleri sıfat görevinde kullanır ("Koşan çocuklar", "Tanıdık yüzler"). Önündeki isim düşerse Adlaşmış Sıfat-Fiil olur ("Gelenler kapıda beklesin" = Gelen kişiler).',
      },
      {
        title: 'Zarf-Fiil (Bağ-Fiil / Ulaç)',
        detail:
          '-ken, -alı, -asiye, -ince, -ip, -arak, -dıkça, -meden, -meksizin, -r...-maz, -dığında, -a...-a ekleriyle cümleye zaman veya durum anlamı katar ("Gülerek içeri girdi", "Ders bitince çıktık").',
      },
    ],
    rules: [
      {
        title: 'İsim-Fiil Ekleri',
        expression: '-ma / -ış / -mak (mayışmak)',
        description: 'Olumsuz hâli yapılabiliyorsa fiilimsidir; nesne adı olduysa kalıcı isimdir.',
      },
      {
        title: 'Sıfat-Fiil Ekleri',
        expression: 'Anası mezar dikecekmiş',
        description: 'İsim düşerse adlaşmış sıfat-fiil olur ("Çalışan kazanır").',
      },
      {
        title: 'Zarf-Fiil İpuçları',
        expression: 'Ne zaman? / Nasıl? soruları',
        description: '"-ken" eki isimlere de gelebilir ("Çocukken"); yalnızca fiile geldiğinde zarf-fiildir ("Koşarken").',
      },
    ],
    workedExample: {
      question: '"Eve gelir gelmez elindeki çantayı bırakıp mutfağa koştu." cümlesindeki fiilimsileri türleriyle bulunuz.',
      steps: [
        '"gelir gelmez" (-r...-mez) → zaman bildiren Zarf-Fiildir.',
        '"bırakıp" (-ıp) → durum bildiren Zarf-Fiildir.',
        '"koştu" → çekimli fiildir (yüklem), fiilimsi değildir.',
      ],
      answer: '2 adet zarf-fiil ("gelir gelmez", "bırakıp") vardır.',
    },
    diagramType: 'turkce-syntax',
    diagramCaption: 'Üç fiilimsi türü, ek kodlamaları ve kalıcı isim ayrımı',
    questions: [
      {
        id: 'tur-5-q1',
        question:
          'Aşağıdaki cümlelerin hangisinde altı çizili veya -ma/-mak ekli sözcük kalıcı isim DEĞİLDİR (isim-fiildir)?',
        options: [
          'Masadaki dolma çok lezzetli görünüyor.',
          'Pikniğe giderken yanımıza çakmak aldık.',
          'Her sabah düzenli yürüyüş yapmayı severim.',
          'Balkondaki dondurma güneşte erimiş.',
        ],
        correctIndex: 2,
        explanation:
          '"yapmayı" sözcüğü eylem anlamını korur ve "yapmamayı" şeklinde olumsuz yapılabilir; diğerleri nesne/yiyecek adı olmuş kalıcı isimlerdir.',
      },
      {
        id: 'tur-5-q2',
        question:
          'Aşağıdaki cümlelerin hangisinde adlaşmış sıfat-fiil kullanılmıştır?',
        options: [
          'Kırılan camları dikkatlice topladık.',
          'Yarışmayı kazananlara ödülleri verildi.',
          'Ağlayan bebeği annesi kucağına aldı.',
          'Gelecek hafta sınav sonuçları açıklanacak.',
        ],
        correctIndex: 1,
        explanation:
          '"kazananlara" sözcüğü "kazanan kişilere" anlamında önündeki ismi düşürdüğü için adlaşmış sıfat-fiildir.',
      },
      {
        id: 'tur-5-q3',
        question:
          '"Okuldan çıkarken yağan yağmura aldırmadan eve koşarak gitti." cümlesinde sırasıyla hangi fiilimsiler vardır?',
        options: [
          'Zarf-fiil, Sıfat-fiil, Zarf-fiil, Zarf-fiil',
          'İsim-fiil, Sıfat-fiil, Zarf-fiil, Zarf-fiil',
          'Zarf-fiil, İsim-fiil, Sıfat-fiil, Zarf-fiil',
          'Sıfat-fiil, Zarf-fiil, İsim-fiil, Sıfat-fiil',
        ],
        correctIndex: 0,
        explanation:
          'çıkarken (zarf-fiil), yağan (sıfat-fiil), aldırmadan (zarf-fiil), koşarak (zarf-fiil).',
      },
      {
        id: 'tur-5-q4',
        question:
          'Aşağıdaki cümlelerin hangisinde "-ken" eki fiilimsi (zarf-fiil) oluşturmamıştır?',
        options: [
          'Yemek yerken konuşmamalıyız.',
          'Kitap okurken altını çizerim.',
          'Ben küçükken bu park çok sakindi.',
          'Merdivenden inerken ayağı kaydı.',
        ],
        correctIndex: 2,
        explanation:
          '"küçük" sözcüğü isim soylu olduğu için "küçükken" zarf-fiil sayılmaz; fiilimsiler mutlaka fiil kök/gövdelerinden türer.',
      },
    ],
  },
  {
    id: 'tur-6',
    subjectId: 'turkce',
    unitNumber: 6,
    unitTitle: '6. Ünite: Fiilde Çatı',
    topicTitle: 'Öznesine Göre (Etken/Edilgen) ve Nesnesine Göre (Geçişli/Geçişsiz)',
    summary:
      'Fiilde çatı yalnızca yüklemi FİİL olan cümlelerde aranır; isim cümlelerinde çatı özelliği aranmaz. Öznesine göre etken ve edilgen; nesnesine göre geçişli ve geçişsiz olarak incelenir.',
    goldenKey:
      'Nesne alıp almadığını bulmanın en hızlı yolu fiilin başına "Onu" sözcüğünü getirmektir! "Onu okudum" anlamlıysa GEÇİŞLİ, "Onu uyudum" anlamsızsa GEÇİŞSİZDİR.',
    keywords: ['fiilde çatı', 'etken', 'edilgen', 'geçişli', 'geçişsiz', 'sözde özne'],
    concepts: [
      {
        title: 'Öznesine Göre Çatı: Etken ve Edilgen',
        detail:
          'İşi yapan gerçek veya gizli özne belliyse ETKEN fiildir ("Çocuklar bahçeyi temizledi"). İşi yapan belli değilse, fiilde -l/-n çatı eki varsa ve özne yapılan işten etkilenen Sözde Özne ise EDİLGEN fiildir ("Bahçe temizlendi").',
      },
      {
        title: 'Nesnesine Göre Çatı: Geçişli ve Geçişsiz',
        detail:
          'Nesne alabilen ("Neyi, kimi, ne?" sorularına yanıt veren) fiiller GEÇİŞLİ ("Mektubu yazdı"), nesne alamayan fiiller ise GEÇİŞSİZDİR ("Kuşlar gökyüzünde uçtu"). Cümlede nesne yazılmamış olsa bile fiil "onu" kabul ediyorsa yine geçişlidir.',
      },
    ],
    rules: [
      {
        title: 'İsim Cümlesinde Çatı Aranmaz',
        expression: 'Yüklem İsimse → Çatı Yok',
        description: '"Hava bugün çok güzeldi." cümlesinde yüklem isim olduğu için çatı özelliği aranmaz.',
      },
      {
        title: 'Edilgenlik Formülü',
        expression: 'Fiil + (-l / -n) + Sözde Özne',
        description: 'Örnek: "Sınıf süslendi." (Kim süsledi belli değil; sınıf sözde öznedir).',
      },
      {
        title: 'Geçişlilik Testi',
        expression: '"Onu" + Fiil',
        description: 'Onu sevdi (Geçişli) · Onu güldü (Anlamsız → Geçişsiz).',
      },
    ],
    workedExample: {
      question: '"Okulun duvarları hafta sonu beyaza boyandı." cümlesinin yüklemi öznesine ve nesnesine göre hangi çatıdadır?',
      steps: [
        'Yüklem "boyandı" fiilidir; boyama işini kimin yaptığı belli değildir ve "-n" eki almıştır → Edilgen.',
        '"Onu boyandı" ifadesi anlamsız olduğu için nesne alamaz → Geçişsiz.',
      ],
      answer: 'Edilgen — Geçişsiz',
    },
    diagramType: 'turkce-syntax',
    diagramCaption: 'Fiilde çatı 2×2 matrisi: Etken/Edilgen ve Geçişli/Geçişsiz',
    questions: [
      {
        id: 'tur-6-q1',
        question: 'Aşağıdaki cümlelerin hangisinde çatı özelliği ARANMAZ?',
        options: [
          'Kardeşim ödevlerini vaktinde bitirdi.',
          'Sokaktaki tüm lambalar akşam yakıldı.',
          'Bu masanın üzerindeki kitaplar çok değerliymiş.',
          'Sabah erkenden sahile doğru yürüdük.',
        ],
        correctIndex: 2,
        explanation:
          '"değerliymiş" yüklemi isim soylu olduğu için isim cümlelerinde fiilde çatı aranmaz.',
      },
      {
        id: 'tur-6-q2',
        question:
          'Aşağıdaki cümlelerden hangisi öznesine göre EDİLGEN çatılıdır?',
        options: [
          'Öğrenciler sınıfı özenle düzenledi.',
          'Yeni kütüphane törenle hizmete açıldı.',
          'Yazar son kitabını gençlere adadı.',
          'Akşam yemeğinden sonra çay içtik.',
        ],
        correctIndex: 1,
        explanation:
          '"açıldı" fiilinde -l eki vardır, kimin açtığı belirsizdir ve "Yeni kütüphane" sözde öznedir.',
      },
      {
        id: 'tur-6-q3',
        question:
          'Aşağıdaki cümlelerin hangisinde yüklem GEÇİŞLİ olduğu hâlde cümlede nesne kullanılmamıştır?',
        options: [
          'Çocuklar parkta neşeyle oynuyordu.',
          'Misafirler salonda uzun süre oturdu.',
          'Dünden beri durmadan bekliyorum.',
          'Yağmur yağdığı için eve koştuk.',
        ],
        correctIndex: 2,
        explanation:
          '"Onu bekliyorum" anlamlı olduğu için "bekliyorum" geçişlidir; ancak cümlede kimi/neyi beklediği yazılmamıştır.',
      },
      {
        id: 'tur-6-q4',
        question:
          '"Masanın üzerindeki vazoyu yanlışlıkla kırdı." cümlesinin çatı özellikleri hangi seçenekte doğru verilmiştir?',
        options: [
          'Etken – Geçişli',
          'Etken – Geçişsiz',
          'Edilgen – Geçişli',
          'Edilgen – Geçişsiz',
        ],
        correctIndex: 0,
        explanation:
          'Gizli özne "O" bellidir (Etken); "neyi kırdı? → vazoyu" nesne aldığı için Geçişlidir.',
      },
    ],
  },
  {
    id: 'tur-7',
    subjectId: 'turkce',
    unitNumber: 7,
    unitTitle: '7. Ünite: Cümlenin Ögeleri',
    topicTitle: 'Temel Ögeler, Yardımcı Ögeler, Vurgu ve Ara Söz',
    summary:
      'Cümle önce Temel Ögeler (Yüklem ve Özne), ardından Yardımcı Ögeler (Belirtili/Belirtisiz Nesne, Dolaylı Tümleç, Zarf Tümleci) sırasıyla analiz edilir. Söz öbekleri (tamlamalar, deyimler, birleşik fiiller) ögeler bulunurken kesinlikle bölünmez.',
    goldenKey:
      'Ögeleri bulurken "YÖN" kuralını uygula: Önce Yüklem, sonra Özne, ardından Nesne ve Tümleçler bulunur. "Kim/Ne?" sorusunu Özne için sormadan asla Belirtisiz Nesne arama!',
    keywords: ['yüklem', 'özne', 'belirtili nesne', 'belirtisiz nesne', 'dolaylı tümleç', 'zarf tümleci', 'vurgu', 'ara söz'],
    concepts: [
      {
        title: 'Temel Ögeler: Yüklem ve Özne',
        detail:
          'Yüklem cümlenin yargısını taşır (tamlamalar ve deyimler bölünmez). Özne "Yükleme sorulan kim/ne?" sorusuyla bulunur (gerçek, gizli veya sözde özne olabilir).',
      },
      {
        title: 'Yardımcı Ögeler: Nesne, Dolaylı Tümleç, Zarf Tümleci',
        detail:
          'Belirtili Nesne (-i hâli): "Neyi, kimi?". Belirtisiz Nesne: özne bulunduktan sonra sorulan "Ne?". Dolaylı Tümleç (Yer Tamlayıcısı): "-e, -de, -den" eklerini alır ("Kime/nerede/neden/nereden"). Zarf Tümleci: "Nasıl, ne zaman, ne kadar, niçin, ne ile, kiminle?".',
      },
      {
        title: 'Vurgu ve Ara Söz',
        detail:
          'Fiil cümlelerinde vurgu yüklemden hemen önceki ögededir; isim cümlelerinde vurgu yüklemin kendisindedir. İki virgül veya iki kısa çizgi arasındaki ara söz bir ögenin açıklayıcısı veya cümle dışı unsur olabilir.',
      },
    ],
    rules: [
      {
        title: 'Söz Öbeklerini Bölme!',
        expression: 'Tamlama · Deyim · Birleşik Fiil',
        description: '"Mavi kapılı evin bahçesi" bir bütün olarak tek bir öge sayılır.',
      },
      {
        title: 'Dolaylı Tümleç Kuralı',
        expression: 'Soru da Cevap da (-e / -de / -den)',
        description: '"Akşam geldi" → -de eki yok, "Ne zaman?" cevabı olduğu için Zarf Tümlecidir!',
      },
      {
        title: 'Cümle Vurgusu',
        expression: 'Fiil Cümlesi → Yüklemden Önceki Öge',
        description: '"Sınavı DÜN kazandım." cümlesinde vurgulanan öge zarf tümlecidir.',
      },
    ],
    workedExample: {
      question: '"Sabahleyin bahçedeki çiçekleri özenle suladım." cümlesinin öge dizilişini bulunuz.',
      steps: [
        'Yüklem: suladım. Özne: (Ben — gizli özne, sıralamaya yazılmaz).',
        'Ne zaman suladım? → Sabahleyin (Zarf Tümleci).',
        'Neyi suladım? → bahçedeki çiçekleri (Belirtili Nesne).',
        'Nasıl suladım? → özenle (Zarf Tümleci).',
      ],
      answer: 'Zarf Tümleci – Belirtili Nesne – Zarf Tümleci – Yüklem',
    },
    diagramType: 'turkce-syntax',
    diagramCaption: 'Cümlenin ögeleri çözümleme sırası (YÖN) ve öge soruları',
    questions: [
      {
        id: 'tur-7-q1',
        question:
          '"Eski dostum, yıllar sonra geldiği bu şehirde bana güzel bir anı bıraktı." cümlesinde altı çizili olmayan "bana" sözcüğü hangi ögedir?',
        options: ['Özne', 'Belirtisiz Nesne', 'Yer Tamlayıcısı (Dolaylı Tümleç)', 'Zarf Tümleci'],
        correctIndex: 2,
        explanation: '"Kime bıraktı? → bana" (-e yönelme eki aldığı için Yer Tamlayıcısıdır).',
      },
      {
        id: 'tur-7-q2',
        question:
          'Aşağıdaki cümlelerin hangisinde altı çizili bölüm veya zaman sözcüğü Zarf Tümleci görevindedir?',
        options: [
          'Yaz, en sevdiğim mevsimdir.',
          'Akşam, şehrin ışıkları altında yürüdük.',
          'Gecenin sessizliği hepimizi dinlendirdi.',
          'Bu kitabı tatilde okudum.',
        ],
        correctIndex: 1,
        explanation:
          '"Akşam" sözcüğü ne zaman sorusuna yanıt verdiği için zarf tümlecidir (A’da özne, C’de tamlama içi, D’de "tatilde" dolaylı tümleç veya zaman zarfı tartışmalıysa da "Akşam" kesin zarftır).',
      },
      {
        id: 'tur-7-q3',
        question:
          '"İzmir’i, doğup büyüdüğüm o güzel şehri, asla unutamam." cümlesindeki ara söz hangi ögenin açıklayıcısıdır?',
        options: ['Özne', 'Belirtili Nesne', 'Yer Tamlayıcısı', 'Zarf Tümleci'],
        correctIndex: 1,
        explanation:
          '"Neyi unutamam? → İzmir’i" (Belirtili Nesne); ara söz de bu belirtili nesneyi açıklamaktadır.',
      },
      {
        id: 'tur-7-q4',
        question:
          '"Kardeşim bu ödülü SABIRLA çalışarak kazandı." cümlesinde vurgulanan öge aşağıdakilerden hangisidir?',
        options: ['Özne', 'Belirtili Nesne', 'Zarf Tümleci', 'Yüklem'],
        correctIndex: 2,
        explanation:
          'Yüklem fiil (kazandı) olduğundan hemen önündeki "sabırla çalışarak" zarf tümleci vurgulanmıştır.',
      },
    ],
  },
  {
    id: 'tur-8',
    subjectId: 'turkce',
    unitNumber: 8,
    unitTitle: '8. Ünite: Cümle Çeşitleri',
    topicTitle: 'Türüne, Anlamına, Yerine ve Yapısına Göre Cümleler',
    summary:
      'Cümleler dört açıdan sınıflandırılır: Yüklemin türüne göre (fiil/isim), yüklemin yerine göre (kurallı/devrik/eksiltili), anlamına göre (olumlu/olumsuz) ve yapısına göre (tek yüklemli/fiilimsi bulunan/birden çok yüklemli/bağlacı olan).',
    goldenKey:
      'Yapısına göre cümle incelerken yüklem sayısına ve içinde fiilimsi olup olmadığına bak! Tek yüklem + fiilimsi varsa "Fiilimsi Bulunan (Birleşik) Cümle", virgülle ayrılmış iki yüklem varsa "Sıralı Cümle" olur.',
    keywords: ['fiil cümlesi', 'isim cümlesi', 'kurallı', 'devrik', 'eksiltili', 'yapısına göre', 'sıralı', 'bağlı'],
    concepts: [
      {
        title: 'Türüne ve Yerine Göre Cümleler',
        detail:
          'Yüklemi çekimli fiilse Fiil Cümlesi, ek fiil almış isim/sıfat/fiilimsi ise İsim Cümlesidir ("Amacımız başarılı olmaktı" → İsim cümlesi!). Yüklem sondaysa Kurallı, ortada/baştaysa Devrik, yüklemi yoksa Eksiltili cümledir.',
      },
      {
        title: 'Anlamına Göre Cümleler',
        detail:
          'Biçimce olumlu-anlamca olumsuz ("Ne arıyor ne soruyor" → aramıyor) veya biçimce olumsuz-anlamca olumlu ("Seni sevmez olur muyum?" → severim) cümlelere dikkat edilmelidir.',
      },
      {
        title: 'Yapısına Göre Cümleler',
        detail:
          '1) Tek Yüklemli (Basit): tek yargı, fiilimsi yok. 2) Fiilimsi Bulunan (Birleşik): tek yüklem + en az bir fiilimsi. 3) Birden Çok Yüklemli (Sıralı): virgül veya noktalı virgülle ayrılan yüklemler. 4) Bağlacı Olan (Bağlı): "ve, ama, fakat, çünkü" gibi bağlaçlarla bağlanan yüklemler.',
      },
    ],
    rules: [
      {
        title: 'Yüklem Fiilimsi İse',
        expression: 'İsim Cümlesi Sayılır!',
        description: '"Tek isteğim okumaktı." cümlesinin yüklemi isim-fiil olduğu için isim cümlesidir.',
      },
      {
        title: 'Sıralı vs Bağlı Cümle',
        expression: 'Virgül/Noktalı Virgül ↔ Bağlaç',
        description: 'İki yüklemi virgül bağlıyorsa sıralı, "ama/ve" gibi bağlaç bağlıyorsa bağlı cümledir.',
      },
    ],
    workedExample: {
      question: '"Bahar gelince doğa uyandı ama hava hâlâ serindi." cümlesini türüne, yerine ve yapısına göre inceleyiniz.',
      steps: [
        'İki yüklem ("uyandı" ve "serindi") "ama" bağlacıyla bağlandığı için yapısına göre Bağlı (Bağlacı Olan) cümledir.',
        'İkinci yüklem sonda ve isim soylu olduğu için son yargı kurallı isim cümlesidir.',
      ],
      answer: 'Bağlacı Olan (Bağlı) Cümle',
    },
    diagramType: 'turkce-syntax',
    diagramCaption: 'Cümle çeşitleri 4 boyutlu sınıflandırma ağacı',
    questions: [
      {
        id: 'tur-8-q1',
        question:
          '"Yıllardır özlemini çektiği tek şey, sessiz bir sahil kasabasında yaşamaktı." cümlesinin yükleminin türü ve cümlenin yeri nedir?',
        options: [
          'Kurallı fiil cümlesi',
          'Kurallı isim cümlesi',
          'Devrik fiil cümlesi',
          'Devrik isim cümlesi',
        ],
        correctIndex: 1,
        explanation:
          'Yüklem "yaşamaktı" sondadır (kurallı) ve isim-fiil + ek fiilden oluştuğu için isim cümlesidir.',
      },
      {
        id: 'tur-8-q2',
        question:
          'Aşağıdaki cümlelerden hangisi yapısına göre "fiilimsi bulunan (girişik birleşik)" cümledir?',
        options: [
          'Sabah erkenden kalktım, kahvaltımı hazırladım.',
          'Güneş doğdu ve kuşlar ötmeye başladı.',
          'Sınavı kazanmak için gece gündüz çalıştı.',
          'Bugün okulun bahçesi oldukça kalabalıktı.',
        ],
        correctIndex: 2,
        explanation:
          '"kazanmak" isim-fiili ve tek yüklem ("çalıştı") içerdiği için fiilimsi bulunan cümledir.',
      },
      {
        id: 'tur-8-q3',
        question:
          '"Bu saatte dışarı çıkmanı hiç istemiyor değilim." cümlesi biçim ve anlamca nasıldır?',
        options: [
          'Biçimce olumlu – anlamca olumlu',
          'Biçimce olumsuz – anlamca olumlu',
          'Biçimce olumlu – anlamca olumsuz',
          'Biçimce olumsuz – anlamca olumsuz',
        ],
        correctIndex: 1,
        explanation:
          '"istemiyor değilim" iki olumsuzluk eki içerdiği için biçimce olumsuz, anlamca "istiyorum" (olumlu) bildirir.',
      },
      {
        id: 'tur-8-q4',
        question:
          '"Gelir gelmez kapıyı açtı, çantasını köşeye bıraktı." cümlesi yapısına göre nedir?',
        options: [
          'Tek yüklemli cümle',
          'Birden çok yüklemli (sıralı) cümle',
          'Bağlacı olan cümle',
          'Eksiltili cümle',
        ],
        correctIndex: 1,
        explanation: '"açtı" ve "bıraktı" yüklemleri virgülle sıralandığı için sıralı cümledir.',
      },
    ],
  },
  {
    id: 'tur-9',
    subjectId: 'turkce',
    unitNumber: 9,
    unitTitle: '9. Ünite: Yazım Kuralları',
    topicTitle: 'Büyük Harfler, de/ki/mi Yazımı, Sayılar, Kısaltmalar ve Birleşik Sözcükler',
    summary:
      'TDK Yazım Kılavuzu esas alınarak büyük harflerin kullanımı, bağlaç/ek olan "de" ve "ki", soru eki "mi", sayıların ve tarihlerin yazımı, kısaltmalara gelen ekler ile bitişik-ayrı yazılan birleşik sözcükler ele alınır.',
    goldenKey:
      'Cümleden "de/da" çıkarıldığında anlam bozulmuyorsa BAĞLAÇTIR (ayrı yazılır); bozuluyorsa EKTİR (bitişik yazılır). "Ki" içinse kelimenin sonuna "-ler/-lar" ekle: anlamlıysa BİTİŞİK ("seninki-ler"), anlamsızsa AYRI ("duydum ki-ler" ❌) yazılır!',
    keywords: ['yazım kuralları', 'büyük harf', 'de ve ki', 'sayıların yazımı', 'kısaltmalar', 'birleşik sözcükler'],
    concepts: [
      {
        title: 'Büyük Harflerin Kullanıldığı Yerler',
        detail:
          'Belirli bir tarih bildiren ay ve gün adları büyük ("29 Ekim Salı"), belirsiz olanlar küçük ("ekim ayında") yazılır. Dünya, Güneş, Ay gök bilimi terimi olarak kullanıldığında büyük; sıradan anlamda küçük yazılır. Kurum/kuruluş adlarına gelen ekler kesmeyle ayrılmaz ("Türk Dil Kurumuna").',
      },
      {
        title: 'Kısaltmalar ve Sayıların Yazımı',
        detail:
          'Büyük harfli kısaltmalara gelen ekler son harfin okunuşuna göre ("TDK’ye", "THY’nin" — asla "TDK’ya" değil!); küçük harfli ölçü kısaltmalarına gelen ekler ise kelimenin okunuşuna göre ("kg’dan", "cm’yi") yazılır. Üleştirme sayıları rakamla değil yazıyla yazılır ("ikişer", "2’şer" ❌).',
      },
      {
        title: 'Birleşik Sözcükler ve Yazımı Karıştırılanlar',
        detail:
          'Ses düşmesi veya türemesi varsa bitişik (hissetmek, kaybolmak, affetmek), yoksa ayrı (terk etmek, fark etmek) yazılır. "Her şey" ve "birçok, birkaç, hiçbir" yazımlarına dikkat edilmelidir.',
      },
    ],
    rules: [
      {
        title: 'Bitişik Yazılan Kalıplaşmış "ki"ler',
        expression: 'SİMBOHÇAM (Sanki, İllaki, Mademki, Belki, Oysaki, Halbuki, Çünkü, Meğerki)',
        description: 'Bu sekiz sözcükteki "ki" daima bitişik yazılır.',
      },
      {
        title: 'Kurum Adı Kesme İstisnası',
        expression: 'TBMM’ye · Millî Eğitim Bakanlığına',
        description: 'Kurum, kuruluş ve kurul adlarına gelen çekim ekleri kesme işaretiyle ayrılmaz.',
      },
      {
        title: 'Çok Karıştırılan Doğrular',
        expression: 'yalnız · yanlış · herkes · tıraş · şoför · egzoz · şey (daima ayrı)',
        description: '"Pek çok, bir şey, her şey, hiçbir, birçok, biraz" yazımları LGS’de sık sorulur.',
      },
    ],
    workedExample: {
      question: '"2023 yılının haziran ayında TDK’ya yeni bir sözlük önerisi sundu." cümlesindeki yazım yanlışlarını bulunuz.',
      steps: [
        '"haziran" kelimesi önünde belirli bir gün sayısı olmadığı için küçük yazılmıştır — bu doğrudur.',
        'Ancak TDK kısaltmasının son harfi "ke" diye okunduğu için "TDK’ya" değil "TDK’ye" yazılmalıdır.',
      ],
      answer: "TDK'ya → TDK'ye şeklinde düzeltilmelidir.",
    },
    diagramType: 'turkce-syntax',
    diagramCaption: 'de/ki/mi yazım testi ve büyük harf – kısaltma kuralları',
    questions: [
      {
        id: 'tur-9-q1',
        question: 'Aşağıdaki cümlelerin hangisinde yazım yanlışı VARDIR?',
        options: [
          'Yarışmaya 15 Mayıs Pazartesi günü katılacağız.',
          'Öğrenciler ikişerli sıralar hâlinde bahçeye çıktı.',
          'Bu yılki bilim şenliği TÜBİTAK’ın desteğiyle yapılıyor.',
          'Senin de bu konuda haklı olduğunu biliyordumki zaten.',
        ],
        correctIndex: 3,
        explanation:
          '"biliyordum ki" ifadesindeki bağlaç olan "ki" her zaman ayrı yazılmalıdır; bitişik yazılması ("biliyordumki") yazım yanlışıdır.',
      },
      {
        id: 'tur-9-q2',
        question: 'Aşağıdaki cümlelerin hangisinde "ki"nin yazımıyla ilgili bir yanlışlık yapılmıştır?',
        options: [
          'Duydum ki sınavdan çok yüksek puan almışsın.',
          'Evdeki hesap çarşıya uymaz derler.',
          'Oysaki tüm hazırlıkları zamanında tamamlamıştık.',
          'Bahçede ki çiçekler sabah sulanınca canlandı.',
        ],
        correctIndex: 3,
        explanation:
          '"Bahçedeki çiçekler" sıfat yapan "-ki" ekidir; isme bitişik yazılmalıdır ("Bahçedeki").',
      },
      {
        id: 'tur-9-q3',
        question: 'Aşağıdaki cümlelerin hangisinde sayıların yazımıyla ilgili bir hata vardır?',
        options: [
          'Sınıfımızdaki her öğrenciye 3’er kitap dağıtıldı.',
          'Toplantı saat 14.30’da başlayacak.',
          'Yüz yirmi beş sayfalık romanı iki günde bitirdi.',
          '21’inci yüzyılda iletişim hızı çok arttı.',
        ],
        correctIndex: 0,
        explanation:
          'Üleştirme sayıları rakamla değil mutlaka yazıyla yazılmalıdır: "3’er" değil "üçer".',
      },
      {
        id: 'tur-9-q4',
        question: 'Aşağıdaki birleşik sözcüklerden hangisinin yazımı YANLIŞTIR?',
        options: ['Hissetmek', 'Fark etmek', 'Kaybolmak', 'Terketmek'],
        correctIndex: 3,
        explanation:
          '"Terk etmek" sözcüğünde herhangi bir ses düşmesi veya türemesi olmadığı için ayrı yazılmalıdır.',
      },
    ],
  },
  {
    id: 'tur-10',
    subjectId: 'turkce',
    unitNumber: 10,
    unitTitle: '10. Ünite: Noktalama İşaretleri',
    topicTitle: 'Nokta, Virgül, Noktalı Virgül, İki Nokta, Tırnak ve Kesme',
    summary:
      'Duygu ve düşünceleri daha açık ifade etmek, okumayı ve anlamayı kolaylaştırmak için noktalama işaretleri kullanılır. LGS’de özellikle virgül ile noktalı virgül ayrımı, iki nokta sonrası büyük/küçük harf kuralı ve kesme işareti sıkça sorulur.',
    goldenKey:
      'İki noktadan (:) sonra cümle gelirse BÜYÜK harfle, yalnızca örnekler sıralanırsa KÜÇÜK harfle başlanır! Noktalı virgül (;) ise içinde virgül bulunan sıralı cümleleri veya tür-takım gruplarını ayırmak için kullanılır.',
    keywords: ['nokta', 'virgül', 'noktalı virgül', 'iki nokta', 'üç nokta', 'kesme işareti', 'tırnak'],
    concepts: [
      {
        title: 'Virgül (,) ve Noktalı Virgül (;)',
        detail:
          'Virgül eş görevli sözcükleri, sıralı cümleleri, ara sözleri ayırır ve özneyi belirtir; ancak zarf-fiil ekinden ve bağlaçlardan sonra virgül konmaz. Noktalı virgül, virgülle ayrılmış türleri/takımları ayırır ("Pazardan elma, armut; ıspanak, pırasa aldım") veya ögeleri arasında virgül bulunan sıralı cümleleri bağlar.',
      },
      {
        title: 'İki Nokta (:) ve Üç Nokta (...)',
        detail:
          'Kendisiyle ilgili açıklama veya örnek verilecek cümlenin sonuna iki nokta konur. Tamamlanmamış eksiltili cümlelerin ve benzerlerinin devam ettiğini göstermek için üç nokta kullanılır.',
      },
      {
        title: 'Kesme İşareti (’) ve Özel Durumlar',
        detail:
          'Özel adlara gelen iyelik, durum ve bildirme eklerini ayırır; ancak "-ler/-lar" çoğul eki ve yapım ekleri ("Türkçe, Ankaralı") kesmeyle ayrılmaz! Yapım ekinden sonra gelen çekim ekleri de ayrılmaz ("Türkçenin", "Atatürkçülüğe").',
      },
    ],
    rules: [
      {
        title: 'Kesme İşareti Yasağı',
        expression: 'Yapım Eki & Çoğul Eki Ayrılmaz',
        description: 'Doğru: "Türklerin", "İzmirliyi", "TBMM’ye", "Türk Dil Kurumuna".',
      },
      {
        title: 'Saat & Tarih Yazımı',
        expression: '14.30 (İki nokta değil NOKTA!)',
        description: 'Saat ve dakika arasına dijital saatlerdeki gibi iki nokta değil, tek nokta konur.',
      },
      {
        title: 'Virgül Konulmayan Yerler',
        expression: 'Zarf-fiil · Şart eki (-sa) · Bağlaçlar',
        description: 'Tek zarf-fiilden sonra virgül konmaz ("Koşarak geldi"); ancak arka arkaya sıralanan zarf-fiillerde konur.',
      },
    ],
    workedExample: {
      question: '"Marketten domates, biber, salatalık ( ) elma, muz, çilek aldık." cümlesinde ayraç içine hangi noktalama işareti gelmelidir?',
      steps: [
        'İlk grupta sebzeler, ikinci grupta meyveler virgülle sıralanmıştır.',
        'Farklı tür ve takımları birbirinden ayırmak için noktalı virgül (;) kullanılır.',
      ],
      answer: 'Noktalı virgül (;)',
    },
    diagramType: 'turkce-syntax',
    diagramCaption: 'Virgül – Noktalı Virgül – İki Nokta kullanım matrisi',
    questions: [
      {
        id: 'tur-10-q1',
        question:
          'Aşağıdaki cümlelerin hangisinde kesme işaretinin (’) kullanımıyla ilgili bir YANLIŞLIK vardır?',
        options: [
          'Kurtuluş Savaşı’nın kazanılmasında halkın azmi büyüktür.',
          'Ankara’dan gelen misafirleri garın önünde karşıladık.',
          'Türkçe’nin zengin söz varlığını korumalıyız.',
          '2025’te yeni bir bilim merkezine taşınacağız.',
        ],
        correctIndex: 2,
        explanation:
          '"Türkçe" sözcüğü yapım eki (-çe) aldığı için bundan sonra gelen çekim eki (-nin) kesmeyle ayrılmaz: "Türkçenin".',
      },
      {
        id: 'tur-10-q2',
        question:
          'Aşağıdaki cümlelerin hangisinde iki nokta (:) DOĞRU kullanılmıştır?',
        options: [
          'Kırtasiyeden şunları aldım: Kalem, silgi ve defter.',
          'En sevdiğim meyveler: çilek, kiraz ve eriktir.',
          'Sabah erkenden uyandım: ve kahvaltı hazırladım.',
          'Başarının sırrı şudur: düzenli tekrar ve azim.',
        ],
        correctIndex: 3,
        explanation:
          'D’de örnekler sıralandığı için küçük harfle başlamıştır ve doğrudur; A’da örnek olduğu hâlde büyük harf ("Kalem") yanlıştır, B ve C’de iki nokta gereksizdir.',
      },
      {
        id: 'tur-10-q3',
        question:
          '"At ölür, meydan kalır ( ) yiğit ölür, şan kalır." atasözünde parantezle belirtilen yere hangi noktalama işareti konmalıdır?',
        options: ['Virgül (,)', 'Noktalı virgül (;)', 'İki nokta (:)', 'Üç nokta (...)'],
        correctIndex: 1,
        explanation:
          'İçinde virgül bulunan iki sıralı cümleyi birbirinden ayırmak için noktalı virgül (;) kullanılır.',
      },
      {
        id: 'tur-10-q4',
        question:
          'Aşağıdaki cümlelerin hangisinde virgülün kullanımı YANLIŞTIR?',
        options: [
          'Genç, öğretmene meraklı gözlerle baktı.',
          'Eve gelince, ellerini yıkayıp masaya oturdu.',
          'Defter, kalem ve cetvel çantamda hazır.',
          'Evet, bu projeyi birlikte tamamlayabiliriz.',
        ],
        correctIndex: 1,
        explanation:
          'Tek başına kullanılan zarf-fiil ("gelince") sonrasına virgül konulmaz.',
      },
    ],
  },
  {
    id: 'tur-11',
    subjectId: 'turkce',
    unitNumber: 11,
    unitTitle: '11. Ünite: Anlatım Bozuklukları',
    topicTitle: 'Anlamsal (Bağdaşıklık) ve Yapısal (Bağlaşıklık) Bozukluklar',
    summary:
      'Duygu ve düşüncelerin duru, açık ve dil bilgisi kurallarına uygun aktarılamaması anlatım bozukluğuna yol açar. Gereksiz sözcük kullanımı, anlamca çelişki ve sözcüğün yanlış yerde kullanımı anlamsal; özne-yüklem uyumsuzluğu, ek ve öge eksiklikleri ise yapısal bozukluktur.',
    goldenKey:
      'Özne insan dışı çoğul bir varlıksa ("Kuşlar, ağaçlar, çiçekler") yüklem daima TEKİL olur! ("Yapraklar sarardılar" ❌ → "Yapraklar sarardı" ✅).',
    keywords: ['anlatım bozukluğu', 'gereksiz sözcük', 'özne-yüklem uyumu', 'çatı uyuşmazlığı', 'öge eksikliği'],
    concepts: [
      {
        title: 'Anlama Dayalı Bozukluklar',
        detail:
          'Gereksiz sözcük ("gizli sır", "yüksek sesle bağırdı"), anlamca çelişen ifadeler ("kesinlikle ... olabilir"), sözcüğün yanlış anlamda ("ücret" vs "fiyat", "sağlamak" vs "yol açmak") veya yanlış yerde kullanılması ("Çok başım ağrıyor" ❌ → "Başım çok ağrıyor" ✅), deyim yanlışı.',
      },
      {
        title: 'Dil Bilgisine (Yapıya) Dayalı Bozukluklar',
        detail:
          'Özne-yüklem uyumsuzluğu ("Herkes gitti, konuşmadı" ❌ → "kimse konuşmadı" ✅), öge/tümleç eksikliği ("Arkadaşına güvendi ve destekledi" → "arkadaşını" nesnesi eksik), çatı uyuşmazlığı (fiilimsi ile yüklemin etken/edilgen uyumsuzluğu), tamlama yanlışları ("askeri ve devlet okulları").',
      },
    ],
    rules: [
      {
        title: 'Çatı Uyuşmazlığı',
        expression: 'Etken + Etken · Edilgen + Edilgen',
        description: '"Sorular dikkatle okuyup (etken) çözülmelidir (edilgen)." ❌ → "okunup çözülmelidir." ✅',
      },
      {
        title: 'Belgisiz Özne Kuralı',
        expression: 'Herkes / Hiçbiri / Kimse → Yüklem Tekil',
        description: '"Herkes derse geç kaldılar" ❌ → "geç kaldı" ✅.',
      },
      {
        title: 'Tamlama Ortaklığı Hatası',
        expression: 'İsim + Sıfat Tamlaması Karışmaz',
        description: '"Kültürel ve sanat etkinlikleri" ❌ → "Kültür etkinlikleri ve sanat etkinlikleri" ✅.',
      },
    ],
    workedExample: {
      question: '"Eminim ki bu akşamki toplantıya mutlaka katılabilir." cümlesindeki anlatım bozukluğunu ve nedenini belirleyiniz.',
      steps: [
        '"Eminim" ve "mutlaka" kesinlik bildirirken; "-ebilir" (katılabilir) ihtimal/olasılık bildirmektedir.',
        'Kesinlik ve olasılık ifadelerinin aynı cümlede kullanılması anlamca çelişkiye yol açar.',
      ],
      answer: 'Anlamca çelişen sözcüklerin bir arada kullanılması ("kesinlik + olasılık").',
    },
    diagramType: 'turkce-syntax',
    diagramCaption: 'Anlamsal ve yapısal anlatım bozuklukları kontrol listesi',
    questions: [
      {
        id: 'tur-11-q1',
        question:
          '"İki kardeş gece yarısı sessizce fısıldaşarak konuşuyorlardı." cümlesindeki anlatım bozukluğunun nedeni nedir?',
        options: [
          'Özne-yüklem uyumsuzluğu',
          'Gereksiz sözcük kullanımı',
          'Çatı uyuşmazlığı',
          'Anlamca çelişen sözcükler',
        ],
        correctIndex: 1,
        explanation:
          '"Fısıldaşmak" zaten sessizce konuşmak anlamına geldiği için "sessizce" sözcüğü gereksizdir.',
      },
      {
        id: 'tur-11-q2',
        question:
          '"Ben kardeşime çok güvenirim, asla yarı yolda bırakmam." cümlesinde hangi ögenin eksikliğinden kaynaklanan bir bozukluk vardır?',
        options: ['Özne eksikliği', 'Belirtili nesne eksikliği', 'Zarf tümleci eksikliği', 'Yüklem eksikliği'],
        correctIndex: 1,
        explanation:
          'İlk cümlede "kardeşime" (dolaylı tümleç) vardır; ikinci yüklem "bırakmam" ise "kimi? → onu / kardeşimi" belirtili nesnesine ihtiyaç duyar.',
      },
      {
        id: 'tur-11-q3',
        question:
          '"Hafta sonu tüm sınıfça pikniğe gidip oyunlar oynandı." cümlesindeki bozukluk nasıl düzeltilir?',
        options: [
          '"pikniğe" yerine "parka" yazılarak',
          '"gidip" yerine "gidilip" veya "oynandı" yerine "oynadık" yazılarak',
          '"tüm" sözcüğü çıkarılarak',
          '"hafta sonu" sona alınarak',
        ],
        correctIndex: 1,
        explanation:
          '"gidip" etken, "oynandı" edilgen olduğu için çatı uyuşmazlığı vardır; ikisi de etken veya ikisi de edilgen olmalıdır.',
      },
      {
        id: 'tur-11-q4',
        question:
          '"Kardeşim çok iyi gitar çalmasını biliyor." cümlesindeki bozukluğun sebebi nedir?',
        options: [
          'Ek (iyelik eki) fazlalığı / yanlışlığı',
          'Tamlama hatası',
          'Dolaylı tümleç eksikliği',
          'Yazım yanlışı',
        ],
        correctIndex: 0,
        explanation:
          '"çalmasını" değil "çalmayı" şeklinde kullanılmalıdır; gereksiz iyelik eki vardır.',
      },
    ],
  },
  {
    id: 'tur-12',
    subjectId: 'turkce',
    unitNumber: 12,
    unitTitle: '12. Ünite: Metin Türleri',
    topicTitle: 'Olay Yazıları, Düşünce Yazıları ve Şiir Türleri',
    summary:
      'Metinler yazılış amaçlarına göre Hikâye Edici (olay) metinler, Öğretici/Düşünce yazıları, Sözlü anlatım türleri ve Şiir türleri olarak gruplanır. Fıkra ile makale, anı ile günlük, deneme ile sohbet arasındaki ince farklar LGS’de sıkça yoklanır.',
    goldenKey:
      'Makale bilimsel kanıtlara ve nesnel verilere dayanırken; Deneme "ben" merkezli kişisel serbest düşüncelerdir, Sohbet (Söyleşi) ise okurla karşılıklı konuşuyormuş gibi soru-cevap havasında yazılır!',
    keywords: ['metin türleri', 'makale', 'deneme', 'fıkra', 'sohbet', 'anı', 'günlük', 'hikaye', 'şiir türleri'],
    concepts: [
      {
        title: 'Olay (Hikâye Edici) Metinler',
        detail:
          'Hikâye (Öykü): yaşanmış ya da yaşanabilir kısa olaylar. Roman: uzun ve çok katmanlı olay örgüsü. Masal: olağanüstü kahramanlar, "Bir varmış bir yokmuş" tekerlemesi. Fabl: hayvan/bitkilerin konuşturulduğu ibretlik öyküler. Destan: milletlerin tarihindeki kahramanlıklar.',
      },
      {
        title: 'Düşünce ve Bildirme Yazıları',
        detail:
          'Makale: kanıtlama amaçlı bilimsel yazı. Fıkra (Köşe Yazısı): güncel olayların gazete köşesinde yorumlanması. Deneme: kanıtlama kaygısı olmadan kişisel fikirler. Eleştiri: bir eserin olumlu/olumsuz değerlendirilmesi. Günlük: günü gününe tarih atılarak yazılanlar. Anı (Hatıra): üzerinden zaman geçtikten sonra yazılan yaşantılar. Biyografi: başkasının hayatı; Otobiyografi: kişinin kendi hayatı.',
      },
      {
        title: 'Şiir Türleri & Medya Metinleri',
        detail:
          'Lirik (duygu, aşk, özlem), Epik (kahramanlık, savaş), Pastoral (doğa, kır yaşamı), Didaktik (öğüt, bilgi verme), Satirik (toplumsal eleştiri/yergi). Medya metinleri ise bilgi verme, ikna etme, eğlendirme veya kültür aktarma amacıyla yazılır.',
      },
    ],
    rules: [
      {
        title: 'Günlük vs Anı',
        expression: 'Anında (Tarihli) ↔ Yıllar Sonra',
        description: 'Günlük olayın yaşandığı gün, anı ise üzerinden uzun zaman geçince kaleme alınır.',
      },
      {
        title: 'Biyografi vs Otobiyografi',
        expression: '3. Kişi Anlatım ↔ 1. Kişi Anlatım',
        description: 'Ünlü bir bilim insanının hayatını başkası yazarsa biyografi, kendisi yazarsa otobiyografidir.',
      },
      {
        title: 'Deneme vs Sohbet vs Fıkra',
        expression: 'Kendiyle Konuşma · Okurla Konuşma · Güncel Yorum',
        description: 'Sohbette "Siz de katılmaz mısınız?" gibi okura seslenen sorular bulunur.',
      },
    ],
    workedExample: {
      question:
        '"Okurlar, hiç düşündünüz mü neden sonbaharda içimiz biraz hüzünlenir? Gelin bu sorunun yanıtını birlikte arayalım." metni hangi düşünce yazısı türüne örnektir?',
      steps: [
        'Yazar doğrudan okura ("Okurlar, hiç düşündünüz mü?") diye seslenmektedir.',
        'Karşılıklı konuşma havasında içten bir üslup kullanıldığı için tür Sohbet (Söyleşi)tir.',
      ],
      answer: 'Sohbet (Söyleşi)',
    },
    diagramType: 'turkce-meaning',
    diagramCaption: 'Olay yazıları, düşünce yazıları ve şiir türleri karşılaştırma tablosu',
    questions: [
      {
        id: 'tur-12-q1',
        question:
          'Güncel toplumsal olayları bir gazete veya dergi köşesinde kanıtlama amacı gütmeden yorumlayan kısa düşünce yazısı türü hangisidir?',
        options: ['Makale', 'Fıkra (Köşe Yazısı)', 'Biyografi', 'Destan'],
        correctIndex: 1,
        explanation:
          'Güncel olayları gazete köşesinde öznel bakışla değerlendiren yazı türü fıkradır.',
      },
      {
        id: 'tur-12-q2',
        question:
          'Bilimsel veriler ve istatistiklerle bir tezi kanıtlamayı amaçlayan ciddi, nesnel yazı türü aşağıdakilerden hangisidir?',
        options: ['Deneme', 'Makale', 'Masal', 'Günlük'],
        correctIndex: 1,
        explanation: 'Kanıtlayıcı ve bilimsel veriye dayalı düşünce yazısı makaledir.',
      },
      {
        id: 'tur-12-q3',
        question:
          'Doğa güzelliklerini, yaylaları, ormanları ve çoban yaşamını anlatan şiir türü hangisidir?',
        options: ['Epik şiir', 'Lirik şiir', 'Pastoral şiir', 'Satirik şiir'],
        correctIndex: 2,
        explanation: 'Kır, doğa ve çoban yaşamını işleyen şiirler pastoral şiir türüne girer.',
      },
      {
        id: 'tur-12-q4',
        question:
          'Bir yazarın çocukluk yıllarını yaşlılık döneminde kaleme alıp yayımladığı eser hangi türdedir?',
        options: ['Günlük', 'Anı (Hatıra)', 'Fabl', 'Röportaj'],
        correctIndex: 1,
        explanation:
          'Üzerinden uzun zaman geçtikten sonra geçmiş yaşantıların anlatıldığı tür anıdır.',
      },
    ],
  },
  {
    id: 'tur-13',
    subjectId: 'turkce',
    unitNumber: 13,
    unitTitle: '13. Ünite: Sözel Mantık ve Muhakeme',
    topicTitle: 'Tablo Kurma, Sıralama, Gruplandırma ve Konumlandırma',
    summary:
      'Sözel mantık sorularında verilen dağınık ipuçları sistemli bir tabloya dönüştürülür. Kesin bilgiler tabloya doğrudan yerleştirilir, koşullu ("...dan hemen önce", "... ile aynı grupta") ifadeler ise olasılık sembolleriyle bağlanarak sonuca gidilir.',
    goldenKey:
      'Sözel mantık sorusunu asla aklından çözmeye çalışma! İlk iş satır-sütun tablosu çiz, kesin bilgileri yaz, elenenleri çarpıyla kapat ve "kesinlikle doğrudur / yanlıştır" ifadelerini tablodan oku.',
    keywords: ['sözel mantık', 'muhakeme', 'sıralama', 'gruplandırma', 'şifreleme', 'tablo oluşturma'],
    concepts: [
      {
        title: 'Sıralama ve Konumlandırma',
        detail:
          'Yarış sıralamaları (1-2-3-4-5), raf/bina katları veya masa etrafında oturma düzeni sorularında numaralı kutucuklar çizilir. "A, B’nin hemen üstündedir" bitişik blok (A/B) olarak düşünülür.',
      },
      {
        title: 'Gruplandırma ve Eşleştirme',
        detail:
          'Kişilerin seçtiği dersler, günler veya şehirler eşleştirilirken her sütunun kontenjanı not edilir. İhtimaller 1. Durum ve 2. Durum diye iki alt satırda tutulursa tüm sorular kolayca çözülür.',
      },
    ],
    rules: [
      {
        title: 'Altın Strateji 1',
        expression: 'Kesin İpucunu İlk Yaz',
        description: '"Can 3. sıradadır" gibi sabit bilgiler tablonun temelini oluşturur.',
      },
      {
        title: 'Altın Strateji 2',
        expression: 'Bloklama Yap [A − B]',
        description: '"Hemen sağında" veya "ardışık gün" ifadelerini ayrılmaz blok olarak taşı.',
      },
      {
        title: 'Kesin Doğru / Yanlış',
        expression: 'İki İhtimalde de Sağlanmalı',
        description: 'Yalnızca 1. durumda doğru olan bir bilgi "kesinlikle doğrudur" kabul edilmez.',
      },
    ],
    workedExample: {
      question:
        'Ali, Burcu, Cem ve Deniz bir koşuda ilk dört sırayı paylaşmıştır. Cem birinci değildir. Ali, Deniz’in hemen önünde bitirmiştir. Burcu sonuncu (4.) olduğuna göre yarışın sıralaması nasıldır?',
      steps: [
        '4. sıra kesin olarak Burcu’dur.',
        'Ali ve Deniz bitişik bloktur (Ali hemen önde): (Ali, Deniz).',
        'Kalan 1, 2, 3. sıralarda Cem 1. olamayacağına göre Cem 3. sıradadır ve (Ali, Deniz) bloğu 1-2. sıraya yerleşir.',
      ],
      answer: '1. Ali, 2. Deniz, 3. Cem, 4. Burcu',
    },
    diagramType: 'turkce-logic',
    diagramCaption: 'Sözel mantık tablo kurma, bloklama ve olasılık dallanma şeması',
    questions: [
      {
        id: 'tur-13-q1',
        question:
          'Pazartesi’den Cuma’ya kadar 5 gün boyunca K, L, M, N ve P kitaplarından her gün farklı biri okunacaktır. L Çarşamba günü okunmuştur. K, M’den hemen önce okunmuştur. N Cuma günü okunmamıştır. Buna göre K ve M hangi günlerde okunmuş olabilir?',
        options: [
          'Pazartesi – Salı veya Perşembe – Cuma',
          'Salı – Çarşamba',
          'Çarşamba – Perşembe',
          'Yalnızca Salı – Perşembe',
        ],
        correctIndex: 0,
        explanation:
          'L Çarşamba dolu olduğu için ardışık boş gün çiftleri yalnızca Pazartesi-Salı veya Perşembe-Cuma olabilir.',
      },
      {
        id: 'tur-13-q2',
        question:
          'Beş katlı bir binanın her katında bir kişi oturmaktadır (1’den 5’e). Ece 3. kattadır. Arda en alt veya en üst katta değildir. Berk, Arda’nın bir üst katındadır. Bu verilere göre Arda kaçıncı katta olabilir?',
        options: ['1', '2', '4', '5'],
        correctIndex: 2,
        explanation:
          '3. kat Ece ile dolu. Arda 1 ve 5 olamaz. Arda 2 olsa üstü 3 dolu; o hâlde Arda kesin 4. katta, Berk 5. kattadır.',
      },
      {
        id: 'tur-13-q3',
        question:
          'Bir şifrelemede K=2, A=5, L=8, E=3 olarak kodlanmıştır. Buna göre "LALE" kelimesinin sayısal şifresi nedir?',
        options: ['8583', '8523', '5853', '8385'],
        correctIndex: 0,
        explanation: 'L(8) - A(5) - L(8) - E(3) ⇒ 8583.',
      },
      {
        id: 'tur-13-q4',
        question:
          'Üç arkadaş (Ayşe, Buse, Ceren) resim, müzik ve satranç kurslarından birer tanesine gitmektedir. Ayşe müzik kursuna gitmemektedir. Buse satranç kursuna gitmektedir. Buna göre Ceren için aşağıdakilerden hangisi kesinlikle doğrudur?',
        options: [
          'Resim kursuna gitmektedir.',
          'Müzik kursuna gitmektedir.',
          'Satranç kursuna gitmektedir.',
          'Hiçbir kursa gitmemektedir.',
        ],
        correctIndex: 1,
        explanation:
          'Buse satrançta. Ayşe müzikte değilse Ayşe resimdedir; kalan müzik kursuna kesin olarak Ceren gider.',
      },
    ],
  },
];
