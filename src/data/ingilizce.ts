import { TopicUnit } from '../types/curriculum';

export const INGILIZCE_UNITS: TopicUnit[] = [
  {
    id: 'ing-1',
    subjectId: 'ingilizce',
    unitNumber: 1,
    unitTitle: '1. Ünite: Friendship',
    topicTitle: 'Davet Etme, Kabul/Red İfadeleri ve Kişilik Özellikleri',
    summary:
      'Bu ünitede arkadaşlık ilişkileri, bir etkinliğe davet etme (Making invitations), daveti kabul etme veya mazeret bildirerek reddetme kalıpları ile kişisel özellik sıfatları (honest, supportive, stubborn, laid-back vb.) öğretilir.',
    goldenKey:
      'LGS diyalog sorularında "Would you like to...?", "Shall we...?", "Why don’t we...?" ve "How about + V-ing?" davet kalıplarından sonra gelen cevabın kabul mü yoksa mazeretli ret mi olduğuna dikkat et!',
    keywords: ['invitation', 'accepting', 'refusing', 'excuse', 'friendship', 'honest', 'supportive', 'backup'],
    concepts: [
      {
        title: 'Davet Kalıpları (Making Invitations)',
        detail:
          'Birini davet ederken fiilin yalın hâliyle "Would you like to join us?", "Why don’t we go to the cinema?", "Shall we meet at 3 p.m.?" kullanılırken; "How about / What about + V-ing?" yapısında fiile -ing eklenir.',
      },
      {
        title: 'Kabul Etme ve Mazeret Bildirerek Reddetme',
        detail:
          'Kabul: "Sure, that sounds awesome!", "I’d love to!", "Why not?". Reddetme: "I’m sorry, I can’t.", "I’d love to, but I have to finish my project.", "Maybe another time."',
      },
      {
        title: 'Kafe/Restoran Sipariş İfadeleri & Davetiye Kartları',
        detail:
          'Sipariş: "May I take your order?", "I’d like a slice of cake, please.", "Anything else?". Davetiyelerde Event (Etkinlik), Date (Tarih), Time (Saat), Place (Yer) ve Deadline (Son yanıt tarihi) bilgileri yer alır.',
      },
      {
        title: 'Önemli Arkadaşlık Kelimeleri (Vocabulary)',
        detail:
          'count on / rely on (güvenmek), back up (desteklemek), get on well with (iyi anlaşmak), buddy/mate (yakın arkadaş), stubborn (inatçı), generous (cömert), laid-back (rahat), jealous (kıskanç).',
      },
    ],
    rules: [
      {
        title: 'Fiil Yalın Hâlde',
        expression: 'Would you like to + V₁ / Why don’t we + V₁',
        description: 'Örnek: Why don’t we study together? (Birlikte ders çalışalım mı?)',
      },
      {
        title: '-ing Alan Kalıplar',
        expression: 'How about / What about + V-ing',
        description: 'Örnek: How about watching a sci-fi movie tonight?',
      },
      {
        title: 'Eş Anlamlı İfadeler',
        expression: 'count on = trust = rely on',
        description: 'LGS sorularında paragraftaki "trust" ifadesi seçeneklerde "count on" olarak sorulabilir.',
      },
      {
        title: 'Davetiye Unsurları',
        expression: 'Who · What · When · Where',
        description: 'Davetiyede "Sender" (gönderen) ve "Receiver" (alıcı) isimlerine mutlaka dikkat edilmelidir.',
      },
    ],
    workedExample: {
      question:
        'Selin: "Would you like to come to my slumber party on Saturday?" — Ece: "........, I have to visit my grandparents with my parents." Diyaloğu en uygun hangi ifade tamamlar?',
      steps: [
        'Ece cümlenin devamında büyükannesi ve büyükbabasını ziyaret edeceği için bir mazeret (excuse) sunmaktadır.',
        'Bu nedenle önce daveti kibarca reddeden veya isteyip de gelemediğini belirten "I’d love to, but I can’t" kalıbı gelmelidir.',
      ],
      answer: "I'd love to, but I can't",
    },
    diagramType: 'ingilizce-vocab',
    diagramCaption: 'Friendship ünitesi davet – kabul – mazeretli ret akış şeması',
    questions: [
      {
        id: 'ing-1-q1',
        question:
          'Mert: "Shall we go to the bowling alley after school?" — Kerem: "I’m sorry, I can’t make it. ........ ." Boşluğa aşağıdakilerden hangisi getirilirse anlamlı bir mazeret olur?',
        options: [
          'That sounds awesome!',
          'I’ll definitely be there.',
          'I must take care of my little sister.',
          'Why not? Let’s go.',
        ],
        correctIndex: 2,
        explanation:
          '"I can’t make it" daveti reddettiği için devamında "Küçük kız kardeşime bakmak zorundayım" şeklinde geçerli bir mazeret gelmelidir.',
      },
      {
        id: 'ing-1-q2',
        question:
          '"Elif never tells lies and always keeps my secrets." cümlesine göre Elif için hangi kişilik sıfatı doğrudur?',
        options: ['Stubborn', 'Honest', 'Selfish', 'Jealous'],
        correctIndex: 1,
        explanation:
          'Hiç yalan söylemeyen ve sır tutan kişi "honest / trustworthy" (dürüst/güvenilir) olarak tanımlanır.',
      },
      {
        id: 'ing-1-q3',
        question:
          'Waiter: "........?" — Customer: "Yes, please. I’d like grilled chicken and a glass of lemonade." Boşluğa hangisi gelmelidir?',
        options: [
          'What time does the party start?',
          'May I take your order?',
          'Who is your best friend?',
          'Why don’t we stay at home?',
        ],
        correctIndex: 1,
        explanation:
          'Restoran diyaloğunda garsonun sipariş almak için kullandığı kalıp "May I take your order?" (Siparişinizi alabilir miyim?) şeklindedir.',
      },
      {
        id: 'ing-1-q4',
        question:
          'Aşağıdaki cümlelerden hangisi yapıca DOĞRU kurulmuştur?',
        options: [
          'How about go to a concert tomorrow?',
          'Why don’t we going to the library?',
          'What about drinking some coffee together?',
          'Would you like joining our book club?',
        ],
        correctIndex: 2,
        explanation:
          '"What about / How about" kalıplarından sonra fiil -ing alır (drinking). "Would you like" sonrası "to + V₁", "Why don’t we" sonrası yalın fiil gelir.',
      },
    ],
  },
  {
    id: 'ing-2',
    subjectId: 'ingilizce',
    unitNumber: 2,
    unitTitle: '2. Ünite: Teen Life',
    topicTitle: 'Geniş Zaman, Sıklık Zarfları, Tercihler ve Gençlik Rutinleri',
    summary:
      'Gençlerin günlük rutinleri, müzik-spor-kitap tercihleri, "Simple Present Tense" yapısı, sıklık zarfları (always, usually, often, sometimes, rarely, never), zaman edatları (in/on/at) ve "prefer" kalıbı bu ünitede yer alır.',
    goldenKey:
      '"How often ...?" (Ne sıklıkla?) sorusuna yanıt verirken sıklık zarfları asıl fiilden önce (I usually read books), ancak "to be" (am/is/are) fiilinden sonra (She is always punctual) kullanılır!',
    keywords: ['simple present', 'frequency adverbs', 'how often', 'prefer', 'on in at', 'fond of', 'keen on'],
    concepts: [
      {
        title: 'Geniş Zaman (Simple Present Tense)',
        detail:
          'Günlük alışkanlıklar ve rutinler için kullanılır. Olumlu cümlede He/She/It öznelerinde fiile -s/-es/-ies eklenir; soru ve olumsuz cümlede "do/does" kullanılır ve fiil yalın kalır.',
      },
      {
        title: 'Beğeni ve Tercih İfadeleri (Likes, Dislikes & Prefer)',
        detail:
          'Sevmek: "be fond of / keen on / crazy about + V-ing". Sevmemek: "can’t stand / hate". Tercih etmek: "prefer + A + to + B" (I prefer reading sci-fi to watching TV).',
      },
      {
        title: 'Zaman Edatları (Prepositions of Time: on, in, at)',
        detail:
          'AT: saatler, at noon, at night, at the weekend. ON: günler (on Monday), tarihler, on weekdays. IN: aylar, mevsimler, yıllar ve günün bölümleri (in the morning/afternoon/evening).',
      },
    ],
    rules: [
      {
        title: 'Sıklık Sıralaması',
        expression: 'always > usually > often > sometimes > rarely > never',
        description: '%100’den %0’a doğru sıklık zarfları ve "once a week / twice a month" kalıpları.',
      },
      {
        title: 'Prefer Kalıbı',
        expression: 'prefer (V-ing / Noun) TO (V-ing / Noun)',
        description: 'Örnek: Teens prefer listening to pop music to classical music.',
      },
      {
        title: 'Zaman Edatları Özeti',
        expression: 'at 8:00 · on Friday · in May',
        description: 'Günün bölümleri "in" alır ancak "night" ve "noon" sözcükleri "at" ile kullanılır.',
      },
      {
        title: 'Sıfatlarla Nitelendirme',
        expression: 'terrific · trendy · unbearable · ridiculous',
        description: 'Beğenilerde terrific/impressive/trendy; beğenmemede unbearable/boring/ridiculous kullanılır.',
      },
    ],
    workedExample: {
      question:
        'Aylin: "........ do you go trekking with your friends?" — Burak: "Twice a month, usually on Sundays." Boşluğa hangi soru kelimesi gelmelidir?',
      steps: [
        'Burak’ın cevabı "Ayda iki kez" anlamındaki bir sıklık ifadesidir.',
        'Bir eylemin sıklığını sormak için "How often" soru kalıbı kullanılır.',
      ],
      answer: 'How often',
    },
    diagramType: 'ingilizce-tenses',
    diagramCaption: 'Simple Present Tense kuralları, sıklık zarfları ve in/on/at zaman edatları',
    questions: [
      {
        id: 'ing-2-q1',
        question:
          '"I think heavy metal music is ........; I can’t stand listening to it because it is too loud." cümlesini en uygun hangi kelime tamamlar?',
        options: ['fascinating', 'unbearable', 'terrific', 'harmonic'],
        correctIndex: 1,
        explanation:
          '"Katlanamıyorum (can’t stand)" dediği için olumsuz bir sıfat olan "unbearable" (dayanılmaz) seçilmelidir.',
      },
      {
        id: 'ing-2-q2',
        question:
          '"My brother ........ playing basketball ........ playing computer games." cümlesi hangi seçenekte doğru tamamlanmıştır?',
        options: [
          'prefer / than',
          'prefers / to',
          'prefer / to',
          'prefers / than',
        ],
        correctIndex: 1,
        explanation:
          '"My brother (he)" tekil özne olduğu için "prefers", karşılaştırma edatı olarak da "prefer ... to ..." yapısından dolayı "to" kullanılır.',
      },
      {
        id: 'ing-2-q3',
        question:
          '"We usually go camping ........ summer and meet our cousins ........ Saturday mornings." cümlesindeki boşluklara sırasıyla ne gelmelidir?',
        options: ['on / in', 'at / on', 'in / on', 'in / at'],
        correctIndex: 2,
        explanation:
          'Mevsimlerde "in" (in summer), gün adlarında ve günün belirli sabahlarında "on" (on Saturday mornings) kullanılır.',
      },
      {
        id: 'ing-2-q4',
        question:
          '"Arda is very keen on camping and nature." cümlesiyle aynı anlamı taşıyan ifade hangisidir?',
        options: [
          'Arda hates sleeping in a tent.',
          'Arda is fond of spending time in nature.',
          'Arda never goes out at weekends.',
          'Arda finds camping ridiculous.',
        ],
        correctIndex: 1,
        explanation:
          '"be keen on" (çok sevmek/ilgi duymak), "be fond of" ifadesiyle eş anlamlıdır.',
      },
    ],
  },
  {
    id: 'ing-3',
    subjectId: 'ingilizce',
    unitNumber: 3,
    unitTitle: '3. Ünite: In the Kitchen',
    topicTitle: 'Yemek Tarifleri, Pişirme Yöntemleri ve Sıra Zarfları',
    summary:
      'Yemek malzemeleri (ingredients), pişirme yöntemleri (boil, fry, bake, roast, grill, steam), mutfak gereçleri (pan, pot, grater, strainer), tat sıfatları ve tarif anlatırken kullanılan sıra bağlaçları (First, Second, Next, Then, After that, Finally) işlenir.',
    goldenKey:
      'Tarif sırası sorularında "First" her zaman ilk adımı, "Finally" ise son adımı (servis veya bitiş) gösterir; "After that / Next / Then" ara basamakları bağlar.',
    keywords: ['ingredients', 'cooking methods', 'sequence adverbs', 'recipe', 'kitchen tools', 'taste'],
    concepts: [
      {
        title: 'Pişirme Yöntemleri (Cooking Methods)',
        detail:
          'boil (haşlamak), fry (kızartmak), bake (fırında hamur işi pişirmek), roast (fırında et/sebze kızartmak), grill (ızgarada pişirmek), steam (buharda pişirmek).',
      },
      {
        title: 'Hazırlık Fiilleri ve Mutfak Araçları',
        detail:
          'peel (soymak), chop (doğramak), dice (küp küp kesmek), slice (dilimlemek), grate (rendelemek), mash (ezmek), stir/mix (karıştırmak), pour (dökmek), sprinkle (serpmek). Araçlar: saucepan (tencere), frying pan (tava), grater (rende), strainer (süzgeç), whisk (çırpıcı).',
      },
      {
        title: 'Tat Sıfatları ve Sıra Bağlaçları',
        detail:
          'salty (tuzlu), sweet (tatlı), sour (ekşi), spicy (baharatlı/acılı), bitter (acı), greasy (yağlı), tasty/delicious (lezzetli). Sıralama: First → Second → Next → Then → After that → Finally.',
      },
    ],
    rules: [
      {
        title: 'Tarif Sıra Bağlaçları',
        expression: 'First · Next · Then · After that · Finally',
        description: 'Tarif adımlarını kronolojik sıraya koymak için emir kipi (V₁) ile kullanılır.',
      },
      {
        title: 'Sık Sorulan Mutfak Araçları',
        expression: 'grater (rende) · strainer (süzgeç)',
        description: 'Makarna suyunu süzmek için "strainer", peynir rendelemek için "grater" kullanılır.',
      },
      {
        title: 'Ölçü Birimleri',
        expression: 'a tablespoon of · a pinch of · a clove of',
        description: 'bir yemek kaşığı, bir tutam (tuz), bir diş (sarımsak).',
      },
      {
        title: 'İstek & Tercih',
        expression: 'in the mood for · can’t stand',
        description: '"I’m in the mood for pizza" (Canım pizza çekiyor / pizza havasındayım).',
      },
    ],
    workedExample: {
      question:
        '"........, peel and chop the potatoes. ........, fry them in hot oil until they turn golden. ........, sprinkle some salt and serve warm." Boşluklara en uygun sıra zarfları hangileridir?',
      steps: [
        'Patatesleri soyup doğramak ilk hazırlık adımı olduğu için "First" ile başlar.',
        'Kızartma ara adım olduğu için "Next" veya "Then" kullanılır.',
        'Tuz serpip sıcak servis etmek son adım olduğu için "Finally" ile biter.',
      ],
      answer: 'First / Next (or Then) / Finally',
    },
    diagramType: 'ingilizce-vocab',
    diagramCaption: 'In the Kitchen pişirme yöntemleri, hazırlık fiilleri ve tarif sırası',
    questions: [
      {
        id: 'ing-3-q1',
        question:
          'You need a ........ to drain the water after boiling the pasta.',
        options: ['grater', 'strainer', 'baking tray', 'rolling pin'],
        correctIndex: 1,
        explanation:
          'Haşlanan makarnanın suyunu süzmek (drain the water) için "strainer" (süzgeç) gerekir.',
      },
      {
        id: 'ing-3-q2',
        question:
          'Hangi pişirme yöntemi sağlıklı kabul edilen "su buharıyla pişirme" anlamına gelir?',
        options: ['Frying', 'Steaming', 'Roasting', 'Grilling'],
        correctIndex: 1,
        explanation:
          '"Steam" buhar demektir; "steaming" besinleri buharda pişirme yöntemidir.',
      },
      {
        id: 'ing-3-q3',
        question:
          '"I don’t eat fast food because it is usually too ........ and unhealthy." Boşluğa aşağıdakilerden hangisi gelmelidir?',
        options: ['greasy', 'fresh', 'healthy', 'delicious'],
        correctIndex: 0,
        explanation:
          'Sağlıksız olduğu için tercih edilmeyen fast food yiyeceklerini niteleyen kelime "greasy" (aşırı yağlı) olmalıdır.',
      },
      {
        id: 'ing-3-q4',
        question:
          '"Add a ........ of salt and two ........ of garlic into the soup." Boşluklara sırasıyla hangi ölçü sözcükleri gelmelidir?',
        options: [
          'slice / loaf',
          'pinch / cloves',
          'bottle / teaspoons',
          'bunch / bars',
        ],
        correctIndex: 1,
        explanation:
          'Tuz için "a pinch of salt" (bir tutam tuz), sarımsak için "two cloves of garlic" (iki diş sarımsak) kullanılır.',
      },
    ],
  },
  {
    id: 'ing-4',
    subjectId: 'ingilizce',
    unitNumber: 4,
    unitTitle: '4. Ünite: On the Phone',
    topicTitle: 'Telefon Görüşmesi Kalıpları ve Gelecek Zaman (Will)',
    summary:
      'Telefon görüşmelerinde arayanı karşılama, birini isteme, not bırakma (leave a message), hattı bağlama (put through), beklemesini rica etme (hold on) kalıpları ile akıllı telefonların artı/eksileri ve "will" gelecek zaman yapısı işlenir.',
    goldenKey:
      'Telefonda birinin müsait olmadığını duyan kişi "Can I leave a message?" diye sorar; "Hold on / Hang on a minute" ise "Bir dakika hatta kalın" demektir.',
    keywords: ['on the phone', 'hold on', 'put through', 'leave a message', 'will', 'engaged', 'pros and cons'],
    concepts: [
      {
        title: 'Telefon Görüşmesi İfadeleri',
        detail:
          'Speaking (Benim), Who’s calling? (Kim arıyor?), Hold on / Hang on a second (Bir saniye bekleyin), I’ll put you through (Sizi bağlıyorum), He isn’t available right now (Şu an müsait değil), The line is busy/engaged (Hat meşgul).',
      },
      {
        title: 'Anlık Kararlar ve Gelecek Zaman (Simple Future: Will)',
        detail:
          'Konuşma anında verilen kararlar ("I’ll take a message"), tahminler ("I think smartphones will change everything") ve söz vermeler için "will + V₁" (olumsuz: won’t) kullanılır.',
      },
      {
        title: 'Akıllı Telefon Uygulamaları ve Amaç Belirtme',
        detail:
          '"It’s for + V-ing" kalıbı bir uygulamanın kullanım amacını açıklar (e.g., It’s for translating languages / ordering food).',
      },
    ],
    rules: [
      {
        title: 'Hattı Bağlama & Bekletme',
        expression: 'Hold on · Put through',
        description: '"Hold on a moment, please. I’ll put you through to Mr. Kaya."',
      },
      {
        title: 'Kötü Hat Durumu',
        expression: 'It’s a bad line!',
        description: 'Ses kesildiğinde "Could you speak louder?" veya "Could you repeat that, please?" denir.',
      },
      {
        title: 'Will Gelecek Zaman',
        expression: 'Özne + will / won’t + V₁',
        description: 'tomorrow, next week, in the future, soon gibi zaman ifadeleriyle kullanılır.',
      },
      {
        title: 'İletişim Yöntemleri',
        expression: 'text message · video call · letter',
        description: 'Kişisel görüşlerde "I think / In my opinion / I guess" kalıpları öne çıkar.',
      },
    ],
    workedExample: {
      question:
        'Secretary: "Good morning, Star Tech. How can I help you?" — Caller: "Hello, could I speak to Mrs. Demir, please?" — Secretary: "........, I’ll check if she is in her office." Hangi ifade boşluğu en iyi tamamlar?',
      steps: [
        'Sekreter arayan kişiye Mrs. Demir’in ofiste olup olmadığını kontrol edeceğini söylüyor.',
        'Bu durumda arayan kişiden kısa süre hatta beklemesini istemelidir.',
      ],
      answer: 'Hold on a minute, please',
    },
    diagramType: 'ingilizce-vocab',
    diagramCaption: 'Telefon görüşmesi akışı: karşılama, bağlama ve mesaj bırakma',
    questions: [
      {
        id: 'ing-4-q1',
        question:
          'A: "Hi, is Berk there?" — B: "I’m sorry, he has gone out. Would you like to ........?" — A: "Yes, please tell him to call me back." Boşluğa hangisi gelmelidir?',
        options: [
          'hang up the phone',
          'leave a message',
          'dial the number',
          'pick up the phone',
        ],
        correctIndex: 1,
        explanation:
          'Berk dışarıda olduğu için "Mesaj bırakmak ister misiniz?" (leave a message) sorulur; cevap da buna uygundur.',
      },
      {
        id: 'ing-4-q2',
        question:
          'Aradığınız kişinin telefonu o anda başka bir görüşme içindeyse operatörden hangi ifadeyi duyarsınız?',
        options: [
          'I’ll put you through.',
          'The line is engaged.',
          'Speak louder, please.',
          'Thanks for calling.',
        ],
        correctIndex: 1,
        explanation:
          '"The line is engaged / busy" hattın meşgul olduğu anlamına gelir.',
      },
      {
        id: 'ing-4-q3',
        question:
          '"Look! The phone is ringing. Don’t worry, I ........ answer it." cümlesini anlık karar gereği hangi yapı tamamlar?',
        options: ['am going', 'will', 'did', 'was'],
        correctIndex: 1,
        explanation:
          'Konuşma anında verilen ani kararlarda "will" (I’ll answer it) kullanılır.',
      },
      {
        id: 'ing-4-q4',
        question:
          'Aşağıdakilerden hangisi akıllı telefonların olumsuz (cons) yönlerinden biridir?',
        options: [
          'Acil durumlarda hızlı iletişim sağlaması',
          'Yabancı dil uygulamalarıyla öğrenmeyi kolaylaştırması',
          'Aşırı kullanıldığında uyku bozukluğu ve bağımlılık yapması',
          'Yol tarifi ve harita desteği sunması',
        ],
        correctIndex: 2,
        explanation:
          'Uyku bozukluğu ve bağımlılık akıllı telefonların dezavantajları (cons) arasındadır.',
      },
    ],
  },
  {
    id: 'ing-5',
    subjectId: 'ingilizce',
    unitNumber: 5,
    unitTitle: '5. Ünite: The Internet',
    topicTitle: 'İnternet Alışkanlıkları, Güvenlik Kuralları ve Açıklama İsteme',
    summary:
      'İnternet etkinlikleri, donanım-web terimleri (upload, download, browser, password, attachment, account), fiil-isim eşleşmeleri, internet güvenliği (should/shouldn’t) ve konuşmada netleştirme/açıklama isteme kalıpları işlenir.',
    goldenKey:
      'Bir sözü anlamadığımızda veya tekrar etmesini istediğimizde "What do you mean?" (Ne demek istiyorsun?) ve "Can you explain what it means?" kalıpları kullanılır.',
    keywords: ['internet', 'upload', 'download', 'password', 'safety', 'should', 'clarification', 'addict'],
    concepts: [
      {
        title: 'Temel İnternet Kelimeleri ve Eşleşmeler',
        detail:
          'upload (yüklemek) ↔ download (indirmek), log in/on (giriş yapmak) ↔ log out/off (çıkış yapmak), sign up/register (kayıt olmak), attachment (ek dosya), confirm (onaylamak), browse (göz atmak).',
      },
      {
        title: 'Fiil + İsim Eşleşmeleri (Collocations)',
        detail:
          'use social media, do online shopping / research, make comments / new friends, read e-books / online news, watch videos, pay bills.',
      },
      {
        title: 'İnternet Güvenliği (Should / Shouldn’t)',
        detail:
          'Strong passwords should be created (güçlü şifre oluşturulmalı). Personal information shouldn’t be shared with strangers (kişisel bilgiler yabancılarla paylaşılmamalı).',
      },
    ],
    rules: [
      {
        title: 'Güvenlik Tavsiyeleri',
        expression: 'should / shouldn’t + V₁',
        description: 'You shouldn’t click unknown links or accept friend requests from strangers.',
      },
      {
        title: 'Açıklama İsteme',
        expression: 'What do you mean by ...?',
        description: 'Bir kısaltma ya da ifade anlaşılmadığında netleştirme sormak için kullanılır.',
      },
      {
        title: 'Bağlantı Sorunu Mazereti',
        expression: 'connection is broken / offline',
        description: '"Sorry, my internet connection isn’t working properly right now."',
      },
      {
        title: 'Eş Anlamlılar',
        expression: 'surf the net = browse the web',
        description: 'sign up = register; reply = answer; search for = look for.',
      },
    ],
    workedExample: {
      question:
        'Deniz: "I always use my birthdate as a password." — Mert: "You ........ do that! It’s too easy to guess. You ........ create a strong password with letters and symbols." Boşluklara ne gelmelidir?',
      steps: [
        'Doğum tarihini şifre olarak kullanmak güvensizdir, bu yüzden ilk boşlukta yasak/uyarı anlamında "shouldn’t" kullanılır.',
        'Güçlü şifre oluşturmak doğru davranış olduğu için ikinci boşluğa "should" gelir.',
      ],
      answer: "shouldn't / should",
    },
    diagramType: 'ingilizce-vocab',
    diagramCaption: 'İnternet güvenliği kuralları ve temel fiil-isim eşleşmeleri',
    questions: [
      {
        id: 'ing-5-q1',
        question:
          'Which action means sending a file from your computer to the internet?',
        options: ['Download', 'Upload', 'Delete', 'Sign out'],
        correctIndex: 1,
        explanation:
          'Bilgisayardan internete dosya veya fotoğraf yüklemeye "upload", internetten indirmeye "download" denir.',
      },
      {
        id: 'ing-5-q2',
        question:
          'A: "I usually use my smartphone to ........ my bills and ........ online shopping." Boşluklara sırasıyla hangi fiiller gelmelidir?',
        options: ['read / watch', 'pay / do', 'make / listen', 'upload / sign'],
        correctIndex: 1,
        explanation:
          'Doğru eşleşmeler "pay bills" (fatura ödemek) ve "do online shopping" (çevrim içi alışveriş yapmak) şeklindedir.',
      },
      {
        id: 'ing-5-q3',
        question:
          'Can: "I don’t share my address or phone number on social media." — Sude: "........?" — Can: "I mean, I keep my personal information secret for safety." Sude ne sormuştur?',
        options: [
          'Who is online right now?',
          'How often do you log in?',
          'What do you mean?',
          'Where did you buy your modem?',
        ],
        correctIndex: 2,
        explanation:
          'Can "I mean..." (Demek istediğim...) diye açıklama yaptığı için Sude "What do you mean?" diye sormuştur.',
      },
      {
        id: 'ing-5-q4',
        question:
          'Aşağıdaki internet güvenliği kurallarından hangisi YANLIŞTIR?',
        options: [
          'Keep your passwords secret.',
          'Never meet online friends without your parents’ permission.',
          'Download every attachment from unknown e-mails.',
          'Use antivirus software on your computer.',
        ],
        correctIndex: 2,
        explanation:
          'Tanınmayan e-postalardan gelen ek dosyaları indirmek güvenlik açığına yol açar.',
      },
    ],
  },
  {
    id: 'ing-6',
    subjectId: 'ingilizce',
    unitNumber: 6,
    unitTitle: '6. Ünite: Adventures',
    topicTitle: 'Ekstrem Sporlar, Karşılaştırmalar ve Would Rather / Prefer',
    summary:
      'Ekstrem sporlar (skydiving, paragliding, rafting, caving, bungee jumping), koruyucu ekipmanlar (helmet, rope, life jacket, paddle), sıfatların karşılaştırma hâli (Comparatives), "would rather" ve "prefer" farkı ile Geçmiş Zaman (Past Simple) işlenir.',
    goldenKey:
      'En önemli dil bilgisi farkı: "would rather + V₁ + THAN + V₁" (yalın fiil ve than), ancak "prefer + V-ing + TO + V-ing" (-ing eki ve to) alır!',
    keywords: ['adventures', 'extreme sports', 'comparatives', 'would rather', 'prefer', 'past simple', 'equipment'],
    concepts: [
      {
        title: 'Ekstrem Sporlar ve Ekipmanlar',
        detail:
          'skydiving / parachuting (paraşütle atlama), paragliding (yamaç paraşütü), rafting (akarsu raftingi), caving (mağaracılık), rock climbing (kaya tırmanışı). Ekipmanlar: helmet (kask), life jacket (can yeleği), paddle (kürek), rope (ip), torch (el feneri).',
      },
      {
        title: 'Sıfatlarda Karşılaştırma (Comparatives) ve İstisnalar',
        detail:
          'Tek heceli sıfatlara -er (safer, faster), çok heceli sıfatların önüne "more" (more dangerous, more exciting) gelir ve devamında "than" kullanılır. Düzensiz sıfatlar: good → better, bad → worse, far → farther/further.',
      },
      {
        title: 'Would Rather vs Prefer',
        detail:
          '"I would rather try rafting than caving." (Fiil yalın, bağlaç THAN). "I prefer trying rafting to caving." (Fiil -ing, bağlaç TO).',
      },
    ],
    rules: [
      {
        title: 'Would Rather Kalıbı',
        expression: 'would rather + V₁ + than + V₁',
        description: 'Olumsuzu: would rather not + V₁ (Örnek: I’d rather not jump out of a plane).',
      },
      {
        title: 'Düzensiz Karşılaştırmalar',
        expression: 'good → better · bad → worse',
        description: 'little → less; many/much → more. Asla "more good" veya "badder" kullanılmaz!',
      },
      {
        title: 'Past Simple (Geçmiş Zaman)',
        expression: 'was/were · V₂ (went, saw, tried)',
        description: 'yesterday, last summer, two years ago gibi geçmiş zaman zarflarıyla kullanılır.',
      },
      {
        title: 'Sıfatlar (Adjectives)',
        expression: 'challenging · thrilling · risky · entertaining',
        description: 'Macera sporlarını tanımlarken "challenging" (zorlayıcı) ve "fascinating" (büyüleyici) sık geçer.',
      },
    ],
    workedExample: {
      question:
        '"To me, bungee jumping is ........ than trekking because you jump from a very high place." Boşluğa hangi karşılaştırma sıfatı gelmelidir?',
      steps: [
        'Yüksek bir yerden atlama eylemi doğa yürüyüşüne (trekking) göre daha riskli veya heyecanlıdır.',
        '"dangerous" çok heceli sıfat olduğu için karşılaştırmada "more dangerous" şeklinde kullanılır.',
      ],
      answer: 'more dangerous',
    },
    diagramType: 'ingilizce-tenses',
    diagramCaption: 'Comparatives kuralları ve would rather vs prefer karşılaştırması',
    questions: [
      {
        id: 'ing-6-q1',
        question:
          'If you want to go rafting on a river, you definitely need a ........ and a ........ for safety.',
        options: [
          'torch / wetsuit',
          'helmet / life jacket',
          'parachute / goggles',
          'axe / compass',
        ],
        correctIndex: 1,
        explanation:
          'Akarsuda rafting yaparken su güvenliği ve baş koruması için can yeleği (life jacket) ve kask (helmet) gerekir.',
      },
      {
        id: 'ing-6-q2',
        question:
          '"I would rather ........ scuba diving ........ go caving because I love underwater life." Boşluklara hangileri gelmelidir?',
        options: ['do / than', 'doing / to', 'do / to', 'doing / than'],
        correctIndex: 0,
        explanation:
          '"would rather" yapısında fiil yalın (do), karşılaştırma bağlacı ise "than" olur.',
      },
      {
        id: 'ing-6-q3',
        question:
          '"My sister thinks climbing a mountain is ........ than riding a bike, so she prefers cycling."',
        options: ['gooder', 'more harder', 'harder', 'most hard'],
        correctIndex: 2,
        explanation:
          'Tek heceli "hard" sıfatının karşılaştırma hâli "harder"dır; önüne "more" getirilmez.',
      },
      {
        id: 'ing-6-q4',
        question:
          'Last summer, we ........ to Kaş and ........ paragliding for the first time.',
        options: ['go / try', 'went / tried', 'gone / tryed', 'are going / tried'],
        correctIndex: 1,
        explanation:
          '"Last summer" geçmiş zaman belirttiği için fiillerin 2. hâli (went / tried) kullanılmalıdır.',
      },
    ],
  },
  {
    id: 'ing-7',
    subjectId: 'ingilizce',
    unitNumber: 7,
    unitTitle: '7. Ünite: Tourism',
    topicTitle: 'Present Perfect Tense, Deneyimler ve Turistik Tercihler',
    summary:
      'Geçmişte belirsiz bir zamanda yaşanmış deneyimleri anlatan Present Perfect Tense (have/has + V₃), "ever / never / for / since" kullanımları, Simple Past ile farkı ve turizm, konaklama, tarihi mekân kelimeleri bu ünitede yer alır.',
    goldenKey:
      'Present Perfect Tense belirli bir geçmiş zaman ifadesi (yesterday, in 2020, two years ago) ALMAZ! Eğer cümlede kesin geçmiş zaman varsa Simple Past (V₂) kullanılır.',
    keywords: ['tourism', 'present perfect', 'ever', 'never', 'for', 'since', 'accommodation', 'all-inclusive'],
    concepts: [
      {
        title: 'Present Perfect Tense (have / has + V₃)',
        detail:
          'I/You/We/They → have + V₃; He/She/It → has + V₃. Hayat deneyimi sorarken "Have you ever visited Cappadocia?", hiç yapılmadığını söylerken "I have never tried..." kullanılır.',
      },
      {
        title: 'For ve Since Farkı',
        detail:
          'FOR + süre miktarı (for three days, for five years, for a long time). SINCE + başlangıç noktası (since 2019, since last Monday, since my childhood).',
      },
      {
        title: 'Turizm ve Konaklama Kelimeleri',
        detail:
          'accommodation (konaklama), all-inclusive hotel (her şey dâhil otel), bed and breakfast (oda kahvaltı), historic site (tarihi alan), ancient (antik), souvenir (hediyelik eşya), climate (iklim), location (konum), cuisine (mutfak kültürü).',
      },
    ],
    rules: [
      {
        title: 'Present Perfect vs Past Simple',
        expression: 'have been (belirsiz) · went (in 2022)',
        description: '"I have visited Antalya." (Ne zaman olduğu önemli değil) vs "I visited Antalya last July."',
      },
      {
        title: 'For vs Since',
        expression: 'for 5 years · since 2021',
        description: '"How long ...?" (Ne kadar süredir?) sorusunun yanıtında kullanılırlar.',
      },
      {
        title: 'Beğeni Sıfatları',
        expression: 'magnificent · incredible · breathtaking',
        description: 'Turistik yerlerin güzelliğini ifade ederken sıkça kullanılır.',
      },
      {
        title: 'Tatil Türleri',
        expression: 'cultural · seaside · winter · safari',
        description: 'Tarih meraklıları "cultural holiday", deniz sevenler "seaside holiday" seçer.',
      },
    ],
    workedExample: {
      question:
        'A: "........ have you stayed in Mardin?" — B: "I have stayed here ........ 2022, so ........ four years." Boşluklara sırasıyla hangi kelimeler gelmelidir?',
      steps: [
        'Süre sorulduğu için ilk boşluğa "How long" gelir.',
        '2022 bir başlangıç yılı olduğu için "since 2022" kullanılır.',
        'Four years ise toplam süreyi gösterdiği için "for four years" olur.',
      ],
      answer: 'How long / since / for',
    },
    diagramType: 'ingilizce-tenses',
    diagramCaption: 'Present Perfect Tense zaman çizelgesi: for, since, ever ve never',
    questions: [
      {
        id: 'ing-7-q1',
        question:
          'Have you ........ ridden a hot-air balloon in Cappadocia? — No, I have ........ tried it.',
        options: ['never / ever', 'ever / never', 'since / for', 'already / yet'],
        correctIndex: 1,
        explanation:
          'Soru cümlesinde deneyim sormak için "ever", olumsuz anlamlı olumlu cümlede "hiç" anlamında "never" kullanılır.',
      },
      {
        id: 'ing-7-q2',
        question:
          'Which sentence is GRAMMATICALLY CORRECT?',
        options: [
          'She has gone to İzmir yesterday.',
          'We stayed at a boutique hotel in 2023.',
          'Did you ever seen the Eiffel Tower?',
          'They have lived here since five months.',
        ],
        correctIndex: 1,
        explanation:
          '"in 2023" kesin geçmiş zaman belirttiği için Simple Past ("stayed") doğrudur. Diğerlerinde zaman uyumu veya for/since hatası vardır.',
      },
      {
        id: 'ing-7-q3',
        question:
          'An "all-inclusive" hotel means you pay once and it covers ........ .',
        options: [
          'only a bed without breakfast',
          'your room, all meals, and drinks',
          'only museum entrance tickets',
          'only flight tickets',
        ],
        correctIndex: 1,
        explanation:
          '"All-inclusive" (her şey dâhil) konaklama, oda ve tüm yeme-içme hizmetlerini kapsar.',
      },
      {
        id: 'ing-7-q4',
        question:
          'I prefer visiting ........ sites like Ephesus and Göbeklitepe because I’m interested in ancient history.',
        options: ['historic', 'urban', 'crowded', 'modern'],
        correctIndex: 0,
        explanation:
          'Antik tarihe ilgi duyan bir kişi tarihi mekânlar anlamındaki "historic sites" ifadesini seçer.',
      },
    ],
  },
  {
    id: 'ing-8',
    subjectId: 'ingilizce',
    unitNumber: 8,
    unitTitle: '8. Ünite: Chores',
    topicTitle: 'Ev İşleri, Sorumluluklar ve Zorunluluk İfadeleri',
    summary:
      'Ev içi sorumluluklar (do the laundry, vacuum the floor, empty the dishwasher, take out the garbage, set the table), okul ve kütüphane kuralları ile zorunluluk bildiren "must / mustn’t" ve "have to / don’t have to" yapıları anlatılır.',
    goldenKey:
      '"Mustn’t" YASAK anlamındadır (You mustn’t speak loudly in the library). "Don’t have to" ise ZORUNLU DEĞİLSİN anlamındadır (You don’t have to wake up early on Sunday).',
    keywords: ['chores', 'obligations', 'must', 'have to', 'responsibilities', 'housework', 'rules'],
    concepts: [
      {
        title: 'Ev İşleri Eşleşmeleri (Chores Collocations)',
        detail:
          'do the laundry / ironing / grocery shopping; make the beds; set / clear the table; load / empty the dishwasher; mop / sweep / vacuum the floor; take out the trash/garbage; water the plants; mow the lawn.',
      },
      {
        title: 'Zorunluluk ve Yasaklar (Must vs Have to)',
        detail:
          'must: içsel zorunluluk veya genel kesin kural. have to / has to: dıştan gelen kural veya görev (soruda: Do you have to...?). Olumsuzlarda "mustn’t" kesin yasak; "don’t/doesn’t have to" ise gereklilik olmadığını bildirir.',
      },
      {
        title: 'Sorumluluk ve Kurallar',
        detail:
          '"It’s necessary to obey school rules.", "I’m in charge of / responsible for feeding the dog."',
      },
    ],
    rules: [
      {
        title: 'Mustn’t vs Don’t Have To',
        expression: 'Yasak ≠ Zorunlu Değil',
        description: '"You mustn’t run in the corridor" (Yasak) vs "You don’t have to wash the car today" (Gerek yok).',
      },
      {
        title: 'Sorumluluk İfadeleri',
        expression: 'be responsible for + V-ing / be in charge of',
        description: '"My brother is responsible for taking out the garbage."',
      },
      {
        title: 'Do vs Make Farkı',
        expression: 'do the dishes · make the bed',
        description: 'Temizlik ve alışverişte genellikle "do", yatak toplamada "make the bed" kullanılır.',
      },
      {
        title: 'Kütüphane & Sınıf Kuralları',
        expression: 'return books on time · keep quiet · raise hand',
        description: 'Kurallara uymak "obey / follow the rules" şeklinde ifade edilir.',
      },
    ],
    workedExample: {
      question:
        'Library Rule: "Keep quiet and do not eat or drink inside." Bu kuralı "must / mustn’t" ile nasıl ifade ederiz?',
      steps: [
        'Sessiz kalmak zorunluluk olduğu için "must keep quiet" kullanılır.',
        'Yemek ve içmek yasak olduğu için "mustn’t eat or drink" kullanılır.',
      ],
      answer: 'We must keep quiet and we mustn’t eat or drink inside the library.',
    },
    diagramType: 'ingilizce-vocab',
    diagramCaption: 'Ev işleri fiil-isim eşleşmeleri ve must / have to farkı',
    questions: [
      {
        id: 'ing-8-q1',
        question:
          'Tomorrow is Saturday and we don’t have school, so you ........ wake up at 6:30 a.m.',
        options: ["mustn't", "don't have to", 'have to', 'must'],
        correctIndex: 1,
        explanation:
          'Okul olmadığı için erken kalkmak yasak değil, yalnızca "zorunlu değil" (don’t have to) anlamı vardır.',
      },
      {
        id: 'ing-8-q2',
        question:
          '"Whose responsibility is it to ........ the table before dinner?" Boşluğa uygun fiil hangisidir?',
        options: ['do', 'set', 'mow', 'iron'],
        correctIndex: 1,
        explanation:
          'Akşam yemeğinden önce sofrayı kurmak "set the table" kalıbıyla ifade edilir.',
      },
      {
        id: 'ing-8-q3',
        question:
          'Students ........ bring their mobile phones into the exam room; it is strictly forbidden.',
        options: ["don't have to", 'have to', "mustn't", 'should'],
        correctIndex: 2,
        explanation:
          'Kesinlikle yasak (strictly forbidden) olan durumlarda "mustn’t" kullanılır.',
      },
      {
        id: 'ing-8-q4',
        question:
          '"I am ........ taking the dog for a walk every morning." cümlesini hangisi tamamlar?',
        options: ['responsible for', 'keen to', 'necessary of', 'charge for'],
        correctIndex: 0,
        explanation:
          '"...dan sorumlu olmak" kalıbı "be responsible for + V-ing" (ya da "be in charge of") şeklindedir.',
      },
    ],
  },
  {
    id: 'ing-9',
    subjectId: 'ingilizce',
    unitNumber: 9,
    unitTitle: '9. Ünite: Science',
    topicTitle: 'Bilimsel Gelişmeler, İcatlar ve Şimdiki/Geçmiş Zaman',
    summary:
      'Bilim insanları, icatlar (invention) ve keşifler (discovery), laboratuvar terimleri (test tube, microscope, vaccine, experiment, cell, gravity), Şimdiki Zaman (Present Continuous) ile Geçmiş Zamanın (Past Simple) kullanımı işlenir.',
    goldenKey:
      '"Invention" daha önce var olmayan bir şeyi icat etmek (telefon, ampul), "Discovery" ise doğada zaten var olan bir şeyi keşfetmektir (yer çekimi, yeni bir gezegen).',
    keywords: ['science', 'invention', 'discovery', 'scientist', 'vaccine', 'microscope', 'present continuous'],
    concepts: [
      {
        title: 'İcat ve Keşif Farkı & Önemli Bilim İnsanları',
        detail:
          'Alexander Graham Bell → invented the telephone. Marie Curie → discovered radium and polonium. Aziz Sancar → won the Nobel Prize in Chemistry for his DNA repair studies.',
      },
      {
        title: 'Şu Anda Olan Bilimsel Çalışmalar (Present Continuous)',
        detail:
          '"am / is / are + V-ing" yapısıyla "right now, at the moment, currently" zaman ifadeleri kullanılır. Örnek: The researchers are examining DNA samples under a microscope right now.',
      },
      {
        title: 'Bilim ve Laboratuvar Sözlüğü',
        detail:
          'conduct an experiment (deney yapmak), take notes (not almak), observe (gözlemlemek), develop a vaccine (aşı geliştirmek), cure diseases (hastalıkları iyileştirmek), artificial intelligence (yapay zekâ).',
      },
    ],
    rules: [
      {
        title: 'Present Continuous',
        expression: 'am/is/are + V-ing (now, currently)',
        description: 'Konuşma anında süren laboratuvar veya sınıf eylemlerini anlatır.',
      },
      {
        title: 'Past Simple (Bilim Tarihi)',
        expression: 'invented · discovered · developed',
        description: 'Geçmişteki icatlar ve Nobel ödülleri anlatılırken fiilin 2. hâli (V₂) kullanılır.',
      },
      {
        title: 'Bilim Eşleşmeleri',
        expression: 'do/conduct an experiment · cure a disease',
        description: 'Aşı geliştirmek için "develop a vaccine", örnek incelemek için "examine samples" kullanılır.',
      },
      {
        title: 'Önemli İcatlar',
        expression: 'compass · printing press · rabies vaccine',
        description: 'Louis Pasteur kuduz aşısını (rabies vaccine), Johannes Gutenberg matbaayı (printing press) geliştirmiştir.',
      },
    ],
    workedExample: {
      question:
        '"Look at Dr. Yılmaz! She ........ some chemical substances in the test tubes at the moment." Boşluğa hangi zaman yapısı gelmelidir?',
      steps: [
        '"Look!" (Bak!) ve "at the moment" (şu anda) ifadeleri eylemin tam konuşma anında sürdüğünü gösterir.',
        'Özne "She" olduğu için "is mixing" (Present Continuous) kullanılır.',
      ],
      answer: 'is mixing',
    },
    diagramType: 'ingilizce-tenses',
    diagramCaption: 'Science ünitesi Present Continuous vs Past Simple ve icat-keşif ayrımı',
    questions: [
      {
        id: 'ing-9-q1',
        question:
          'Isaac Newton ........ the law of gravity in 1687, which changed modern physics.',
        options: ['invented', 'discovered', 'repaired', 'manufactured'],
        correctIndex: 1,
        explanation:
          'Yer çekimi doğada zaten var olduğu için Newton onu icat etmemiş, keşfetmiştir (discovered).',
      },
      {
        id: 'ing-9-q2',
        question:
          'A: "What are the students doing in the science lab right now?" — B: "They ........ cells under the microscope."',
        options: ['examine', 'examined', 'are examining', 'will examine'],
        correctIndex: 2,
        explanation:
          'Soru "right now" ile şimdiki zamanda sorulduğu için yanıt da "are examining" şeklinde olmalıdır.',
      },
      {
        id: 'ing-9-q3',
        question:
          'The invention of the ........ helped doctors see inside the human body and diagnose broken bones easily.',
        options: ['compass', 'X-ray machine', 'printing press', 'steam engine'],
        correctIndex: 1,
        explanation:
          'İnsan vücudunun içini ve kırık kemikleri görüntüleyen icat röntgen cihazıdır (X-ray machine).',
      },
      {
        id: 'ing-9-q4',
        question:
          'Turkish scientist Prof. Dr. Aziz Sancar received the Nobel Prize in 2015 for his research on ........ .',
        options: [
          'the steam engine',
          'DNA repair',
          'lunar landings',
          'telephone cables',
        ],
        correctIndex: 1,
        explanation:
          'Aziz Sancar, hücrelerin hasarlı DNA’yı nasıl onardığına (DNA repair) dair çalışmalarıyla 2015 Nobel Kimya Ödülü’nü almıştır.',
      },
    ],
  },
  {
    id: 'ing-10',
    subjectId: 'ingilizce',
    unitNumber: 10,
    unitTitle: '10. Ünite: Natural Forces',
    topicTitle: 'Doğal Afetler, Çevre Sorunları ve Deprem Güvenliği',
    summary:
      'Doğal afetler (earthquake, flood, avalanche, landslide, drought, hurricane, tsunami, volcanic eruption), neden-sonuç ilişkileri (global warming, deforestation), deprem öncesi-sırası-sonrası güvenlik kuralları ve tüm zamanların tekrarı işlenir.',
    goldenKey:
      'Deprem sırasında (during an earthquake) asansör KULLANILMAZ, sağlam bir eşyanın yanında "Çök-Kapan-Tutun" (Drop, Cover, Hold on) uygulanır; sonrasında (after) gaz ve elektrik vanaları kapatılır.',
    keywords: ['natural forces', 'earthquake', 'flood', 'drought', 'avalanche', 'landslide', 'precautions', 'global warming'],
    concepts: [
      {
        title: 'Başlıca Doğal Afetler (Natural Disasters)',
        detail:
          'earthquake (deprem), flood (sel), drought (kuraklık), avalanche (çığ), landslide (heyelan), tsunami (dev dalga), tornado/hurricane (hortum/kasırga), wildfire (orman yangını).',
      },
      {
        title: 'Deprem Güvenliği: Before – During – After',
        detail:
          'Before: Prepare an earthquake emergency kit, fix heavy furniture to the walls. During: Stay calm, stay away from windows, drop, cover, and hold on. After: Check for injuries, turn off gas/electricity, never use elevators.',
      },
      {
        title: 'Çevre Sorunları ve Önlemler (Precautions)',
        detail:
          'deforestation (ormansızlaşma) heyelana ve erozyona yol açar; çözüm için ağaç dikilmelidir (plant more trees). Su tasarrufu (save water) ve geri dönüşüm (recycle) doğayı korur.',
      },
    ],
    rules: [
      {
        title: 'Sel & Kuraklık Zıtlığı',
        expression: 'too much rain → flood · no rain → drought',
        description: 'Aşırı yağış sele, uzun süreli susuzluk ve yağış eksikliği kuraklığa yol açar.',
      },
      {
        title: 'Çığ & Heyelan Farkı',
        expression: 'snow → avalanche · soil/mud → landslide',
        description: 'Dağdan büyük kar kütlesi düşmesi çığ, toprak kayması ise heyelandır.',
      },
      {
        title: 'Tahmin Kalıpları',
        expression: 'I think there will be ... / If we waste water...',
        description: 'Gelecekteki çevresel riskler "will / won’t" ve "should / shouldn’t" ile ifade edilir.',
      },
      {
        title: 'Wh- Soru Kelimeleri',
        expression: 'Magnitude (Ne büyüklükte?) · Casualties (Kayıplar?)',
        description: 'Haber metinlerinde "How many people lost their lives?", "What caused the disaster?" soruları sık gelir.',
      },
    ],
    workedExample: {
      question:
        '"Because of cutting down too many trees and heavy rain, huge amounts of soil and rocks slid down the hill and blocked the road." Parçada hangi doğal afetten söz edilmektedir?',
      steps: [
        'Ağaçların kesilmesi (deforestation) ve yoğun yağmur sonrası toprak ve kayaların yamaçtan aşağı kayması anlatılıyor.',
        'Toprak kayması İngilizcede "landslide" olarak adlandırılır.',
      ],
      answer: 'Landslide (Heyelan)',
    },
    diagramType: 'ingilizce-vocab',
    diagramCaption: 'Natural Forces afet türleri ve deprem öncesi–sırası–sonrası güvenlik rehberi',
    questions: [
      {
        id: 'ing-10-q1',
        question:
          'A severe ........ hit the region because it didn’t rain for over eight months, and all the crops dried up.',
        options: ['flood', 'drought', 'tsunami', 'avalanche'],
        correctIndex: 1,
        explanation:
          'Aylarca yağmur yağmaması ve ekinlerin kuruması "drought" (kuraklık) afetini tanımlar.',
      },
      {
        id: 'ing-10-q2',
        question:
          'Which safety rule should you follow DURING an earthquake?',
        options: [
          'Take the elevator immediately to go downstairs.',
          'Stand right next to tall glass windows.',
          'Drop under a sturdy table, cover your head, and hold on.',
          'Light a candle to check for gas leaks.',
        ],
        correctIndex: 2,
        explanation:
          'Deprem anında asansör ve pencerelerden uzak durulmalı, sağlam bir masa yanında çök-kapan-tutun yapılmalıdır.',
      },
      {
        id: 'ing-10-q3',
        question:
          'We should plant more trees to prevent ........ and erosion.',
        options: ['deforestation', 'recycling', 'solar energy', 'volcanic eruption'],
        correctIndex: 0,
        explanation:
          'Ağaç dikmek ormansızlaşmayı (deforestation) ve erozyonu önlemeye yardımcı olur.',
      },
      {
        id: 'ing-10-q4',
        question:
          'Reporter: "........ did the hurricane cause?" — Official: "It damaged more than 50 houses and knocked down power lines."',
        options: [
          'What kind of damage',
          'Who survived',
          'When did you leave',
          'How tall',
        ],
        correctIndex: 0,
        explanation:
          'Yanıtta hasar gören evler ve elektrik hatları sayıldığı için soru "Ne tür bir hasara yol açtı?" (What kind of damage) olmalıdır.',
      },
    ],
  },
];
