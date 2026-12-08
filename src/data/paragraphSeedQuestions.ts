import { ParagraphQuestion } from '../types/paragraph';
import { PARAGRAPH_SEED_GROUP_A } from './paragraphSeedGroupA';
import { PARAGRAPH_SEED_GROUP_B } from './paragraphSeedGroupB';
import { PARAGRAPH_SEED_GROUP_C } from './paragraphSeedGroupC';
import { PARAGRAPH_SEED_GROUP_D } from './paragraphSeedGroupD';

const INITIAL_CORE_QUESTIONS: ParagraphQuestion[] = [
  // ================= GRUP A: PARAGRAFIN ANLAM YÖNÜ =================
  // 1. Ana Düşünce & İleti
  {
    id: 'prg-seed-a1-01',
    groupId: 'A',
    subtopicId: 'ana-dusunce',
    difficulty: 'orta',
    passage:
      'Birçok öğrenci sınava hazırlanırken yalnızca kendi sevdiği ve kolayca çözebildiği konulara yönelir. Oysa gerçek ilerleme, zorlandığımız alanların üzerine sabırla gidip yanlışlarımızın kaynağını keşfettiğimizde başlar. Sürekli aynı güvenli sularda yüzmek hız kazandırıyor gibi görünse de bizi yeni soru tiplerine karşı savunmasız bırakır. Asıl gelişim, konfor alanından çıkıp hata yapmayı öğrenmenin doğal bir parçası kabul etmekle mümkündür.',
    question: 'Bu parçada asıl anlatılmak istenen düşünce aşağıdakilerden hangisidir?',
    options: [
      'Gerçek akademik gelişim, eksiklerimizin üzerine gidip hatalardan ders çıkararak sağlanır.',
      'Öğrencilerin bildikleri konuları tekrar etmesi sınav stresini tamamen ortadan kaldırır.',
      'Başarılı olmak için yalnızca zor sorular çözmek ve kolay konuları bırakmak gerekir.',
      'Sınavlarda başarıya ulaşmanın tek yolu hızlı okuma tekniklerini öğrenmektir.',
    ],
    correctIndex: 0,
    explanation:
      'Parçada yalnızca kolay konularla yetinmenin gelişimi sınırladığı, asıl ilerlemenin zorlandığımız alanlara yönelip hataları öğrenme fırsatı olarak görmekle sağlanacağı vurgulanmaktadır. Bu nedenle A seçeneği ana düşüncedir.',
    source: 'seed',
  },
  {
    id: 'prg-seed-a1-02',
    groupId: 'A',
    subtopicId: 'ana-dusunce',
    difficulty: 'lgs-zor',
    passage:
      'İyi bir yazar, okurun elinden tutup ona ne düşüneceğini dikte eden kişi değildir. Aksine, cümlelerinin arasına küçük pencereler bırakarak okurun kendi hayal gücüyle o odalara bakmasını sağlar. Her şeyi son noktasına kadar açıklayan metinler, okurun zihinsel katılımını sıfırlar ve kısa sürede unutulur. Kalıcı eserler, okurun kendi yorumuyla tamamladığı boşluklara sahip olanlardır.',
    question: 'Bu metnin yazarının vurgulamak istediği temel ileti nedir?',
    options: [
      'Okurun hayal gücüne ve yorumuna alan bırakan eserler kalıcı olur.',
      'Yazarlar eserlerinde mutlaka günlük konuşma dilini tercih etmelidir.',
      'Her ayrıntının açıkça anlatıldığı romanlar okur tarafından daha çok sevilir.',
      'Edebiyat eserlerinin temel amacı okura doğrudan ahlaki öğütler vermektir.',
    ],
    correctIndex: 0,
    explanation:
      'Son cümlede kalıcı eserlerin okurun kendi yorumuyla tamamladığı boşluklara sahip olduğu belirtilmiştir. A seçeneği bu ana iletiyi doğrudan özetler.',
    source: 'seed',
  },

  // 2. Yardımcı Düşünce / Değinilmemiştir
  {
    id: 'prg-seed-a2-01',
    groupId: 'A',
    subtopicId: 'yardimci-dusunce',
    difficulty: 'orta',
    passage:
      'Göbeklitepe kazıları, insanlık tarihine dair yerleşik kabulleri kökten değiştirmiştir. Yaklaşık 12 bin yıl öncesine tarihlenen T biçimli dev dikilitaşlar, avcı-toplayıcı toplulukların sanılandan çok daha gelişmiş bir iş birliği ve sembolik düşünce dünyasına sahip olduğunu göstermektedir. Şanlıurfa yakınlarındaki bu alan, tarımın yerleşik hayattan sonra değil, tapınak inşası sırasında doğmuş olabileceği fikrini güçlendirmiştir.',
    question: 'Bu parçada Göbeklitepe ile ilgili aşağıdakilerden hangisine değinilmemiştir?',
    options: [
      'Tarihî kabullerde köklü değişikliklere yol açtığına',
      'Yapımında gelişmiş bir topluluk iş birliğinin bulunduğuna',
      'Bölgedeki turizm gelirlerini ne oranda artırdığına',
      'Tarımın başlangıcına dair yeni bir görüşü desteklediğine',
    ],
    correctIndex: 2,
    explanation:
      'Metinde tarihî kabulleri değiştirdiği (A), iş birliği gerektirdiği (B) ve tarımla ilgili yeni görüşü güçlendirdiği (D) açıkça yer alır. Ancak turizm gelirlerinden hiç söz edilmemiştir.',
    source: 'seed',
  },
  {
    id: 'prg-seed-a2-02',
    groupId: 'A',
    subtopicId: 'yardimci-dusunce',
    difficulty: 'lgs-zor',
    passage:
      'Biyomimikri, doğadaki canlıların milyonlarca yılda geliştirdiği sorun çözme yöntemlerini taklit ederek teknolojik tasarımlar üretme disiplinidir. Örneğin yalıçapkını kuşunun suya dalarken neredeyse hiç sıçrama yapmayan gaga yapısı, yüksek hızlı trenlerin burun tasarımında ilham kaynağı olmuştur. Bu sayede trenler tünellerden çıkarken oluşan gürültü azalmış ve enerji verimliliği artmıştır.',
    question: 'Bu metinden biyomimikri ile ilgili aşağıdakilerden hangisi çıkarılamaz?',
    options: [
      'Doğadaki canlıların uyum özelliklerinden yararlanır.',
      'Mühendislik alanında ses ve enerji sorunlarına çözüm sunabilir.',
      'Yalıçapkını kuşunun gagası tren tasarımına örnek olmuştur.',
      'Sadece ulaşım araçlarının hızını artırmak amacıyla ortaya çıkmıştır.',
    ],
    correctIndex: 3,
    explanation:
      'Metinde biyomimikrinin teknolojik tasarımlar üreten genel bir disiplin olduğu belirtilip tren örneği verilmiştir. Yalnızca ulaşım araçları için ortaya çıktığı (D) metne aykırı bir genellemedir.',
    source: 'seed',
  },

  // 3. Konu & Başlık Belirleme
  {
    id: 'prg-seed-a3-01',
    groupId: 'A',
    subtopicId: 'konu-baslik',
    difficulty: 'kolay',
    passage:
      'Düzenli uyku, yalnızca bedenin dinlenmesini sağlamaz; aynı zamanda gün boyu öğrenilen bilgilerin kalıcı hafızaya aktarılmasında kritik bir rol oynar. Uyku sırasında beyin, gereksiz verileri ayıklar ve önemli bağlantıları güçlendirir. Yeterince uyumayan öğrencilerde dikkat dağınıklığı ve unutkanlık daha sık görülür.',
    question: 'Bu paragraf için en uygun başlık aşağıdakilerden hangisidir?',
    options: [
      'Uykunun Öğrenme ve Hafızaya Etkisi',
      'Spor Yapan Öğrencilerin Beslenme Düzeni',
      'Bilgisayar Kullanımının Göz Sağlığına Zararları',
      'Sınav Kaygısını Yenmenin Pratik Yolları',
    ],
    correctIndex: 0,
    explanation:
      'Paragrafın tamamı uykunun öğrenilen bilgileri kalıcı hafızaya aktarması ve dikkat üzerindeki etkisi üzerine kuruludur. En kapsayıcı başlık A seçeneğidir.',
    source: 'seed',
  },
  {
    id: 'prg-seed-a3-02',
    groupId: 'A',
    subtopicId: 'konu-baslik',
    difficulty: 'orta',
    passage:
      'Şehirlerdeki asfalt ve beton yüzeyler güneş ışığını emerek çevreyi doğal toprak alanlara göre çok daha fazla ısıtır. "Kentsel ısı adası" adı verilen bu durum yaz aylarında enerji tüketimini artırır ve yaşam konforunu düşürür. Ağaçlandırma çalışmaları, dikey bahçeler ve açık renkli çatı kaplamaları bu sıcaklığı birkaç derece düşürebilmektedir.',
    question: 'Bu metnin konusu aşağıdakilerden hangisidir?',
    options: [
      'Kentsel ısı adası etkisi ve bunu azaltma yöntemleri',
      'Köyden kente göçün toplumsal sonuçları',
      'Yenilenebilir enerji kaynaklarının tarihî gelişimi',
      'Apartman yaşamında komşuluk ilişkileri',
    ],
    correctIndex: 0,
    explanation:
      'Metin şehirlerde oluşan kentsel ısı adasının nedenini, etkisini ve ağaçlandırma gibi çözüm yollarını ele almaktadır.',
    source: 'seed',
  },

  // 4. Anahtar Kelime & Kavram Çıkarımı
  {
    id: 'prg-seed-a4-01',
    groupId: 'A',
    subtopicId: 'anahtar-kelime',
    difficulty: 'orta',
    passage:
      'Bilimsel bilgi durağan bir yapı değildir; yeni gözlemler ve deneyler ışığında sürekli kendini yeniler. Dün kesin doğru kabul edilen bir kuram, bugün daha hassas ölçümlerle yerini daha kapsamlı bir açıklamaya bırakabilir. Bilimi güçlü kılan da tam olarak bu kendini düzeltme ve sorgulama mekanizmasıdır.',
    question: 'Bu metinde altı çizilebilecek temel anahtar kavram çifti aşağıdakilerden hangisidir?',
    options: [
      'Değişim — Sorgulama',
      'Gelenek — Taklit',
      'Durağanlık — Ezber',
      'Sabitlik — Ön yargı',
    ],
    correctIndex: 0,
    explanation:
      'Metinde bilimin durağan olmadığı, sürekli yenilendiği (değişim) ve kendini düzeltme/sorgulama mekanizmasına dayandığı vurgulanmıştır.',
    source: 'seed',
  },
  {
    id: 'prg-seed-a4-02',
    groupId: 'A',
    subtopicId: 'anahtar-kelime',
    difficulty: 'lgs-zor',
    passage:
      'Empati, karşımızdaki kişinin duygularını anlamakla birlikte kendi sınırlarımızı da koruyabilmektir. Onun üzüntüsünü tıpatıp yaşamak yerine, yaşadığı durumu onun penceresinden kavrayıp yapıcı bir destek sunabilmektir. Aşırı özdeşleşme ise kişiyi yorar ve sağlıklı yardım etmesini güçleştirir.',
    question: 'Bu parçaya göre "sağlıklı empati" kavramını en iyi tanımlayan ifade hangisidir?',
    options: [
      'Kendi sınırlarını koruyarak karşısındakini anlamaya çalışmak',
      'Başkasının tüm sorunlarını kendi sorunuymuş gibi üstlenmek',
      'Duyguları tamamen bastırıp olaylara yalnızca mantıkla bakmak',
      'İnsanların hatalarını eleştirerek onlara yol göstermek',
    ],
    correctIndex: 0,
    explanation:
      'Parçada empatinin kendi sınırlarımızı koruyarak karşımızdakini kendi penceresinden kavramak olduğu açıkça tanımlanmıştır.',
    source: 'seed',
  },

  // 5. Paragrafta Soru-Cevap
  {
    id: 'prg-seed-a5-01',
    groupId: 'A',
    subtopicId: 'soru-cevap',
    difficulty: 'kolay',
    passage:
      'Elbette her yaşta başlanabilir ancak bilimsel araştırmalar küçük yaşlarda edinilen okuma alışkanlığının sözcük dağarcığını katlayarak artırdığını ortaya koyuyor. Çocuklukta sesli okuma ve resimlerle desteklenen kitaplar, ileri yaşlarda soyut metinleri kavramayı kolaylaştıran sağlam bir temel oluşturuyor.',
    question: 'Bu parça aşağıdaki sorulardan hangisine cevap olarak yazılmış olabilir?',
    options: [
      'Okuma alışkanlığının küçük yaşlarda kazanılması neden önemlidir?',
      'Yazarlar çocuk kitaplarında neden kısa cümleler kullanır?',
      'Hangi tür romanlar gençler arasında daha popülerdir?',
      'Kütüphanelerin sayısı son yıllarda neden artmıştır?',
    ],
    correctIndex: 0,
    explanation:
      '"Elbette her yaşta başlanabilir ancak..." girişi, küçük yaşta okuma alışkanlığı kazanmanın önemi/nedeni hakkındaki bir soruya yanıt verildiğini gösterir.',
    source: 'seed',
  },
  {
    id: 'prg-seed-a5-02',
    groupId: 'A',
    subtopicId: 'soru-cevap',
    difficulty: 'orta',
    passage:
      'Bunu yalnızca tek bir nedene bağlamak doğru olmaz. Kimi zaman ekran süresinin uzaması, kimi zaman da bireylerin yüz yüze sohbet etmek yerine kısa dijital mesajlaşmaları seçmesi bu kopukluğu büyütüyor. Ancak düzenli ortak etkinlikler bu mesafeyi yeniden kapatabilir.',
    question: 'Bu parça aşağıdaki soruların hangisine yanıt vermektedir?',
    options: [
      'Günümüzde insanlar arası iletişimin zayıflamasının sebepleri nelerdir?',
      'Teknolojik cihazların üretim maliyeti neden yükselmektedir?',
      'Sosyal medya kullanımının eğitimdeki faydaları nelerdir?',
      'Gençler neden daha çok görsel içerikleri tercih etmektedir?',
    ],
    correctIndex: 0,
    explanation:
      'Parçada ekran süresi ve kısa mesajlaşma nedeniyle oluşan kopukluğun tek bir nedene bağlanamayacağı anlatıldığı için iletişimin zayıflama sebeplerini soran A şıkkına yanıt verir.',
    source: 'seed',
  },

  // 6. Şiirde Ana Duygu & İmge
  {
    id: 'prg-seed-a6-01',
    groupId: 'A',
    subtopicId: 'siir-ana-duygu',
    difficulty: 'kolay',
    passage:
      'Ne zaman penceremden baksam o eski sokağa,\nÇocukluğum el sallar taş duvarların ardından.\nHâlâ kulaklarımda akşam ezanıyla dağılan\nO bitmeyen oyunların neşeli yankıları.',
    question: 'Bu dörtlüğe hâkim olan ana duygu aşağıdakilerden hangisidir?',
    options: [
      'Çocukluk günlerine duyulan özlem',
      'Büyük şehir yaşamına duyulan öfke',
      'Gelecek kaygısı ve karamsarlık',
      'Doğayı koruma sorumluluğu',
    ],
    correctIndex: 0,
    explanation:
      'Şair eski sokağa bakarak çocukluğunu, oyunlarını ve neşeli yankıları hatırladığı için dizelerde çocukluğa özlem duygusu hâkimdir.',
    source: 'seed',
  },
  {
    id: 'prg-seed-a6-02',
    groupId: 'A',
    subtopicId: 'siir-ana-duygu',
    difficulty: 'orta',
    passage:
      'Yorulduysa adımların uzun yokuşlarda,\nDinlen biraz, gökyüzü hâlâ masmavi.\nKırılan her dal yeniden filizlenir baharda,\nYeter ki yüreğinde sönmesin yarının kandili.',
    question: 'Bu dizelerde vurgulanmak istenen temel duygu nedir?',
    options: [
      'Zorluklar karşısında umudu canlı tutma',
      'Mevsimlerin hızla geçişinden duyulan hüzün',
      'Yalnız kalmanın verdiği derin pişmanlık',
      'Geçmiş hataları unutamama endişesi',
    ],
    correctIndex: 0,
    explanation:
      '"Kırılan her dal yeniden filizlenir" ve "sönmesin yarının kandili" imgeleri zorluklara rağmen umudun korunması gerektiğini anlatır.',
    source: 'seed',
  },

  // ================= GRUP B: PARAGRAFIN YAPI YÖNÜ =================
  // 7. Giriş-Gelişme-Sonuç & Geçiş İfadeleri
  {
    id: 'prg-seed-b1-01',
    groupId: 'B',
    subtopicId: 'giris-gelisme-sonuc',
    difficulty: 'kolay',
    passage:
      '(I) Teknoloji günlük yaşamımızı pek çok açıdan kolaylaştırmaktadır. (II) Ancak bu araçları amaçsızca kullandığımızda zaman yönetimi becerimiz zarar görür. (III) Bildirim sesleri dikkatimizi bölerek derin düşünmemizi engeller. (IV) Bu nedenle dijital araçları belirli kurallar çerçevesinde kullanmak gerekir.',
    question: 'Bu parçada numaralanmış cümlelerden hangisi düşüncenin yönünü değiştiren geçiş ifadesi içermektedir?',
    options: ['II', 'I', 'III', 'IV'],
    correctIndex: 0,
    explanation:
      'I. cümlede teknolojinin olumlu yönünden söz edilirken II. cümlede "Ancak" geçiş ifadesiyle olumsuz etkilere geçilmiştir.',
    source: 'seed',
  },
  {
    id: 'prg-seed-b1-02',
    groupId: 'B',
    subtopicId: 'giris-gelisme-sonuc',
    difficulty: 'orta',
    passage:
      'Planlı çalışmak yalnızca ders başarısını artırmakla kalmaz, kişiye serbest zaman da kazandırır. ...... Böylece hem dinlenmeye hem de sevdiği etkinliklere vakit ayırabilen öğrenci, derslere çok daha yüksek motivasyonla döner.',
    question: 'Parçadaki boşluğa düşüncenin akışına göre aşağıdakilerden hangisi getirilmelidir?',
    options: [
      'Çünkü gün içinde neyi ne zaman yapacağını bilen birey, kararsızlık yaşayıp vakit kaybetmez.',
      'Buna karşılık plansız öğrenciler sınavlardan her zaman daha yüksek not alır.',
      'Dolayısıyla ders çalışmayı haftanın tek bir gününe sıkıştırmak en doğru yöntemdir.',
      'Fakat kitap okuma alışkanlığı sadece yaz tatillerinde kazanılabilir.',
    ],
    correctIndex: 0,
    explanation:
      'İlk cümlede planlı çalışmanın serbest zaman kazandırdığı söylenmiş, boşlukta bunun nedeni ("Çünkü...") açıklanarak sonraki cümledeki "Böylece" sonucuna bağlanmıştır.',
    source: 'seed',
  },

  // 8. Düşüncenin Akışını Bozan Cümle
  {
    id: 'prg-seed-b2-01',
    groupId: 'B',
    subtopicId: 'akis-bozan',
    difficulty: 'orta',
    passage:
      '(I) Arılar doğadaki bitki çeşitliliğinin korunmasında vazgeçilmez bir göreve sahiptir. (II) Çiçekten çiçeğe konarak polen taşınmasını sağlar ve tarımsal verimi artırırlar. (III) Balın cam kavanozlarda ve serin ortamlarda saklanması lezzetini uzun süre korur. (IV) Bu yüzden arı nüfusundaki azalma tüm ekosistemi doğrudan tehdit etmektedir.',
    question: 'Bu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
    options: ['III', 'I', 'II', 'IV'],
    correctIndex: 0,
    explanation:
      'I, II ve IV. cümleler arıların ekosistem ve tozlaşmadaki rolünden söz ederken III. cümle balın saklama koşullarını anlatarak akışı bozmaktadır.',
    source: 'seed',
  },
  {
    id: 'prg-seed-b2-02',
    groupId: 'B',
    subtopicId: 'akis-bozan',
    difficulty: 'lgs-zor',
    passage:
      '(I) Kelimeler, zihnimizdeki düşüncelerin görünür hâle gelmesini sağlayan yapı taşlarıdır. (II) Söz varlığımız ne kadar zenginse duygularımızı ve fikirlerimizi o kadar incelikli ifade ederiz. (III) Dünyada konuşulan dillerin sayısı binlerle ifade edilmektedir. (IV) Dar bir kelime hazinesi ise düşüncenin sınırlarını da ister istemez daraltır.',
    question: 'Bu parçada numaralanmış cümlelerden hangisi anlatımın akışını bozmaktadır?',
    options: ['III', 'I', 'II', 'IV'],
    correctIndex: 0,
    explanation:
      'I, II ve IV. cümleler kelime hazinesinin düşünceyi ifade etme gücü üzerindeki etkisini işlemektedir. III. cümle ise dünya dillerinin sayısından söz ederek bütünlükten kopmuştur.',
    source: 'seed',
  },

  // 9. Paragrafı İkiye Bölme
  {
    id: 'prg-seed-b3-01',
    groupId: 'B',
    subtopicId: 'ikiye-bolme',
    difficulty: 'orta',
    passage:
      '(I) İlk kâğıt örneklerinin Çin’de ağaç kabukları ve bitki liflerinden üretildiği bilinmektedir. (II) Yüzyıllar içinde bu buluş İpek Yolu aracılığıyla Orta Asya ve Avrupa’ya yayılmıştır. (III) Kâğıdın yaygınlaşmasıyla bilginin saklanması ve paylaşılması hız kazanmıştır. (IV) Günümüzde ise geri dönüşüm uygulamaları kâğıt tüketiminin ormanlar üzerindeki baskısını azaltmayı hedeflemektedir. (V) Kullanılmış defter ve gazetelerin ayrıştırılarak yeniden işlenmesi hem su hem enerji tasarrufu sağlar.',
    question: 'Bu parça iki paragrafa ayrılmak istense ikinci paragraf numaralanmış cümlelerin hangisiyle başlar?',
    options: ['IV', 'II', 'III', 'V'],
    correctIndex: 0,
    explanation:
      'İlk üç cümle kâğıdın tarihçesini ve yayılışını anlatırken IV. cümleden itibaren günümüzdeki kâğıt geri dönüşümüne geçilmiştir.',
    source: 'seed',
  },
  {
    id: 'prg-seed-b3-02',
    groupId: 'B',
    subtopicId: 'ikiye-bolme',
    difficulty: 'lgs-zor',
    passage:
      '(I) Kutup ayıları kalın yağ tabakaları sayesinde sıfırın altındaki sıcaklıklarda bile vücut ısılarını korur. (II) Beyaz görünümlü kılları aslında şeffaftır ve güneş ışığını derilerine iletir. (III) Deniz buzullarının erimesi ise bu canlıların avlanma alanlarını her geçen yıl daraltmaktadır. (IV) Yaşam alanları küçülen ayılar, besin bulabilmek için daha uzun mesafeler yüzmek zorunda kalıyor. (V) Bu durum yavruların hayatta kalma şansını ciddi biçimde düşürmektedir.',
    question: 'Bu metin iki paragrafa bölünmek istense ikinci paragraf hangi cümle ile başlar?',
    options: ['III', 'II', 'IV', 'V'],
    correctIndex: 0,
    explanation:
      'I ve II. cümleler kutup ayılarının fiziksel özelliklerini tanıtırken III. cümleden itibaren küresel ısınma kaynaklı yaşam alanı tehditlerine geçilmiştir.',
    source: 'seed',
  },

  // 10. Paragrafa Cümle Ekleme & Boşluk Doldurma
  {
    id: 'prg-seed-b4-01',
    groupId: 'B',
    subtopicId: 'cumle-ekleme-bosluk',
    difficulty: 'orta',
    passage:
      'Müzik dinlemek yalnızca keyifli vakit geçirmemizi sağlayan bir etkinlik değildir. (I) Yapılan araştırmalar, sakin enstrümantal parçaların kalp ritmini dengelediğini göstermektedir. (II) Beynin dikkat merkezlerini uyararak odaklanma süresini uzatabilmektedir. (III) Kısacası ritimler, ruh hâlimizden biyolojik dengemize kadar pek çok alanı etkiler.',
    question: '"Öte yandan müzik, zihinsel performans üzerinde de olumlu izler bırakır." cümlesi parçada numaralanmış yerlerden hangisine getirilmelidir?',
    options: ['II', 'I', 'III', 'Parçanın başına'],
    correctIndex: 0,
    explanation:
      'I’den sonraki cümle kalp ritmi gibi fiziksel etkiden söz etmektedir. "Öte yandan zihinsel performans..." cümlesi II numaralı yere konduğunda ardından gelen "Beynin dikkat merkezleri..." cümlesiyle tam uyum sağlar.',
    source: 'seed',
  },
  {
    id: 'prg-seed-b4-02',
    groupId: 'B',
    subtopicId: 'cumle-ekleme-bosluk',
    difficulty: 'orta',
    passage:
      'Bilim insanları derin okyanus tabanlarını haritalamak için ses dalgalarından yararlanır. ...... Yankıların geri dönüş süresi hesaplanarak deniz dibindeki dağ ve çukurların üç boyutlu görüntüsü çıkarılır.',
    question: 'Metindeki boşluğa aşağıdakilerden hangisi getirilmelidir?',
    options: [
      'Gemilerden gönderilen bu dalgalar tabana çarpıp geri yansır.',
      'Oysa balıkçılar avlanırken sadece rüzgâr yönüne bakar.',
      'Bu nedenle uzay teleskopları gezegenleri daha net görür.',
      'Fakat mercan resifleri yalnızca sığ sularda yaşayabilir.',
    ],
    correctIndex: 0,
    explanation:
      'İlk cümledeki "ses dalgaları" ve sonraki cümledeki "yankıların geri dönüş süresi" ifadelerini birbirine bağlayan tek seçenek A’dır.',
    source: 'seed',
  },

  // 11. Paragraf Oluşturma & Yer Değiştirme
  {
    id: 'prg-seed-b5-01',
    groupId: 'B',
    subtopicId: 'olusturma-yer-degistirme',
    difficulty: 'orta',
    passage:
      '1. Bu durum, toprağın su tutma kapasitesini artırarak kuraklığı önler.\n2. Ormanlar, yeryüzünün en değerli doğal zenginliklerinden biridir.\n3. Ağaç kökleri yağmur sularının hızla akıp gitmesini engeller.\n4. Kısacası ormanları korumak geleceğimizin su kaynaklarını korumaktır.',
    question: 'Numaralanmış cümlelerle anlamlı bir paragraf oluşturulduğunda sıralama nasıl olmalıdır?',
    options: ['2 - 3 - 1 - 4', '2 - 1 - 3 - 4', '3 - 2 - 1 - 4', '1 - 3 - 2 - 4'],
    correctIndex: 0,
    explanation:
      'Genel giriş cümlesi 2’dir. Ardından köklerin suyu tutması (3), bunun kuraklığı önlemesi (1) ve sonuç cümlesi (4) gelir: 2-3-1-4.',
    source: 'seed',
  },
  {
    id: 'prg-seed-b5-02',
    groupId: 'B',
    subtopicId: 'olusturma-yer-degistirme',
    difficulty: 'lgs-zor',
    passage:
      '(I) Eski çağlarda insanlar zamanı ölçmek için Güneş’in gökyüzündeki konumunu takip ederdi. (II) Ancak bulutlu günlerde ve geceleri bu yöntem işe yaramıyordu. (III) Mekanik saatlerin icadıyla zaman ölçümü doğa koşullarından bağımsız hâle geldi. (IV) Bu eksikliği gidermek için su ve kum saatleri geliştirildi.',
    question: 'Anlam akışının düzelmesi için hangi iki cümle birbiriyle yer değiştirmelidir?',
    options: ['III ve IV', 'I ve II', 'II ve III', 'I ve IV'],
    correctIndex: 0,
    explanation:
      'II. cümlede güneş saatinin yetersizliği belirtilmiş; "Bu eksikliği gidermek için su ve kum saatleri..." (IV) cümlesi hemen ardından gelmeli, mekanik saatler (III) ise en sona geçmelidir.',
    source: 'seed',
  },

  // ================= GRUP C: ANLATIM YÖNÜ & KURGU =================
  // 12. Anlatım Biçimleri
  {
    id: 'prg-seed-c1-01',
    groupId: 'C',
    subtopicId: 'anlatim-bicimleri',
    difficulty: 'kolay',
    passage:
      'Bazıları kâğıt kitapların yerini tamamen dijital ekranların alacağını savunuyor. Oysa bir kitabın sayfalarını çevirmek, satırların kenarına kurşun kalemle küçük notlar düşmek bambaşka bir zihinsel bağ kurar. Ekran ışığı gözü yorarken kâğıt okuru metnin içinde daha sakin bir yolculuğa çıkarır. Bu yüzden basılı kitapların büyüsü kolay kolay kaybolmayacaktır.',
    question: 'Bu parçada kullanılan temel anlatım biçimi aşağıdakilerden hangisidir?',
    options: ['Tartışma', 'Öyküleme', 'Betimleme', 'Açıklama'],
    correctIndex: 0,
    explanation:
      'Yazar başkalarının görüşünü ("Bazıları ... savunuyor") ortaya koyup "Oysa..." diyerek karşı çıkmış ve kendi tezini savunmuştur. Bu tartışmacı anlatımdır.',
    source: 'seed',
  },
  {
    id: 'prg-seed-c1-02',
    groupId: 'C',
    subtopicId: 'anlatim-bicimleri',
    difficulty: 'orta',
    passage:
      'Sabahın ilk ışıklarıyla birlikte köy meydanındaki yaşlı çınarın altında toplandık. Çaylar demlenirken bir yandan da sepetlerimizi traktörün kasasına yerleştirdik. Rüzgâr hafifçe esiyor, bahçelerden taze nane kokusu yükseliyordu. Güneş yükselmeden yola koyulup zeytinliğe ulaştık.',
    question: 'Bu metnin anlatımında aşağıdaki anlatım biçimlerinden hangisi ağır basmaktadır?',
    options: ['Öyküleme', 'Tartışma', 'Açıklama', 'Tanımlama'],
    correctIndex: 0,
    explanation:
      'Metinde toplanma, çay demleme, sepet yerleştirme ve yola koyulma gibi zaman akışı içinde gerçekleşen olaylar zinciri anlatıldığı için öyküleme ağır basar.',
    source: 'seed',
  },

  // 13. Düşünceyi Geliştirme Yolları
  {
    id: 'prg-seed-c2-01',
    groupId: 'C',
    subtopicId: 'dusunceyi-gelistirme',
    difficulty: 'orta',
    passage:
      'Okuduğunu anlama becerisi tüm derslerdeki başarının anahtarıdır. Bir matematik sorusunu çözemeyen öğrencilerin çoğu aslında işlem hatası değil, okuma hatası yapar. Ünlü eğitimci Cahit Arf’ın da belirttiği gibi: "Matematik aslında sabırla düşünme ve doğru anlama sanatıdır." Dolayısıyla Türkçedeki paragraf pratiği sayısal dersleri de güçlendirir.',
    question: 'Bu parçada yazar düşüncesini inandırıcı kılmak için öncelikle hangi düşünceyi geliştirme yoluna başvurmuştur?',
    options: [
      'Tanık gösterme',
      'Tanımlama',
      'Benzetme',
      'Sayısal verilerden yararlanma',
    ],
    correctIndex: 0,
    explanation:
      'Yazar düşüncesini desteklemek için Cahit Arf’ın adını anarak sözünü doğrudan tırnak içinde aktarmıştır. Bu tanık göstermedir.',
    source: 'seed',
  },
  {
    id: 'prg-seed-c2-02',
    groupId: 'C',
    subtopicId: 'dusunceyi-gelistirme',
    difficulty: 'orta',
    passage:
      'Türkiye’de geri dönüşüm bilinci son on yılda belirgin biçimde arttı. 2015 yılında toplanan kâğıt-karton atık oranı %38 iken geçen yıl yapılan ölçümlerde bu oran %61 seviyesine ulaştı. Benzer bir sıçrama cam ve metal ambalajlarda da gözlendi.',
    question: 'Bu parçada başvurulan düşünceyi geliştirme yolları aşağıdakilerden hangisidir?',
    options: [
      'Sayısal verilerden yararlanma ve karşılaştırma',
      'Tanımlama ve kişileştirme',
      'Tanık gösterme ve benzetme',
      'Öyküleme ve betimleme',
    ],
    correctIndex: 0,
    explanation:
      '%38 ve %61 gibi istatistikler sayısal veri kullanımını; 2015 yılı ile geçen yılın kıyaslanması ise karşılaştırmayı gösterir.',
    source: 'seed',
  },

  // 14. Anlatım Özellikleri
  {
    id: 'prg-seed-c3-01',
    groupId: 'C',
    subtopicId: 'anlatim-ozellikleri',
    difficulty: 'orta',
    passage:
      'Atasözleri yüzyılların süzgecinden geçmiş deneyimlerin birkaç sözcüğe sığdırılmış hâlidir. Örneğin "Damlaya damlaya göl olur." sözü, küçük birikimlerin zamanla büyük sonuçlar doğuracağını sayfalarca açıklamaya gerek kalmadan tek nefeste anlatıverir.',
    question: 'Bu parçada atasözlerinin hangi anlatım özelliği vurgulanmaktadır?',
    options: [
      'Özlülük (az sözle çok anlam ifade etme)',
      'Süslülük (sanatlı ve ağır bir dil kullanma)',
      'Tekdüzelik (aynı kalıpları sürekli tekrar etme)',
      'Öznel tutum (kişisel duyguları öne çıkarma)',
    ],
    correctIndex: 0,
    explanation:
      'Birkaç sözcüğe çok geniş anlamların sığdırılması "özlülük" (yoğunluk) ilkesinin tanımıdır.',
    source: 'seed',
  },
  {
    id: 'prg-seed-c3-02',
    groupId: 'C',
    subtopicId: 'anlatim-ozellikleri',
    difficulty: 'lgs-zor',
    passage:
      'Bir metni okurken cümleler arasında en küçük bir pürüzle karşılaşmıyorsanız, diliniz takılmadan su gibi ilerliyorsanız o metin başarılıdır. Gereksiz yabancı sözcükler ve bozuk tamlamalar ise okurun zihnini sürekli tökezleten taşlar gibidir.',
    question: 'Bu metinde sözü edilen olumlu anlatım ilkesi aşağıdakilerden hangisidir?',
    options: ['Akıcılık', 'Öznellik', 'Ağdalılık', 'Tartışmacılık'],
    correctIndex: 0,
    explanation:
      'Cümlelerin dil takılmadan su gibi okunabilmesi "akıcılık" ilkesini ifade eder.',
    source: 'seed',
  },

  // 15. Hikâye Unsurları & Duyular
  {
    id: 'prg-seed-c4-01',
    groupId: 'C',
    subtopicId: 'hikaye-duyular',
    difficulty: 'kolay',
    passage:
      'Fırının önünden geçerken burnuma çarpan taze simit kokusu adımlarımı yavaşlattı. İçeriden gelen kürek tıkırtıları ve ustaların neşeli sohbeti sokağa taşıyordu. Elime aldığım sıcacık simidin susamları parmaklarıma değdikçe içimi bir huzur kapladı.',
    question: 'Bu parçada aşağıdaki duyuların hangisinden yararlanılmamıştır?',
    options: ['Tat alma', 'Koklama', 'İşitme', 'Dokunma'],
    correctIndex: 0,
    explanation:
      'Taze simit kokusu (koklama), kürek tıkırtıları ve sohbet (işitme), sıcacık simidin parmaklara değmesi (dokunma) vardır; ancak tadına dair bir ifade yoktur.',
    source: 'seed',
  },
  {
    id: 'prg-seed-c4-02',
    groupId: 'C',
    subtopicId: 'hikaye-duyular',
    difficulty: 'orta',
    passage:
      'Eylül ayının serin bir ikindi vaktinde, tren istasyonunun eski taş peronunda bekleyen Kerem, uzaklardan gelen düdük sesini duyunca bavulunu sıkıca kavradı.',
    question: 'Bu cümlede hikâye unsurlarından hangisi belirgin değildir?',
    options: [
      'Olayın uzun soluklu sonucu',
      'Zaman (Eylül ikindi vakti)',
      'Yer (Tren istasyonu peronu)',
      'Kişi (Kerem)',
    ],
    correctIndex: 0,
    explanation:
      'Cümlede kişi (Kerem), yer (taş peron) ve zaman (Eylül ikindi vakti) açıkça verilmiştir; olayın devamı/sonucu yer almamaktadır.',
    source: 'seed',
  },

  // 16. Anlatıcı Türleri & Bakış Açıları
  {
    id: 'prg-seed-c5-01',
    groupId: 'C',
    subtopicId: 'anlatici-bakis',
    difficulty: 'orta',
    passage:
      'Zeynep pencerenin kenarında otururken dışarıdaki yağmuru izliyordu. Oysa zihninde bambaşka düşünceler dolaşıyordu; yarınki yarışmada hata yapmaktan gizliden gizliye korkuyor, bir yandan da kendine güvenmeye çalışıyordu.',
    question: 'Bu parçadaki anlatıcı ve bakış açısı aşağıdakilerden hangisidir?',
    options: [
      '3. kişi anlatıcı — İlahi (Hâkim) bakış açısı',
      '1. kişi anlatıcı — Kahraman bakış açısı',
      '3. kişi anlatıcı — Gözlemci bakış açısı',
      '1. kişi anlatıcı — Gözlemci bakış açısı',
    ],
    correctIndex: 0,
    explanation:
      'Anlatıcı olayın dışındadır (3. kişi) ve Zeynep’in içinden geçen korku ve düşünceleri bildiği için ilahi (hâkim) bakış açısı kullanılmıştır.',
    source: 'seed',
  },
  {
    id: 'prg-seed-c5-02',
    groupId: 'C',
    subtopicId: 'anlatici-bakis',
    difficulty: 'kolay',
    passage:
      'Kitaplığı düzenlerken yıllar önce çizdiğim küçük bir haritayı buldum. Kâğıdı masanın üzerine serip eskimiş mürekkep izlerine uzun süre gülümseyerek baktım.',
    question: 'Bu metnin anlatıcısı için aşağıdakilerden hangisi doğrudur?',
    options: [
      '1. kişi (Kahraman) anlatıcıdır.',
      '3. kişi (İlahi) anlatıcıdır.',
      '3. kişi (Gözlemci) anlatıcıdır.',
      'Olayları dışarıdan aktaran tarafsız anlatıcıdır.',
    ],
    correctIndex: 0,
    explanation:
      '"buldum", "baktım" yüklemleri 1. tekil şahıs çekimlidir; anlatıcı olayın bizzat kahramanıdır.',
    source: 'seed',
  },

  // ================= GRUP D: YENİ NESİL LGS OKUMA & MUHAKEME =================
  // 17. Çoklu Metin Karşılaştırma
  {
    id: 'prg-seed-d1-01',
    groupId: 'D',
    subtopicId: 'coklu-metin',
    difficulty: 'lgs-zor',
    passage:
      '1. Metin: Uzaktan eğitim platformları, öğrencilerin ders kaynaklarına zaman ve mekân sınırı olmadan erişmesini sağlar. Özellikle tekrar yapmak isteyenler için video dersler büyük bir kolaylık sunar.',
    secondPassage:
      '2. Metin: Çevrim içi dersler erişim kolaylığı sunsa da yüz yüze sınıf ortamındaki göz teması ve anlık soru sorma dinamizmini tek başına karşılayamaz. Bu nedenle dijital araçlar sınıf eğitiminin yerini değil, destekleyicisi olmalıdır.',
    question: 'Bu iki metnin ortak düşüncesi aşağıdakilerden hangisidir?',
    options: [
      'Dijital eğitim araçlarının öğrencilere erişim kolaylığı sağladığı',
      'Okulların tamamen kapatılıp çevrim içi eğitime geçilmesi gerektiği',
      'Video derslerin öğrencilerin dikkat süresini tamamen yok ettiği',
      'Yüz yüze eğitimin günümüzde hiçbir faydasının kalmadığı',
    ],
    correctIndex: 0,
    explanation:
      '1. metin dijital platformların erişim kolaylığını vurgular; 2. metin de "erişim kolaylığı sunsa da" diyerek bu yönü kabul eder.',
    source: 'seed',
  },
  {
    id: 'prg-seed-d1-02',
    groupId: 'D',
    subtopicId: 'coklu-metin',
    difficulty: 'lgs-zor',
    passage:
      '1. Metin: Şehir içi bisiklet yollarının artırılması hava kirliliğini azaltır ve trafik yoğunluğunu hafifletir. Pek çok Avrupa kentinde bu dönüşüm başarıyla uygulanmaktadır.',
    secondPassage:
      '2. Metin: Bisiklet kullanımını yaygınlaştırmak isteyen belediyeler yalnızca yol çizmekle yetinmemeli; güvenli park alanları, aydınlatma ve sürücü eğitimi de sunmalıdır. Aksi hâlde yapılan yollar atıl kalır.',
    question: 'Bu iki metinle ilgili aşağıdakilerden hangisi söylenebilir?',
    options: [
      '2. metin, 1. metinde övülen uygulamanın başarılı olması için gereken tamamlayıcı şartları belirtmektedir.',
      'İki metin de bisiklet yollarının trafiği daha da artırdığını savunmaktadır.',
      '1. metin yalnızca köylerdeki ulaşım sorunlarına çözüm üretmektedir.',
      '2. metin bisiklet kullanımının sağlığa zararlı olduğunu iddia etmektedir.',
    ],
    correctIndex: 0,
    explanation:
      '1. metin bisiklet yollarının yararını vurgularken 2. metin bu yolların verimli çalışması için park, aydınlatma ve eğitim gibi tamamlayıcı koşulları eklemektedir.',
    source: 'seed',
  },

  // 18. Tablo/Grafik/İnfografik Destekli Paragraf
  {
    id: 'prg-seed-d2-01',
    groupId: 'D',
    subtopicId: 'grafik-infografik',
    difficulty: 'orta',
    passage:
      'Bir ortaokulun 8. sınıf kütüphanesinden son 4 ayda ödünç alınan kitap türlerinin dağılımı aşağıdaki grafikte verilmiştir. Öğretmenler öğrencilere romanların yanı sıra bilgilendirici bilim kitaplarına da yönelmelerini tavsiye etmiştir.',
    svgChart: {
      kind: 'bar',
      title: '8. Sınıf Ödünç Alınan Kitap Sayıları (Adet)',
      subtitle: 'Dönem İçi Kütüphane Verisi',
      yLabel: 'Kitap Adedi',
      data: [
        { label: 'Roman', value: 180, color: '#3b82f6' },
        { label: 'Bilim & Teknik', value: 120, color: '#10b981' },
        { label: 'Tarih', value: 75, color: '#8b5cf6' },
        { label: 'Şiir', value: 45, color: '#f59e0b' },
      ],
    },
    question: 'Verilen grafik ve açıklamaya göre aşağıdakilerden hangisi doğrudur?',
    options: [
      'Roman türünde ödünç alınan kitap sayısı, tarih ve şiirin toplamından fazladır.',
      'En az ilgi gören kitap türü Bilim & Teknik olmuştur.',
      'Tarih kitapları romanlardan daha fazla okunmuştur.',
      'Toplam ödünç alınan kitap sayısı 300’ün altındadır.',
    ],
    correctIndex: 0,
    explanation:
      'Tarih (75) + Şiir (45) = 120 kitap eder. Roman ise 180 adet olduğundan toplamdan (120) fazladır. Toplam kitap 180+120+75+45 = 420’dir.',
    source: 'seed',
  },
  {
    id: 'prg-seed-d2-02',
    groupId: 'D',
    subtopicId: 'grafik-infografik',
    difficulty: 'lgs-zor',
    passage:
      'Aşağıdaki tabloda dört öğrencinin bir haftalık LGS soru çözüm dağılımları gösterilmiştir. Koçluk rehberine göre haftalık en az 250 paragraf ve 200 matematik sorusu çözen öğrenciler "Dengeli Hazırlık" rozeti almaktadır.',
    svgChart: {
      kind: 'table',
      title: 'Haftalık Soru Çözüm Takip Tablosu',
      columns: ['Öğrenci', 'Paragraf', 'Matematik'],
      data: [
        { label: 'Elif', value: 280, secondaryValue: 220 },
        { label: 'Mert', value: 240, secondaryValue: 260 },
        { label: 'Zeynep', value: 300, secondaryValue: 190 },
        { label: 'Kerem', value: 260, secondaryValue: 210 },
      ],
    },
    question: 'Tabloya göre "Dengeli Hazırlık" rozetini almaya hak kazanan öğrenciler hangileridir?',
    options: [
      'Elif ve Kerem',
      'Mert ve Zeynep',
      'Yalnızca Elif',
      'Elif, Mert ve Kerem',
    ],
    correctIndex: 0,
    explanation:
      'Kural: Paragraf ≥ 250 VE Matematik ≥ 200. Elif (280, 220) ve Kerem (260, 210) her iki şartı da sağlar. Mert paragraftan (240), Zeynep matematikten (190) elenir.',
    source: 'seed',
  },

  // 19. Sözel Mantık Bağlantılı Okuma
  {
    id: 'prg-seed-d3-01',
    groupId: 'D',
    subtopicId: 'sozel-mantik',
    difficulty: 'lgs-zor',
    passage:
      'Ayşe, Berk, Can ve Defne bir kütüphanede sırayla 1’den 4’e kadar numaralandırılmış masalarda oturmaktadır. Bilinenler şunlardır:\n• Berk, 1 numaralı masada oturmamaktadır.\n• Ayşe ile Can yan yana masalardadır.\n• Defne, en son numaralı masada oturmaktadır.',
    question: 'Bu bilgilere göre 1 numaralı masada kesinlikle kim oturmaktadır?',
    options: ['Ayşe veya Can', 'Berk', 'Defne', 'Yalnızca Berk'],
    correctIndex: 0,
    explanation:
      'Defne 4 numaradadır. Berk 1’de olamaz; eğer Berk 2’de olursa Ayşe-Can yan yana kalmaz (1 ve 3 boş kalır). Demek ki Berk 3’tedir, Ayşe ve Can ise 1 ve 2 numaralı masalardadır.',
    source: 'seed',
  },
  {
    id: 'prg-seed-d3-02',
    groupId: 'D',
    subtopicId: 'sozel-mantik',
    difficulty: 'orta',
    passage:
      'Bir okul gezisinde öğrenciler Pazartesi, Salı ve Çarşamba günleri Müze, Planetaryum ve Botanik Bahçesi’ni ziyaret edecektir.\n• Botanik Bahçesi gezisi Müze gezisinden hemen sonraki gün yapılacaktır.\n• Planetaryum gezisi Salı günü değildir.',
    question: 'Botanik Bahçesi Çarşamba günü gezilecekse Planetaryum hangi gün ziyaret edilecektir?',
    options: ['Pazartesi', 'Salı', 'Çarşamba', 'Pazartesi veya Salı'],
    correctIndex: 0,
    explanation:
      'Botanik Bahçesi Çarşamba ise Müze hemen bir önceki gün yani Salı olur. Geriye kalan Pazartesi günü ise Planetaryum gezilir.',
    source: 'seed',
  },

  // 20. Metin Türleri & Yazılış Amacı
  {
    id: 'prg-seed-d4-01',
    groupId: 'D',
    subtopicId: 'metin-turleri',
    difficulty: 'kolay',
    passage:
      'Gençlik yıllarımda ilk öykümü kaleme aldığımda heyecandan sabaha kadar uyuyamamıştım. Masamın üzerindeki sarı lambanın ışığında yazdığım o üç sayfayı ertesi gün öğretmenime uzatırken ellerim titriyordu. Bugün hâlâ o akşamın kokusunu ve heyecanını yüreğimde taşırım.',
    question: 'Bu metnin türü aşağıdakilerden hangisidir?',
    options: ['Anı (Hatıra)', 'Makale', 'Haber Metni', 'Biyografi'],
    correctIndex: 0,
    explanation:
      'Yazar kendi geçmişinde bizzat yaşadığı ve unutamadığı bir olayı 1. kişi ağzından yıllar sonra aktardığı için metin türü anıdır.',
    source: 'seed',
  },
  {
    id: 'prg-seed-d4-02',
    groupId: 'D',
    subtopicId: 'metin-turleri',
    difficulty: 'orta',
    passage:
      'Dilimiz neden son yıllarda bu kadar özensizleşti, hiç düşündünüz mü? Gelin, sokak tabelalarından sosyal medya mesajlarına kadar hep birlikte çevremize bakalım. Sizce de Türkçenin güzel karşılıkları dururken yabancı sözcükleri kullanmak bir zenginlik değil yoksulluk değil midir?',
    question: 'Okurla konuşuyormuş havası taşıyan ve samimi sorular soran bu metnin türü nedir?',
    options: ['Sohbet (Söyleşi)', 'Makale', 'Günlük', 'Tiyatro'],
    correctIndex: 0,
    explanation:
      '"hiç düşündünüz mü?", "Gelin... bakalım", "Sizce de..." gibi okura doğrudan seslenen ve samimi soru-cevap havası kuran metin türü sohbettir (söyleşi).',
    source: 'seed',
  },
];

export const PARAGRAPH_SEED_QUESTIONS: ParagraphQuestion[] = [
  ...INITIAL_CORE_QUESTIONS,
  ...PARAGRAPH_SEED_GROUP_A,
  ...PARAGRAPH_SEED_GROUP_B,
  ...PARAGRAPH_SEED_GROUP_C,
  ...PARAGRAPH_SEED_GROUP_D,
];
