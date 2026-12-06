import { TopicEnrichment } from '../../types/curriculum';

export const TURKCE_ENRICHMENT: Record<string, TopicEnrichment> = {
  'tur-1': {
    introStory:
      'Bir sözcüğün tek başına ne ifade ettiğinden cümle içindeki yeni anlamlarına kadar Türkçenin zengin dünyasını örneklerle kavrayacaksın.',
    workedExamples: [
      {
        title: 'Örnek 2 · Gerçek, Mecaz ve Terim Anlam',
        level: 'Orta',
        question: '"Kırılmak" sözcüğünü sırasıyla gerçek, mecaz ve terim anlamlı cümlelerde nasıl ayırt ederiz?',
        steps: [
          '"Bardak yere düşüp kırıldı." → Somut bölünme (Gerçek anlam).',
          '"Arkadaşımın sözüne çok kırıldım." → Üzülmek, gücenmek (Mecaz anlam).',
          '"Işık yoğun ortama geçerken kırılır." → Fizik bilim dalı kavramı (Terim anlam).',
        ],
        answer: 'Sözcüğün cümledeki bağlamına bakılarak anlamı belirlenir.',
      },
    ],
    comparisonTable: {
      title: 'Söz Sanatları Hızlı Tablosu',
      headers: ['Söz Sanatı', 'Özelliği', 'Örnek'],
      rows: [
        ['Benzetme (Teşbih)', 'Zayıf olanı güçlüye benzetme', 'Aslan gibi cesur asker'],
        ['Kişileştirme (Teşhis)', 'İnsan dışı varlığa insan özelliği verme', 'Bulutlar ağladı bugün'],
        ['Konuşturma (İntak)', 'İnsan dışı varlığı doğrudan konuşturma', 'Karınca "Çalışmalıyız" dedi'],
        ['Abartma (Mübalağa)', 'Olduğundan çok büyük/küçük gösterme', 'Bir ah çeksem dağı taşı eritir'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Her benzetmede "gibi" edatı olmak zorundadır.',
        correction: '"Kömür gözlü çocuk" veya "Altın kalpli insan" gibi ifadelerde de benzetme edatı olmadan benzetme vardır.',
      },
    ],
    miniChecks: [
      {
        prompt: '"Yüz" ve "Gül" gibi yazılışı aynı anlamları tamamen farklı sözcüklere ne ad verilir?',
        answer: 'Sesteş (Eş Sesli) Sözcükler',
        why: 'Aralarında anlam ilişkisi bulunmayan ancak yazılış ve okunuşu aynı olan kelimelerdir.',
      },
    ],
    studyChecklist: [
      'Gerçek, mecaz, terim anlamlar ve söz sanatlarını cümlelerde ayırt edebiliyorum.',
    ],
  },
  'tur-2': {
    introStory:
      'Amaç-sonuç, neden-sonuç ve koşul cümlelerini karıştırmamak için tek bir sihirli test ("...mek amacıyla" mı yoksa "...dığı için" mi) işini kolaylaştırır.',
    workedExamples: [
      {
        title: 'Örnek 2 · Neden-Sonuç vs Amaç-Sonuç',
        level: 'Orta',
        question: '"LGS’yi kazanmak için çok çalıştı." ile "Çok çalıştığı için LGS’yi kazandı." cümlelerinin farkı nedir?',
        steps: [
          'İlk cümlede kazanma eylemi henüz gerçekleşmemiş bir hedeftir ("...amacıyla" getirilebilir) → Amaç-Sonuç.',
          'İkinci cümlede iki eylem de gerçekleşmiş ve biri diğerine sebep olmuştur → Neden-Sonuç.',
        ],
        answer: '1. Amaç-Sonuç · 2. Neden-Sonuç',
      },
    ],
    comparisonTable: {
      title: 'Öznel ve Nesnel Cümle Ayrımı',
      headers: ['Özellik', 'Öznel Yargı', 'Nesnel Yargı'],
      rows: [
        ['Kanıtlanabilirlik', 'Kişiden kişiye değişir, kanıtlanamaz', 'Herkesçe aynıdır, ölçülüp kanıtlanabilir'],
        ['Örnek', 'Türkiye’nin en güzel şehri İzmir’dir.', 'İzmir, Ege Bölgesi’nde yer alır.'],
      ],
    },
    pitfalls: [
      {
        mistake: 'İçinde sayı geçen her cümle nesneldir.',
        correction: '"Bu 3 saatlik harika film bizi büyüledi." cümlesinde "harika" yorumu olduğu için cümle ÖZNELdir!',
      },
    ],
    miniChecks: [
      {
        prompt: '"Hava güzel olursa pikniğe gideriz." cümlesi hangi anlam ilişkisini taşır?',
        answer: 'Koşul (Şart) – Sonuç',
        why: 'Pikniğe gitmenin gerçekleşmesi havanın güzel olması şartına bağlanmıştır.',
      },
    ],
    studyChecklist: [
      'Neden-sonuç, amaç-sonuç ve koşul cümlelerini ayırt edebiliyorum.',
    ],
  },
  'tur-3': {
    introStory:
      'Uzun paragraflarda boğulmamak için önce soru kökünü okumayı ve metnin ana fikrini ("Yazar bu metni neden yazdı?") yakalamayı öğreneceksin.',
    workedExamples: [
      {
        title: 'Örnek 2 · Ana Düşünce ile Konu Farkı',
        level: 'Orta',
        question: 'Bir paragrafta "Konu" ve "Ana Düşünce" nasıl ayrılır?',
        steps: [
          'Konu: "Paragraf neyden söz ediyor?" sorusunun 1–3 kelimelik cevabıdır (Örn: Kitap okuma alışkanlığı).',
          'Ana Düşünce: "Yazarın bu konuda vermek istediği mesaj nedir?" sorusunun tam cümle cevabıdır (Örn: Kitap okumak empatiyi güçlendirir).',
        ],
        answer: 'Konu başlık gibidir; ana düşünce yazarın asıl mesajıdır.',
      },
    ],
    comparisonTable: {
      title: 'Anlatım Biçimleri Özeti',
      headers: ['Anlatım Biçimi', 'Amacı'],
      rows: [
        ['Açıklama', 'Bilgi vermek, öğretmek (nesnel dil)'],
        ['Tartışma', 'Bir fikri çürütüp kendi fikrini savunmak ("kanımca, oysa")'],
        ['Öyküleme', 'Olayı yer, zaman ve kişilerle akış içinde anlatmak'],
        ['Betimleme', 'Sözcüklerle resim çizmek (bol sıfat ve duyu detayı)'],
      ],
    },
    pitfalls: [
      {
        mistake: '"Değinilmemiştir" sorularında kendi bilgimize göre doğru cümleyi işaretleriz.',
        correction: 'Asla! Dışarıdan bildiğin doğru bile olsa PARAGRAFTA GEÇMİYORSA cevap odur.',
      },
    ],
    miniChecks: [
      {
        prompt: 'Metindeki sayılar ve araştırmalar hangi düşünceyi geliştirme yoludur?',
        answer: 'Sayısal verilerden yararlanma',
        why: 'İstatistik ve oranlar anlatımın inandırıcılığını artırır.',
      },
    ],
    studyChecklist: [
      'Ana düşünce, yardımcı düşünce, anlatım biçimleri ve paragraf akışını çözebiliyorum.',
    ],
  },
  'tur-4': {
    introStory:
      'Tablo, afiş, infografik ve karikatür yorumlamada ipuçları resmin köşelerinde gizlidir; her detayı sistematik tarayacaksın.',
    workedExamples: [
      {
        title: 'Örnek 2 · Grafik Okuma Stratejisi',
        level: 'Orta',
        question: 'Sütun grafikli sorularda en sık yapılan hata nedir?',
        steps: [
          'Grafik başlığını, yatay/dikey eksen birimlerini (bin kişi, % oran, TL) okumadan doğrudan sütun boyuna bakmak yanlıştır.',
          '"Kesinlikle ulaşılır" sorularında verilmeyen nedenleri veya gelecek tahminlerini eleriz.',
        ],
        answer: 'Eksen birimleri ve başlık her zaman ilk kontrol noktasıdır.',
      },
    ],
    comparisonTable: {
      title: 'Görsel & Grafik Okuma Kontrol Listesi',
      headers: ['Adım', 'Kontrol Edilecek Detay'],
      rows: [
        ['1. Başlık & Birim', 'Tablo neyi ölçüyor? (% mi, adet mi, milyon mu?)'],
        ['2. Kesinlik Kontrolü', 'Grafik artışı gösteriyor ama "nedeni" yazıyor mu?'],
        ['3. Dipnot / Lejant', 'Renklerin ve kısaltmaların açıklaması nedir?'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Grafikte bir değer arttıysa bunun sebebini tahmin edip doğru sayabiliriz.',
        correction: 'Grafik yalnızca SAYISAL SONUCU gösterir; metinde belirtilmedikçe "neden arttı?" yorumu çıkarılamaz!',
      },
    ],
    miniChecks: [
      {
        prompt: 'Bir infografikte geçen bilgileri yorumlarken "en çok" veya "sadece" gibi kesin ifadelere neden dikkat edilir?',
        answer: 'Tek bir istisna bile bu kesin ifadeleri yanlışlar',
        why: 'Görseldeki tüm kategoriler taranmadan kesinlik belirten şıklar işaretlenmemelidir.',
      },
    ],
    studyChecklist: [
      'Afiş, karikatür, tablo ve grafik sorularında yalnızca veriden çıkarılabilen kesin yargıları seçebiliyorum.',
    ],
  },
  'tur-5': {
    introStory:
      'Fiil kökünden gelip cümlede isim, sıfat veya zarf kılığına giren "bukalemun kelimeleri" (fiilimsileri) üç basit kodla tanıyacaksın.',
    workedExamples: [
      {
        title: 'Örnek 2 · Kalıcı Ad vs İsim-Fiil',
        level: 'LGS Yeni Nesil',
        question: '"Masadaki sarmayı yedi." ile "Yaprakları sarmayı öğrendi." cümlelerindeki "sarma" farkı nedir?',
        steps: [
          'İlk cümlede "sarma" bir yemeğin kalıcı adıdır ve olumsuzu ("sarmama") yapılamaz → Kalıcı İsim (Fiilimsi DEĞİL).',
          'İkinci cümlede eylem anlamı sürer ve "-ma" ile olumsuz yapılabilir ("sarmamayı") → İsim-Fiil.',
        ],
        answer: '1. Kalıcı İsim · 2. İsim-Fiil',
      },
    ],
    comparisonTable: {
      title: 'Fiilimsi (Eylemsi) Ekleri Kodlaması',
      headers: ['Tür', 'Kodlama Ekleri', 'Cümle Görevi'],
      rows: [
        ['İsim-Fiil', 'ma - ış - mak', 'Eylem adı yapar ("Okumak güzeldir")'],
        ['Sıfat-Fiil', 'an - ası - mez - ar - dik - ecek - miş', 'İsmin önüne gelip niteler ("Koşan çocuk")'],
        ['Zarf-Fiil', 'ken - yalı - asiye - madan - ip - inca - dıkça - erek', 'Zaman veya durum bildirir ("Gülerek girdi")'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Cümle sonundaki "-miş / -ecek" ekleri her zaman sıfat-fiildir.',
        correction: '"Çocuk uyumuş." cümlesindeki "-muş" kip ekidir (yüklem); "Uyumuş çocuk" tamlamasındaki "-muş" ise sıfat-fiildir!',
      },
    ],
    miniChecks: [
      {
        prompt: 'Fiilimsiler cümlenin yüklemi olabilir mi?',
        answer: 'Ek fiil alarak olabilirler ("En sevdiğim şey yürümektir.")',
        why: 'İsimleşen fiilimsiler ek fiil (-dir) alarak yüklem görevine geçebilir.',
      },
    ],
    studyChecklist: [
      'İsim-fiil, sıfat-fiil ve zarf-fiilleri kalıcı adlardan ve çekimli fiillerden ayırt edebiliyorum.',
    ],
  },
  'tur-6': {
    introStory:
      'İşi yapan belli mi (Etken) yoksa başkası tarafından mı yapılmış (Edilgen)? Geçişli mi Geçişsiz mi? Tek hamlede "Onu" testini öğreneceksin.',
    workedExamples: [
      {
        title: 'Örnek 2 · Etken–Edilgen ve Geçişli–Geçişsiz',
        level: 'Orta',
        question: '"Sokaklar sabah erkenden temizlendi." cümlesinin çatı özellikleri nelerdir?',
        steps: [
          'Temizleme işini kimin yaptığı belli değil (başkası tarafından) ve "-n" eki var → Edilgen.',
          'Yüklem "Onu temizlendi" alamadığı için (nesne alamaz) → Geçişsiz.',
        ],
        answer: 'Öznesine göre Edilgen, nesnesine göre Geçişsizdir.',
      },
    ],
    comparisonTable: {
      title: 'Fiilde Çatı Pratik Testi',
      headers: ['Bakılan Yön', 'Türler', 'Kontrol Testi'],
      rows: [
        ['Öznesine Göre', 'Etken / Edilgen', 'Edilgende -l / -n eki vardır ve "başkası tarafından" anlamı taşır'],
        ['Nesnesine Göre', 'Geçişli / Geçişsiz', 'Fiilin başına "Onu ..." getirilebiliyorsa Geçişli, getirilemiyorsa Geçişsiz'],
      ],
    },
    pitfalls: [
      {
        mistake: 'İsim cümlelerinde de çatı özelliği aranır.',
        correction: 'Çatı SADECE FİİL CÜMLELERİNDE aranır! Yüklemi isim veya fiilimsi olan cümlelerde çatı aranmaz.',
      },
    ],
    miniChecks: [
      {
        prompt: '"Yarışmacı hızla koştu." cümlesi nesnesine göre nedir?',
        answer: 'Geçişsiz',
        why: '"Onu koştu" anlamsız olduğu ve nesne alamadığı için geçişsizdir.',
      },
    ],
    studyChecklist: [
      'Çatının yalnızca fiil cümlelerinde arandığını ve etken-edilgen-geçişli-geçişsiz ayrımını yapabiliyorum.',
    ],
  },
  'tur-7': {
    introStory:
      'Cümlenin ögelerini bulurken daima önce Yüklemi, sonra Özne’yi bulursan "Belirtisiz Nesne ile Özne’yi karıştırma" tuzağına asla düşmezsin.',
    workedExamples: [
      {
        title: 'Örnek 2 · Öge Sıralaması (YÖN Kuralı)',
        level: 'Orta',
        question: '"Kardeşim dün bahçede güzel bir kitap okudu." cümlesini ögelerine ayırınız.',
        steps: [
          'Yüklem: okudu.',
          'Özne (Okuyan kim?): Kardeşim.',
          'Zarf Tamlayıcısı (Ne zaman?): dün.',
          'Yer Tamlayıcısı (Nerede?): bahçede.',
          'Belirtisiz Nesne (Ne okudu?): güzel bir kitap (tamlama bölünmez!).',
        ],
        answer: 'Özne / ZT / YT / Belirtisiz Nesne / Yüklem',
      },
    ],
    comparisonTable: {
      title: 'Cümlenin Ögeleri Soru Rehberi',
      headers: ['Öge', 'Yükleme Sorulan Sorular'],
      rows: [
        ['Özne', 'Kim? Ne? (İlk olarak yüklemden hemen sonra sorulur)'],
        ['Belirtili Nesne', 'Kimi? Neyi?'],
        ['Belirtisiz Nesne', 'Ne? (Özneden sonra sorulur)'],
        ['Yer Tamlayıcısı (DT)', 'Kime/Kimde/Kimden? Nereye/Nerede/Nereden?'],
        ['Zarf Tamlayıcısı', 'Nasıl? Ne zaman? Niçin? Ne kadar?'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Sıfat ve isim tamlamaları öge bulunurken kelimelere bölünebilir.',
        correction: 'Asla! Tamlamalar, deyimler, birleşik fiiller ve ikilemeler tek bir ögedir, asla bölünmez.',
      },
    ],
    miniChecks: [
      {
        prompt: '"Yarın okula gideceğiz." cümlesinde "yarın" hangi ögedir?',
        answer: 'Zarf Tamlayıcısı',
        why: 'Ne zaman? sorusuna yanıt veren zaman bildiren sözcüktür.',
      },
    ],
    studyChecklist: [
      'Yüklem-Özne-Nesne-Tümleç sırasıyla ögeleri bölmeden ayırabiliyorum.',
    ],
  },
  'tur-8': {
    introStory:
      'Cümleleri yüklemine, dizilişine, anlamına ve yapısına (tek yüklemli, fiilimsili, sıralı, bağlı) göre 4 açıdan analiz etmeyi öğreneceksin.',
    workedExamples: [
      {
        title: 'Örnek 2 · Yapısına Göre Cümle İncelemesi',
        level: 'Orta',
        question: '"Eve gelince hemen ödevlerini yaptı." cümlesini 4 özelliğe göre inceleyiniz.',
        steps: [
          'Yüklem türüne göre: "yaptı" fiil olduğu için Fiil Cümlesi.',
          'Öge dizilişine göre: Yüklem sonda → Kurallı.',
          'Anlamına göre: Eylem gerçekleştiği için → Olumlu.',
          'Yapısına göre: Tek yüklem + içinde zarf-fiil ("gelince") → Fiilimsi Bulunan (Birleşik) Cümle.',
        ],
        answer: 'Kurallı, olumlu, fiilimsi bulunan fiil cümlesi',
      },
    ],
    comparisonTable: {
      title: 'Yapısına Göre Cümleler',
      headers: ['Yapı Türü', 'Nasıl Tanınır?'],
      rows: [
        ['Tek Yüklemli (Basit)', 'Tek yüklem vardır, içinde fiilimsi yoktur'],
        ['Fiilimsi Bulunan (Birleşik)', 'Tek yüklem vardır + içinde en az 1 fiilimsi vardır'],
        ['Birden Çok Yüklemli (Sıralı)', 'En az 2 yüklem virgül (,) veya noktalı virgül (;) ile ayrılır'],
        ['Bağlacı Olan (Bağlı)', 'En az 2 yüklem "ve, ama, fakat, çünkü" bağlaçlarıyla bağlanır'],
      ],
    },
    pitfalls: [
      {
        mistake: 'İçinde "ve" geçen her cümle bağlı cümledir.',
        correction: '"Ali ve Ayşe geldi." cümlesinde tek yüklem vardır! Bağlı cümle olması için EN AZ İKİ YÜKLEMİ bağlamalıdır.',
      },
    ],
    miniChecks: [
      {
        prompt: '"Gülme komşuna, gelir başına." cümlesi yüklemin yerine ve yapısına göre nasıldır?',
        answer: 'Devrik ve birden çok yüklemli (sıralı) cümle',
        why: 'Virgülle ayrılmış iki yüklem vardır ve yüklemler ("gülme", "gelir") başta yer alır.',
      },
    ],
    studyChecklist: [
      'Cümleleri yüklemin türü, yeri, anlamı ve yapısına göre sınıflandırabiliyorum.',
    ],
  },
  'tur-9': {
    introStory:
      '"De/da" ve "ki" nin yazımından birleşik sözcüklere ve tarihlerin yazımına kadar TDK kurallarını pratik testlerle hatasız çözeceksin.',
    workedExamples: [
      {
        title: 'Örnek 2 · "De/Da" ve "Ki" Yazımı Pratik Testi',
        level: 'Orta',
        question: '"Sen de bizimle gelirsen iyi olur ki yarın erken çıkacağız." cümlesinde bağlaçlar nasıl kontrol edilir?',
        steps: [
          '"de" cümleden çıkarıldığında ("Sen bizimle gelirsen") anlam bozulmuyor → Bağlaç (ayrı yazılır).',
          '"ki" sözcüğüne "-ler" ekleyip ("olur-kiler" anlamsız!) test edersek anlamsız olur → Bağlaç (ayrı yazılır).',
        ],
        answer: 'Her ikisi de bağlaç olduğu için ayrı yazılır.',
      },
    ],
    comparisonTable: {
      title: 'En Çok Sorulan Yazım Kuralları',
      headers: ['Konu', 'Doğru Yazım Kuralı'],
      rows: [
        ['Tarihler', 'Belirli gün-ay varsa büyük ("29 Ekim Salı"), yoksa küçük ("her ekimde")'],
        ['Yön Adları', 'İsimden önce gelirse büyük ("Doğu Anadolu"), sonra gelirse küçük ("Anadolu’nun doğusu")'],
        ['Birleşik Fiiller', 'Ses düşmesi/türemesi varsa bitişik ("hissetti, kayboldu"), yoksa ayrı ("terk etti")'],
        ['Sayılar', 'Yazıyla yazılan sayılar her zaman ayrı yazılır ("yirmi beş")'],
      ],
    },
    pitfalls: [
      {
        mistake: '"Birşey", "herkez", "yanlız", "yalnış" doğru yazımlardır.',
        correction: 'Doğruları: "bir şey" (şey daima ayrı), "herkes", "yalnız" (yalın→yalnız), "yanlış" (yanıl→yanlış)!',
      },
    ],
    miniChecks: [
      {
        prompt: '"Van gölü" mü yoksa "Van Gölü" mü doğru yazılır?',
        answer: 'Van Gölü',
        why: 'Özel ada dahil göl, dağ, nehir, deniz adlarının her kelimesi büyük harfle başlar.',
      },
    ],
    studyChecklist: [
      'Büyük harfler, de/ki/mi yazımı ve birleşik kelimelerde TDK kurallarını doğru uyguluyorum.',
    ],
  },
  'tur-10': {
    introStory:
      'Noktalı virgül mü iki nokta mı? Virgül ne zaman konur, ne zaman asla konmaz? Bu ünitede noktalama işaretlerinin tüm ince noktalarını öğreneceksin.',
    workedExamples: [
      {
        title: 'Örnek 2 · İki Nokta vs Noktalı Virgül',
        level: 'Orta',
        question: 'İki nokta (:) ile noktalı virgül (;) arasındaki temel görev farkı nedir?',
        steps: [
          'İki Nokta (:): Kendisinden sonra örnek, açıklama veya konuşma gelecekse kullanılır.',
          'Noktalı Virgül (;): İçinde zaten virgül bulunan öbekleri veya sıralı cümleleri ayırmak için kullanılır.',
        ],
        answer: 'Açıklama/örnek başlatan ":", virgüllü grupları ayıran ";" dir.',
      },
    ],
    comparisonTable: {
      title: 'Noktalama İşaretleri Hızlı Kılavuz',
      headers: ['İşaret', 'Kritik Kural'],
      rows: [
        ['Virgül (,)', 'Şart ekinden (-se), zarf-fiilden (tek başına) ve bağlaçtan sonra KONMAZ'],
        ['Noktalı Virgül (;)', 'Küçük harfle devam eder; tür/takım gruplarını ayırır'],
        ['İki Nokta (:)', 'Cümle gelirse büyük harf, tek tek örnekler sıralanırsa küçük harfle başlar'],
        ['Üç Nokta (...)', 'Yüklemi eksik bırakılmış (eksiltili) cümlelerin sonuna konur'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Soru kelimesi geçen her cümlenin sonuna soru işareti (?) konur.',
        correction: '"Neden gelmediğini bilmiyorum." cümlesi soru sormadığı için sonuna NOKTA (.) konur!',
      },
    ],
    miniChecks: [
      {
        prompt: 'Özel adlara gelen yapım ekleri kesme işaretiyle (’) ayrılır mı?',
        answer: 'Hayır, ayrılmaz (Türkçe, İzmirli)',
        why: 'Yapım ekleri ve yapım ekinden sonra gelen çekim ekleri de kesme işaretiyle ayrılmaz (Türkçenin).',
      },
    ],
    studyChecklist: [
      'Virgül, noktalı virgül, iki nokta ve kesme işaretinin kullanıldığı ve kullanılmadığı yerleri biliyorum.',
    ],
  },
  'tur-11': {
    introStory:
      'Günlük konuşmalarda bile fark etmeden yaptığımız anlatım bozukluklarını dilbilgisi ve anlam yönünden tek bakışta yakalayacaksın.',
    workedExamples: [
      {
        title: 'Örnek 2 · Özne–Yüklem Uyumsuzluğu & Çatı Uyuşmazlığı',
        level: 'LGS Yeni Nesil',
        question: '"Bütün hazırlıklar tamamlandıktan sonra yola çıktık." cümlesindeki bozukluğu nasıl düzeltiriz?',
        steps: [
          'İlk kısım ("tamamlandıktan") edilgen, ikinci kısım ("çıktık") etken çatıdadır — özne ortaklığı bozulmuştur.',
          'Düzeltme: "Bütün hazırlıkları tamamladıktan sonra yola çıktık." (her ikisi de etken).',
        ],
        answer: 'Çatı uyuşmazlığı vardır ("tamamladıktan" yapılmalı).',
      },
    ],
    comparisonTable: {
      title: 'Anlatım Bozukluğu Türleri',
      headers: ['Kategori', 'Alt Başlık ve Örnek'],
      rows: [
        ['Anlama Dayalı', 'Gereksiz sözcük ("gizli sır"), Çelişen sözcük ("kesinlikle gelebilir")'],
        ['Yapıya (Dilbilgisi) Dayalı', 'Özne-yüklem uyumsuzluğu, Öge eksikliği, Çatı uyuşmazlığı, Ek yanlışlığı'],
      ],
    },
    pitfalls: [
      {
        mistake: '"Kuşlar uçuyorlar." cümlesi doğrudur.',
        correction: 'İnsan dışı çoğul öznelerde (kuşlar, çiçekler) yüklem tekil olur ("Kuşlar uçuyor.").',
      },
    ],
    miniChecks: [
      {
        prompt: '"Bu yüksek binalar birbirine çok yakın." cümlesinde bozukluk var mıdır?',
        answer: 'Hayır, yoktur',
        why: 'Her sözcük yerli yerindedir ve yüklemle tam uyumludur.',
      },
    ],
    studyChecklist: [
      'Anlama ve dilbilgisine dayalı anlatım bozukluklarını cümlede bulup düzeltebiliyorum.',
    ],
  },
  'tur-12': {
    introStory:
      'Deneme ile sohbet arasındaki fark ne? Biyografi ile otobiyografi nasıl ayrılır? Metin türlerini yazarın üslubuna göre kolayca ayırt edeceksin.',
    workedExamples: [
      {
        title: 'Örnek 2 · Deneme vs Sohbet (Söyleşi)',
        level: 'Orta',
        question: 'İkisi de öznel olduğu halde Deneme ile Sohbet nasıl ayrılır?',
        steps: [
          'Deneme: Yazar kendi kendisiyle konuşuyormuş gibi yazar.',
          'Sohbet (Söyleşi): Yazar okura soru sorarak ("Siz hiç düşündünüz mü?") karşısındakiyle konuşur gibi samimi bir dil kullanır.',
        ],
        answer: 'Okurla soru-cevaplı diyalog havası varsa Sohbet, yoksa Denemedir.',
      },
    ],
    comparisonTable: {
      title: 'Metin Türleri Özeti',
      headers: ['Metin Türü', 'Ayırt Edici Özelliği'],
      rows: [
        ['Deneme', 'İspat kaygısı olmadan kişisel düşüncelerin anlatılması'],
        ['Makale', 'Bilimsel/nesnel bilgi, kanıtlama amacı ve veriler'],
        ['Fıkra (Köşe Yazısı)', 'Güncel olayların kısa ve öznel değerlendirilmesi'],
        ['Anı (Hatıra)', 'Yaşanmış olayların üzerinden zaman geçtikten sonra yazılması'],
        ['Günlük', 'Olayların günü gününe tarih atılarak yazılması'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Fıkra yalnızca güldüren kısa mizahi hikâyedir.',
        correction: 'LGS’de geçen "Fıkra" genellikle gazete ve dergilerdeki güncel KÖŞE YAZISI anlamına gelir!',
      },
    ],
    miniChecks: [
      {
        prompt: 'Bir sanatçının kendi hayatını kendisinin yazmasına ne ad verilir?',
        answer: 'Otobiyografi',
        why: 'Başkasının hayatını yazmak Biyografi, kendi hayatını yazmak Otobiyografidir.',
      },
    ],
    studyChecklist: [
      'Düşünce yazıları (makale, deneme, sohbet, fıkra) ile olay yazılarını ayırt edebiliyorum.',
    ],
  },
  'tur-13': {
    introStory:
      'Sözel mantık soruları aslında en eğlenceli bulmacalardır: Verilen her ipucunu tabloya yerleştirirsen tek bir soru bile kaçmaz.',
    workedExamples: [
      {
        title: 'Örnek 2 · Sıralama Tablosu Kurma',
        level: 'LGS Yeni Nesil',
        question:
          '5 katlı binada Ali 3. katta, Zeynep Ali’nin hemen üstünde, Mert ise en alt katta değilse ve Deniz 2. kattaysa boş katlar nasıl dolar?',
        steps: [
          'Önce kesin verileri koy: 3 → Ali, 4 → Zeynep, 2 → Deniz.',
          'Geriye 1. ve 5. katlar kalır; Mert 1. katta olamadığına göre Mert → 5. kattadır.',
        ],
        answer: 'Kesin verilerden başlayıp eleme yöntemiyle tüm tablo kesinleşir.',
      },
    ],
    comparisonTable: {
      title: 'Sözel Mantık Çözüm Planı',
      headers: ['Adım', 'Yapılacak İşlem'],
      rows: [
        ['1. Tablo Taslağı', 'Az sayıda ve sabit olan kategoriyi (sıra, gün, kat) sütun/satır başlığı yap'],
        ['2. Kesin İpuçları', 'Önce "kesin ...dır" maddelerini yerleştir'],
        ['3. Olasılık Dalları', 'İhtimalli durumları ok işaretiyle göster ve tüm seçenekleri kontrol et'],
      ],
    },
    pitfalls: [
      {
        mistake: '"Olabilir" sorusunda bulduğumuz ilk olası dağılımı tek gerçek sanmak.',
        correction: '"Kesinlikle yanlıştır / doğrudur" sorularında tüm olası alternatifleri tabloda test etmek gerekir.',
      },
    ],
    miniChecks: [
      {
        prompt: 'Sözel mantık tablosunda başlık olarak hangisi seçilmelidir?',
        answer: 'Sıralı veya sabit kategori (günler, 1-2-3-4-5 sıraları, katlar)',
        why: 'Sabit sıralamayı başlık yapmak boşlukları çok daha hızlı doldurmayı sağlar.',
      },
    ],
    studyChecklist: [
      'Verilen öncüllerden düzenli tablo kurup kesin/olası çıkarımları yapabiliyorum.',
    ],
  },
};
