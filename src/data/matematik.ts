import { TopicUnit } from '../types/curriculum';

export const MATEMATIK_UNITS: TopicUnit[] = [
  {
    id: 'mat-1',
    subjectId: 'matematik',
    unitNumber: 1,
    unitTitle: '1. Ünite: Çarpanlar ve Katlar',
    topicTitle: 'Asal Çarpanlar, Aralarında Asallık, EBOB ve EKOK',
    summary:
      'Her pozitif tam sayı asal sayıların çarpımı şeklinde yazılabilir. İki veya daha fazla sayının en büyük ortak böleni (EBOB) bütünden parçaya, en küçük ortak katı (EKOK) ise parçadan bütüne giden problemlerde kullanılır.',
    goldenKey:
      'İki doğal sayının çarpımı daima EBOB ile EKOK’larının çarpımına eşittir: A · B = EBOB(A, B) · EKOK(A, B). Aralarında asal sayıların EBOB’u 1, EKOK’u ise çarpımlarına eşittir.',
    keywords: ['asal sayı', 'çarpan ağacı', 'bölen listesi', 'aralarında asal', 'ebob', 'ekok'],
    concepts: [
      {
        title: 'Asal Sayılar ve Asal Çarpanlara Ayırma',
        detail:
          'Yalnızca 1’e ve kendisine bölünebilen 1’den büyük doğal sayılara asal sayı denir (en küçük ve tek çift asal sayı 2’dir). Bir sayının pozitif çarpanları çarpan ağacı veya asal bölen listesi (algoritma) ile bulunur.',
      },
      {
        title: 'Aralarında Asal Sayılar',
        detail:
          '1’den başka ortak pozitif böleni olmayan iki sayı aralarında asaldır (ör. 8 ile 15). Sayıların kendilerinin asal olması gerekmez; ardışık doğal sayılar daima aralarında asaldır.',
      },
      {
        title: 'EBOB ve EKOK Problemleri',
        detail:
          'Çuvaldaki tahılları eşit poşetlere ayırma, tarla çevresine eşit aralıklarla ağaç dikme veya dikdörtgeni karelere bölme "EBOB"; nöbet/zil çalma süreleri, küçük karolardan büyük kare oluşturma veya farklı adımların buluşması "EKOK" problemidir.',
      },
    ],
    rules: [
      {
        title: 'Temel Özdeşlik',
        expression: 'A · B = EBOB(A,B) · EKOK(A,B)',
        description: 'İki sayıdan biri ve EBOB-EKOK biliniyorsa diğer sayı doğrudan bulunur.',
      },
      {
        title: 'Aralarında Asal Durum',
        expression: 'EBOB = 1 · EKOK = A · B',
        description: 'Örneğin 9 ve 16 aralarında asaldır; EKOK(9,16) = 144 olur.',
      },
      {
        title: 'Kat İlişkisi Varsa',
        expression: 'B = k·A ⇒ EBOB = A, EKOK = B',
        description: 'Biri diğerinin tam katı olan iki sayıdan küçük olan EBOB, büyük olan EKOK’tur.',
      },
      {
        title: 'Pozitif Çarpan Sayısı',
        expression: 'N = aˣ · bʸ ⇒ (x+1)(y+1)',
        description: 'Asal çarpanların üslerini 1 artırıp çarpmak toplam pozitif bölen sayısını verir.',
      },
    ],
    workedExample: {
      question:
        'Boyutları 24 cm ve 36 cm olan dikdörtgen şeklindeki bir karton, hiç parça artmayacak biçimde eş büyüklükte ve en büyük alanlı karelere bölünecektir. En az kaç kare elde edilir?',
      steps: [
        'Bütünden parçaya bölme olduğu için karenin bir kenarı EBOB(24, 36) = 12 cm bulunur.',
        'Kısa kenardan 24 ÷ 12 = 2 parça, uzun kenardan 36 ÷ 12 = 3 parça çıkar.',
        'Toplam kare sayısı = 2 × 3 = 6 adet olur.',
      ],
      answer: '6 kare',
    },
    diagramType: 'math-ebob-ekok',
    diagramCaption: 'Asal bölen listesi ile EBOB (ortak bölenler) ve EKOK (tüm bölenler) gösterimi',
    questions: [
      {
        id: 'mat-1-q1',
        question:
          'Aralarında asal iki pozitif tam sayının EKOK’u 120, sayılardan biri 15 olduğuna göre diğer sayı kaçtır?',
        options: ['6', '8', '10', '12'],
        correctIndex: 1,
        explanation:
          'Aralarında asal sayıların EKOK’u çarpımlarına eşittir. 15 × B = 120 ⇒ B = 8 bulunur (15 ve 8 aralarında asaldır).',
      },
      {
        id: 'mat-1-q2',
        question:
          'Bir duraktan A otobüsü 18 dakikada bir, B otobüsü 24 dakikada bir hareket etmektedir. İki otobüs saat 08.00’de birlikte kalktıktan sonra ilk kez saat kaçta yeniden birlikte hareket ederler?',
        options: ['08.42', '09.00', '09.12', '09.36'],
        correctIndex: 2,
        explanation:
          'EKOK(18, 24) = 72 dakikadır. 72 dakika = 1 saat 12 dakika olduğundan 08.00 + 01.12 = 09.12 olur.',
      },
      {
        id: 'mat-1-q3',
        question:
          '72 sayısının asal çarpanlarına ayrılmış biçimi 2ᵃ · 3ᵇ olduğuna göre a + b toplamı kaçtır?',
        options: ['4', '5', '6', '7'],
        correctIndex: 1,
        explanation: '72 = 8 × 9 = 2³ · 3² olduğundan a = 3 ve b = 2; toplam 3 + 2 = 5 olur.',
      },
      {
        id: 'mat-1-q4',
        question:
          'Kenar uzunlukları 48 m ve 60 m olan dikdörtgen bahçenin çevresine köşelere de gelmek şartıyla eşit aralıklarla en az kaç ağaç dikilir?',
        options: ['12', '15', '18', '24'],
        correctIndex: 2,
        explanation:
          'Aralık = EBOB(48, 60) = 12 m. Çevre = 2·(48 + 60) = 216 m. Ağaç sayısı = 216 ÷ 12 = 18 ağaç.',
      },
    ],
  },
  {
    id: 'mat-2',
    subjectId: 'matematik',
    unitNumber: 2,
    unitTitle: '2. Ünite: Üslü İfadeler',
    topicTitle: 'Negatif Üs, Üslü İşlemler, Çözümleme ve Bilimsel Gösterim',
    summary:
      'Üslü ifadelerde tabanın işareti parantez durumuna göre değişir; negatif üs tabanı çarpmaya göre ters çevirir. Çok büyük ve çok küçük sayılar 10’un kuvvetleriyle bilimsel gösterim hâlinde yazılır.',
    goldenKey:
      'Bilimsel gösterimde a · 10ⁿ ifadesindeki katsayı mutlaka 1 ≤ |a| < 10 aralığında olmalıdır. Virgülden sola kaydıkça 10’un üssü artar, sağa kaydıkça azalır.',
    keywords: ['negatif üs', 'üssün üssü', 'bilimsel gösterim', 'çözümleme', 'onun kuvvetleri'],
    concepts: [
      {
        title: 'Tam Sayı, Kesir ve Negatif Üsler',
        detail:
          'Negatif bir sayının parantez dışındaki çift kuvveti pozitif, tek kuvveti negatiftir; ancak parantezsiz (-2)² = -4 olur. Negatif üs işareti değiştirmez, sayıyı ters çevirir: a⁻ⁿ = 1/aⁿ.',
      },
      {
        title: 'Üslü İfadelerde Çarpma, Bölme ve Sıralama',
        detail:
          'Tabanlar aynıysa çarpmada üsler toplanır, bölmede payın üssünden paydanın üssü çıkarılır. Üsler aynıysa tabanlar çarpılır veya bölünür. Sıralama yaparken ya tabanlar ya da üsler eşitlenir.',
      },
      {
        title: 'Ondalık Çözümleme ve Bilimsel Gösterim',
        detail:
          'Virgülün solundaki basamaklar 10⁰, 10¹, 10²...; sağındaki basamaklar 10⁻¹, 10⁻², 10⁻³... ile çarpılarak çözümlenir. Bilimsel gösterim 1 ≤ |a| < 10 · 10ⁿ biçimindedir.',
      },
    ],
    rules: [
      {
        title: 'Üssün Üssü',
        expression: '(aˣ)ʸ = aˣ·ʸ',
        description: 'Örnek: 8⁴ = (2³)⁴ = 2¹² şeklinde taban küçültülür.',
      },
      {
        title: 'Çarpma ve Bölme',
        expression: 'aˣ · aʸ = aˣ⁺ʸ · aˣ / aʸ = aˣ⁻ʸ',
        description: 'Üsler eşitse aˣ · bˣ = (a·b)ˣ kuralı uygulanır.',
      },
      {
        title: 'Negatif Üs',
        expression: '(a/b)⁻ⁿ = (b/a)ⁿ',
        description: 'Örneğin (2/3)⁻² = (3/2)² = 9/4 olur.',
      },
      {
        title: 'Bilimsel Gösterim',
        expression: 'a · 10ⁿ (1 ≤ |a| < 10)',
        description: '0,00045 = 4,5 · 10⁻⁴; 38.000.000 = 3,8 · 10⁷.',
      },
    ],
    workedExample: {
      question:
        'Bir hücrenin çapı 0,000024 milimetredir. Bu uzunluğun metre cinsinden bilimsel gösterimi nedir? (1 m = 1000 mm)',
      steps: [
        '0,000024 mm = 2,4 · 10⁻⁵ mm olur.',
        'Milimetreyi metreye çevirmek için 1000’e (10³) böleriz: 2,4 · 10⁻⁵ ÷ 10³ = 2,4 · 10⁻⁸ m.',
      ],
      answer: '2,4 · 10⁻⁸ m',
    },
    diagramType: 'math-exponents',
    diagramCaption: 'Üs kuralları, negatif üs dönüşümü ve bilimsel gösterim virgül kaydırma ekseni',
    questions: [
      {
        id: 'mat-2-q1',
        question: '(-2)⁴ + (-2³) − (-1)⁷ işleminin sonucu kaçtır?',
        options: ['7', '9', '23', '-7'],
        correctIndex: 1,
        explanation:
          '(-2)⁴ = 16, (-2³) = -8, (-1)⁷ = -1 olur. İşlem: 16 + (-8) − (-1) = 8 + 1 = 9.',
      },
      {
        id: 'mat-2-q2',
        question: '8⁵ · 25⁷ çarpımı kaç basamaklı bir sayıdır?',
        options: ['14', '15', '16', '17'],
        correctIndex: 1,
        explanation:
          '8⁵ = (2³)⁵ = 2¹⁵ ve 25⁷ = (5²)⁷ = 5¹⁴. Çarpım = 2 · 2¹⁴ · 5¹⁴ = 2 · 10¹⁴. 1 + 14 = 15 basamaklıdır.',
      },
      {
        id: 'mat-2-q3',
        question:
          '3 · 10² + 4 · 10⁰ + 7 · 10⁻² + 5 · 10⁻³ şeklinde çözümlenen ondalık gösterim aşağıdakilerden hangisidir?',
        options: ['34,75', '304,075', '304,705', '340,075'],
        correctIndex: 1,
        explanation:
          'Yüzler=3, onlar=0, birler=4, onda birler=0, yüzde birler=7, binde birler=5 ⇒ 304,075.',
      },
      {
        id: 'mat-2-q4',
        question: '4.500.000 sayısının bilimsel gösterimi aşağıdakilerden hangisidir?',
        options: ['45 · 10⁵', '0,45 · 10⁷', '4,5 · 10⁶', '4,5 · 10⁵'],
        correctIndex: 2,
        explanation:
          'Katsayı 1 ile 10 arasında olmalı: 4,5. Virgül 6 basamak sola kaydığı için 4,5 · 10⁶ olur.',
      },
    ],
  },
  {
    id: 'mat-3',
    subjectId: 'matematik',
    unitNumber: 3,
    unitTitle: '3. Ünite: Kareköklü İfadeler',
    topicTitle: 'Tam Kare Sayılar, a√b İşlemleri ve Gerçek Sayılar',
    summary:
      'Karekök alma işlemi alanı verilen bir karenin bir kenar uzunluğunu bulmaktır. Tam kare olmayan kareköklü ifadelerin hangi iki ardışık tam sayı arasında olduğu belirlenir; dört işlem ve gerçek sayılar kümesi (ℕ ⊂ ℤ ⊂ ℚ, ℚ ∪ 𝕀 = ℝ) incelenir.',
    goldenKey:
      'Kareköklü sayılarda toplama ve çıkarma yapabilmek için kök içlerinin mutlaka EŞİT olması gerekir; çarpmada ve bölmede ise katsayılar kendi arasında, kök içleri kendi arasında işlem görür.',
    keywords: ['tam kare', 'karekök', 'a√b', 'ondalık karekök', 'irrasyonel', 'gerçek sayılar'],
    concepts: [
      {
        title: 'Tam Kare Sayılar ve Yaklaşık Değer',
        detail:
          '1, 4, 9, 16, 25, ..., 400 gibi sayılar tam karedir. Örneğin √42 sayısı √36 (6) ile √49 (7) arasındadır ve 36’ya 6 birim, 49’a 7 birim uzaklıkta olduğu için 6’ya daha yakındır.',
      },
      {
        title: 'a√b Biçiminde Yazma ve Dört İşlem',
        detail:
          'Kök dışına çıkarken tam kare çarpan kök dışına alınır (√72 = √(36·2) = 6√2). Kök içine alırken katsayının karesi kök içiyle çarpılır (3√5 = √45). Ondalık sayılar kesre çevrilerek kök dışına çıkarılır (√0,64 = √(64/100) = 0,8).',
      },
      {
        title: 'Gerçek (Reel) Sayılar Kümesi',
        detail:
          'a/b (b ≠ 0) şeklinde yazılabilen tüm sayılar Rasyonel (ℚ), yazılamayan devirsiz sonsuz ondalık sayılar ve kök dışına tam çıkamayan ifadeler (√2, √5, π) İrrasyonel (𝕀) sayılardır. İkisinin birleşimi Gerçek Sayılar (ℝ) kümesini oluşturur.',
      },
    ],
    rules: [
      {
        title: 'Kök Dışına / İçine Alma',
        expression: 'a√b = √(a² · b) (a ≥ 0)',
        description: 'Sıralama yaparken tüm katsayıları kök içine almak hata payını sıfırlar.',
      },
      {
        title: 'Çarpma & Bölme',
        expression: 'a√b · c√d = (a·c)√(b·d)',
        description: 'Aynı kökün çarpımı kökü kaldırır: √a · √a = a (a ≥ 0).',
      },
      {
        title: 'Toplama & Çıkarma',
        expression: 'x√a ± y√a = (x ± y)√a',
        description: 'Önce kök içleri en sade a√b biçimine getirilir, sonra katsayılar toplanır.',
      },
      {
        title: 'Sayı Kümeleri',
        expression: 'ℕ ⊂ ℤ ⊂ ℚ ve ℚ ∪ 𝕀 = ℝ',
        description: 'Devirli ondalık sayılar (ör. 1,3̅ = 4/3) rasyoneldir; π sayısı irrasyoneldir.',
      },
    ],
    workedExample: {
      question: '√75 + √48 − √12 işleminin en sade sonucu nedir?',
      steps: [
        '√75 = √(25·3) = 5√3',
        '√48 = √(16·3) = 4√3 ve √12 = √(4·3) = 2√3',
        '5√3 + 4√3 − 2√3 = (5 + 4 − 2)√3 = 7√3 bulunur.',
      ],
      answer: '7√3',
    },
    diagramType: 'math-roots',
    diagramCaption: 'Sayı doğrusu üzerinde karekök kestirimi ve Gerçek Sayılar (ℝ) Venn şeması',
    questions: [
      {
        id: 'mat-3-q1',
        question: '√85 sayısı hangi iki ardışık tam sayı arasındadır ve hangisine daha yakındır?',
        options: [
          '8 ile 9 arasında, 9’a yakın',
          '9 ile 10 arasında, 9’a yakın',
          '9 ile 10 arasında, 10’a yakın',
          '8 ile 9 arasında, 8’e yakın',
        ],
        correctIndex: 1,
        explanation:
          '81 < 85 < 100 olduğundan 9 ile 10 arasındadır. 85 − 81 = 4, 100 − 85 = 15 olduğu için 9’a daha yakındır.',
      },
      {
        id: 'mat-3-q2',
        question: '√0,09 + √1,44 işleminin sonucu kaçtır?',
        options: ['1,5', '1,7', '2,1', '0,45'],
        correctIndex: 0,
        explanation: '√0,09 = 0,3 ve √1,44 = 1,2 olduğundan 0,3 + 1,2 = 1,5 olur.',
      },
      {
        id: 'mat-3-q3',
        question: 'Aşağıdaki sayılardan hangisi İRRASYONEL bir sayıdır?',
        options: ['√1,21', '0,27̅', '√24', '-5/3'],
        correctIndex: 2,
        explanation:
          '√1,21 = 1,1 ve 0,27̅ devirli ondalık sayı rasyoneldir; √24 = 2√6 kök dışına tam çıkamadığı için irrasyoneldir.',
      },
      {
        id: 'mat-3-q4',
        question: '3√5, 2√11 ve 6 sayılarının küçükten büyüğe doğru sıralanışı hangisidir?',
        options: [
          '6 < 2√11 < 3√5',
          '2√11 < 6 < 3√5',
          '3√5 < 2√11 < 6',
          '6 < 3√5 < 2√11',
        ],
        correctIndex: 0,
        explanation:
          '6 = √36, 2√11 = √44, 3√5 = √45 olduğundan √36 < √44 < √45 yani 6 < 2√11 < 3√5.',
      },
    ],
  },
  {
    id: 'mat-4',
    subjectId: 'matematik',
    unitNumber: 4,
    unitTitle: '4. Ünite: Veri Analizi',
    topicTitle: 'Çizgi, Sütun ve Daire Grafikleri — Grafik Dönüşümleri',
    summary:
      'Verilerin zamana bağlı değişimi çizgi grafiğiyle, kategorik karşılaştırması sütun grafiğiyle, bir bütün içindeki payları ise daire grafiğiyle gösterilir. LGS’de en sık daire grafiği merkez açısı (360°) ile sütun/yüzde verileri arasındaki dönüşümler sorulur.',
    goldenKey:
      'Daire grafiğinin tamamı daima 360° ve %100’dür. Orantı kurarken: (İstenen Veri / Toplam Veri) = (Merkez Açı / 360°) = (Yüzde / 100) eşitliği her soruyu çözer!',
    keywords: ['çizgi grafiği', 'sütun grafiği', 'daire grafiği', 'merkez açı', '360 derece', 'veri dönüşümü'],
    concepts: [
      {
        title: 'Grafik Türlerinin Seçimi',
        detail:
          'Sıcaklık veya üretim gibi zamana bağlı artış-azalışları izlemek için Çizgi Grafiği; sınıfların kitap sayısı gibi grupları kıyaslamak için Sütun Grafiği; bir bütünü oluşturan parçaların oranını görmek için Daire Grafiği tercih edilir.',
      },
      {
        title: 'Daire Grafiğinde Açı ve Yüzde Hesabı',
        detail:
          'Toplam veri miktarı 360° ile eşleştirilir. Örneğin toplam 180 öğrencide 45 kişilik grubun merkez açısı (45/180) × 360° = 90° olur. Yüzde olarak ise %25’e karşılık gelir.',
      },
      {
        title: 'Grafikler Arası Geçiş',
        detail:
          'Önce daire grafiğindeki açıların en büyük ortak böleni (EBOB) bulunarak en sade katlar (k) belirlenebilir; ardından sütun grafiğindeki gerçek değerlerle k değeri hesaplanır.',
      },
    ],
    rules: [
      {
        title: 'Açı Formülü',
        expression: 'Açı = (Parça / Bütün) · 360°',
        description: 'Tüm dilimlerin merkez açıları toplamı daima 360° olmalıdır.',
      },
      {
        title: 'Yüzde – Açı Geçişi',
        expression: '%1 = 3,6° · %10 = 36° · %25 = 90°',
        description: 'Yüzdeyi 3,6 ile çarpmak doğrudan merkez açıyı verir.',
      },
      {
        title: 'Aritmetik Ortalama',
        expression: 'Ortalama = Veri Toplamı / Veri Sayısı',
        description: 'Sütun ve çizgi grafiklerinden yeni durum yorumlamada kullanılır.',
      },
    ],
    workedExample: {
      question:
        'Bir kitaplıkta 40 Roman, 30 Hikâye ve 50 Şiir kitabı bulunmaktadır. Bu veriler daire grafiğiyle gösterilirse Roman kitaplarına ait merkez açı kaç derece olur?',
      steps: [
        'Toplam kitap sayısı = 40 + 30 + 50 = 120 kitap.',
        '120 kitap 360° ise 1 kitap 360 ÷ 120 = 3° olur.',
        '40 Roman kitabı = 40 × 3° = 120° merkez açıya sahiptir.',
      ],
      answer: '120°',
    },
    diagramType: 'math-data',
    diagramCaption: 'Sütun grafiği ve 360° daire grafiği arası orantı dönüşümü',
    questions: [
      {
        id: 'mat-4-q1',
        question:
          'Bir okuldaki 720 öğrencinin %35’i futbol kursuna katılmaktadır. Bu veri daire grafiğinde gösterildiğinde futbol kursunun merkez açısı kaç derece olur?',
        options: ['108°', '126°', '135°', '144°'],
        correctIndex: 1,
        explanation: '%100 = 360° olduğundan %1 = 3,6° olur. %35 = 35 × 3,6° = 126° bulunur.',
      },
      {
        id: 'mat-4-q2',
        question:
          'Bir hafta boyunca günlük çözülen soru sayısındaki artış ve azalış eğilimini en net şekilde göstermek için hangi grafik türü seçilmelidir?',
        options: ['Daire grafiği', 'Çizgi grafiği', 'Sütun grafiği', 'Venn şeması'],
        correctIndex: 1,
        explanation:
          'Zamana bağlı sürekli değişimi ve artış-azalış eğilimini göstermede çizgi grafiği en uygundur.',
      },
      {
        id: 'mat-4-q3',
        question:
          'Bir daire grafiğinde A, B ve C ürünlerinin merkez açıları sırasıyla 150°, 120° ve 90°’dir. C ürününden 36 adet üretildiğine göre toplam ürün sayısı kaçtır?',
        options: ['108', '120', '144', '180'],
        correctIndex: 2,
        explanation:
          '90° tüm dairenin 1/4’üdür. 1/4’ü 36 adet olan bütünün tamamı 36 × 4 = 144 adet olur.',
      },
      {
        id: 'mat-4-q4',
        question:
          'Sütun grafiğine göre bir mağazada Pazartesi 25, Salı 35, Çarşamba 30, Perşembe 50 adet satış yapılmıştır. Bu 4 günün günlük ortalama satışı kaçtır?',
        options: ['32', '35', '38', '40'],
        correctIndex: 1,
        explanation: 'Toplam = 25 + 35 + 30 + 50 = 140. Ortalama = 140 ÷ 4 = 35 adet.',
      },
    ],
  },
  {
    id: 'mat-5',
    subjectId: 'matematik',
    unitNumber: 5,
    unitTitle: '5. Ünite: Basit Olayların Olma Olasılığı',
    topicTitle: 'Olası Durumlar, Eş Olasılık ve Olasılık Hesabı',
    summary:
      'Bir deneyde elde edilebilecek her sonuca çıktı, tüm çıktıların kümesine örnek uzay ve istenen alt kümeye olay denir. Tüm çıktıların gerçekleşme şansı eşitse bu olaya eş olasılıklı olay denir ve olasılık değeri 0 ile 1 arasında yer alır.',
    goldenKey:
      'Bir olayın gerçekleşme olasılığı ile gerçekleşmeme olasılığının toplamı daima 1’dir: P(A) + P(A′) = 1. İmkânsız olayın olasılığı 0, kesin olayın olasılığı 1’dir.',
    keywords: ['olasılık', 'çıktı', 'olay', 'eş olasılık', 'kesin olay', 'imkansız olay', 'tümleyen'],
    concepts: [
      {
        title: 'Temel Kavramlar ve Eş Olasılık',
        detail:
          'Hilesiz bir zar atıldığında olası durum sayısı 6’dır ve her yüzün gelme olasılığı 1/6 ile eş olasılıklıdır. Özdeş olmayan veya sayıları farklı toplar bulunan torbada ise farklı renklerin gelme olasılıkları eşit değildir.',
      },
      {
        title: 'Olasılık Hesaplama Formülü',
        detail:
          'P(A) = İstenilen Olası Durumların Sayısı / Tüm Olası Durumların Sayısı. Elde edilen kesir mutlaka 0 ≤ P(A) ≤ 1 aralığındadır.',
      },
      {
        title: 'Kesin, İmkânsız ve Tümleyen Olaylar',
        detail:
          'İçinde yalnızca kırmızı toplar olan torbadan kırmızı gelmesi kesin olay (1), mavi gelmesi imkânsız olaydır (0). Bir torbadan çekilen topun sarı olmama olasılığı = 1 − P(Sarı).',
      },
    ],
    rules: [
      {
        title: 'Temel Olasılık Formülü',
        expression: 'P(A) = s(A) / s(E)',
        description: 'İstenen durum sayısının tüm olası durum sayısına oranıdır.',
      },
      {
        title: 'Olasılık Sınırları',
        expression: '0 ≤ P(A) ≤ 1',
        description: 'Hiçbir olasılık 0’dan küçük veya 1’den (%100’den) büyük olamaz.',
      },
      {
        title: 'Tümleyen Kuralı',
        expression: 'P(A) + P(A′) = 1',
        description: 'Olmama olasılığı sorulduğunda 1’den olma olasılığını çıkarmak pratik çözümdür.',
      },
    ],
    workedExample: {
      question:
        '1’den 20’ye kadar (20 dâhil) numaralandırılmış özdeş kartlar bir torbaya atılıyor. Rastgele çekilen bir kartın üzerindeki sayının tam kare olma olasılığı kaçtır?',
      steps: [
        'Tüm olası durum sayısı = 20.',
        '1 ile 20 arasındaki tam kare sayılar: 1, 4, 9, 16 (4 adet).',
        'Olasılık = 4 / 20 = 1 / 5 bulunur.',
      ],
      answer: '1/5 (%20)',
    },
    diagramType: 'math-probability',
    diagramCaption: '0 ile 1 arasında olasılık ölçeği ve eş olasılıklı örnek uzay gösterimi',
    questions: [
      {
        id: 'mat-5-q1',
        question:
          '"MATEMATİK" kelimesinin harfleri özdeş kartlara yazılıp bir torbaya atılıyor. Rastgele çekilen bir kartta "T" harfi yazma olasılığı kaçtır?',
        options: ['1/9', '2/9', '1/3', '2/7'],
        correctIndex: 1,
        explanation:
          '"MATEMATİK" kelimesinde toplam 9 harf vardır ve bunların 2 tanesi T harfidir. Olasılık = 2/9.',
      },
      {
        id: 'mat-5-q2',
        question:
          'Bir sınıfta 12 kız ve 18 erkek öğrenci vardır. Rastgele seçilen bir öğrencinin kız OLMAMA olasılığı kaçtır?',
        options: ['2/5', '3/5', '1/2', '3/10'],
        correctIndex: 1,
        explanation:
          'Toplam 30 öğrenci vardır. Kız olmama durumu erkek olma durumudur: 18/30 = 3/5.',
      },
      {
        id: 'mat-5-q3',
        question:
          'Hilesiz bir zar atıldığında üst yüze gelen sayının asal sayı olma olasılığı kaçtır?',
        options: ['1/6', '1/3', '1/2', '2/3'],
        correctIndex: 2,
        explanation:
          'Zar yüzlerindeki asal sayılar {2, 3, 5} olmak üzere 3 tanedir. 3/6 = 1/2.',
      },
      {
        id: 'mat-5-q4',
        question:
          'Aşağıdaki ifadelerden hangisi kesinlikle bir İMKÂNSIZ olayı belirtir?',
        options: [
          'Hilesiz bir madeni paranın tura gelmesi',
          'Bir zar atıldığında üst yüze 7 gelmesi',
          'Torbadaki 5 beyaz toptan beyaz gelmesi',
          'Haftanın günlerinden birinin P ile başlaması',
        ],
        correctIndex: 1,
        explanation:
          'Standart bir zarda 1’den 6’ya kadar sayılar olduğundan 7 gelmesi mümkün değildir (olasılık 0).',
      },
    ],
  },
  {
    id: 'mat-6',
    subjectId: 'matematik',
    unitNumber: 6,
    unitTitle: '6. Ünite: Cebirsel İfadeler ve Özdeşlikler',
    topicTitle: 'Cebir Karoları, Üç Temel Özdeşlik ve Çarpanlara Ayırma',
    summary:
      'En az bir bilinmeyen ve işlem içeren ifadeler cebirsel ifadelerdir. Bilinmeyenin her gerçek sayı değeri için doğru olan eşitliklere özdeşlik denir. Tam kare ve iki kare farkı özdeşlikleri çarpanlara ayırmanın temelini oluşturur.',
    goldenKey:
      'Üç temel özdeşliği ezbere bilmelisin: (a+b)² = a² + 2ab + b², (a−b)² = a² − 2ab + b² ve a² − b² = (a−b)(a+b).',
    keywords: ['cebirsel ifade', 'özdeşlik', 'tam kare', 'iki kare farkı', 'çarpanlara ayırma', 'cebir karosu'],
    concepts: [
      {
        title: 'Terim, Katsayı, Sabit Terim ve Çarpma',
        detail:
          '3x² − 5x + 7 ifadesinde terimler 3x², -5x, +7; katsayılar 3, -5, 7; sabit terim +7’dir. İki cebirsel ifade çarpılırken dağılma özelliği uygulanır ve benzer terimler toplanır.',
      },
      {
        title: 'Denklem ile Özdeşlik Farkı',
        detail:
          '2x + 4 = 10 yalnızca x = 3 için sağlandığından denklemdir; 2(x + 3) = 2x + 6 ise her x değeri için doğru olduğundan özdeşliktir.',
      },
      {
        title: 'Özdeşlikler ve Çarpanlara Ayırma',
        detail:
          'Ortak çarpan parantezine alma, tam kare özdeşlikleri ve iki kare farkı yöntemleriyle ifadeler çarpım hâline dönüştürülür.',
      },
    ],
    rules: [
      {
        title: 'İki Terimin Toplamının Karesi',
        expression: '(a + b)² = a² + 2ab + b²',
        description: 'Birincinin karesi + çarpımlarının iki katı + ikincinin karesi.',
      },
      {
        title: 'İki Terimin Farkının Karesi',
        expression: '(a − b)² = a² − 2ab + b²',
        description: 'Ortadaki terimin işareti eksi, son terimin işareti daima artıdır.',
      },
      {
        title: 'İki Kare Farkı',
        expression: 'a² − b² = (a − b)(a + b)',
        description: 'Sayısal hesaplamalarda çok pratiktir: 103² − 97² = (103−97)(103+97) = 6·200 = 1200.',
      },
      {
        title: 'Ortak Çarpan Parantezi',
        expression: 'ax + ay = a(x + y)',
        description: 'Örnek: 6x² − 9x = 3x(2x − 3).',
      },
    ],
    workedExample: {
      question:
        'Bir kenarı x cm olan kare şeklindeki bir kâğıdın köşesinden bir kenarı y cm olan bir kare kesilip atılıyor. Kalan bölgenin alanını veren cebirsel ifadeyi çarpanlarına ayırınız.',
      steps: [
        'Büyük karenin alanı = x², kesilen küçük karenin alanı = y².',
        'Kalan alan = x² − y² olur.',
        'İki kare farkı özdeşliğinden alan = (x − y)(x + y) bulunur.',
      ],
      answer: '(x − y)(x + y)',
    },
    diagramType: 'math-algebra',
    diagramCaption: 'Cebir karolarıyla (a+b)² ve a²−b² özdeşliklerinin geometrik alanı',
    questions: [
      {
        id: 'mat-6-q1',
        question: '(2x − 3)² özdeşliğinin açılımı aşağıdakilerden hangisidir?',
        options: [
          '4x² − 9',
          '4x² − 6x + 9',
          '4x² − 12x + 9',
          '4x² + 12x − 9',
        ],
        correctIndex: 2,
        explanation: '(2x)² − 2·(2x)·3 + 3² = 4x² − 12x + 9.',
      },
      {
        id: 'mat-6-q2',
        question: '9x² − 16y² cebirsel ifadesinin çarpanlara ayrılmış biçimi hangisidir?',
        options: [
          '(3x − 4y)²',
          '(3x − 4y)(3x + 4y)',
          '(9x − 16y)(9x + 16y)',
          '3x(3x − 16y)',
        ],
        correctIndex: 1,
        explanation: '9x² = (3x)² ve 16y² = (4y)² olduğundan iki kare farkıyla (3x − 4y)(3x + 4y) olur.',
      },
      {
        id: 'mat-6-q3',
        question: 'a + b = 10 ve a · b = 21 olduğuna göre a² + b² değeri kaçtır?',
        options: ['58', '79', '100', '42'],
        correctIndex: 0,
        explanation:
          '(a + b)² = a² + 2ab + b² ⇒ 100 = a² + 2(21) + b² ⇒ a² + b² = 100 − 42 = 58.',
      },
      {
        id: 'mat-6-q4',
        question:
          '5x² − 10x + 8 cebirsel ifadesinin katsayılar toplamı ile sabit teriminin toplamı kaçtır?',
        options: ['3', '8', '11', '13'],
        correctIndex: 2,
        explanation:
          'Katsayılar toplamı = 5 − 10 + 8 = 3. Sabit terim = 8. Toplam = 3 + 8 = 11.',
      },
    ],
  },
  {
    id: 'mat-7',
    subjectId: 'matematik',
    unitNumber: 7,
    unitTitle: '7. Ünite: Doğrusal Denklemler',
    topicTitle: 'Koordinat Sistemi, Doğrusal İlişkiler, Grafikler ve Eğim',
    summary:
      'Koordinat sisteminde noktaların yerleri (x, y) sıralı ikilileriyle belirlenir. y = mx + n biçimindeki doğrusal denklemlerin grafikleri çizilir ve bir doğrunun dikey uzunluğunun yatay uzunluğuna oranı olan eğim (m) hesaplanır.',
    goldenKey:
      'y = mx + n denkleminde y tek başına bırakıldığında x’in katsayısı olan "m" doğrudan doğrunun EĞİMİNİ verir. Sağ yatık doğrular pozitif (+), sol yatık doğrular negatif (−) eğimlidir.',
    keywords: ['doğrusal denklem', 'koordinat sistemi', 'sıralı ikili', 'eğim', 'y = mx + n', 'bağımlı değişken'],
    concepts: [
      {
        title: 'Birinci Dereceden Bir Bilinmeyenli Denklemler',
        detail:
          'Rasyonel katsayılı denklemlerde paydalar eşitlenerek bilinmeyen yalnız bırakılır. Günlük yaşam problemleri denklem kurularak çözülür.',
      },
      {
        title: 'Koordinat Sistemi ve Bölgeler',
        detail:
          'Yatay x ekseni (apsis) ve dikey y ekseni (ordinat) orijinde (0,0) dik kesişir. 1. Bölge (+,+), 2. Bölge (-,+), 3. Bölge (-,-), 4. Bölge (+,-) şeklindedir. x ekseni üzerindeki tüm noktaların y’si 0’dır.',
      },
      {
        title: 'Doğru Grafikleri ve Eğim (m)',
        detail:
          'Eğim (m) = Dikey Uzunluk / Yatay Uzunluk. Doğru sağa yatıksa eğim pozitif, sola yatıksa eğim negatiftir. Yatay doğruların (y = c) eğimi 0, dikey doğruların (x = c) eğimi tanımsızdır.',
      },
    ],
    rules: [
      {
        title: 'Eğim Formülü',
        expression: 'm = Dikey / Yatay',
        description: 'ax + by + c = 0 doğrusunun eğimi m = -a/b ile de hızlıca bulunur.',
      },
      {
        title: 'Eksenleri Kesen Noktalar',
        expression: 'x = 0 ⇒ y ekseni · y = 0 ⇒ x ekseni',
        description: 'Doğru grafiği çizilirken x = 0 ve y = 0 verilerek iki nokta bulunur.',
      },
      {
        title: 'Orijinden Geçen Doğru',
        expression: 'y = mx (Sabit terim yok)',
        description: 'Sabit terimi 0 olan doğrular mutlaka (0, 0) noktasından geçer.',
      },
    ],
    workedExample: {
      question: '2x − 4y + 12 = 0 doğrusunun eğimi kaçtır?',
      steps: [
        'Denklemde y’yi tek başına bırakalım: 4y = 2x + 12',
        'Her iki tarafı 4’e bölelim: y = (2/4)x + 3 ⇒ y = (1/2)x + 3',
        'x’in katsayısı olan eğim m = 1/2 bulunur.',
      ],
      answer: '1/2',
    },
    diagramType: 'math-linear',
    diagramCaption: 'Kartezyen koordinat sistemi bölgeleri ve y = mx + n doğrusunun eğimi',
    questions: [
      {
        id: 'mat-7-q1',
        question: 'A(a − 3, 2b + 6) noktası koordinat sisteminin orijini ise a + b toplamı kaçtır?',
        options: ['0', '3', '-3', '6'],
        correctIndex: 0,
        explanation: 'Orijin (0, 0) olduğundan a − 3 = 0 ⇒ a = 3 ve 2b + 6 = 0 ⇒ b = -3. Toplam 3 + (-3) = 0.',
      },
      {
        id: 'mat-7-q2',
        question: '3y + 6x = 18 doğrusunun eğimi kaçtır?',
        options: ['2', '-2', '1/2', '-6'],
        correctIndex: 1,
        explanation: '3y = -6x + 18 ⇒ y = -2x + 6 olduğundan eğim m = -2 olur.',
      },
      {
        id: 'mat-7-q3',
        question:
          'Bir rampanın yatay uzunluğu 12 metre, dikey yüksekliği 3 metre olduğuna göre rampanın eğimi yüzde kaçtır?',
        options: ['%20', '%25', '%30', '%40'],
        correctIndex: 1,
        explanation: 'Eğim = 3/12 = 1/4 = 25/100 = %25.',
      },
      {
        id: 'mat-7-q4',
        question:
          'Aşağıdaki doğrusal denklemlerden hangisinin grafiği koordinat sisteminde orijinden (0,0) geçer?',
        options: ['y = 3x + 1', 'x + y = 5', 'y = -4x', 'y = 7'],
        correctIndex: 2,
        explanation:
          'x = 0 yazıldığında y = 0 sonucunu veren tek denklem sabit terimi olmayan y = -4x doğrusudur.',
      },
    ],
  },
  {
    id: 'mat-8',
    subjectId: 'matematik',
    unitNumber: 8,
    unitTitle: '8. Ünite: Eşitsizlikler',
    topicTitle: 'Eşitsizlik Kurma, Sayı Doğrusu ve Çözüm Yöntemleri',
    summary:
      'En az, en çok, küçük, büyük gibi ifadeler <, >, ≤, ≥ sembolleriyle matematiksel eşitsizliklere dönüştürülür. Çözüm kümeleri sayı doğrusunda açık veya kapalı noktalarla gösterilir.',
    goldenKey:
      'Bir eşitsizliğin her iki tarafı NEGATİF bir sayıyla çarpılır veya bölünürse eşitsizlik YÖN DEĞİŞTİRİR! (< işareti > olur, ≤ işareti ≥ olur).',
    keywords: ['eşitsizlik', 'sayı doğrusu', 'en az', 'en çok', 'yön değiştirme', 'çözüm kümesi'],
    concepts: [
      {
        title: 'Sözel İfadelerden Eşitsizlik Kurma',
        detail:
          '"En az a" → ≥ a; "En çok b" → ≤ b; "a’dan fazla" → > a; "b’den az" → < b anlamına gelir.',
      },
      {
        title: 'Sayı Doğrusunda Gösterim',
        detail:
          'Dahillik varsa (≤ veya ≥) sınır noktasının içi DOLU daire ile gösterilir; dahillik yoksa (< veya >) sınır noktasının içi BOŞ daire ile gösterilir.',
      },
      {
        title: 'Eşitsizlik Çözme Kuralları',
        detail:
          'Her iki tarafa aynı sayı eklenip çıkarıldığında veya pozitif bir sayıyla çarpılıp bölündüğünde eşitsizliğin yönü değişmez; negatif sayıyla çarpma veya bölmede ise yön tersine döner.',
      },
    ],
    rules: [
      {
        title: 'Negatifle Çarpma/Bölme',
        expression: '-2x < 10 ⇒ x > -5',
        description: 'Her iki taraf -2’ye bölündüğü için < işareti > işaretine dönüşür.',
      },
      {
        title: 'Sayı Doğrusu İçi Dolu/Boş',
        expression: '≤, ≥ → ● (Dolu) · <, > → ○ (Boş)',
        description: 'İçi dolu daire sınır sayısının çözüm kümesine dâhil olduğunu belirtir.',
      },
      {
        title: 'Günlük Hayat Anahtarları',
        expression: '"En az 18 yaş" ⇒ x ≥ 18',
        description: '"Bütçem en fazla 200 TL" ⇒ x ≤ 200 şeklinde modellenir.',
      },
    ],
    workedExample: {
      question: '7 − 3x ≥ 22 eşitsizliğini sağlayan en büyük x tam sayısı kaçtır?',
      steps: [
        '7’yi karşıya atalım: -3x ≥ 22 − 7 ⇒ -3x ≥ 15',
        'Her iki tarafı -3’e bölelim (negatif bölme nedeniyle ≥ yön değiştirip ≤ olur): x ≤ -5.',
        '-5 ve -5’ten küçük tam sayılar içinde en büyüğü -5’tir.',
      ],
      answer: '-5',
    },
    diagramType: 'math-inequality',
    diagramCaption: 'Sayı doğrusunda açık (○) ve kapalı (●) eşitsizlik aralıkları',
    questions: [
      {
        id: 'mat-8-q1',
        question:
          '"Hız sınırı en fazla 90 km/saat olan bir yolda sürüş güvenliği için en az 50 km/saat hızla gidilmelidir." ifadesini gösteren eşitsizlik hangisidir?',
        options: [
          '50 < x < 90',
          '50 ≤ x ≤ 90',
          '50 ≤ x < 90',
          'x > 50',
        ],
        correctIndex: 1,
        explanation:
          '"En az 50" (≥ 50) ve "en fazla 90" (≤ 90) sınırları dâhil olduğundan 50 ≤ x ≤ 90 olur.',
      },
      {
        id: 'mat-8-q2',
        question: '-4x + 5 < 21 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?',
        options: ['x < -4', 'x > -4', 'x < 4', 'x > 4'],
        correctIndex: 1,
        explanation:
          '-4x < 16 ⇒ her iki taraf -4’e bölünürse yön değişir ve x > -4 bulunur.',
      },
      {
        id: 'mat-8-q3',
        question:
          '3(x − 2) ≤ 2x + 1 eşitsizliğini sağlayan en büyük doğal sayı kaçtır?',
        options: ['5', '6', '7', '8'],
        correctIndex: 2,
        explanation: '3x − 6 ≤ 2x + 1 ⇒ x ≤ 7 olduğundan en büyük doğal sayı 7’dir.',
      },
      {
        id: 'mat-8-q4',
        question:
          'Sayı doğrusunda -2 noktasının içi boş, ok yönü ise sola (negatif sonsuza) doğru çizilmişse bu gösterim hangi eşitsizliğe aittir?',
        options: ['x ≤ -2', 'x < -2', 'x > -2', 'x ≥ -2'],
        correctIndex: 1,
        explanation:
          'İçi boş nokta -2’nin dâhil olmadığını, sol ok ise -2’den küçük sayıları gösterir: x < -2.',
      },
    ],
  },
  {
    id: 'mat-9',
    subjectId: 'matematik',
    unitNumber: 9,
    unitTitle: '9. Ünite: Üçgenler',
    topicTitle: 'Yardımcı Elemanlar, Üçgen Eşitsizliği, Çizim ve Pisagor',
    summary:
      'Üçgende kenarortay, açıortay ve yükseklik yardımcı elemanları oluşturur. Üçgenin oluşabilmesi için üçgen eşitsizliği sağlanmalıdır; büyük açının karşısında daima uzun kenar bulunur ve dik üçgenlerde Pisagor bağıntısı (a² + b² = c²) geçerlidir.',
    goldenKey:
      'Bir üçgende herhangi bir kenar uzunluğu, diğer iki kenar uzunluğunun FARKININ MUTLAK DEĞERİNDEN BÜYÜK, TOPLAMINDAN KÜÇÜK olmalıdır: |b − c| < a < b + c.',
    keywords: ['kenarortay', 'açıortay', 'yükseklik', 'üçgen eşitsizliği', 'açı-kenar', 'pisagor', 'özel üçgenler'],
    concepts: [
      {
        title: 'Üçgenin Yardımcı Elemanları',
        detail:
          'Kenarortay (v): köşeyi karşı kenarın orta noktasına birleştirir (ağırlık merkezinde kesişir). Açıortay (n): açıyı iki eş parçaya böler. Yükseklik (h): köşeden karşı kenara inen dikmedir (diklik merkezinde kesişir; geniş açılı üçgende ikisi üçgen dışındadır).',
      },
      {
        title: 'Üçgen Eşitsizliği ve Açı-Kenar Bağıntısı',
        detail:
          '|b − c| < a < b + c sağlanmadan üçgen çizilemez. Aynı üçgende büyük açı karşısında uzun kenar, küçük açı karşısında kısa kenar yer alır. Tek bir üçgenin çizilebilmesi için K-K-K, K-A-K veya A-K-A şartlarından biri gereklidir (A-A-A ile tek üçgen çizilemez).',
      },
      {
        title: 'Pisagor Bağıntısı ve Özel Dik Üçgenler',
        detail:
          'Dik üçgende dik kenarların kareleri toplamı hipotenüsün karesine eşittir: a² + b² = c². Özel dik üçgenler ve katları: (3-4-5), (5-12-13), (8-15-17), (7-24-25).',
      },
    ],
    rules: [
      {
        title: 'Üçgen Eşitsizliği',
        expression: '|b − c| < a < b + c',
        description: 'Üç kenarı verilen çubukların üçgen oluşturup oluşturmayacağını belirler.',
      },
      {
        title: 'Pisagor Bağıntısı',
        expression: 'a² + b² = c²',
        description: 'c hipotenüstür (90°’nin karşısındaki en uzun kenar).',
      },
      {
        title: 'Özel Dik Üçgenler',
        expression: '3-4-5 · 5-12-13 · 8-15-17 · 7-24-25',
        description: 'Bu üçlülerin tam sayı katları da (ör. 6-8-10, 9-12-15) dik üçgen oluşturur.',
      },
      {
        title: 'İkizkenar & Eşkenar Özelliği',
        expression: 'Yükseklik = Açıortay = Kenarortay',
        description: 'Eşkenar üçgende üç yardımcı eleman da tüm köşelerden çakışıktır.',
      },
    ],
    workedExample: {
      question:
        'Bir ABC dik üçgeninde dik kenarlardan biri 9 cm, hipotenüs ise 15 cm’dir. Diğer dik kenar uzunluğu kaç cm’dir?',
      steps: [
        'Pisagor bağıntısı: 9² + x² = 15² ⇒ 81 + x² = 225.',
        'x² = 225 − 81 = 144 ⇒ x = 12 cm (3-4-5 üçgeninin 3 katı olan 9-12-15 üçgeni).',
      ],
      answer: '12 cm',
    },
    diagramType: 'math-triangles',
    diagramCaption: 'Dik üçgende Pisagor bağıntısı (a² + b² = c²) ve yardımcı elemanlar',
    questions: [
      {
        id: 'mat-9-q1',
        question:
          'Kenar uzunlukları 6 cm, 10 cm ve x cm olan bir üçgende x’in alabileceği kaç farklı tam sayı değeri vardır?',
        options: ['9', '10', '11', '12'],
        correctIndex: 2,
        explanation:
          'Üçgen eşitsizliği: 10 − 6 < x < 10 + 6 ⇒ 4 < x < 16. x ∈ {5, 6, ..., 15} olmak üzere 11 tam sayı değeri alır.',
      },
      {
        id: 'mat-9-q2',
        question:
          'Bir ABC üçgeninde m(Â) = 70°, m(B̂) = 50° olduğuna göre kenar uzunluklarının küçükten büyüğe sıralanışı nasıldır?',
        options: ['a < b < c', 'b < c < a', 'c < b < a', 'b < a < c'],
        correctIndex: 1,
        explanation:
          'm(Ĉ) = 180 − (70 + 50) = 60°. Açılar B(50°) < C(60°) < A(70°) olduğundan karşı kenarlar b < c < a olur.',
      },
      {
        id: 'mat-9-q3',
        question:
          'Koordinat sisteminde A(1, 2) ve B(9, 8) noktaları arasındaki en kısa uzaklık kaç birimdir?',
        options: ['8', '10', '12', '14'],
        correctIndex: 1,
        explanation:
          'Yatay fark = 9 − 1 = 8 br, dikey fark = 8 − 2 = 6 br. 6-8-10 özel üçgeninden uzaklık 10 birimdir.',
      },
      {
        id: 'mat-9-q4',
        question:
          'Aşağıdaki bilgilerden hangisi verildiğinde tek bir üçgen ÇİZİLEMEZ?',
        options: [
          'Üç kenar uzunluğu (5 cm, 7 cm, 9 cm)',
          'İki kenarı ve bu kenarlar arasındaki açısı',
          'Yalnızca üç iç açısının ölçüsü (50°, 60°, 70°)',
          'Bir kenarı ve iki ucundaki açıları',
        ],
        correctIndex: 2,
        explanation:
          'Yalnızca üç açısı bilinen sonsuz sayıda benzer üçgen çizilebilir; tek ve belirli bir üçgen oluşmaz.',
      },
    ],
  },
  {
    id: 'mat-10',
    subjectId: 'matematik',
    unitNumber: 10,
    unitTitle: '10. Ünite: Eşlik ve Benzerlik',
    topicTitle: 'Eş Üçgenler (≅), Benzer Üçgenler (~) ve Benzerlik Oranı',
    summary:
      'Karşılıklı açıları eş ve karşılıklı kenarları eşit uzunlukta olan üçgenlere eş üçgenler (≅); karşılıklı açıları eş ve karşılıklı kenar uzunlukları orantılı olan üçgenlere benzer üçgenler (~) denir.',
    goldenKey:
      'ABC ~ DEF yazımında harf sırası çok önemlidir! A açısı D’ye, B açısı E’ye, C açısı F’ye eşittir; benzerlik oranı k = |AB|/|DE| = |BC|/|EF| = |AC|/|DF| biçiminde sıralı yazılır.',
    keywords: ['eşlik', 'benzerlik', 'benzerlik oranı', 'temel benzerlik', 'çevre oranı', 'alan oranı'],
    concepts: [
      {
        title: 'Eşlik ve Benzerlik Ayrımı',
        detail:
          'Benzerlik oranı k = 1 olan tüm benzer şekiller aynı zamanda eştir. Tüm kareler, tüm eşkenar üçgenler ve tüm daireler daima birbirine benzerdir.',
      },
      {
        title: 'Çevre, Yükseklik ve Alan Oranı',
        detail:
          'Benzer iki üçgenin çevrelerinin oranı ve karşılıklı yükseklik, açıortay, kenarortaylarının oranı doğrudan benzerlik oranına (k) eşittir; alanlarının oranı ise benzerlik oranının KARESİNE (k²) eşittir.',
      },
      {
        title: 'Temel Benzerlik (Thales) Teoremi',
        detail:
          'Bir üçgenin bir kenarına paralel çizilen doğru diğer iki kenarı orantılı böler ve küçük üçgenle büyük üçgen benzer olur.',
      },
    ],
    rules: [
      {
        title: 'Kenar ve Çevre Oranı',
        expression: 'Çevre₁ / Çevre₂ = k',
        description: 'Karşılıklı tüm uzunluklar (yükseklik, kenarortay dâhil) k oranındadır.',
      },
      {
        title: 'Alan Oranı',
        expression: 'Alan₁ / Alan₂ = k²',
        description: 'Kenarlar 3 katına çıkarsa üçgenin alanı 3² = 9 katına çıkar.',
      },
      {
        title: 'Sıralı Benzerlik',
        expression: 'ABC ~ KLM ⇒ AB/KL = BC/LM = AC/KM',
        description: 'Harf sırasını bozmadan oran yazmak hatayı engeller.',
      },
    ],
    workedExample: {
      question:
        'Benzerlik oranı 2/5 olan iki benzer üçgenden küçük olanın çevresi 18 cm ise büyük olanın çevresi kaç cm’dir?',
      steps: [
        'Benzer üçgenlerde çevreler oranı doğrudan benzerlik oranına (k) eşittir.',
        '2 / 5 = 18 / Ç_büyük ⇒ 2 · Ç_büyük = 90 ⇒ Ç_büyük = 45 cm.',
      ],
      answer: '45 cm',
    },
    diagramType: 'math-similarity',
    diagramCaption: 'Temel benzerlik (paralel kesen) ve k oranıyla büyüyen benzer üçgenler',
    questions: [
      {
        id: 'mat-10-q1',
        question:
          'ABC ~ DEF ve |AB| = 6 cm, |DE| = 9 cm’dir. ABC üçgeninin alanı 20 cm² olduğuna göre DEF üçgeninin alanı kaç cm²’dir?',
        options: ['30', '40', '45', '50'],
        correctIndex: 2,
        explanation:
          'Benzerlik oranı k = 6/9 = 2/3. Alanlar oranı k² = 4/9 olur. 4/9 = 20/A ⇒ A = 45 cm².',
      },
      {
        id: 'mat-10-q2',
        question:
          'Aşağıdaki geometrik şekil çiftlerinden hangisi HER ZAMAN birbirine benzerdir?',
        options: [
          'İki dikdörtgen',
          'İki ikizkenar üçgen',
          'İki eşkenar üçgen',
          'İki paralelkenar',
        ],
        correctIndex: 2,
        explanation:
          'Tüm eşkenar üçgenlerin açıları 60°-60°-60° ve kenarları birbirine eşit oranlı olduğu için daima benzerdirler.',
      },
      {
        id: 'mat-10-q3',
        question:
          'Boyu 1,5 m olan bir öğrencinin gölgesi 2 m iken aynı anda yanındaki bir ağacın gölgesi 8 m ölçülüyor. Ağacın boyu kaç metredir?',
        options: ['4', '5', '6', '7,5'],
        correctIndex: 2,
        explanation:
          'Güneş ışınları aynı açıyla geldiğinden benzerlik kurulur: 1,5 / 2 = h / 8 ⇒ h = 6 m.',
      },
      {
        id: 'mat-10-q4',
        question:
          'KLM ≅ PRS eş üçgenleri için aşağıdakilerden hangisi kesinlikle doğrudur?',
        options: [
          '|KL| = |RS|',
          'm(L̂) = m(R̂)',
          'Çevreleri farklı olabilir',
          'Benzerlik oranları 2’dir',
        ],
        correctIndex: 1,
        explanation:
          'Eşlikte sıra gereği K↔P, L↔R, M↔S olduğundan L açısı R açısına eşittir ve benzerlik oranı 1’dir.',
      },
    ],
  },
  {
    id: 'mat-11',
    subjectId: 'matematik',
    unitNumber: 11,
    unitTitle: '11. Ünite: Dönüşüm Geometrisi',
    topicTitle: 'Öteleme ve Yansıma Hareketleri (Koordinat Değişimleri)',
    summary:
      'Bir şeklin boyutu ve biçimi değişmeden düzlemde yer değiştirmesine öteleme; bir doğruya (simetri eksenine) göre ayna görüntüsünün alınmasına yansıma denir. Öteleme ve yansıma sonucunda şekil daima kendisiyle eş kalır.',
    goldenKey:
      'A(x, y) noktasının x eksenine göre yansımasında y’nin işareti değişir: A′(x, −y). y eksenine göre yansımasında ise x’in işareti değişir: A′(−x, y)!',
    keywords: ['öteleme', 'yansıma', 'simetri ekseni', 'koordinat değişimi', 'ötelemeli yansıma'],
    concepts: [
      {
        title: 'Öteleme Hareketi',
        detail:
          'Bir A(x, y) noktası a birim sağa (+a) veya sola (-a), b birim yukarı (+b) veya aşağı (-b) ötelendiğinde yeni koordinatlar (x ± a, y ± b) olur. Şeklin duruş yönü değişmez.',
      },
      {
        title: 'Yansıma (Simetri) Hareketi',
        detail:
          'x eksenine göre yansımada (x, y) → (x, −y); y eksenine göre yansımada (x, y) → (−x, y); orijine göre yansımada (x, y) → (−x, −y) olur. Yansımada şeklin duruş yönü tersine döner.',
      },
    ],
    rules: [
      {
        title: 'Öteleme Kuralları',
        expression: 'Sağa/Yukarı (+) · Sola/Aşağı (−)',
        description: 'Yatay öteleme x koordinatını, dikey öteleme y koordinatını değiştirir.',
      },
      {
        title: 'x Eksenine Göre Yansıma',
        expression: 'P(x, y) → P′(x, −y)',
        description: 'Apsis sabit kalır, ordinatın işareti tersine döner.',
      },
      {
        title: 'y Eksenine Göre Yansıma',
        expression: 'P(x, y) → P′(−x, y)',
        description: 'Ordinat sabit kalır, apsisin işareti tersine döner.',
      },
    ],
    workedExample: {
      question:
        'A(-3, 5) noktası 4 birim sağa, 2 birim aşağı ötelendikten sonra x eksenine göre yansıtılıyor. Elde edilen son noktanın koordinatları nedir?',
      steps: [
        '4 birim sağa (+4), 2 birim aşağı (-2) öteleme: (-3 + 4, 5 − 2) = (1, 3).',
        'x eksenine göre yansımada y’nin işareti değişir: (1, -3).',
      ],
      answer: '(1, -3)',
    },
    diagramType: 'math-transform',
    diagramCaption: 'Koordinat sisteminde öteleme ve x / y eksenlerine göre yansıma gösterimi',
    questions: [
      {
        id: 'mat-11-q1',
        question: 'K(4, -7) noktasının y eksenine göre yansıması olan nokta hangisidir?',
        options: ['(4, 7)', '(-4, -7)', '(-4, 7)', '(-7, 4)'],
        correctIndex: 1,
        explanation: 'y eksenine göre yansımada yalnızca x’in işareti değişir: (-4, -7).',
      },
      {
        id: 'mat-11-q2',
        question:
          'M(2, -1) noktası hangi öteleme hareketi uygulanırsa M′(-3, 4) noktasına ulaşır?',
        options: [
          '5 birim sağa, 5 birim yukarı',
          '5 birim sola, 5 birim yukarı',
          '5 birim sola, 3 birim yukarı',
          '1 birim sola, 5 birim aşağı',
        ],
        correctIndex: 1,
        explanation: '2 − 5 = -3 (5 br sola) ve -1 + 5 = 4 (5 br yukarı).',
      },
      {
        id: 'mat-11-q3',
        question:
          'Aşağıdaki büyük harflerden hangisinin hem yatay hem de dikey simetri ekseni vardır?',
        options: ['A', 'M', 'H', 'T'],
        correctIndex: 2,
        explanation: 'H harfi hem yatay hem dikey eksene göre simetriktir.',
      },
      {
        id: 'mat-11-q4',
        question:
          'P(-5, 3) noktasının önce x eksenine göre yansıması, ardından 2 birim yukarı ötelenmesiyle oluşan nokta nedir?',
        options: ['(-5, -1)', '(-5, -5)', '(5, 5)', '(-3, -3)'],
        correctIndex: 0,
        explanation:
          'x eksenine göre yansıma: (-5, -3). 2 birim yukarı (+2): (-5, -3 + 2) = (-5, -1).',
      },
    ],
  },
  {
    id: 'mat-12',
    subjectId: 'matematik',
    unitNumber: 12,
    unitTitle: '12. Ünite: Geometrik Cisimler',
    topicTitle: 'Dik Prizmalar, Dik Dairesel Silindir, Piramit ve Koni',
    summary:
      'Üç boyutlu cisimlerin açınımları, köşe-ayrıt-yüzey sayıları, yüzey alanları ve hacimleri incelenir. Tabanları eş ve paralel olan prizma ile silindirin hacmi "Taban Alanı × Yükseklik" ile bulunur; piramit ve konide ise bu hacmin üçte biri alınır.',
    goldenKey:
      'Dik dairesel silindir açıldığında yan yüzeyi bir DİKDÖRTGEN olur ve bu dikdörtgenin uzun kenarı taban dairesinin çevresine (2πr) eşittir!',
    keywords: ['prizma', 'silindir', 'piramit', 'koni', 'yüzey alanı', 'hacim', 'açınım'],
    concepts: [
      {
        title: 'Dik Prizmalar ve Temel Elemanlar',
        detail:
          'n-gen dik prizmada: Yüz sayısı = n + 2, Ayrıt sayısı = 3n, Köşe sayısı = 2n. Tüm yan yüzler dikdörtgendir. Yüzey Alanı = 2 · Taban Alanı + Yanal Alan; Hacim = Taban Alanı · h.',
      },
      {
        title: 'Dik Dairesel Silindir',
        detail:
          'İki eş daire taban ve bir dikdörtgen yanal yüzeyden oluşur. Yanal Alan = 2πrh, Tüm Alan = 2πr² + 2πrh, Hacim = πr²h.',
      },
      {
        title: 'Piramitler ve Dik Dairesel Koni',
        detail:
          'n-gen piramitte Yüz = n + 1, Ayrıt = 2n, Köşe = n + 1’dir; yan yüzler üçgendir. Dik dairesel koninin açınımında bir daire taban ile bir daire dilimi yanal yüzey bulunur; ana doğru l olmak üzere taban çevresi yay uzunluğuna eşittir (r/l = α/360°).',
      },
    ],
    rules: [
      {
        title: 'Silindir Yüzey Alanı & Hacmi',
        expression: 'A = 2πr² + 2πrh · V = πr²h',
        description: 'Yanal alan dikdörtgenin alanıdır: (2πr) · h.',
      },
      {
        title: 'Dikdörtgenler Prizması',
        expression: 'V = a · b · c · A = 2(ab + bc + ac)',
        description: 'Ayrıtları eşit olan özel prizma küptür: V = a³, A = 6a².',
      },
      {
        title: 'Koni Açınım Formülü',
        expression: 'r / l = α / 360°',
        description: 'r: taban yarıçapı, l: ana doğru uzunluğu, α: yanal daire dilimi açısı.',
      },
      {
        title: 'Piramit ve Koni Hacmi',
        expression: 'V = (Taban Alanı · h) / 3',
        description: 'Aynı taban ve yüksekliğe sahip prizma/silindirin 3’te 1’ine eşittir.',
      },
    ],
    workedExample: {
      question:
        'Taban yarıçapı 3 cm ve yüksekliği 10 cm olan dik dairesel silindirin hacmi ve yanal alanı kaç cm³ / cm²’dir? (π = 3 alınız.)',
      steps: [
        'Hacim V = π · r² · h = 3 · 3² · 10 = 3 · 9 · 10 = 270 cm³.',
        'Yanal Alan = 2 · π · r · h = 2 · 3 · 3 · 10 = 180 cm².',
      ],
      answer: 'Hacim = 270 cm³, Yanal Alan = 180 cm²',
    },
    diagramType: 'math-solids',
    diagramCaption: 'Dik dairesel silindir, prizma ve koninin 3B görünümü ve açınım ölçüleri',
    questions: [
      {
        id: 'mat-12-q1',
        question: 'Altıgen dik prizmanın toplam ayrıt sayısı kaçtır?',
        options: ['12', '14', '18', '24'],
        correctIndex: 2,
        explanation: 'n-gen dik prizmada ayrıt sayısı = 3n olduğundan 3 × 6 = 18 ayrıt vardır.',
      },
      {
        id: 'mat-12-q2',
        question:
          'Taban yarıçapı 4 cm olan bir dik dairesel silindirin yanal alanı 120 cm² olduğuna göre yüksekliği kaç cm’dir? (π = 3 alınız.)',
        options: ['4', '5', '6', '8'],
        correctIndex: 1,
        explanation: 'Yanal Alan = 2πrh ⇒ 2 · 3 · 4 · h = 120 ⇒ 24h = 120 ⇒ h = 5 cm.',
      },
      {
        id: 'mat-12-q3',
        question:
          'Yarıçapı 12 cm olan 120°’lik bir daire dilimi kıvrılarak bir dik dairesel koni oluşturuluyor. Oluşan koninin taban yarıçapı kaç cm’dir?',
        options: ['3', '4', '5', '6'],
        correctIndex: 1,
        explanation: 'r / l = α / 360° ⇒ r / 12 = 120 / 360 = 1/3 ⇒ r = 4 cm.',
      },
      {
        id: 'mat-12-q4',
        question:
          'Taban alanı 36 cm² ve yüksekliği 8 cm olan bir kare dik piramit ile aynı taban alanına ve yüksekliğe sahip kare dik prizmanın hacimleri farkı kaç cm³’tür?',
        options: ['96', '144', '192', '288'],
        correctIndex: 2,
        explanation:
          'Prizma hacmi = 36 · 8 = 288 cm³. Piramit hacmi = 288 ÷ 3 = 96 cm³. Fark = 288 − 96 = 192 cm³.',
      },
    ],
  },
];
