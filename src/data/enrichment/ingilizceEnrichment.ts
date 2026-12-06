import { TopicEnrichment } from '../../types/curriculum';

export const INGILIZCE_ENRICHMENT: Record<string, TopicEnrichment> = {
  'ing-1': {
    introStory:
      'Arkadaşlık özelliklerinden davet cümlelerine, kabul-ret kalıplarından mazeret bildirmeye kadar LGS’nin en sevilen 1. ünite kalıplarını bu rehberde pekiştireceksin.',
    workedExamples: [
      {
        title: 'Örnek 2 · Davet, Kabul ve Mazeretli Ret',
        level: 'Orta',
        question: '"Would you like to join our slumber party?" sorusuna kibar bir mazeretle nasıl ret cevabı verilir?',
        steps: [
          'Kibar başlangıç: "I’d love to, but..." veya "I’m sorry, I can’t."',
          'Mazeret ekleme: "...I have to look after my little sister." / "...I’m going to visit my grandparents."',
        ],
        answer: '"I’d love to, but I have to finish my science project."',
      },
    ],
    comparisonTable: {
      title: 'Offering / Accepting / Refusing Kalıpları',
      headers: ['İşlev', 'LGS Anahtar İfadeleri'],
      rows: [
        ['Making an Offer', 'Would you like to...? / How about + V-ing? / Shall we...? / Why don’t we...?'],
        ['Accepting', 'Sure, why not! / That sounds awesome! / Count me in! / I’d love to.'],
        ['Refusing + Excuse', 'Sorry, I’m busy. / I’d love to, but I can’t. / Maybe another time.'],
      ],
    },
    pitfalls: [
      {
        mistake: '"Count me in" reddetme ifadesidir.',
        correction: '"Count me in" = "Beni de say / Ben de varım" anlamına gelen güçlü bir KABUL ifadesidir!',
      },
    ],
    miniChecks: [
      {
        prompt: '"Back up" ve "Count on" ifadelerinin eş anlamlıları nelerdir?',
        answer: 'Back up = Support (desteklemek) · Count on = Trust / Rely on (güvenmek)',
        why: 'LGS 1. ünite sorularında neredeyse her yıl eş anlamlı eşleştirmesi sorulur.',
      },
    ],
    studyChecklist: [
      'Davet etme, kabul etme, mazeretle reddetme ve iyi arkadaş özelliklerini ayırt edebiliyorum.',
    ],
  },
  'ing-2': {
    introStory:
      'Gençlerin günlük rutinleri, müzik-spor tercihleri ve Simple Present Tense ile tercih cümlelerini ("prefer ... to ...") akıcı biçimde kuracaksın.',
    workedExamples: [
      {
        title: 'Örnek 2 · "Prefer" Yapısı Kullanımı',
        level: 'Orta',
        question: '"Pop müziği rock müziğe tercih ederim." ve "Kitap okumayı TV izlemeye tercih ederim." cümleleri nasıl kurulur?',
        steps: [
          'İsimle: I prefer pop music TO rock music.',
          'Fiille (-ing): I prefer reading books TO watching TV.',
        ],
        answer: 'prefer + V-ing / noun + TO + V-ing / noun',
      },
    ],
    comparisonTable: {
      title: 'Beğeni & Tercih İfadeleri',
      headers: ['İfade', 'Derecesi & Kullanımı'],
      rows: [
        ['be fond of / keen on / crazy about', 'Çok sevmek / ilgili olmak (+ V-ing)'],
        ['can’t stand / unbearable', 'Hiç katlanamamak / dayanılmaz bulmak'],
        ['prefer A to B', 'A’yı B’ye tercih etmek (arada "than" değil "TO" kullanılır!)'],
      ],
    },
    pitfalls: [
      {
        mistake: '"I prefer tea than coffee." doğru bir cümledir.',
        correction: 'Prefer ile karşılaştırmada "than" DEĞİL daima "to" kullanılır: "I prefer tea TO coffee."',
      },
    ],
    miniChecks: [
      {
        prompt: '"Ridiculous" ve "Terrific" sıfatlarından hangisi olumludur?',
        answer: 'Terrific (müthiş/harika)',
        why: 'Terrific olumlu (harika), ridiculous ise olumsuz (saçma/gülünç) anlam taşır.',
      },
    ],
    studyChecklist: [
      'Sıklık zarflarını (always, rarely, once a week) ve prefer yapısını doğru kullanabiliyorum.',
    ],
  },
  'ing-3': {
    introStory:
      'Mutfaktaki pişirme yöntemleri, tarif sıralama bağlaçları (First, Next, Then, Finally) ve malzemelerle tarif okuma ustası olacaksın.',
    workedExamples: [
      {
        title: 'Örnek 2 · Tarif Sıralama Bağlaçları',
        level: 'Orta',
        question: 'Yemek tarifinde doğru sıralama akışı nasıl kurulur?',
        steps: [
          '1. First (İlk olarak), 2. Second / Next (Sonra), 3. Then / After that (Ardından), 4. Finally (Son olarak).',
        ],
        answer: 'First → Next / Then → After that → Finally',
      },
    ],
    comparisonTable: {
      title: 'Pişirme Yöntemleri (Cooking Methods)',
      headers: ['Fiil', 'Türkçe Anlamı'],
      rows: [
        ['Bake / Roast', 'Fırında pişirmek (kek/ekmek) / fırında kızartmak'],
        ['Boil / Steam', 'Suda haşlamak / buharda pişirmek'],
        ['Fry / Grill', 'Yağda kızartmak / ızgarada pişirmek'],
        ['Chop / Slice / Dice / Peel', 'Doğramak / dilimlemek / küp küp kesmek / kabuğunu soymak'],
      ],
    },
    pitfalls: [
      {
        mistake: '"Bitter" ve "Sour" aynı tattır.',
        correction: 'Sour = ekşi (limon), Bitter = acı/buruk (bitter çikolata), Spicy = baharatlı/acılı, Salty = tuzlu, Sweet = tatlı.',
      },
    ],
    miniChecks: [
      {
        prompt: 'Makarnayı haşladıktan sonra suyunu süzmek için hangi fiil kullanılır?',
        answer: 'Drain / Rinse',
        why: 'Süzmek anlamında "drain" kullanılır.',
      },
    ],
    studyChecklist: [
      'Mutfak araç gereçlerini, pişirme fiillerini ve sıralama zarflarını sıraya koyabiliyorum.',
    ],
  },
  'ing-4': {
    introStory:
      'Telefonda nazikçe konuşma, birini telefona isteme, hat meşgulken not bırakma ve akıllı telefon alışkanlıklarını İngilizce ifade etmeyi öğreneceksin.',
    workedExamples: [
      {
        title: 'Örnek 2 · Telefon Diyaloğu Kalıpları',
        level: 'Orta',
        question: '"May I speak to Emre, please?" sorusuna "Bir saniye bekleyin, bağlıyorum." nasıl denir?',
        steps: [
          '"Hold on a moment, I’ll put you through." veya "Hang on a second, please."',
        ],
        answer: 'Put through = telefonda bağlamak · Hold on / Hang on = hatta beklemek',
      },
    ],
    comparisonTable: {
      title: 'Telefon İletişim İfadeleri',
      headers: ['İfade', 'Anlamı'],
      rows: [
        ['Hold on / Hang on', 'Hatta kalmak, beklemek'],
        ['Put someone through', 'Birini telefonda ilgili kişiye bağlamak'],
        ['Leave a message', 'Mesaj / not bırakmak'],
        ['Be engaged / busy', 'Hattın meşgul olması'],
        ['Hang up', 'Telefonu kapatmak'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Telefonda kendini tanıtırken "I am Ali." denir.',
        correction: 'İngilizce telefon görüşmelerinde "This is Ali speaking." veya "Ali speaking." kullanılır!',
      },
    ],
    miniChecks: [
      {
        prompt: '"Pick up" telefon görüşmesinde ne anlama gelir?',
        answer: 'Telefonu açmak / yanıtlamak',
        why: 'Pick up = telefonu açmak; Hang up = telefonu kapatmak.',
      },
    ],
    studyChecklist: [
      'Telefon görüşmesi diyaloglarında uygun yanıtları ve phrasal verb’leri seçebiliyorum.',
    ],
  },
  'ing-5': {
    introStory:
      'İnternet alışkanlıkları, güvenli internet kuralları, sosyal medya kavramları ve bağlantı sorunlarıyla ilgili tüm terimleri kavrayacaksın.',
    workedExamples: [
      {
        title: 'Örnek 2 · İnternet Güvenliği Tavsiyesi',
        level: 'Orta',
        question: 'İnternet güvenliğiyle ilgili "Don’t share your personal info with strangers." cümlesiyle aynı anlamdaki tavsiye nedir?',
        steps: [
          'Kişisel bilgileri gizli tutmak: "Keep your password secret" veya "Refuse unknown friend requests."',
        ],
        answer: 'Güvenli şifre seçmek, kişisel veri paylaşmamak ve kaynak doğrulamak.',
      },
    ],
    comparisonTable: {
      title: 'İnternet Terimleri Rehberi',
      headers: ['Terim', 'Anlamı'],
      rows: [
        ['Upload / Download', 'İnternete yüklemek / İnternetten indirmek'],
        ['Sign up / Log in', 'Kayıt olmak (üye olmak) / Giriş yapmak'],
        ['Attachment / Confirm', 'E-posta eki (dosya) / Onaylamak'],
        ['Connection sign / Offline', 'Bağlantı simgesi / Çevrimdışı'],
      ],
    },
    pitfalls: [
      {
        mistake: '"Upload" dosyayı bilgisayara indirmektir.',
        correction: 'Download = indirmek (down = aşağı), Upload = yüklemek (up = yukarı).',
      },
    ],
    miniChecks: [
      {
        prompt: 'İnterneti aşırı kullanan kişi hangi sıfatla tanımlanır?',
        answer: 'Internet addict (İnternet bağımlısı)',
        why: 'Addict bağımlı, addiction ise bağımlılık anlamına gelir.',
      },
    ],
    studyChecklist: [
      'İnternet fiillerini, güvenli kullanım kurallarını ve anket grafiklerini yorumlayabiliyorum.',
    ],
  },
  'ing-6': {
    introStory:
      'Ekstrem sporlardan macera karşılaştırmalarına ("more exciting than...") ve Present Perfect deneyim cümlelerine ("Have you ever...?") kadar macera ünitesi seni bekliyor.',
    workedExamples: [
      {
        title: 'Örnek 2 · Comparative & Superlative Karşılaştırma',
        level: 'Orta',
        question: '"Bungee jumping, kaya tırmanışından daha tehlikelidir." nasıl söylenir?',
        steps: [
          '"Dangerous" uzun sıfat olduğu için başına "more" ve sonuna "than" gelir.',
          'Bungee jumping is MORE dangerous THAN rock climbing.',
        ],
        answer: 'Bungee jumping is more dangerous than rock climbing.',
      },
    ],
    comparisonTable: {
      title: 'Macera Sporları & Ekipmanları',
      headers: ['Spor', 'Gerekli Temel Ekipman'],
      rows: [
        ['Rafting / Kayaking', 'Life jacket (can yeleği), paddle (kürek), helmet (kask)'],
        ['Skydiving / Paragliding', 'Parachute (paraşüt), helmet, flight suit'],
        ['Caving', 'Torch / flashlight (el feneri), rope (ip), helmet'],
        ['Scuba Diving', 'Wetsuit, oxygen tank, flippers (palet)'],
      ],
    },
    pitfalls: [
      {
        mistake: '"More good" veya "more bad" doğru karşılaştırmalardır.',
        correction: 'Düzensiz sıfatlar değişir: good → better (the best), bad → worse (the worst)!',
      },
    ],
    miniChecks: [
      {
        prompt: '"Adrenaline seeker" kimlere denir?',
        answer: 'Macera ve heyecan tutkunu kişilere',
        why: 'Riskli ve heyecanlı ekstrem sporları seven kişileri tanımlar.',
      },
    ],
    studyChecklist: [
      'Ekstrem sporları, ekipmanları ve karşılaştırma cümlelerini doğru eşleştirebiliyorum.',
    ],
  },
  'ing-7': {
    introStory:
      'Tarihi yerlerden tatil tercihlerine, iklim-konaklama türlerinden Present Perfect Tense ("Have you ever been to Cappadocia?") kalıplarına uzanan gezi rehberi!',
    workedExamples: [
      {
        title: 'Örnek 2 · "Have been to" vs "Have gone to"',
        level: 'Orta',
        question: '"Have you ever been to Antalya?" sorusunun anlamı nedir?',
        steps: [
          '"Have been to" bir yere gidip görmüş ve geri dönmüş olma deneyimini sorar ("Hiç Antalya’da bulundun mu?").',
        ],
        answer: 'Geçmiş yaşam deneyimini sormak için "Have/Has + ever + V₃" kullanılır.',
      },
    ],
    comparisonTable: {
      title: 'Turizm Türleri ve Mekanlar',
      headers: ['Kavram', 'Anlamı'],
      rows: [
        ['All-inclusive resort', 'Her şey dahil tatil köyü'],
        ['Bed and breakfast (B&B)', 'Oda + kahvaltı konaklama'],
        ['Historic site / Ancient city', 'Tarihi alan / Antik kent'],
        ['Souvenir / Local dishes', 'Hediyelik eşya / Yöresel yemekler'],
      ],
    },
    pitfalls: [
      {
        mistake: '"I have visited Ephesus last summer." doğrudur.',
        correction: '"Last summer" kesin geçmiş zaman belirttiği için Simple Past gerekir: "I VISITED Ephesus last summer."',
      },
    ],
    miniChecks: [
      {
        prompt: '"Magnificent" ve "Fascinating" kelimeleri neyi anlatır?',
        answer: 'Muhteşem, büyüleyici (turistik bir yerin güzelliğini överken)',
        why: 'Bir şehri veya manzarayı övmek için kullanılan güçlü olumlu sıfatlardır.',
      },
    ],
    studyChecklist: [
      'Tatil tercihlerini, tarihi yapıları ve Present Perfect deneyim sorularını çözebiliyorum.',
    ],
  },
  'ing-8': {
    introStory:
      'Ev işleri paylaşımı, sorumluluklar ve zorunluluk bildiren "have to / must / be responsible for" yapılarını netleştireceksin.',
    workedExamples: [
      {
        title: 'Örnek 2 · Sorumluluk İfade Etme',
        level: 'Orta',
        question: '"Çöpleri dışarı çıkarmaktan ben sorumluyum." cümlesini iki farklı yapıyla yazınız.',
        steps: [
          '1) I am responsible for taking out the garbage.',
          '2) It is my duty / turn to take out the garbage.',
        ],
        answer: 'responsible for + V-ing  veya  must / have to + V₁',
      },
    ],
    comparisonTable: {
      title: 'Ev İşleri (Household Chores) Sözlüğü',
      headers: ['İngilizce İfade', 'Türkçe Karşılığı'],
      rows: [
        ['Do the laundry / Iron the clothes', 'Çamaşır yıkamak / Ütü yapmak'],
        ['Load / Empty the dishwasher', 'Bulaşık makinesini doldurmak / boşaltmak'],
        ['Vacuum the floor / Mop the floor', 'Evi süpürmek / Paspaslamak'],
        ['Set the table / Water the plants', 'Sofrayı kurmak / Çiçekleri sulamak'],
      ],
    },
    pitfalls: [
      {
        mistake: '"I am responsible for clean my room." doğrudur.',
        correction: '"for" edatından sonra fiil DAİMA "-ing" alır: "I am responsible for CLEANING my room."',
      },
    ],
    miniChecks: [
      {
        prompt: '"Don’t have to" ile "Mustn’t" arasındaki fark nedir?',
        answer: 'Don’t have to = gerek yok · Mustn’t = kesinlikle yasak!',
        why: 'Biri zorunluluk olmadığını, diğeri ise yasak olduğunu bildirir.',
      },
    ],
    studyChecklist: [
      'Ev işlerini, okul/ev kurallarını ve zorunluluk kiplerini doğru kullanabiliyorum.',
    ],
  },
  'ing-9': {
    introStory:
      'İcatlar, keşifler, laboratuvar çalışmaları ve bilim insanlarının hayatlarını "Invent vs Discover" farkıyla beraber öğreneceksin.',
    workedExamples: [
      {
        title: 'Örnek 2 · Invent vs Discover',
        level: 'Orta',
        question: 'Marie Curie’nin radyumu bulması ile Graham Bell’in telefonu yapması arasındaki kelime farkı nedir?',
        steps: [
          'Doğada zaten var olan bir şeyi bulmak → Discover (Marie Curie discovered radium).',
          'Daha önce hiç olmayan bir cihazı tasarlayıp üretmek → Invent (Graham Bell invented the telephone).',
        ],
        answer: 'Discover = keşfetmek · Invent = icat etmek',
      },
    ],
    comparisonTable: {
      title: 'Bilim & Teknoloji İfadeleri',
      headers: ['Terim', 'Anlamı'],
      rows: [
        ['Conduct an experiment', 'Deney yapmak'],
        ['Examine under a microscope', 'Mikroskop altında incelemek'],
        ['Vaccination / Cure', 'Aşılama / Tedavi (çare)'],
        ['Genius / Achievement', 'Dahi / Başarı'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Şu an yapılan eylem için Simple Present kullanılır.',
        correction: 'Bilim insanlarının şu anda laboratuvarda yaptıkları "currently / at the moment" olaylar Present Continuous (is/are + V-ing) ile anlatılır.',
      },
    ],
    miniChecks: [
      {
        prompt: '"Bionic eye" ve "3D printing" hangi ünitenin yüksek teknoloji gelişmeleridir?',
        answer: '9. Ünite: Science',
        why: 'Modern tıp ve mühendislik gelişmeleri Science ünitesinde işlenir.',
      },
    ],
    studyChecklist: [
      'İcat-keşif ayrımını ve bilimsel gelişmeleri anlatan metinleri anlayabiliyorum.',
    ],
  },
  'ing-10': {
    introStory:
      'Deprem, sel, kuraklık ve küresel ısınmaya karşı geleceğe yönelik önlemleri ("should / will") ve doğa olaylarını bu son ünitede tamamlıyoruz.',
    workedExamples: [
      {
        title: 'Örnek 2 · Çevre Tahminleri ve Önlemler',
        level: 'Orta',
        question: 'Kuraklığı (drought) önlemek için İngilizce iki somut öneri yazınız.',
        steps: [
          '1) We shouldn’t waste water; we should turn off the tap while brushing teeth.',
          '2) We should plant more trees and use renewable energy sources.',
        ],
        answer: 'save water, plant trees, recycle, prevent global warming',
      },
    ],
    comparisonTable: {
      title: 'Doğal Afetler (Natural Disasters) Sözlüğü',
      headers: ['İngilizce', 'Türkçe Anlamı'],
      rows: [
        ['Earthquake / Tsunami', 'Deprem / Dev tsunami dalgası'],
        ['Flood / Drought', 'Sel (taşkın) / Kuraklık'],
        ['Landslide / Avalanche', 'Heyelan (toprak kayması) / Çığ'],
        ['Hurricane / Tornado', 'Kasırga / Hortum'],
        ['Volcanic eruption', 'Yanardağ patlaması'],
      ],
    },
    pitfalls: [
      {
        mistake: '"Global warming" sadece havanın biraz ısınmasıdır, başka bir afetle ilgisi yoktur.',
        correction: 'Küresel ısınma buzulların erimesine, kuraklığa, sellere ve türlerin yok olmasına yol açar.',
      },
    ],
    miniChecks: [
      {
        prompt: '"Take precautions" ifadesi ne anlama gelir?',
        answer: 'Önlem / tedbir almak',
        why: 'Afetlere karşı zararları azaltmak için önceden alınan önlemleri ifade eder.',
      },
    ],
    studyChecklist: [
      'Doğal afetlerin isimlerini, nedenlerini ve alınabilecek çevre önlemlerini biliyorum.',
    ],
  },
};
