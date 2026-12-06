import { LgsPastQuestion } from '../../types/pastExams';

export const LGS_2025_SAYISAL_QUESTIONS: LgsPastQuestion[] = [
  // ================= MATEMATİK (1 - 20) =================
  {
    id: 'lgs-2025-mat-01',
    year: 2025,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 1,
    kazanim: 'Kareköklü ifadelerde çevre hesabı',
    question:
      'Bir kenarının uzunluğu √8 cm olan eşkenar üçgen şeklindeki bir süsleme kartonunun çevre uzunluğu kaç santimetredir?',
    options: ['2√2', '3√2', '4√2', '6√2'],
    correctIndex: 3,
  },
  {
    id: 'lgs-2025-mat-02',
    year: 2025,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 2,
    kazanim: 'Üslü ifadelerle çarpma işlemi',
    question:
      'Birbirine eş 6 adet eşkenar üçgenin birer kenarları çakıştırılarak bir düzgün altıgen elde edilmiştir. Bu üçgenlerden her birinin alanı 36 cm² olduğuna göre oluşan altıgenin toplam alanı kaç santimetrekaredir?',
    options: ['6', '6²', '6³', '6⁴'],
    correctIndex: 2,
  },
  {
    id: 'lgs-2025-mat-03',
    year: 2025,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 3,
    kazanim: 'Birinci dereceden bir bilinmeyenli eşitsizlikler',
    question:
      '11x − 17 ≤ 16 eşitsizliğini sağlayan en büyük x tam sayısı kaçtır?',
    options: ['1', '2', '3', '4'],
    correctIndex: 2,
  },
  {
    id: 'lgs-2025-mat-04',
    year: 2025,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 4,
    kazanim: 'Kareköklü ifadeler ve alan-çevre ilişkisi',
    visual: {
      type: 'table',
      title: 'Kareli Zemindeki Bölgelerin Boyutları',
      headers: ['Bölge', 'Birim Kare Boyutu', 'Açıklama'],
      rows: [
        ['ABCD Dikdörtgeni', '6 × 5 birim kare', 'Toplam alanı 300 cm²'],
        ['KLMN Karesi', '3 × 3 birim kare', 'Büyük dikdörtgenin içinde'],
        ['PRST Karesi', '1 × 1 birim kare', 'KLMN karesinin içinde'],
      ],
      aiDescription:
        'Eş birim karelerden oluşan 6 sütun ve 5 satırlık ABCD dikdörtgeninin alanı 300 cm² dir (1 birim kare = 10 cm², kenarı √10 cm). İçerisinde 3x3 birim karelik KLMN karesi ve 1x1 birim karelik PRST karesi yer almaktadır.',
    },
    question:
      'Birim kareli zeminde alanı 300 cm² olan 6 × 5 birimlik ABCD dikdörtgeninin içinde 3 × 3 birimlik KLMN karesi ile 1 × 1 birimlik PRST karesi çizilmiştir. Buna göre KLMN karesinin çevresi PRST karesinin çevresinden kaç santimetre fazladır?',
    options: ['6√10', '8√10', '10√10', '12√10'],
    correctIndex: 1,
  },
  {
    id: 'lgs-2025-mat-05',
    year: 2025,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 5,
    kazanim: 'Yansıma dönüşümü ve küp açınımı',
    visual: {
      type: 'table',
      title: 'T Açınımındaki 3×3 Yüzlerin Deseni',
      headers: ['Yüz Konumu', 'Boyalı Hücre Koordinatları (Satır, Sütun)', 'Durum'],
      rows: [
        ['Üst Yüz (Merkez)', '(1,1), (2,1), (3,1), (3,2)', 'L biçimli başlangıç deseni'],
        ['Ön Yüz', 'Üst yüzün alt kenarına göre yansıması', 'Katlanınca öne gelir'],
        ['Sağ Yüz', 'Üst yüzün sağ kenarına göre yansıması', 'Katlanınca sağa gelir'],
      ],
      aiDescription:
        'Bir küpün açınımında her yüz 3x3 küçük kareye ayrılmıştır. Üst yüzde sol sütunda tam şerit ve alt-orta karede L biçimli boyalı bölge vardır. Alt ve sağ yüzlerdeki desenler bu yüzün bitişik kenarlarına göre yansıtılarak oluşturulmuştur.',
    },
    question:
      'Her yüzü 3 × 3 birim kareden oluşan bir küp açınımında merkezdeki yüzün alt kenarına ve sağ kenarına göre yansımaları alınarak komşu yüzler boyanıyor. Açınım kapatılıp küp hâline getirildiğinde üst, ön ve sağ yüzlerin görünümü aşağıdakilerden hangisi ile doğru eşleşir?',
    options: [
      'Üstte L tabanı öne bakar; ön yüzde dikey şerit solda, sağ yüzde yatay kol yukarıda kalır',
      'Üstte L tabanı sola bakar; ön yüzde tüm kenarlar boş kalır',
      'Ön yüzde L ters döner, sağ yüzde dikey sütun tamamen ortada yer alır',
      'Üç yüzde de yalnızca merkez kare boyalı kalır',
    ],
    correctIndex: 0,
  },
  {
    id: 'lgs-2025-mat-06',
    year: 2025,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 6,
    kazanim: 'Cebirsel ifadelerle çevre ve özdeşlik uygulamaları',
    visual: {
      type: 'table',
      title: 'Şekil Dizilimlerinin Çevre Uzunlukları',
      headers: ['Şekil', 'Kullanılan Parçalar (Yan Yana)', 'Çevre Uzunluğu (cm)'],
      rows: [
        ['Şekil I', '2 mavi dikdörtgen + 2 sarı kare', '14x − 8'],
        ['Şekil II', '3 mavi dikdörtgen + 2 sarı kare', '18x − 18'],
        ['Şekil III', '1 adet mavi dikdörtgen', '?'],
      ],
      caption: 'Mavi dikdörtgenin uzun kenarı, sarı karenin bir kenarına eşittir (x > 3).',
      aiDescription:
        'Mavi dikdörtgenin kısa kenarı a, uzun kenarı b ve sarı karenin kenarı b olsun. Şekil I (genişlik 2a+2b, yükseklik b) çevresi 4a+6b = 14x−8; Şekil II (genişlik 3a+2b, yükseklik b) çevresi 6a+6b = 18x−18 dir.',
    },
    question:
      'Mavi renkli eş dikdörtgenlerin uzun kenarları sarı renkli eş karelerin bir kenarına eşittir. Tablodaki dizilimlere göre 1 adet mavi dikdörtgenin çevre uzunluğunu santimetre cinsinden veren cebirsel ifade aşağıdakilerden hangisidir?',
    options: ['4(x − 1)', '5(x − 1)', '6x − 4', '6(x − 1)'],
    correctIndex: 3,
  },
  {
    id: 'lgs-2025-mat-07',
    year: 2025,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 7,
    kazanim: 'Eşitsizliklerin sayı doğrusunda ve günlük hayatta yorumlanması',
    question:
      'Doğrusal bir piste konulan iki engel arasındaki konumlarda birinci engel 65. metrede, ikinci engel 160. metrededir. Güvenli iniş yapacak bir insansız hava aracının her iki engele de en az 35 metre uzaklıkta bir C noktasına inmesi isteniyor. İniş yapılacak x konumu için aşağıdaki eşitsizliklerden hangisi doğrudur?',
    options: ['100 ≤ x ≤ 125', '95 ≤ x ≤ 130', '100 < x < 125', '65 ≤ x ≤ 125'],
    correctIndex: 0,
  },
  {
    id: 'lgs-2025-mat-08',
    year: 2025,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 8,
    kazanim: 'Birinci dereceden bir bilinmeyenli denklemler',
    visual: {
      type: 'table',
      title: 'Eş 5 Bölmeli Bardak Karışım Tarifleri',
      headers: ['Karışım Türü', 'Turşu Suyu', 'Şalgam', 'Acı Sos'],
      rows: [
        ['Az Acılı (1 bardak)', '3 birim', '1 birim', '1 birim'],
        ['Çok Acılı (1 bardak)', '2 birim', '1 birim', '2 birim'],
      ],
      aiDescription:
        '5 eşit bölmeli bardaklarda Az Acılı karışımda 3 turşu suyu, 1 şalgam, 1 acı sos; Çok Acılı karışımda 2 turşu suyu, 1 şalgam, 2 acı sos bulunmaktadır.',
    },
    question:
      'Bir içecek satıcısı aynı bardakla 4 adet az acılı ve 1 adet çok acılı karışım hazırladığında kullandığı toplam turşu suyu miktarı, toplam acı sos miktarından 400 mL fazla oluyor. Buna göre 1 bardağın tamamı kaç mililitredir?',
    options: ['200', '250', '300', '350'],
    correctIndex: 1,
  },
  {
    id: 'lgs-2025-mat-09',
    year: 2025,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 9,
    kazanim: 'Doğrunun eğimi',
    question:
      'Koordinat düzleminde iki eş birim karenin yan yana bulunduğu bir düzenek, yanlarına aynı düzlemde 6 eş birim kare daha eklenerek toplam 8 birim karelik bir dikdörtgene tamamlanıyor. Oluşan dikdörtgenin herhangi iki köşesini birleştiren bir köşegen çizildiğinde, bu doğrunun eğiminin mutlak değeri aşağıdakilerden hangisi olamaz?',
    options: ['1 / 8', '1 / 2', '2', '4'],
    correctIndex: 3,
  },
  {
    id: 'lgs-2025-mat-10',
    year: 2025,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 10,
    kazanim: 'Cebirsel ifadelerin çarpanlarına ayrılması ve özdeşlikler',
    visual: {
      type: 'table',
      title: 'Beyaz Eşya Satış Tablosu',
      headers: ['Ürün', 'Birim Fiyatı (TL)', 'Satılan Adet'],
      rows: [
        ['Buzdolabı', 'y', '2x'],
        ['Çamaşır Makinesi', 'x + 4y', 'y'],
        ['Bulaşık Makinesi', '?', 'x + y'],
      ],
      aiDescription:
        'Buzdolabı fiyatı y ve adet 2x (gelir 2xy); Çamaşır makinesi fiyatı x+4y ve adet y (gelir xy+4y²); Bulaşık makinesi adet x+y. Toplam satış geliri (2y + 3x)² = 4y² + 12xy + 9x² dir.',
    },
    question:
      'Tablodaki üç ürünün satışından elde edilen toplam gelir (2y + 3x)² TL olduğuna göre, bir adet bulaşık makinesinin satış fiyatını TL cinsinden veren cebirsel ifade aşağıdakilerden hangisidir?',
    options: ['3x', '4x', '6x', '9x'],
    correctIndex: 3,
  },
  {
    id: 'lgs-2025-mat-11',
    year: 2025,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 11,
    kazanim: 'Çarpanlar, katlar ve doğal sayılarla modelleme',
    question:
      'Kütleleri birer doğal sayı olan 5 adet A cismi ile 6 adet B cismi eşit kollu terazinin iki kefesine yerleştirildiğinde terazi dengede kalıyor (5A = 6B). Terazideki tüm cisimlerin toplam kütlesi 200 ile 299 gram arasında üç basamaklı bir sayı olduğuna göre A cisminin kütlesi kaç gramdır?',
    options: ['18', '24', '30', '36'],
    correctIndex: 1,
  },
  {
    id: 'lgs-2025-mat-12',
    year: 2025,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 12,
    kazanim: 'Doğrusal ilişkilerin grafiğini yorumlama',
    visual: {
      type: 'line-chart',
      title: 'I. ve II. Araçların Aldıkları Yol - Zaman Grafiği',
      xLabels: ['0 sa', '5 sa', '11 sa', '15 sa'],
      series: [
        { name: 'I. Araç', color: '#3b82f6', points: [0, 300, 660, 900] },
        { name: 'II. Araç (5. saatten sonra)', color: '#f59e0b', points: [0, 300, 900, 1300] },
      ],
      caption: 'I. araç t=0 da yola çıkıp 15. saatte 900 km yi tamamlıyor. II. araç t=5 te 300 km de I. araca yetişip t=11 de 900 km ye ulaşıyor.',
      aiDescription:
        'Doğrusal grafikte I. araç t=0 anında 0 km den başlayarak sabit hızla t=15 saatte 900 km ye ulaşmaktadır (hızı 60 km/sa, t=5 te 300 km dedir). II. araç sabit hızla t=5 te 300 km ve t=11 de 900 km noktalarından geçmektedir (hızı 100 km/sa).',
    },
    question:
      'Aynı başlangıç noktasından farklı zamanlarda sabit hızlarla yola çıkan iki araçtan I. araç 15 saatte 900 km yol alıyor. II. araç ise I. araç yola çıktıktan bir süre sonra hareket edip 5. saatte 300. kilometrede I. araca yetişiyor ve 11. saatte 900. kilometreye ulaşıyor. Buna göre II. araç, I. araçtan kaç saat sonra yola çıkmıştır?',
    options: ['1', '1,5', '2', '2,5'],
    correctIndex: 2,
  },
  {
    id: 'lgs-2025-mat-13',
    year: 2025,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 13,
    kazanim: 'Üçgenlerde benzerlik',
    visual: {
      type: 'table',
      title: '2,5 cm Birim Kareli Zemindeki Üçgen Yerleşimi',
      headers: ['Doğru Parçası', 'Konum', 'Uzunluk'],
      rows: [
        ['AD (Düşey)', 'C noktasının 4 birim sağında, F noktasının 2 birim solunda', '4 birim kare (10 cm)'],
        ['CF (Hipotenüs)', 'C sol üstten F sağ alta düz doğru parçası', 'AD yi B noktasında keser'],
      ],
      aiDescription:
        'Her bir birim karenin kenarı 2,5 cm dir. Düşey AD doğrusu 4 birim kare (10 cm) yüksekliğindedir. C noktası AD doğrusunun 4 birim solunda en üst hizada, F noktası ise AD doğrusunun 2 birim sağında en alt hizadadır. CF doğru parçası AD yi B noktasında kesmektedir.',
    },
    question:
      'Her birinin kenar uzunluğu 2,5 cm olan eş karelerden oluşan zeminde düşey AD doğru parçasının boyu 4 kare uzunluğundadır. Sol üst köşeden 4 sütun soldaki C noktasından sağ alt köşeden 2 sütun sağdaki F noktasına çizilen doğru parçası AD yi B noktasında kestiğine göre |AB| uzunluğu kaç santimetredir?',
    options: ['5', '6', '20 / 3', '25 / 3'],
    correctIndex: 2,
  },
  {
    id: 'lgs-2025-mat-14',
    year: 2025,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 14,
    kazanim: 'Üslü ifadelerle problem çözme',
    question:
      'Başlangıçta içinde 1024 litre sıvı gübre bulunan bir depodan her biri dakikada 2² litre gübre püskürten 24 adet başlıkla 8 dakika boyunca sulama yapıldığında 48 dekar tarla gübrelenebiliyor. Kalan sıvı gübrenin tamamı ile aynı oranda en fazla kaç dekar daha tarla gübrelenebilir?',
    options: ['2³', '2⁴', '2⁵', '2⁶'],
    correctIndex: 1,
  },
  {
    id: 'lgs-2025-mat-15',
    year: 2025,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 15,
    kazanim: 'Pisagor bağıntısı',
    question:
      'Uzunluğu 8 cm olan dikdörtgen biçimli bir ahşap çıta 45° eğimli iki kesimle 3 parçaya ayrılıyor. Sol parça tabanı 2 cm, üst kenarı 3 cm olan dik yamuk; orta parça tabanı 3 cm olan paralelkenar; sağ parça tabanı 3 cm, üst kenarı 2 cm olan dik yamuk oluyor. Daha sonra orta parça 90° döndürülüp sol ve sağ parçaların arasına kenarları çakışacak biçimde yerleştirildiğinde sol parça üst köşesi A ile sağ parça alt köşesi B arasındaki yatay fark 4 cm, düşey fark 5 cm olmaktadır. Buna göre |AB| uzunluğu kaç santimetredir?',
    options: ['√37', '√41', '√45', '√50'],
    correctIndex: 1,
  },
  {
    id: 'lgs-2025-mat-16',
    year: 2025,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 16,
    kazanim: 'Üçgen eşitsizliği',
    question:
      'Uzunlukları birer tam sayı ve birbirinden farklı olan k, m, p, n çubuklarının en kısası n dir. Çubukların uzunlukları arasında k = m + n ve m = n + p eşitlikleri bulunduğuna göre aşağıdaki üçlülerden hangisiyle kesinlikle bir üçgen oluşturulabilir?',
    options: ['k, m, n', 'm, n, p', 'k, n, p', 'k, m, p'],
    correctIndex: 3,
  },
  {
    id: 'lgs-2025-mat-17',
    year: 2025,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 17,
    kazanim: 'Basit olayların olma olasılığı ve sütun grafiği',
    visual: {
      type: 'bar-chart',
      title: 'Bahçedeki Meyve Ağaçlarının Başlangıç Dağılımı',
      series: [{ name: 'Ağaç Sayısı', color: '#10b981' }],
      categories: [
        { label: 'Elma', values: [20] },
        { label: 'Erik', values: [15] },
        { label: 'Ayva', values: [25] },
      ],
      caption: 'Toplam 60 ağacın dağılımı verilmiştir.',
      aiDescription:
        'Başlangıçta bahçede 20 elma, 15 erik ve 25 ayva olmak üzere toplam 60 ağaç vardır.',
    },
    question:
      'Yukarıdaki bahçeye 24 fidan daha dikildikten sonra üç meyve türündeki toplam ağaç sayıları birbirine eşitleniyor. Sonradan dikilen bu 24 fidandan rastgele seçilen birinin erik fidanı olma olasılığı kaçtır?',
    options: ['13 / 24', '1 / 2', '1 / 3', '1 / 8'],
    correctIndex: 0,
  },
  {
    id: 'lgs-2025-mat-18',
    year: 2025,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 18,
    kazanim: 'Kareköklü ondalık ifadeler ve denklem kurma',
    question:
      'Eş M ve eş B kartları uç uca yerleştirildiğinde oluşan "M - B - M" diziliminin toplam uzunluğu √3,24 dm, "M - B - M - B - M" diziliminin toplam uzunluğu ise √10,24 dm dir. Buna göre bir B kartının uzunluğu kaç desimetredir?',
    options: ['0,4', '0,8', '1', '1,2'],
    correctIndex: 2,
  },
  {
    id: 'lgs-2025-mat-19',
    year: 2025,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 19,
    kazanim: 'Dik dairesel silindirin yüzey alanı ve hacmi',
    visual: {
      type: 'svg-diagram',
      variant: 'combined-cylinders',
      title: 'Üç Renkli Dik Dairesel Silindir',
      caption: 'Taban yarıçapı 1 cm ve toplam yanal alanı 108 cm² dir (π = 3 alınız).',
      aiDescription:
        'Taban yarıçapı 1 cm olan dik dairesel silindir mavi, yeşil ve sarı üç şeride bölünmüştür. Mavi bölgenin açınımı bir karedir (yüksekliği taban çevresi 6 cm ye eşittir). Yeşil ve sarı bölgelerin yükseklikleri oranı 3:1 dir.',
    },
    question:
      'Taban yarıçapı 1 cm ve toplam yanal alanı 108 cm² olan bir dik dairesel silindir mavi, yeşil ve sarı olmak üzere üç bölmeden oluşmaktadır. Mavi bölmenin yanal yüzünün açınımı bir kare olup yeşil bölmenin yüksekliği sarı bölmenin yüksekliğinin 3 katıdır. Buna göre yeşil bölmenin hacmi kaç santimetreküptür? (π = 3 alınız.)',
    options: ['18', '27', '36', '54'],
    correctIndex: 1,
  },
  {
    id: 'lgs-2025-mat-20',
    year: 2025,
    section: 'sayisal',
    subjectId: 'matematik',
    questionNumber: 20,
    kazanim: 'Sütun ve daire grafiği birlikte yorumlama',
    visual: {
      type: 'bar-chart',
      title: 'I. Duraktaki Yolcuların Duraklara Göre Birim Dağılımı',
      series: [
        { name: 'Kadın (birim)', color: '#f59e0b' },
        { name: 'Erkek (birim)', color: '#3b82f6' },
      ],
      categories: [
        { label: 'A', values: [3, 5] },
        { label: 'B', values: [4, 3] },
        { label: 'C', values: [6, 2] },
        { label: 'D', values: [2, 7] },
      ],
      caption: 'II. duraktaki toplam kadın yolcuların A, B, C, D hatlarına göre daire grafiği açıları sırasıyla 90°, 70°, 130° ve 70° dir.',
      aiDescription:
        'I. durakta kadın yolcu birimleri A=3, B=4, C=6, D=2 (toplam 15 birim); erkek yolcu birimleri A=5, B=3, C=2, D=7 (toplam 17 birim). II. durakta tüm kadın yolcuların daire grafiği merkez açıları A=90°, B=70°, C=130°, D=70° (360° tam daire, EBOB=10°, en az 36 katı). İki duraktaki toplam kadın yolcu sayıları eşittir.',
    },
    question:
      'Bir aktarma merkezinin I. ve II. peronlarında bekleyen toplam kadın yolcu sayıları birbirine eşittir. I. perondaki kadın ve erkek yolcu sayıları birim cinsinden sütun grafiğinde, II. perondaki kadın yolcuların A, B, C, D hatlarına dağılımı ise 90°, 70°, 130° ve 70° merkez açılı daire grafiğinde verilmiştir. Buna göre I. perondaki toplam erkek yolcu sayısı en az kaçtır?',
    options: ['204', '170', '153', '136'],
    correctIndex: 0,
  },

  // ================= FEN BİLİMLERİ (1 - 20) =================
  {
    id: 'lgs-2025-fen-01',
    year: 2025,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 1,
    kazanim: 'DNA’nın kendini eşlemesi',
    visual: {
      type: 'svg-diagram',
      variant: 'nucleotide',
      title: 'DNA Eşlenme Modeli',
      caption: 'Sarmal kısım henüz açılmamış, alt bölümde fermuar gibi açılarak iki yeni zincir sentezlenmektedir.',
      aiDescription:
        'Kısmen eşlenmiş bir DNA molekülünde üst bölüm henüz eşlenmemiş eski zincirlerden, alt bölüm ise adenin-timin ve guanin-sitozin eşleşmesiyle tamamlanan iki yeni DNA parçasından oluşmaktadır.',
    },
    question:
      'Bir öğrencinin hazırladığı DNA’nın kendini eşleme modelinde eşlenen kısımdaki karşılıklı şekiller birbirini tamamlayacak biçimde çizilmiştir. Bu modele bakılarak aşağıdakilerden hangisine ulaşılabilir?',
    options: [
      'Eşlenen kısımdaki nükleotidlerin belirli bir kurala göre karşılıklı dizildiğine',
      'DNA molekülünün eşlenmesi tamamlandığında nükleotid sayısının değişmediğine',
      'Yeni oluşan her iki DNA zincirinin de tamamının sitoplazmadan gelen parçalardan oluştuğuna',
      'Bir nükleotidin yapısındaki fosfat ve şeker sayılarının eşit olmadığına',
    ],
    correctIndex: 0,
  },
  {
    id: 'lgs-2025-fen-02',
    year: 2025,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 2,
    kazanim: 'Bezelyelerde kalıtım ve çaprazlama',
    question:
      'Sarı tohum renginin yeşil tohum rengine baskın olduğu bezelyelerde, sarı tohumlu iki bezelye bitkisi çaprazlandığında oluşan F₁ dölünde hem sarı hem de yeşil tohumlu bezelyeler elde edilmiştir. Bu çaprazlama sonucunda aşağıdakilerden hangisi kesinlikle doğrudur?',
    options: [
      'Oluşan sarı tohumlu bezelyelerin tamamı saf döldür.',
      'Ata bezelyelerden en az biri homozigot baskın genotiplidir.',
      'Çaprazlanan sarı tohumlu iki ata bezelye de çekinik alel taşımaktadır.',
      'Yeşil tohumlu yavruların oluşma olasılığı %50 dir.',
    ],
    correctIndex: 2,
  },
  {
    id: 'lgs-2025-fen-03',
    year: 2025,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 3,
    kazanim: 'Adaptasyon ve doğal seçilim',
    visual: {
      type: 'table',
      title: 'Soya Fasulyesi Çeşitlerinde Meyve Tüyü Yoğunluğu ve Zarar Oranı',
      headers: ['Bitki Çeşidi', 'Meyve Kabuğu Tüy Yoğunluğu', 'Böceklerin Verdiği Zarar'],
      rows: [
        ['1. Çeşit', 'Çok seyrek', 'Yüksek'],
        ['2. Çeşit', 'Orta düzeyde', 'Orta'],
        ['3. Çeşit', 'Çok sık', 'Çok düşük'],
      ],
      aiDescription:
        'Meyve kabuğundaki tüy yoğunluğu arttıkça zararlı böceklerin bitkiye verdiği zararın azaldığını gösteren gözlem tablosu.',
    },
    question:
      'Üç farklı soya fasulyesi çeşidi üzerinde yapılan gözlemde meyve kabuğundaki tüy sıklığı arttıkça zararlı böceklerin verdiği hasarın belirgin biçimde azaldığı görülmüştür. Bu bilgilere göre aşağıdaki yorumlardan hangisi doğrudur?',
    options: [
      'Tüy sıklığındaki değişim çevresel etkiyle oluşan geçici bir modifikasyondur.',
      'Zararlı böcekler zamanla sık tüylü bitkileri daha çok tercih etmeye başlar.',
      '1. çeşidin üreme şansı, 3. çeşide göre her zaman daha yüksektir.',
      'Sık tüy yapısı zararlı böceklere karşı bitkinin hayatta kalma şansını artıran bir adaptasyondur.',
    ],
    correctIndex: 3,
  },
  {
    id: 'lgs-2025-fen-04',
    year: 2025,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 4,
    kazanim: 'Besin ağı ve enerji akışı',
    visual: {
      type: 'table',
      title: 'Deniz Ekosistemi Beslenme İlişkileri',
      headers: ['Canlı Grubu', 'Beslendiği Canlı', 'Rolü'],
      rows: [
        ['Fitoplankton', 'Güneş ışığı', 'Üretici'],
        ['Küçük kabuklular', 'Fitoplankton', 'Birincil tüketici'],
        ['Sardalya ve ahtapot', 'Küçük kabuklular', 'İkincil tüketici'],
        ['Leopar foku', 'Sardalya, ahtapot', 'Üst düzey tüketici'],
        ['Dişli balina', 'Leopar foku, ahtapot', 'Son tüketici'],
      ],
      aiDescription:
        'Deniz ekosisteminde üreticiden son tüketiciye uzanan besin ağı. Tüketiciler arasında kabuklular, ahtapot (yumuşakça), sardalya (balık) ve fok/balina (memeli) yer almaktadır.',
    },
    question:
      'Yukarıdaki deniz ekosistemi besin ağı incelendiğinde aşağıdaki çıkarımlardan hangisi yapılamaz?',
    options: [
      'Aynı canlı hem birden fazla türle beslenebilir hem de birden fazla türe av olabilir.',
      'Fitoplankton sayısındaki ani azalma diğer basamaklardaki canlıları olumsuz etkiler.',
      'Bu ekosistemdeki tüketicilerin tamamı yalnızca balık türlerinden oluşmaktadır.',
      'Besin zincirindeki enerji akışı üreticiden son tüketiciye doğru gerçekleşir.',
    ],
    correctIndex: 2,
  },
  {
    id: 'lgs-2025-fen-05',
    year: 2025,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 5,
    kazanim: 'Fotosentez ve solunumda gaz değişimi',
    question:
      'İçinde saksı bitkisi, karbondioksit algılayıcısı ve oksijen algılayıcısı bulunan ağzı kapalı cam fanus, 24 saat boyunca kesintisiz ve güçlü biçimde aydınlatılıyor. Bitkinin yalnızca yeşil yapraklı olduğu ve fotosentez hızının solunum hızından fazla olduğu bilindiğine göre deney süresince fanus içindeki;\nI. Karbondioksit miktarı azalır.\nII. Oksijen miktarı artar.\nIII. Toplam gaz kütlesi sıfırlanır.\nifadelerinden hangileri gerçekleşir?',
    options: ['Yalnız I', 'I ve II', 'II ve III', 'I, II ve III'],
    correctIndex: 1,
  },
  {
    id: 'lgs-2025-fen-06',
    year: 2025,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 6,
    kazanim: 'Madde döngüleri (Azot döngüsü)',
    visual: {
      type: 'svg-diagram',
      variant: 'carbon-cycle',
      title: 'Ekosistemde Azot Döngüsü Şeması',
      caption: 'Bitki ve hayvan atıkları ayrıştırıcılar tarafından toprağa azotlu bileşik olarak kazandırılır.',
      aiDescription:
        'Azot döngüsünde atmosferdeki azot yıldırım ve azot bağlayıcı bakterilerle toprağa geçer; bitki ve hayvan kalıntıları ise ayrıştırıcı mikroorganizmalar aracılığıyla topraktaki azot bileşiklerine dönüştürülür.',
    },
    question:
      'Azot döngüsü şeması incelendiğinde ayrıştırıcı mikroorganizmaların doğadaki temel işlevi hakkında aşağıdakilerden hangisi söylenebilir?',
    options: [
      'Atmosferdeki serbest azotu doğrudan yapraklara bağlarlar.',
      'Güneş ışığını kullanarak toprağa yalnızca oksijen gazı verirler.',
      'Sadece etçil canlıların dokularındaki karbonu yok ederler.',
      'Canlı kalıntı ve atıklarını parçalayarak toprağa azotlu bileşikler kazandırırlar.',
    ],
    correctIndex: 3,
  },
  {
    id: 'lgs-2025-fen-07',
    year: 2025,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 7,
    kazanim: 'Küresel iklim değişikliği ve karbon ayak izi',
    visual: {
      type: 'line-chart',
      title: 'Yıllara Göre Atmosferdeki Ortalama CO₂ Yoğunluğu (ppm)',
      xLabels: ['1970', '1980', '1990', '2000', '2010'],
      series: [{ name: 'CO₂ (ppm)', color: '#ef4444', points: [325, 338, 354, 369, 390] }],
      aiDescription:
        '1970 den 2010 yılına kadar atmosferdeki ortalama karbondioksit derişiminin 325 ppm den 390 ppm e sürekli yükseldiğini gösteren çizgi grafiği.',
    },
    question:
      'Grafikte gösterilen atmosferdeki karbondioksit artışının nedenleri arasında aşağıdakilerden hangisi sayılamaz?',
    options: [
      'Çok yıllık yeşil bitkilerin geniş alanlara dikilmesi',
      'Fosil yakıt tüketiminin sanayileşme ile artması',
      'Ormanlık alanların tahrip edilerek azalması',
      'Motorlu taşıt kullanımının yaygınlaşması',
    ],
    correctIndex: 0,
  },
  {
    id: 'lgs-2025-fen-08',
    year: 2025,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 8,
    kazanim: 'Sıvı basıncının yoğunluğa bağlılığı',
    question:
      'Bir öğrenci sıvı basıncının sıvının yoğunluğuna bağlı olup olmadığını test etmek istiyor. Birinci düzenekte özdeş behere 100 mL saf su koyup tabana yakın belirli bir derinliğe basınç ölçer yerleştiriyor. Kontrol değişkenlerini sabit tutmak isteyen öğrenci, ikinci özdeş behere aşağıdakilerden hangisini hazırlamalıdır?',
    options: [
      'Daha derine daldırılmış basınç ölçer ve 200 mL saf su',
      'Aynı derinlikte basınç ölçer ve 200 mL saf su',
      'Daha sığ konuma yerleştirilmiş basınç ölçer ve 100 mL zeytinyağı',
      'Aynı derinliğe yerleştirilmiş basınç ölçer ve 100 mL zeytinyağı',
    ],
    correctIndex: 3,
  },
  {
    id: 'lgs-2025-fen-09',
    year: 2025,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 9,
    kazanim: 'Katı basıncı ve temas yüzeyi ilişkisi',
    question:
      'Ağırlığı ihmal edilen dar plastik halkalar üzerine asılan özdeş bir perde, yumuşak sünger bir borunun üzerinde derin çukurlar oluşturmaktadır. Sünger üzerindeki iz derinliğini azaltmak isteyen bir kişi:\nI. Aynı perde yerine daha ağır bir perde asmak\nII. Halkaların sayısını azaltarak daha az noktadan asmak\nIII. Ağırlığı ihmal edilen daha geniş yüzeyli halkalar kullanmak\nişlemlerinden hangilerini tek başına yaparsa amacına ulaşır?',
    options: ['Yalnız II', 'Yalnız III', 'I ve II', 'II ve III'],
    correctIndex: 1,
  },
  {
    id: 'lgs-2025-fen-10',
    year: 2025,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 10,
    kazanim: 'Mevsimlerin oluşumu ve yarım küre karşılaştırması',
    visual: {
      type: 'table',
      title: 'K ve L Şehirlerinin Aylık Ortalama Sıcaklıkları (°C)',
      headers: ['Şehir', 'Ocak', 'Haziran', 'Aralık'],
      rows: [
        ['K Şehri', '7 °C', '27 °C', '6 °C'],
        ['L Şehri', '19 °C', '-1 °C', '18 °C'],
      ],
      aiDescription:
        'K şehrinde Ocak ayında 7 °C iken Haziran ayında 27 °C ye yükseliyor (Kuzey Yarım Küre). L şehrinde ise Ocak ayında 19 °C iken Haziran ayında -1 °C ye düşüyor (Güney Yarım Küre).',
    },
    question:
      'Farklı yarım kürelerde yer alan K ve L şehirlerinin tabloda verilen ortalama sıcaklık değerlerine göre, bu şehirlerin yarım kürelerinin farklı olduğunu kanıtlayan temel gözlem aşağıdakilerden hangisidir?',
    options: [
      'Aralık ayında iki şehirde de sıcaklıkların sıfırın üzerinde olması',
      'İki şehirdeki en yüksek sıcaklık değerlerinin birbirinden farklı olması',
      'Ocaktan hazirana gidilirken K şehrinde sıcaklık artarken L şehrinde azalması',
      'Her iki şehirde de ocak ve aralık sıcaklıklarının birbirine yakın olması',
    ],
    correctIndex: 2,
  },
  {
    id: 'lgs-2025-fen-11',
    year: 2025,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 11,
    kazanim: 'Eğik düzlemde kuvvet kazancı',
    question:
      'Bir binanın girişinden 1. kata çıkan rampanın eğim açısı ile 2. kata çıkan daha uzun rampanın eğim açısı birbirine eşittir. Özdeş koliler bu iki rampadan sabit hızla yukarı itildiğinde (sürtünmeler önemsiz):\nI. İki rampada da kolileri dengeleyen kuvvetler eşittir.\nII. Her iki rampa da kuvvetten kazanç sağlar.\nIII. 2. kata çıkarken kuvvet kazancı daha fazladır.\nyargılarından hangileri doğrudur?',
    options: ['Yalnız I', 'Yalnız II', 'I ve II', 'II ve III'],
    correctIndex: 2,
  },
  {
    id: 'lgs-2025-fen-12',
    year: 2025,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 12,
    kazanim: 'Çıkrık mekanizması ve kuvvet kazancı',
    visual: {
      type: 'svg-diagram',
      variant: 'pulley-system',
      title: 'İki Farklı Çıkrık Düzeneği',
      caption: 'Şekil I de kol kasnağın yan yüzüne eksene paralel, Şekil II de kasnağın kenarına dik olarak yerleştirilmiştir.',
      aiDescription:
        'Aynı yükleri kaldıran iki çıkrık düzeneğinde yükler merkezdeki silindirlere sarılıdır. Kasnakların ve silindirlerin yarıçapları eşittir. Kuvvet kolunu artırarak kuvvetten daha fazla kazanç sağlamak için yükün sarılı olduğu silindirin yarıçapının küçültülmesi her iki düzenekte de işe yarar.',
    },
    question:
      'Özdeş yüklerin kaldırıldığı iki farklı çıkrık düzeneğinde, kolun boyunu veya kasnak/silindir boyutlarını değiştirerek her iki düzenekte de kuvvet kazancını kesinlikle artırmak isteyen bir öğrenci:\nI. Çubukların boyunu uzatmak\nII. Kasnakların yarıçapını küçültmek\nIII. Yükün sarıldığı iç silindirlerin yerine daha küçük yarıçaplı silindirler takmak\nişlemlerinden hangilerini yapmalıdır?',
    options: ['Yalnız I', 'Yalnız III', 'I ve III', 'II ve III'],
    correctIndex: 1,
  },
  {
    id: 'lgs-2025-fen-13',
    year: 2025,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 13,
    kazanim: 'Elektrik yükleri ve elektrostatik etkileşim',
    question:
      'Bir fabrika bacasındaki toz tutucu sistemde, yükleyici ızgaranın arızalanması nedeniyle toz tanecikleri bacadan nötr hâlde yükselmekte, ancak pozitif (+) yüklü toplayıcı levhalar yine de bir miktar tozu kendine çekip tutabilmektedir. Bu durum aşağıdakilerden hangisiyle açıklanabilir?\nI. Nötr cisimler birbirini kuvvetle çeker.\nII. Yüklü cisimler nötr cisimleri çeker.\nIII. Aynı cins yükler birbirini çeker.',
    options: ['Yalnız II', 'Yalnız III', 'I ve II', 'II ve III'],
    correctIndex: 0,
  },
  {
    id: 'lgs-2025-fen-14',
    year: 2025,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 14,
    kazanim: 'Elektriklenmiş cisimlerin birbirine uyguladığı kuvvetler',
    visual: {
      type: 'svg-diagram',
      variant: 'electroscope-spheres',
      title: 'P ve R Çubuklarının K, L, M Parçacıklarına Etkisi',
      caption: 'P çubuğu K yi iter, L ve M yi çeker. R çubuğu K ve M yi çeker, L yi iter.',
      aiDescription:
        'P yüklü çubuğu K yi ittiğine göre P ile K aynı işaretlidir. R yüklü çubuğu L yi ittiğine göre R ile L aynı işaretlidir. P, L yi ve R, K yi çektiğine göre P ile R zıt yüklüdür. M parçacığı ise hem P hem R tarafından çekildiğinden nötrdür.',
    },
    question:
      'Serbest düşen K, L ve M plastik parçacıklarına yaklaştırılan yüklü P çubuğu K yi iterken L ve M yi çekiyor. Aynı parçacıklar yüklü R çubuğunun yanından geçerken R çubuğu K ve M yi çekip L yi itiyor. Buna göre K, L ve M nin yük durumları aşağıdakilerden hangisi olabilir?',
    options: [
      'K: Nötr, L: (+), M: (−)',
      'K: (+), L: (+), M: (−)',
      'K: (−), L: Nötr, M: (+)',
      'K: (+), L: (−), M: Nötr',
    ],
    correctIndex: 3,
  },
  {
    id: 'lgs-2025-fen-15',
    year: 2025,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 15,
    kazanim: 'Elektrik enerjisinin hareket enerjisine dönüşümü',
    question:
      'Elektrik enerjisinin hareket enerjisine dönüşümünü göstermek için kurulan üç düzenek şöyledir:\nI. Pil ve anahtar bağlı elektrik motoru, miline sarılı iplerle bir silgiyi yukarı kaldırır.\nII. El ile döndürülen dinamo kolu sayesinde küçük bir ampul ışık verir.\nIII. Üflenerek döndürülen rüzgâr gülü, miline bağlı silgiyi yukarı çeker.\nBu düzeneklerden hangileri öğrencinin amacına uygun olarak tasarlanmıştır?',
    options: ['Yalnız I', 'Yalnız II', 'I ve II', 'I ve III'],
    correctIndex: 0,
  },
  {
    id: 'lgs-2025-fen-16',
    year: 2025,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 16,
    kazanim: 'Periyodik sistemde element sınıfları',
    visual: {
      type: 'svg-diagram',
      variant: 'periodic-snippet',
      title: 'Periyodik Sistem Kesiti',
      caption: 'Koyu taralı kareler yarı metalleri, sağdaki açık kareler ametalleri ve soygazları göstermektedir.',
      aiDescription:
        'Periyodik sistemin sağ bölümündeki 13-18. grupları gösteren kesitte 2. ve 3. periyottaki yarı metal elementlerinin hemen sağındaki komşu elementlerin tamamı ametal sınıfındadır.',
    },
    question:
      'Periyodik sistemin verilen kesitinde aynı periyotta komşu olan iki elementten grup numarası küçük olanın yarı metal olduğu bilinmektedir. Buna göre grup numarası büyük olan diğer elementin aşağıdakilerden hangisi kesinlikle belirlenebilir?',
    options: ['Atom numarası', 'Periyot numarası', 'Element sınıfı', 'Grup numarası'],
    correctIndex: 2,
  },
  {
    id: 'lgs-2025-fen-17',
    year: 2025,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 17,
    kazanim: 'Fiziksel ve kimyasal değişimler',
    question:
      'Kapalı bir deney tüpündeki katı iyot kristalleri ısıtıldığında tüpün içi mor renkli iyot gazıyla doluyor. Tüpün üst kısmına buz konulduğunda ise gaz tanecikleri soğuk yüzeyde tekrar katı iyot kristallerine dönüşüyor. Bu deneyle ilgili aşağıdakilerden hangisi doğrudur?',
    options: [
      'Isıtma sırasında yeni atomlar oluşarak gaz hâline geçmiştir.',
      'Hem ısınma hem de soğuma sırasında maddenin iç yapısı korunmuştur.',
      'Buz temasında iyot kimyasal bir tepkimeye girerek parçalanmıştır.',
      'Deney sonunda tüpteki toplam kütle başlangıca göre yarıya inmiştir.',
    ],
    correctIndex: 1,
  },
  {
    id: 'lgs-2025-fen-18',
    year: 2025,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 18,
    kazanim: 'Asitler, bazlar ve ayıraçlar',
    visual: {
      type: 'table',
      title: 'Ayıraçların Asit ve Baz Ortamındaki Renkleri',
      headers: ['Ayıraç', 'Asit Ortamda', 'Baz Ortamda'],
      rows: [
        ['Metil Oranj', 'Kırmızı', 'Sarı'],
        ['Fenolftalein', 'Renksiz', 'Kırmızı'],
        ['Timol Mavisi', 'Sarı', 'Mavi'],
      ],
      aiDescription:
        'Metil oranj asitte kırmızı bazda sarı; fenolftalein asitte renksiz bazda kırmızı; timol mavisi asitte sarı bazda mavi renk verir.',
    },
    question:
      'Üç farklı kaba konulan K, L, M sulu çözeltilerinden K ye metil oranj damlatıldığında kırmızı, L ye fenolftalein damlatıldığında kırmızı, M ye timol mavisi damlatıldığında mavi renk gözleniyor. Buna göre bu çözeltilerle ilgili aşağıdakilerden hangisi doğrudur?',
    options: [
      'K ve L çözeltilerinin pH değeri 7 den küçüktür.',
      'K çözeltisi bazik, M çözeltisi asidik özellik taşır.',
      'L ve M çözeltilerinin ikisinin de pH değeri 7 den büyüktür.',
      'Üç çözelti de nötr özellik göstermektedir.',
    ],
    correctIndex: 2,
  },
  {
    id: 'lgs-2025-fen-19',
    year: 2025,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 19,
    kazanim: 'Isı alışverişi ve öz ısı kavramı',
    question:
      'İçlerinde kütleleri ve ilk sıcaklıkları bilinmeyen sular bulunan özdeş iki behere, eşit kütlede ve eşit ilk sıcaklıktaki özdeş iki metal küre bırakılıyor. Yeterince beklendikten sonra iki kürenin de sıcaklığının eşit miktarda azaldığı ölçülüyor. Isı alışverişi yalnızca su ile küreler arasında gerçekleştiğine göre:\nI. İki kapta bulunan suların ilk sıcaklıkları kesinlikle eşittir.\nII. Her iki kaptaki suların aldığı ısı miktarları eşittir.\nIII. Suların son sıcaklık artışı mutlaka aynıdır.\nyargılarından hangileri kesinlikle doğrudur?',
    options: ['Yalnız II', 'Yalnız I', 'I ve II', 'II ve III'],
    correctIndex: 0,
  },
  {
    id: 'lgs-2025-fen-20',
    year: 2025,
    section: 'sayisal',
    subjectId: 'fen',
    questionNumber: 20,
    kazanim: 'Hâl değişimi sıcaklıklarının karşılaştırılması',
    question:
      'Saf K katısı başlangıçtan itibaren sürekli ısıtılırken, saf L gazı ise sürekli soğutuluyor. Süreç boyunca K maddesi de L maddesi de ikişer kez hâl değiştiriyor. K nın ilk hâl değişim sıcaklığının (erime sıcaklığı), L nin ilk hâl değişim sıcaklığına (yoğuşma sıcaklığı) eşit olduğu belirleniyor. Buna göre:\nI. K nin kaynama noktası L nin kaynama noktasından küçüktür.\nII. İki maddenin de aynı sıcaklıkta katı hâlde bulunabildiği sıcaklık değerleri vardır.\nIII. K nin donma sıcaklığı L nin donma sıcaklığından büyüktür.\nyargılarından hangileri kesinlikle doğrudur?',
    options: ['Yalnız I', 'Yalnız II', 'I ve III', 'II ve III'],
    correctIndex: 3,
  },
];
