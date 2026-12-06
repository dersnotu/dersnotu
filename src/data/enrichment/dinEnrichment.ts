import { TopicEnrichment } from '../../types/curriculum';

export const DIN_ENRICHMENT: Record<string, TopicEnrichment> = {
  'din-1': {
    introStory:
      'Güneş’in her sabah doğmasından insanın kendi seçimleriyle sorumlu tutulmasına kadar evrendeki mükemmel düzeni anlamak kader inancının temelidir. Bu ünitede kaderi yanlış "tembellik" algısından ayırıp emek ve tevekkülle bağını kuracaksın.',
    conceptDetails: {
      0: {
        analogy:
          'Allah’ın evrendeki ölçü ve yasaları bir trafik sisteminin kusursuz kuralları gibidir: Fiziksel, biyolojik ve toplumsal yasalar sayesinde hayat öngörülebilir ve düzenli akar.',
        examTip:
          'Fiziksel yasalar madde-enerjiyi (suyun kaldırması, yerçekimi), biyolojik yasalar canlıları (fotosentez, üreme), toplumsal yasalar ise adalet, göç ve hakları inceler.',
      },
      1: {
        analogy:
          'Külli irade bir okul binasını ve ders kurallarını belirlerken, cüz’i irade senin ders çalışmayı mı yoksa boş geçirmeyi mi seçeceğine karar vermendir.',
        examTip:
          'İnsan cüz’i iradesiyle yaptığı seçimlerden sorumludur; doğum yeri, anne-baba veya göz rengi gibi külli iradeye bağlı konulardan sorumlu tutulmaz.',
      },
      2: {
        analogy:
          'Çiftçinin tarlasını sürüp tohumu ekmeden "Allah verir" demesi tevekkül değildir; tüm bakımı yaptıktan sonra yağmur ve bereket için Allah’a güvenmesi gerçek tevekküldür.',
        examTip:
          'Emek olmadan rızık beklemek kader inancına aykırıdır; "Kaderim böyleymiş" diyerek sorumluluktan kaçmak yanlıştır.',
      },
      3: {
        analogy:
          'Hz. Musa’nın Firavun’un zulmüne karşı mücadelesi hak ile batılın, Ayetel Kürsi ise Allah’ın sonsuz güç ve koruyuculuğunun özetidir.',
      },
    },
    workedExamples: [
      {
        title: 'Örnek 2 · Evrensel Yasalar Ayırımı',
        level: 'Orta',
        question:
          '1) Suyun 100°C’de kaynaması, 2) Balıkların solungaçla solunum yapması, 3) Adaletin olmadığı toplumlarda huzurun bozulması. Bu olaylar hangi yasalara örnektir?',
        steps: [
          'Suyun kaynaması madde ve ısı ilişkisidir → Fiziksel Yasa.',
          'Balıkların solunumu canlı yapısıyla ilgilidir → Biyolojik Yasa.',
          'Toplumda adalet ve huzur insanlar arası ilişkidir → Toplumsal Yasa.',
        ],
        answer: '1: Fiziksel · 2: Biyolojik · 3: Toplumsal Yasa',
      },
      {
        title: 'Örnek 3 · Doğru Tevekkül Anlayışı',
        level: 'LGS Yeni Nesil',
        question:
          'LGS’ye hazırlanan Elif planlı ders çalışıp eksiklerini tamamladıktan sonra sınav öncesi dua ediyor. Elif’in bu davranışı hangi kavramla açıklanır?',
        steps: [
          'Elif önce kendi üzerine düşen tüm sorumluluğu (planlı çalışma) yerine getirmiştir.',
          'Ardından sonucu Allah’a bırakarak dua etmiştir; bu davranış İslam’daki doğru TEVEKKÜL anlayışıdır.',
        ],
        answer: 'Tevekkül',
      },
    ],
    comparisonTable: {
      title: 'Evrensel Yasalar (Sünnetullah) Tablosu',
      headers: ['Yasa Türü', 'İncelediği Alan', 'Örnek Ayet / Olay'],
      rows: [
        ['Fiziksel Yasalar', 'Madde, enerji, evren hareketleri', 'Gece-gündüz oluşumu, suyun kaldırma kuvveti'],
        ['Biyolojik Yasalar', 'Canlıların doğumu, yapısı, beslenmesi', 'Bitkilerin fotosentezi, kalp atışı'],
        ['Toplumsal Yasalar', 'İnsan ilişkileri, adalet, sebep-sonuç', 'Gelir dağılımında adaletin barışı sağlaması'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Tevekkül hiçbir çaba göstermeden dua etmektir.',
        correction: 'Gerçek tevekkülde önce tüm tedbirler alınır ve çalışılır, sonra Allah’a güvenilir.',
      },
      {
        mistake: 'Kader insanı robot gibi zorlar.',
        correction: 'İnsanın cüz’i iradesi (seçme özgürlüğü) vardır; Allah’ın önceden bilmesi (kader) insanı zorlamaz.',
      },
    ],
    miniChecks: [
      {
        prompt: 'Ayetel Kürsi Kur’an-ı Kerim’in hangi suresinde yer alır?',
        answer: 'Bakara Suresi (255. ayet)',
        why: 'Bakara Suresi’nin 255. ayeti olan Ayetel Kürsi Allah’ın birliğini ve sıfatlarını anlatır.',
      },
      {
        prompt: 'İnsanın nefes alıp vermesi cüz’i iradeye mi külli iradeye mi bağlıdır?',
        answer: 'Külli iradeye',
        why: 'Kalp atışı, nefes alma gibi istemsiz biyolojik olaylar Allah’ın koyduğu yasayla işler.',
      },
    ],
    studyChecklist: [
      'Kader ve kaza kavramları arasındaki farkı örneklerle açıklayabiliyorum.',
      'Fiziksel, biyolojik ve toplumsal yasaları metinlerde ayırt edebiliyorum.',
      'Emek, rızık, ömür, ecel ve doğru tevekkül ilişkisini kavradım.',
    ],
  },
  'din-2': {
    introStory:
      'Paylaşmak sadece verenin malını azaltmaz; toplumdaki kıskançlığı söndürüp kardeşliği büyütür! Bu ünitede zekât, fitre ve sadaka arasındaki farkları ve oranları netleştireceksin.',
    conceptDetails: {
      0: {
        analogy:
          'Zekât, toplumun gelir uçurumunu dengeleyen kalıcı bir sosyal sigorta gibidir; zengin ile yoksul arasında sevgi köprüsü kurar.',
        examTip:
          'Nisap miktarı temel ihtiyaçlar hariç 85 gram altın (veya karşılığı nakit/ticaret malı) olup üzerinden 1 kameri yıl geçmesi gerekir.',
      },
    },
    workedExamples: [
      {
        title: 'Örnek 2 · Zekât Oranı Hesaplama',
        level: 'Orta',
        question:
          'Nisap miktarına ulaşmış ve 1 yıl elinde tuttuğu 200.000 TL nakit parası olan bir kişi en az kaç TL zekât vermelidir?',
        steps: [
          'Altın, gümüş, nakit para ve ticaret mallarının zekât oranı 1/40 (%2,5)’tur.',
          '200.000 ÷ 40 = 5.000 TL bulunur.',
        ],
        answer: '5.000 TL',
      },
      {
        title: 'Örnek 3 · Sadaka-i Cariye Örneği',
        level: 'Orta',
        question:
          'Bir hayırseverin mahallesine okul ve kütüphane yaptırması ölümünden sonra bile sevap kazandırmaya devam ediyorsa bu hangi kavramla adlandırılır?',
        steps: [
          'İnsanın ölümünden sonra da insanlığa fayda sağlayan kalıcı hayırlarına "Sadaka-i Cariye" (kesintisiz sadaka) denir.',
        ],
        answer: 'Sadaka-i Cariye',
      },
    ],
    comparisonTable: {
      title: 'Zekât, Fitre ve Sadaka Karşılaştırması',
      headers: ['Özellik', 'Zekât', 'Fıtır Sadakası (Fitre)', 'Sadaka'],
      rows: [
        ['Hükmü', 'Farz (yılda bir kez)', 'Vacip (Ramazan ayında)', 'Sünnet / Gönüllü'],
        ['Nisap Şartı', 'Var (85 g altın + 1 yıl)', 'Var (temel ihtiyaç fazlası)', 'Yok (herkes verebilir)'],
        ['Türü', 'Yalnızca maddi yardım', 'Yalnızca maddi / gıda', 'Maddi ve manevi (tebessüm dahil)'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Zekât anne, baba, dede, nine, eş ve çocuklara verilebilir.',
        correction: 'Bakmakla yükümlü olunan üstsoy (anne-baba-dede), altsoy (çocuk-torun) ve eşe zekât VERİLMEZ! Kardeş, teyze, amca gibi ihtiyaç sahibi yakınlara ise verilebilir.',
      },
    ],
    miniChecks: [
      {
        prompt: 'Madenlerden çıkarılan ürünlerin zekât oranı kaçtır?',
        answer: '1/5 (%20)',
        why: 'Toprak ürünlerinde 1/10 (masraflıysa 1/20), madenlerde ise 1/5 oranında zekât verilir.',
      },
      {
        prompt: 'Maun Suresi kimleri eleştirir?',
        answer: 'Yetimi itip kakanları, yoksulu doyurmayanları ve ibadetlerini gösteriş için yapanları',
        why: 'Maun Suresi yardımlaşmanın samimi ve karşılıksız olması gerektiğini vurgular.',
      },
    ],
    studyChecklist: [
      'Zekât verilecek malların oranlarını (1/40, 1/30, 1/10, 1/5) sayabiliyorum.',
      'Zekâtın kimlere verilip kimlere verilmeyeceğini biliyorum.',
      'Sadaka-i cariye, fitre ve zekât farklarını açıklayabiliyorum.',
    ],
  },
  'din-3': {
    introStory:
      'Din sadece ibadet saatleriyle sınırlı değildir; insanın canını, aklını, neslini, malını ve inancını koruyarak huzurlu bir toplum inşa etmeyi amaçlar.',
    workedExamples: [
      {
        title: 'Örnek 2 · Zarurat-ı Hamse Eşleştirmesi',
        level: 'Orta',
        question:
          'Alkol ve uyuşturucunun yasaklanması, hırsızlığın haram kılınması ve iş güvenliği önlemlerinin alınması Zarurat-ı Hamse’nin hangi ilkelerini korur?',
        steps: [
          'Alkol ve uyuşturucu zararları nedeniyle Aklın ve Canın Korunması ilkesine girer.',
          'Hırsızlık ve faiz yasağı Malın Korunması ilkesidir.',
          'İş güvenliği tedbirleri doğrudan Canın Korunmasıdır.',
        ],
        answer: 'Aklın, Malın ve Canın Korunması',
      },
    ],
    comparisonTable: {
      title: 'İslam’ın Korunmasını İstediği Beş Temel Değer',
      headers: ['Temel Değer', 'Koruyan Kurallar / Yasaklar'],
      rows: [
        ['Canın Korunması', 'İntihar ve öldürmenin yasaklanması, trafik/iş güvenliği'],
        ['Aklın Korunması', 'İlim öğrenmenin teşviki, alkol ve zararlı maddelerin yasağı'],
        ['Neslin Korunması', 'Aile kurumunun ve evliliğin korunması'],
        ['Malın Korunması', 'Hırsızlık, rüşvet ve israfın yasaklanması; helal kazanç'],
        ['Dinin Korunması', 'İnanç özgürlüğü ve ibadetlerin hurafelerden arındırılması'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Asr Suresi sadece zamanın hızlı geçtiğini anlatır.',
        correction: 'Asr Suresi’nde insanın ziyandan kurtulması için 4 şart sayılır: İman etmek, salih amel işlemek, hakkı ve sabrı tavsiye etmek.',
      },
    ],
    miniChecks: [
      {
        prompt: 'Hz. Yusuf’un kardeşlerinin kıskançlığına rağmen gösterdiği en belirgin erdem nedir?',
        answer: 'Sabır, iffet ve affedicilik',
        why: 'Kuyuya atılıp hapse düşmesine rağmen Mısır’da güç sahibi olunca kardeşlerini affetmiştir.',
      },
    ],
    studyChecklist: [
      'Zarurat-ı Hamse (beş temel ilke) örneklerini doğru eşleştirebiliyorum.',
      'Asr Suresi’nin mesajını ve Hz. Yusuf kıssasındaki erdemleri biliyorum.',
    ],
  },
  'din-4': {
    introStory:
      'Hz. Muhammed (s.a.v.) sadece sözleriyle değil, yaşayışıyla da güvenilirliği (el-Emin), merhameti, istişareyi ve hakkı gözetmeyi öğretmiştir.',
    workedExamples: [
      {
        title: 'Örnek 2 · İstişare ve Karar Alma',
        level: 'Orta',
        question:
          'Hendek Savaşı öncesinde Hz. Peygamber’in sahabelerle görüş alışverişi yaparak Selman-ı Farisî’nin hendek kazma önerisini kabul etmesi hangi ahlaki tutumunu gösterir?',
        steps: [
          'Önemli bir meselede uzmanların ve toplumun görüşünü alıp ortak karara varmak İSTİŞARE (danışma) demektir.',
        ],
        answer: 'İstişareye (danışmaya) verdiği önem',
      },
    ],
    comparisonTable: {
      title: 'Hz. Muhammed’in (s.a.v.) Örnek Özellikleri',
      headers: ['Özellik', 'Tarihsel Örnek Olay'],
      rows: [
        ['Doğruluk ve Güvenilirlik', 'Mekke’de herkesin emanetini ona bırakması (Muhammedü’l-Emin)'],
        ['Merhamet ve Affedicilik', 'Mekke’nin fethinde kendisine eziyet edenleri affetmesi'],
        ['İstişare', 'Bedir, Uhud ve Hendek savaşlarında sahabelere danışması'],
        ['Cesaret ve Kararlılık', 'Haksızlıklar karşısında doğruları söylemekten asla vazgeçmemesi'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Hilfu’l-Fudûl (Erdemliler Birliği) sadece Müslümanlar için kurulmuş bir vakıftı.',
        correction: 'İslamiyet’ten önce Mekke’de zayıf ve mazlumların hakkını korumak için kurulmuştu; Peygamberimiz gençliğinde bu toplulukta aktif görev almıştır.',
      },
    ],
    miniChecks: [
      {
        prompt: 'Kureyş Suresi’nde Mekke halkına hangi iki nimet hatırlatılır?',
        answer: 'Güvenlik ve rızık (açlıktan doyurulma ve korkudan emin kılınma)',
        why: 'Kış ve yaz ticaret yolculuklarının güvenliği ile Kâbe’nin bereketi vurgulanır.',
      },
    ],
    studyChecklist: [
      'Hz. Muhammed’in (s.a.v.) örnek ahlaki davranışlarını olaylarla ilişkilendirebiliyorum.',
      'Kureyş Suresi’nin temel mesajını açıklayabiliyorum.',
    ],
  },
  'din-5': {
    introStory:
      'Kur’an-ı Kerim, yalnızca okunmak için değil; anlaşılmak, düşünmek ve hayatı iyilikle şekillendirmek için gönderilmiş evrensel bir rehberdir.',
    workedExamples: [
      {
        title: 'Örnek 2 · Kur’an’ın Ana Konuları',
        level: 'Orta',
        question:
          'Kur’an-ı Kerim’de geçmiş peygamberlerin ve toplulukların başından geçen ibretlik olaylara ne ad verilir?',
        steps: [
          'Kur’an’ın insanlara ders ve öğüt vermek için anlattığı peygamber ve toplum hikâyelerine KISSA denir.',
        ],
        answer: 'Kıssa',
      },
    ],
    comparisonTable: {
      title: 'Kur’an-ı Kerim’in Ana Konuları',
      headers: ['Ana Konu', 'Kapsamı'],
      rows: [
        ['İnanç (İtikat)', 'Allah’ın birliği (tevhid), melekler, kitaplar, peygamberler, ahiret'],
        ['İbadet', 'Namaz, oruç, zekât, hac ve dua gibi kulluk görevleri'],
        ['Ahlak', 'Doğruluk, adalet, anne-babaya saygı, hoşgörü ve dürüstlük'],
        ['Muamelat (Sosyal Hayat)', 'Alışveriş, miras, aile ve toplumsal hukuk kuralları'],
        ['Kıssalar', 'Geçmiş peygamberlerin ibret verici hayat öyküleri'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Kur’an-ı Kerim tek seferde kitap olarak indirilmiştir.',
        correction: 'Kur’an 610 yılında inmeye başlamış, yaşanan olaylara göre yaklaşık 23 yılda parça parça vahyedilmiştir.',
      },
    ],
    miniChecks: [
      {
        prompt: 'Kur’an-ı Kerim hangi halife döneminde kitap (Mushaf) haline getirildi?',
        answer: 'Hz. Ebubekir (r.a.) döneminde',
        why: 'Hz. Ebubekir döneminde toplanıp Mushaf haline getirildi; Hz. Osman döneminde ise çoğaltıldı.',
      },
    ],
    studyChecklist: [
      'Kur’an’ın 23 yılda indirilmesinin hikmetlerini ve temel özelliklerini biliyorum.',
      'İslam dininin temel kaynakları olarak Kur’an ve Sünnetin yerini açıklayabiliyorum.',
    ],
  },
};
