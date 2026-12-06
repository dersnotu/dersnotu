import { TopicEnrichment } from '../../types/curriculum';

export const MATEMATIK_ENRICHMENT: Record<string, TopicEnrichment> = {
  'mat-1': {
    introStory:
      'Eşit büyüklükte paketlere ayırmadan otobüslerin aynı anda durağa gelmesine kadar tüm günlük paylaşım ve buluşma problemleri EBOB ve EKOK mantığıyla çözülür.',
    conceptDetails: {
      0: {
        analogy:
          'EBOB büyük bir pastayı artmadan en büyük eşit dilimlere kesmektir; EKOK ise küçük legoları uç uca ekleyip en küçük ortak kareyi yapmaktır.',
        examTip:
          'Soru bütünden küçük parçalara ayırıyorsa EBOB; küçük parçalardan büyük bir bütüne veya zamana gidiyorsa EKOK kullan.',
      },
    },
    workedExamples: [
      {
        title: 'Örnek 2 · Parçalama Problemi (EBOB)',
        level: 'Orta',
        question:
          '36 litre zeytinyağı ve 48 litre ayçiçek yağı birbirine karıştırılmadan hiç artmayacak şekilde eşit hacimli en büyük şişelere doldurulacaktır. En az kaç şişe gerekir?',
        steps: [
          'Büyük bidonlardan küçük eşit şişelere ayırdığımız için EBOB(36, 48) hesaplanır.',
          '36 = 2² · 3² ve 48 = 2⁴ · 3 olduğundan EBOB = 2² · 3 = 12 litredir.',
          'Gereken şişe sayısı: (36 ÷ 12) + (48 ÷ 12) = 3 + 4 = 7 şişe.',
        ],
        answer: '7 şişe',
      },
      {
        title: 'Örnek 3 · Nöbet / Buluşma Problemi (EKOK)',
        level: 'Orta',
        question:
          'İki zilden biri 18 dakikada, diğeri 24 dakikada bir çalmaktadır. İkisi birlikte saat 09.00’da çaldıktan sonra ilk kez saat kaçta tekrar birlikte çalarlar?',
        steps: [
          'Küçük zaman aralıklarının ortak katında buluşacakları için EKOK(18, 24) bulunur.',
          '18 = 2 · 3² ve 24 = 2³ · 3 ⇒ EKOK = 2³ · 3² = 72 dakika.',
          '72 dakika = 1 saat 12 dakika olduğundan 09.00 + 01.12 = 10.12’de birlikte çalarlar.',
        ],
        answer: '10.12',
      },
      {
        title: 'Örnek 4 · Aralarında Asal Sayılar',
        level: 'LGS Yeni Nesil',
        question:
          'Aralarında asal iki doğal sayının EKOK’u 120 dir. Bu sayılardan biri 8 ise diğeri kaçtır?',
        steps: [
          'Aralarında asal sayıların EBOB’u daima 1 dir.',
          'Her iki sayı için a · b = EBOB(a,b) · EKOK(a,b) geçerlidir.',
          '8 · b = 1 · 120 ⇒ b = 15 (8 ile 15 aralarında asaldır).',
        ],
        answer: '15',
      },
    ],
    comparisonTable: {
      title: 'EBOB ve EKOK Karşılaştırma Rehberi',
      headers: ['Özellik', 'EBOB (En Büyük Ortak Bölen)', 'EKOK (En Küçük Ortak Kat)'],
      rows: [
        ['Yönü', 'Bütünden → Parçaya', 'Parçadan → Bütüne'],
        ['Anahtar Kelimeler', 'Eşit parça, en az kap, ağaç dikme, bölme', 'Nöbet, zil, fayansla kare yapma, artan bölünme'],
        ['Aralarında Asal ise', 'Her zaman 1 dir', 'Sayıların çarpımına (a · b) eşittir'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Aralarında asal olmak için iki sayının da asal olması gerekir.',
        correction: 'Yanlış! 8 ve 9 ikisi de asal değildir ama ortak bölenleri sadece 1 olduğu için aralarında asaldır.',
      },
    ],
    miniChecks: [
      {
        prompt: 'Ardışık iki pozitif tam sayının (örneğin 14 ve 15) EBOB’u kaçtır?',
        answer: '1',
        why: 'Ardışık tüm doğal sayılar daima aralarında asaldır.',
      },
    ],
    studyChecklist: [
      'Asal çarpan algoritmasıyla EBOB ve EKOK’u hızlıca bulabiliyorum.',
      'Aralarında asal sayıların özelliklerini ve a·b = EBOB·EKOK kuralını kullanabiliyorum.',
    ],
  },
  'mat-2': {
    introStory:
      'Çok büyük astronomik mesafelerden atom boyutundaki çok küçük ölçülere kadar bilimsel gösterim ve üslü işlemler hayatı kısaltır.',
    workedExamples: [
      {
        title: 'Örnek 2 · Parantez ve İşaret Tuzağı',
        level: 'Temel',
        question: '(-2)⁴ − (-2⁴) + (-3)⁰ işleminin sonucu kaçtır?',
        steps: [
          '(-2)⁴ = +16 (çift kuvvet parantez dışındadır).',
          '-2⁴ = -16 olduğundan -(-16) = +16 olur.',
          '(-3)⁰ = +1 dir.',
          'Toplam: 16 + 16 + 1 = 33.',
        ],
        answer: '33',
      },
      {
        title: 'Örnek 3 · Bilimsel Gösterim Dönüşümü',
        level: 'Orta',
        question: '0,000045 × 10⁹ sayısının bilimsel gösterimi nedir?',
        steps: [
          'Virgülü 5 basamak sağa kaydırarak 4,5 yaparız (1 ≤ 4,5 < 10).',
          'Sayı 5 basamak büyüdüğü için 10’un kuvveti 5 azalır: 10^(9−5) = 10⁴.',
        ],
        answer: '4,5 · 10⁴',
      },
    ],
    comparisonTable: {
      title: 'Üslü İfadeler Temel Kuralları',
      headers: ['İşlem', 'Kural', 'Örnek'],
      rows: [
        ['Çarpma (Tabanlar Aynı)', 'Üsler toplanır: aᵐ · aⁿ = aᵐ⁺ⁿ', '2³ · 2⁵ = 2⁸'],
        ['Bölme (Tabanlar Aynı)', 'Paydan payda çıkarılır: aᵐ / aⁿ = aᵐ⁻ⁿ', '5⁷ / 5⁻² = 5⁹'],
        ['Üssün Üssü', 'Üsler çarpılır: (aᵐ)ⁿ = aᵐ·ⁿ', '(3²)⁴ = 3⁸'],
        ['Negatif Üs', 'Tabanı ters çevirir: a⁻ⁿ = 1/aⁿ', '(2/5)⁻² = 25/4'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Negatif üs sayının işaretini eksi yapar.',
        correction: 'Negatif üs sayıyı eksi yapmaz, SADECE çarpmaya göre tersini alır (takla attırır): 2⁻³ = 1/8 dir, -8 değildir!',
      },
    ],
    miniChecks: [
      {
        prompt: '8⁶ sayısının yarısı 2 tabanında kaça eşittir?',
        answer: '2¹⁷',
        why: '8⁶ = (2³)⁶ = 2¹⁸ olur; yarısı 2¹⁸ / 2¹ = 2¹⁷ dir.',
      },
    ],
    studyChecklist: [
      'Negatif üs, parantezli işaretler ve üs kurallarını hatasız uyguluyorum.',
      'Çok büyük ve çok küçük sayıları bilimsel gösterime çevirebiliyorum.',
    ],
  },
  'mat-3': {
    introStory:
      'Alanı verilen bir karenin kenarını bulmaktan yaklaşık değer tahminine ve irrasyonel sayılara kadar karekök mantığını bu notta netleştireceksin.',
    workedExamples: [
      {
        title: 'Örnek 2 · Karekök Yaklaşık Değer',
        level: 'Orta',
        question: '√54 sayısı hangi iki ardışık tam sayı arasındadır ve hangisine daha yakındır?',
        steps: [
          '54’ten küçük ve büyük en yakın tam kareler 49 (7²) ve 64 (8²) dir.',
          '√49 < √54 < √64 ⇒ 7 < √54 < 8.',
          '54 − 49 = 5 birim, 64 − 54 = 10 birim olduğundan 7’ye daha yakındır.',
        ],
        answer: '7 ile 8 arasında, 7’ye daha yakındır.',
      },
      {
        title: 'Örnek 3 · Kareköklü Toplama ve Çarpma',
        level: 'Orta',
        question: '√48 + √27 − √12 işleminin sonucu kaçtır?',
        steps: [
          'Kökleri a√b biçiminde yazalım: √48 = 4√3, √27 = 3√3, √12 = 2√3.',
          'Katsayıları toplayıp çıkaralım: (4 + 3 − 2)√3 = 5√3.',
        ],
        answer: '5√3',
      },
    ],
    comparisonTable: {
      title: 'Kareköklü İfadeler Hızlı Rehber',
      headers: ['Kavram', 'Kural', 'Örnek'],
      rows: [
        ['Tam Kare Dışına Çıkarma', '√(a²·b) = a√b', '√72 = √(36·2) = 6√2'],
        ['Toplama / Çıkarma', 'Kök içi aynı olmalı', '5√2 + 3√2 = 8√2'],
        ['Çarpma / Bölme', 'Katsayı katsayıyla, kök kökle', '2√3 · 4√5 = 8√15'],
        ['Doğal Sayı Yapan Çarpan', 'Kök içindeki kalan çarpana eşittir', '√12 = 2√3 ⇒ √3 ile çarpılırsa 6 olur'],
      ],
    },
    pitfalls: [
      {
        mistake: '√(9 + 16) = √9 + √16 = 3 + 4 = 7 dir.',
        correction: 'Kök içinde toplama/çıkarma varsa önce işlem yapılır! √(9 + 16) = √25 = 5 olur.',
      },
    ],
    miniChecks: [
      {
        prompt: '0,4̅ (devirli ondalık) rasyonel midir irrasyonel midir?',
        answer: 'Rasyonel (4/9)',
        why: 'Devirli ondalık sayılar a/b kesri şeklinde yazılabildiği için rasyoneldir.',
      },
    ],
    studyChecklist: [
      'Karekök içinde verilen tam kare sayıları tanıyor ve yaklaşık değer tahmini yapabiliyorum.',
      'Rasyonel ve irrasyonel sayıları ayırt edebiliyorum.',
    ],
  },
  'mat-4': {
    introStory:
      'Bir sınıfın okul kulüplerine dağılımını sütun grafiğinden daire grafiğine 360° orantısıyla nasıl çevireceğini tüm pratik yollarıyla öğren.',
    workedExamples: [
      {
        title: 'Örnek 2 · Sütun Grafiğinden Daire Grafiğine Geçiş',
        level: 'Orta',
        question:
          'Bir kitaplıkta 40 roman, 30 hikâye ve 20 şiir kitabı vardır. Daire grafiğinde romanlara ait merkez açı kaç derecedir?',
        steps: [
          'Toplam kitap: 40 + 30 + 20 = 90.',
          '90 kitap 360° ye karşılık geldiğinden 1 kitap = 360 ÷ 90 = 4° dir.',
          '40 roman × 4° = 160° bulunur.',
        ],
        answer: '160°',
      },
    ],
    comparisonTable: {
      title: 'Grafik Türleri ve Kullanım Amaçları',
      headers: ['Grafik Türü', 'En Uygun Kullanım Alanı'],
      rows: [
        ['Çizgi Grafiği', 'Zamana bağlı değişim, sıcaklık, büyüme takibi'],
        ['Sütun Grafiği', 'Farklı kategorilerin miktar/sayı karşılaştırması'],
        ['Daire Grafiği', 'Bir bütünün içindeki yüzdelik / oransal dağılım (360°)'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Daire grafiğinde açısı büyük olan grubun sayısı farklı grafiklerle kıyaslanırken daima daha fazladır.',
        correction: 'İki farklı daire grafiğinde toplam sayılar farklıysa aynı açı farklı adetlere karşılık gelir; önce toplamı kontrol et!',
      },
    ],
    miniChecks: [
      {
        prompt: 'Bir daire grafiğinde %35 lik dilimin merkez açısı kaç derecedir?',
        answer: '126°',
        why: '360° × (35 / 100) = 126° dir.',
      },
    ],
    studyChecklist: [
      'Verilen dağılımları 360° orantısıyla daire grafiğine ve yüzdelere dönüştürebiliyorum.',
    ],
  },
  'mat-5': {
    introStory:
      'İmkânsız olaydan kesin olaya kadar şans matematiğini "İstenen / Tüm Durumlar" formülüyle hatasız hesaplayacaksın.',
    workedExamples: [
      {
        title: 'Örnek 2 · Tümleyen Olasılık',
        level: 'Orta',
        question:
          'Bir torbadaki özdeş toplardan kırmızı çekme olasılığı 3/11 ise kırmızı OLMAMA olasılığı kaçtır?',
        steps: [
          'Bir olayın olma ve olmama olasılıkları toplamı 1 dir: P(A) + P(A′) = 1.',
          '1 − 3/11 = 8/11 bulunur.',
        ],
        answer: '8/11',
      },
    ],
    comparisonTable: {
      title: 'Olasılık Skalası',
      headers: ['Değer', 'Olay Türü', 'Örnek'],
      rows: [
        ['0', 'İmkânsız Olay', 'Atılan zarda 7 gelmesi'],
        ['0 < P < 1/2', 'Az Olası', '12 kişiden belirli 2 kişiden birinin seçilmesi'],
        ['1/2 (%50)', 'Eş Olasılıklı', 'Parada yazı veya tura gelmesi'],
        ['1 (%100)', 'Kesin Olay', 'Zarda 7’den küçük pozitif sayı gelmesi'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Bir zar 3 kez üst üste 6 gelirse 4. atışta 6 gelme olasılığı azalır.',
        correction: 'Her zar atışı bağımsızdır; 4. atışta da 6 gelme olasılığı yine 1/6 dır.',
      },
    ],
    miniChecks: [
      {
        prompt: '"MATEMATİK" kelimesinin harflerinden rastgele seçilen birinin "A" olma olasılığı kaçtır?',
        answer: '2/9',
        why: 'Toplam 9 harf içinde 2 tane A harfi vardır.',
      },
    ],
    studyChecklist: [
      'Eş olasılıklı ve farklı olasılıklı durumlarda tüm olası çıktıları sayabiliyorum.',
    ],
  },
  'mat-6': {
    introStory:
      'Harfli ifadelerin çarpımını görsel alan modelleri ve üç temel özdeşlik yardımıyla saniyeler içinde açıp çarpanlarına ayıracaksın.',
    workedExamples: [
      {
        title: 'Örnek 2 · İki Kare Farkıyla Hızlı Hesap',
        level: 'Orta',
        question: '103² − 97² işleminin sonucunu özdeşlik kullanarak bulun.',
        steps: [
          'a² − b² = (a − b)(a + b) özdeşliğini kullanalım.',
          '(103 − 97)(103 + 97) = 6 × 200 = 1200.',
        ],
        answer: '1200',
      },
      {
        title: 'Örnek 3 · Tam Kare Özdeşlik',
        level: 'LGS Yeni Nesil',
        question: 'x + y = 9 ve x · y = 14 ise x² + y² toplamı kaçtır?',
        steps: [
          '(x + y)² = x² + 2xy + y² eşitliğini yazalım.',
          '9² = x² + y² + 2(14) ⇒ 81 = x² + y² + 28 ⇒ x² + y² = 53.',
        ],
        answer: '53',
      },
    ],
    comparisonTable: {
      title: 'Üç Altın Özdeşlik',
      headers: ['Özdeşlik Adı', 'Formül'],
      rows: [
        ['İki Terimin Toplamının Karesi', '(a + b)² = a² + 2ab + b²'],
        ['İki Terimin Farkının Karesi', '(a − b)² = a² − 2ab + b²'],
        ['İki Kare Farkı', 'a² − b² = (a − b)(a + b)'],
      ],
    },
    pitfalls: [
      {
        mistake: '(x + 3)² = x² + 9 dur.',
        correction: 'Ortadaki 2ab terimi asla unutulmaz! (x + 3)² = x² + 6x + 9 olmalıdır.',
      },
    ],
    miniChecks: [
      {
        prompt: '4x² − 25 ifadesinin çarpanlarına ayrılmış hali nedir?',
        answer: '(2x − 5)(2x + 5)',
        why: '(2x)² − 5² iki kare farkı özdeşliğidir.',
      },
    ],
    studyChecklist: [
      'Üç temel özdeşliği hem açılım hem de çarpanlara ayırma yönünde kullanabiliyorum.',
    ],
  },
  'mat-7': {
    introStory:
      'Denklemlerin koordinat sisteminde bir doğruya nasıl dönüştüğünü ve rampaların eğimini (dikey/yatay) günlük örneklerle kavrayacaksın.',
    workedExamples: [
      {
        title: 'Örnek 2 · Doğrunun Eğimini Bulma',
        level: 'Orta',
        question: '2x + 4y − 12 = 0 doğrusunun eğimi (m) kaçtır?',
        steps: [
          'Önce y’yi yalnız bırakalım: 4y = -2x + 12.',
          'Her terimi 4’e bölelim: y = (-2/4)x + 3 ⇒ y = (-1/2)x + 3.',
          'y = mx + n biçiminde x’in katsayısı m = -1/2 dir.',
        ],
        answer: '-1/2',
      },
    ],
    comparisonTable: {
      title: 'Eğim ve Doğru Yönü',
      headers: ['Eğim (m)', 'Doğrunun Görünümü'],
      rows: [
        ['m > 0 (Pozitif)', 'Sağa yatık (x arttıkça y artar)'],
        ['m < 0 (Negatif)', 'Sola yatık (x arttıkça y azalır)'],
        ['m = 0', 'x eksenine paralel yatay doğru (y = k)'],
        ['Tanımsız', 'y eksenine paralel dikey doğru (x = k)'],
      ],
    },
    pitfalls: [
      {
        mistake: 'y = 3x + 6 doğrusunda eğim daima katsayılara göre x/y oranıdır.',
        correction: 'y yalnız kaldığında x’in katsayısı eğimdir; rampalarda ise Dikey Uzunluk / Yatay Uzunluk oranıdır (işaret gerekmez).',
      },
    ],
    miniChecks: [
      {
        prompt: 'A(2, 5) noktası y = 3x − 1 doğrusunun üzerinde midir?',
        answer: 'Evet',
        why: 'x = 2 yazıldığında y = 3(2) − 1 = 5 eşitliği sağlanır.',
      },
    ],
    studyChecklist: [
      'Doğrusal ilişkilerin grafiğini çizebiliyor ve eğimini (m = dikey/yatay) bulabiliyorum.',
    ],
  },
  'mat-8': {
    introStory:
      'Bir asansörün taşıma sınırı ya da hız limiti gibi "en az / en fazla" ifadelerini eşitsizliklerle sayı doğrusunda göstereceksin.',
    workedExamples: [
      {
        title: 'Örnek 2 · Negatif Sayıyla Bölme Kuralı',
        level: 'Orta',
        question: '-3x + 5 ≤ 17 eşitsizliğinin çözüm kümesi nedir?',
        steps: [
          '5’i karşıya atalım: -3x ≤ 12.',
          'Her iki tarafı -3’e bölerken eşitsizlik YÖN DEĞİŞTİRİR: x ≥ -4.',
        ],
        answer: 'x ≥ -4 (Sayı doğrusunda -4 içi dolu nokta ve sağ tarafı)',
      },
    ],
    comparisonTable: {
      title: 'Sözel İfade → Eşitsizlik Çevirisi',
      headers: ['Günlük İfade', 'Sembol', 'Sayı Doğrusu'],
      rows: [
        ['En az / ...dan küçük değil', '≥', 'İçi dolu ●'],
        ['En fazla / ...ı geçmez', '≤', 'İçi dolu ●'],
        ['...dan büyük / fazla', '>', 'İçi boş ○'],
        ['...dan küçük / az', '<', 'İçi boş ○'],
      ],
    },
    pitfalls: [
      {
        mistake: '-2x < 10 eşitsizliğinde x < -5 olur.',
        correction: 'Negatif sayıya bölerken eşitsizlik mutlaka ters döner: x > -5 olmalıdır!',
      },
    ],
    miniChecks: [
      {
        prompt: 'x ≤ 4 eşitsizliğini sağlayan en büyük tam sayı nedir?',
        answer: '4',
        why: '≤ işareti 4’ün de çözüme dahil olduğunu gösterir.',
      },
    ],
    studyChecklist: [
      'Eşitsizlikleri sayı doğrusunda içi dolu/boş noktalarla gösterebiliyor ve negatif çarpan kuralını uyguluyorum.',
    ],
  },
  'mat-9': {
    introStory:
      'Üç çubuk her zaman bir üçgen oluşturur mu? Açı-kenar ilişkileri, yardımcı elemanlar ve Pisagor teoremiyle üçgenlerin şifresini çözeceksin.',
    workedExamples: [
      {
        title: 'Örnek 2 · Üçgen Eşitsizliği',
        level: 'Orta',
        question: 'Kenar uzunlukları 6 cm, 10 cm ve x cm olan bir üçgende x hangi tam sayı değerlerini alabilir?',
        steps: [
          'Üçgen eşitsizliği: |10 − 6| < x < 10 + 6.',
          '4 < x < 16 olduğundan x ∈ {5, 6, ..., 15} (11 farklı tam sayı).',
        ],
        answer: '4 < x < 16 (5’ten 15’e kadar 11 değer)',
      },
    ],
    comparisonTable: {
      title: 'Üçgende Temel Kurallar',
      headers: ['Konu', 'Ana Kural'],
      rows: [
        ['Üçgen Eşitsizliği', 'Bir kenar diğer iki kenarın farkının mutlak değerinden büyük, toplamından küçüktür'],
        ['Açı-Kenar İlişkisi', 'Büyük açı karşısında büyük kenar, küçük açı karşısında küçük kenar bulunur'],
        ['Özel Dik Üçgenler', '(3-4-5), (5-12-13), (8-15-17), (7-24-25) ve katları'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Açıortay her zaman kenarı da iki eşit parçaya böler.',
        correction: 'Bu durum sadece ikizkenar (tabana inen) ve eşkenar üçgenlerde geçerlidir; çeşitkenar üçgende açıortay ve kenarortay farklıdır.',
      },
    ],
    miniChecks: [
      {
        prompt: 'Kenar uzunlukları 4 cm, 5 cm ve 9 cm olan üç çubukla üçgen çizilebilir mi?',
        answer: 'Hayır, çizilemez',
        why: '4 + 5 = 9 olduğundan üçüncü kenar toplamdan küçük olma şartını bozar.',
      },
    ],
    studyChecklist: [
      'Üçgen eşitsizliğini, Pisagor teoremini ve açı-kenar sıralamasını kullanabiliyorum.',
    ],
  },
  'mat-10': {
    introStory:
      'Fotoğraf büyütmekten gölge boyuyla bina yüksekliği ölçmeye kadar benzerlik oranı (k) geometriyi gerçeğe bağlar.',
    workedExamples: [
      {
        title: 'Örnek 2 · Alan Oranı ve Benzerlik Oranı',
        level: 'Orta',
        question: 'Benzerlik oranı k = 3/4 olan iki üçgenden küçüğünün alanı 27 cm² ise büyüğünün alanı kaç cm² dir?',
        steps: [
          'Alanların oranı benzerlik oranının KARESİNE eşittir: (3/4)² = 9/16.',
          '27 / Alan_büyük = 9 / 16 ⇒ Alan_büyük = (27 × 16) / 9 = 48 cm².',
        ],
        answer: '48 cm²',
      },
    ],
    comparisonTable: {
      title: 'Eşlik ve Benzerlik Karşılaştırması',
      headers: ['Özellik', 'Eş Üçgenler (≅)', 'Benzer Üçgenler (~)'],
      rows: [
        ['Benzerlik Oranı', 'k = 1', 'k > 0 (herhangi bir oran)'],
        ['Karşılıklı Açılar', 'Eşittir', 'Eşittir'],
        ['Çevre / Yükseklik Oranı', '1', 'k'],
        ['Alan Oranı', '1', 'k²'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Kenar uzunlukları 2 katına çıkınca alan da 2 katına çıkar.',
        correction: 'Kenarlar k = 2 katına çıktığında alan k² = 4 katına çıkar!',
      },
    ],
    miniChecks: [
      {
        prompt: 'Tüm eşkenar üçgenler birbirine benzer midir?',
        answer: 'Evet',
        why: 'Tüm açıları 60°-60°-60° olduğu için A.A. benzerliğine göre daima benzerdirler.',
      },
    ],
    studyChecklist: [
      'Benzerlik yazım sırasına göre eşit açıları ve orantılı kenarları doğru eşleyebiliyorum.',
    ],
  },
  'mat-11': {
    introStory:
      'Koordinat düzleminde bir şekli kaydırmak (öteleme) veya ayna karşısına koymak (yansıma) şeklin boyutunu değil sadece yerini veya yönünü değiştirir.',
    workedExamples: [
      {
        title: 'Örnek 2 · Ardışık Öteleme ve Yansıma',
        level: 'Orta',
        question: 'K(-3, 4) noktası 5 birim sağa ötelendikten sonra x eksenine göre yansıtılırsa yeni koordinatları ne olur?',
        steps: [
          '5 birim sağa öteleme x koordinatını +5 artırır: (-3 + 5, 4) = (2, 4).',
          'x eksenine göre yansımada y işaret değiştirir: (2, -4).',
        ],
        answer: '(2, -4)',
      },
    ],
    comparisonTable: {
      title: 'Koordinat Dönüşümleri Tablosu',
      headers: ['Dönüşüm', '(x, y) Noktasına Etkisi'],
      rows: [
        ['a birim Sağa / Sola Öteleme', '(x + a, y)  /  (x − a, y)'],
        ['b birim Yukarı / Aşağı Öteleme', '(x, y + b)  /  (x, y − b)'],
        ['x Eksenine Göre Yansıma', '(x, −y) (x sabit, y işaret değiştirir)'],
        ['y Eksenine Göre Yansıma', '(−x, y) (y sabit, x işaret değiştirir)'],
      ],
    },
    pitfalls: [
      {
        mistake: 'x eksenine göre yansımada x’in işareti değişir.',
        correction: 'Ayna x ekseni ise nokta dikey olarak aşağı/yukarı geçer, yani y’nin işareti değişir!',
      },
    ],
    miniChecks: [
      {
        prompt: 'Öteleme ve yansıma sonucunda şeklin alanı veya kenar uzunlukları değişir mi?',
        answer: 'Hayır, eş şekil oluşur',
        why: 'Her ikisi de eşlik koruyan dönüşümlerdir.',
      },
    ],
    studyChecklist: [
      'Öteleme ve x/y eksenlerine göre yansımada koordinat kurallarını ezberlemeden mantığıyla uygulayabiliyorum.',
    ],
  },
  'mat-12': {
    introStory:
      'Konserve kutusundan dondurma külahına ve Mısır piramitlerine kadar 3 boyutlu cisimlerin açınımlarını, alanlarını ve hacimlerini öğreneceksin.',
    workedExamples: [
      {
        title: 'Örnek 2 · Silindir Yanal Alan ve Hacim',
        level: 'Orta',
        question: 'Taban yarıçapı r = 3 cm ve yüksekliği h = 10 cm olan dik silindirin hacmi ve yanal alanı kaç cm²/cm³ tür? (π = 3 alınız)',
        steps: [
          'Hacim = Taban Alanı × Yükseklik = π · r² · h = 3 · 3² · 10 = 270 cm³.',
          'Yanal Alan = 2 · π · r · h = 2 · 3 · 3 · 10 = 180 cm².',
        ],
        answer: 'Hacim = 270 cm³, Yanal Alan = 180 cm²',
      },
    ],
    comparisonTable: {
      title: 'Geometrik Cisimlerin Hacim Formülleri',
      headers: ['Cisim', 'Hacim Formülü', 'Temel Not'],
      rows: [
        ['Dik Prizma', 'Taban Alanı · h', 'Üst ve alt tabanlar eş ve paraleldir'],
        ['Dik Silindir', 'π · r² · h', 'Yanal yüzeyi 2πr × h dikdörtgenidir'],
        ['Dik Piramit', '(Taban Alanı · h) / 3', 'Aynı taban ve yükseklikteki prizmanın 1/3 üdür'],
        ['Dik Koni', '(π · r² · h) / 3', 'Ana doğru (l), r ve h dik üçgen oluşturur (r² + h² = l²)'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Koninin açınımında yanal yüzeyin yay uzunluğu daima r² dir.',
        correction: 'Yanal daire diliminin yay uzunluğu taban dairesinin çevresine (2πr) eşit olmalıdır.',
      },
    ],
    miniChecks: [
      {
        prompt: 'Aynı taban yarıçaplı ve eşit yükseklikli bir silindiri tam doldurmak için aynı ölçülerdeki koniyle kaç kez su taşımak gerekir?',
        answer: '3 kez',
        why: 'Silindir hacmi koni hacminin tam 3 katıdır.',
      },
    ],
    studyChecklist: [
      'Prizma, silindir, piramit ve koninin açınımları ile alan-hacim formüllerini karıştırmadan uygulayabiliyorum.',
    ],
  },
};
