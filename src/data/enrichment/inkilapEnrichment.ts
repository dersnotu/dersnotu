import { TopicEnrichment } from '../../types/curriculum';

export const INKILAP_ENRICHMENT: Record<string, TopicEnrichment> = {
  'inkilap-1': {
    introStory:
      'Sanayi İnkılabı ve Fransız İhtilali’nin dünyayı sarstığı bir dönemde Osmanlı Devleti’nin durumunu, Mustafa Kemal’in yetiştiği çok kültürlü şehirleri ve düşünce hayatını bu ünitede kronolojik bir hikâye gibi izleyeceksin.',
    conceptDetails: {
      0: {
        analogy:
          'Sanayi İnkılabı dev fabrikalarla hammadde ve pazar yarışını başlatırken, Fransız İhtilali çok uluslu imparatorlukların içine milliyetçilik ateşi düşürdü.',
        examTip:
          'Düyun-u Umumiye (Genel Borçlar İdaresi) Osmanlı’nın EKONOMİK bağımsızlığını kaybettiğinin en net kanıtıdır.',
      },
      1: {
        analogy:
          'Selanik, deniz limanı, demiryolu ve farklı kültürleriyle adeta Avrupa’ya açılan canlı bir bilgi penceresiydi.',
        examTip:
          'Mustafa Kemal’in çok sayıda gazete-dergi okunan Selanik’te büyümesi onun açık fikirli, yenilikçi ve demokratik kişiliğini güçlendirmiştir.',
      },
    },
    workedExamples: [
      {
        title: 'Örnek 2 · Mustafa Kemal’in Okuduğu Okullar Sıralaması',
        level: 'Orta',
        question:
          'Mustafa Kemal’in eğitim gördüğü okullar kronolojik olarak hangi sıradadır ve askerlik bilinci hangi okulda başlamıştır?',
        steps: [
          'Sıra: Mahalle Mektebi → Şemsi Efendi İlkokulu → Selanik Mülkiye Rüştiyesi → Selanik Askerî Rüştiyesi → Manastır Askerî İdadisi → Harp Okulu → Harp Akademisi.',
          'Askerlik eğitimine kendi isteğiyle girdiği ilk okul Selanik Askerî Rüştiyesi’dir.',
        ],
        answer: 'Askerlik hayatı Selanik Askerî Rüştiyesi ile başlamıştır.',
      },
      {
        title: 'Örnek 3 · Fikir Akımlarının Ortak Amacı',
        level: 'LGS Yeni Nesil',
        question:
          'Osmanlıcılık, İslamcılık, Türkçülük ve Batıcılık fikir akımlarının ortak amacı neydi?',
        steps: [
          'Her dört akım da farklı yollar önerse bile temel hedefleri Osmanlı Devleti’ni dağılmaktan kurtarmaktı.',
        ],
        answer: 'Osmanlı Devleti’nin parçalanmasını önleyip devleti ayakta tutmak',
      },
    ],
    comparisonTable: {
      title: 'Mustafa Kemal’i Etkileyen Düşünür ve Şehirler',
      headers: ['Kişi / Şehir', 'Kazandırdığı Özellik'],
      rows: [
        ['Selanik', 'Çok kültürlü ortam, basın-yayın takibi, hoşgörü'],
        ['Manastır', 'Tarih bilinci (Mehmet Tevfik Bey) ve vatanseverlik'],
        ['Namık Kemal & Tevfik Fikret', 'Vatan sevgisi, özgürlük, çağdaşlaşma ve akılcılık'],
        ['J.J. Rousseau & Montesquieu', 'Halk egemenliği, eşitlik ve hukuk devleti düşüncesi'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Fransız İhtilali Osmanlı’ya yalnızca olumsuz etki yaptı.',
        correction: 'Milliyetçilik azınlık isyanlarını tetiklese de; eşitlik, özgürlük ve anayasal demokrasi fikirleri Tanzimat, Islahat ve Meşrutiyet adımlarını hızlandırmıştır.',
      },
    ],
    miniChecks: [
      {
        prompt: 'Mustafa Kemal’in "İlk askerî başarım" dediği savaş hangisidir?',
        answer: 'Trablusgarp Savaşı (Derne ve Tobruk)',
        why: 'Halkı örgütleyip İtalyanlara karşı başarı kazanması teşkilatçılık yeteneğini göstermiştir.',
      },
    ],
    studyChecklist: [
      '20. yüzyıl başında Osmanlı’nın siyasi ve ekonomik durumunu yorumlayabiliyorum.',
      'Mustafa Kemal’in okuduğu okulları ve kişilik özelliklerini eşleştirebiliyorum.',
    ],
  },
  'inkilap-2': {
    introStory:
      'I. Dünya Savaşı’ndan Mondros Ateşkesi’ne, Havza’dan Sivas Kongresi’ne ve Son Osmanlı Mebusan Meclisi’nden TBMM’nin açılışına kadar Millî Mücadele’nin örgütlenme basamaklarını adım adım takip edeceksin.',
    workedExamples: [
      {
        title: 'Örnek 2 · Amasya Genelgesi’nin Önemi',
        level: 'Orta',
        question:
          '"Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır." maddesi hangi iki önemli ilkeyi içinde barındırır?',
        steps: [
          '"Milletin bağımsızlığını" ifadesi Millî Mücadele’nin AMACINI gösterir (Tam Bağımsızlık).',
          '"Yine milletin azim ve kararı" ifadesi ise YÖNTEMİ gösterir ve ileride kurulacak CUMHURİYET (millî egemenlik) yönetiminin ilk sinyalini verir.',
        ],
        answer: 'Amaç ve yöntem belirtilmiş, millî egemenlik ilkesine işaret edilmiştir.',
      },
      {
        title: 'Örnek 3 · Erzurum ve Sivas Kongreleri Farkı',
        level: 'LGS Yeni Nesil',
        question:
          'Erzurum Kongresi’nin toplanış şekli ile aldığı kararlar arasındaki fark nedir?',
        steps: [
          'Erzurum Kongresi Doğu Anadolu’daki illerden gelen delegelerle toplandığı için toplanış bakımından BÖLGESELdir.',
          'Ancak "Millî sınırlar içinde vatan bir bütündür, parçalanamaz" kararı tüm ülkeyi kapsadığı için kararları bakımından ULUSALdır.',
        ],
        answer: 'Toplanışı bölgesel, kararları ulusaldır.',
      },
    ],
    comparisonTable: {
      title: 'Millî Mücadele Genelge ve Kongreleri Özeti',
      headers: ['Olay', 'Tarih', 'En Kritik Kararı'],
      rows: [
        ['Havza Genelgesi', '28 Mayıs 1919', 'İşgallere karşı mitingler ve protesto telgrafları'],
        ['Amasya Genelgesi', '22 Haziran 1919', 'Kurtuluş Savaşı’nın gerekçesi, amacı ve yöntemi'],
        ['Erzurum Kongresi', '23 Temmuz 1919', 'Vatan bir bütündür; manda ve himaye kabul edilemez'],
        ['Sivas Kongresi', '4 Eylül 1919', 'Tüm cemiyetler tek çatı altında toplandı (İrade-i Millîye)'],
        ['Misak-ı Millî', '28 Ocak 1920', 'Türk yurdunun kesin sınırları ve tam bağımsızlık yemini'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Kuvâ-yı Millîye düzenli ordu gibi tek merkezden yönetiliyordu.',
        correction: 'Kuvâ-yı Millîye işgallere karşı halkın kurduğu bölgesel, gönüllü ve dağınık birliklerdi; bu yüzden sonradan düzenli orduya geçildi.',
      },
    ],
    miniChecks: [
      {
        prompt: 'I. Dünya Savaşı sonunda Osmanlı’yı fiilen sona erdiren ateşkes hangisidir?',
        answer: 'Mondros Ateşkes Antlaşması (30 Ekim 1918)',
        why: '7. ve 24. maddeleriyle Anadolu’nun işgaline zemin hazırlamıştır.',
      },
    ],
    studyChecklist: [
      'Amasya Genelgesi, Erzurum ve Sivas Kongrelerinin millî egemenlik ve bağımsızlık kararlarını biliyorum.',
      'TBMM’nin açılması ve Sevr Antlaşması’nın neden geçersiz olduğunu açıklayabiliyorum.',
    ],
  },
  'inkilap-3': {
    introStory:
      'Doğu, Güney ve Batı cephelerinde verilen destansı mücadelelerin ardından Mudanya ve Lozan’la Türkiye Cumhuriyeti’nin tapusu nasıl alındı, hepsini net bir akışla göreceksin.',
    workedExamples: [
      {
        title: 'Örnek 2 · Tekâlif-i Millîye Emirleri',
        level: 'Orta',
        question:
          'Kütahya-Eskişehir Savaşları sonrası Başkomutan Mustafa Kemal’in yayımladığı Tekâlif-i Millîye Emirleri neyi amaçlamıştır?',
        steps: [
          'Ordunun Sakarya Savaşı öncesinde silah, giyecek, yiyecek ve taşıt ihtiyacını halkın desteğiyle hızla karşılamayı amaçlamıştır.',
          'Türk halkının topyekûn dayanışma, fedakârlık ve birlik ruhunu ortaya koymuştur.',
        ],
        answer: 'Ordunun ihtiyaçlarını halk dayanışmasıyla karşılayarak topyekûn seferberlik sağlamak',
      },
    ],
    comparisonTable: {
      title: 'Batı Cephesi Savaşları ve Siyasi Sonuçları',
      headers: ['Savaş', 'Sonuç', 'Siyasi Kazanımı'],
      rows: [
        ['I. İnönü', 'Zafer', 'Teşkilat-ı Esasiye, İstiklal Marşı, Londra Konferansı, Moskova Ant.'],
        ['II. İnönü', 'Zafer', 'Halkın düzenli orduya güveni arttı; İtalya çekilmeye başladı'],
        ['Sakarya Meydan Muharebesi', 'Büyük Zafer', '1683’ten beri süren geri çekiliş bitti; Ankara ve Kars Antlaşmaları'],
        ['Büyük Taarruz', 'Kesin Zafer', 'Anadolu Yunan işgalinden tamamen kurtuldu → Mudanya Ateşkesi'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Maarif Kongresi savaş bittikten sonra yapılmıştır.',
        correction: 'Kütahya-Eskişehir Savaşları devam ederken (Temmuz 1921) toplanması Atatürk’ün eğitime verdiği önemi gösterir.',
      },
    ],
    miniChecks: [
      {
        prompt: 'TBMM’yi tanıyan ilk İtilaf Devleti hangisidir?',
        answer: 'Fransa (1921 Ankara Antlaşması)',
        why: 'Sakarya Zaferi sonrası Fransa Ankara Antlaşması’nı imzalayarak Güney Cephesi’nden çekilmiştir.',
      },
    ],
    studyChecklist: [
      'Doğu, Güney ve Batı cephelerindeki antlaşmaları (Gümrü, Moskova, Kars, Ankara, Mudanya, Lozan) ayırt edebiliyorum.',
    ],
  },
  'inkilap-4': {
    introStory:
      'Cumhuriyetin ilanından Harf İnkılabına, Medeni Kanun’dan Tevhid-i Tedrisat’a kadar Atatürk ilkeleri ve inkılaplarının hangi alanda neyi değiştirdiğini kavrayacaksın.',
    workedExamples: [
      {
        title: 'Örnek 2 · İnkılap – İlke Eşleştirmesi',
        level: 'Orta',
        question:
          'Saltanatın kaldırılması, Medeni Kanun’un kabulü ve Tevhid-i Tedrisat Kanunu en doğrudan hangi Atatürk ilkeleriyle ilişkilidir?',
        steps: [
          'Saltanatın kaldırılması: Millî egemenliği güçlendirdiği için CUMHURİYETÇİLİK (aynı zamanda din-devlet ayrımıyla LAİKLİK).',
          'Medeni Kanun: Kadın-erkek ve toplumsal eşitlik sağladığı için HALKÇILIK ve LAİKLİK.',
          'Tevhid-i Tedrisat: Eğitimde birlik, çağdaşlık ve milli kültür olduğu için LAİKLİK, HALKÇILIK, MİLLİYETÇİLİK.',
        ],
        answer: 'Cumhuriyetçilik, Laiklik, Halkçılık ve Milliyetçilik ilkeleriyle bütünleşir.',
      },
    ],
    comparisonTable: {
      title: 'Atatürk İlkeleri Anahtar Kelime Rehberi',
      headers: ['İlke', 'LGS Anahtar Kelimeleri'],
      rows: [
        ['Cumhuriyetçilik', 'Seçim, oy, TBMM, çok partili hayat, millî egemenlik'],
        ['Milliyetçilik', 'Bağımsızlık, Türk dili-tarihi, birlik ve beraberlik'],
        ['Halkçılık', 'Eşitlik, ayrıcalıksız toplum, sosyal devlet, kadın hakları'],
        ['Devletçilik', 'Ekonomi, fabrikalar, beş yıllık kalkınma planı, Sümerbank'],
        ['Laiklik', 'Akıl, bilim, din-vicdan özgürlüğü, hukukun akla dayanması'],
        ['İnkılapçılık', 'Çağdaşlaşma, yenilik, dinamizm, medeniyet seviyesine ulaşma'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Kadınlara milletvekili seçme ve seçilme hakkı Medeni Kanun’la (1926) verilmiştir.',
        correction: '1926 Medeni Kanunu sosyal ve ekonomik haklar vermiştir; SİYASİ haklar ise 1930 (Belediye), 1933 (Muhtar) ve 1934 (Milletvekili) yıllarında verilmiştir!',
      },
    ],
    miniChecks: [
      {
        prompt: 'Özel sektör sermayesinin yetersiz kaldığı dönemde devletin fabrika kurması hangi ilkenin sonucudur?',
        answer: 'Devletçilik',
        why: 'Ekonomik kalkınmayı hızlandırmak için devletin yatırımlara öncülük etmesidir.',
      },
    ],
    studyChecklist: [
      'Altı Atatürk ilkesini anahtar kavramlarıyla ayırt edebiliyorum.',
      'Siyasi, eğitim-kültür, hukuk ve ekonomi inkılaplarının amaçlarını açıklayabiliyorum.',
    ],
  },
  'inkilap-5': {
    introStory:
      'Gerçek bir demokrasi için farklı fikirlerin mecliste temsil edilmesi gerekir. Bu ünitede çok partili hayata geçiş denemelerini ve rejime yönelik tehditlere karşı alınan önlemleri öğreneceksin.',
    workedExamples: [
      {
        title: 'Örnek 2 · Muhalefet Partilerinin Önemi',
        level: 'Orta',
        question:
          'Atatürk’ün çok partili siyasi hayata geçiş için Terakkiperver Cumhuriyet Fırkası ve Serbest Cumhuriyet Fırkası’nın kurulmasını desteklemesinin temel sebebi nedir?',
        steps: [
          'Hükûmetin denetlenmesini sağlamak, farklı görüşlerin TBMM’de temsil edilmesini mümkün kılmak ve demokrasiyi güçlendirmek istemiştir.',
        ],
        answer: 'Demokrasinin gelişmesi ve hükûmetin denetlenebilir olması',
      },
    ],
    comparisonTable: {
      title: 'Çok Partili Hayata Geçiş Denemeleri',
      headers: ['Parti', 'Kuruluş Yılı / Kurucusu', 'Kapanma Sebebi'],
      rows: [
        ['Cumhuriyet Halk Fırkası', '1923 · Mustafa Kemal Atatürk', 'Cumhuriyetin kurucu ilk siyasi partisi'],
        ['Terakkiperver Cumhuriyet Fırkası', '1924 · Kâzım Karabekir ve ark.', 'Şeyh Sait İsyanı sonrası Takrir-i Sükûn ile kapatıldı'],
        ['Serbest Cumhuriyet Fırkası', '1930 · Ali Fethi Okyar', 'Rejim karşıtlarının sızması üzerine kurucusu feshetti'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Çok partili hayata Atatürk döneminde kalıcı olarak geçilmiştir.',
        correction: 'Atatürk döneminde denemeler yapılmış ama isyanlar/rejim tehditleri nedeniyle kalıcı çok partili hayata 1945–1946 yıllarında geçilebilmiştir.',
      },
    ],
    miniChecks: [
      {
        prompt: 'Mustafa Kemal’e 1926’da planlanan suikast girişimi hangi şehirde önlenmiştir?',
        answer: 'İzmir',
        why: 'İzmir Suikastı ortaya çıkarılmış ve "Benim naçiz vücudum elbet bir gün toprak olacaktır..." sözü burada söylenmiştir.',
      },
    ],
    studyChecklist: [
      'Demokratikleşme yolundaki ilk partileri ve kapatılma nedenlerini biliyorum.',
    ],
  },
  'inkilap-6': {
    introStory:
      '"Yurtta sulh, cihanda sulh" ilkesi doğrultusunda genç Türkiye Cumhuriyeti’nin Boğazlar, Hatay, Musul ve Balkan/Sadabat Paktı politikalarını inceleyeceksin.',
    workedExamples: [
      {
        title: 'Örnek 2 · Montrö Boğazlar Sözleşmesi',
        level: 'Orta',
        question:
          'Lozan’da uluslararası bir komisyona bırakılan Boğazlar yönetimi 1936’da nasıl Türkiye’nin tam egemenliğine geçti?',
        steps: [
          'II. Dünya Savaşı tehlikesinin yaklaşması üzerine Türkiye’nin barışçıl diplomasisiyle Montrö Boğazlar Sözleşmesi imzalandı ve Boğazlar Komisyonu kaldırıldı.',
        ],
        answer: '1936 Montrö Boğazlar Sözleşmesi ile',
      },
    ],
    comparisonTable: {
      title: 'Atatürk Dönemi Dış Politika Başarıları',
      headers: ['Konu', 'Tarih & Anlaşma', 'Sonucu'],
      rows: [
        ['Nüfus Mübadelesi', '1930 · Ankara Sözleşmesi', 'Türkiye–Yunanistan dostluğu ve Balkan Antantı yolu açıldı'],
        ['Milletler Cemiyeti', '1932 · Üyelik', 'Türkiye barışçı davet üzerine üye oldu'],
        ['Balkan Antantı', '1934 · Türkiye, Yunanistan, Yugoslavya, Romanya', 'Batı sınırı güvence altına alındı'],
        ['Montrö Sözleşmesi', '1936 · Boğazlar', 'Boğazlarda tam Türk egemenliği sağlandı'],
        ['Sadabat Paktı', '1937 · Türkiye, İran, Irak, Afganistan', 'Doğu sınırı güvence altına alındı'],
        ['Hatay Sorunu', '1938 Bağımsız Devlet → 1939 Katılım', 'Hatay Meclisi kararıyla ana vatana katıldı'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Musul 1926 Ankara Antlaşması ile Türkiye’ye katılmıştır.',
        correction: 'İç isyanlar (Şeyh Sait) nedeniyle Musul’a askerî müdahale yapılamamış, 1926 Ankara Antlaşması ile Irak’a (İngiliz mandasına) bırakılmıştır.',
      },
    ],
    miniChecks: [
      {
        prompt: 'Atatürk’ün "Benim şahsi meselemdir" dediği dış politika konusu hangisidir?',
        answer: 'Hatay Sorunu',
        why: 'Ömrünün son günlerine kadar Hatay’ın ana vatana katılması için diplomatik mücadele vermiştir.',
      },
    ],
    studyChecklist: [
      'Montrö, Balkan Antantı, Sadabat Paktı ve Hatay sürecini kronolojik olarak biliyorum.',
    ],
  },
  'inkilap-7': {
    introStory:
      '10 Kasım 1938’de Dolmabahçe’de gözlerini yuman Büyük Önder’in eserlerini, II. Dünya Savaşı yıllarındaki Türkiye’nin denge politikasını ve çok partili demokrasiye geçişi ele alıyoruz.',
    workedExamples: [
      {
        title: 'Örnek 2 · II. Dünya Savaşı ve Türkiye',
        level: 'Orta',
        question:
          'Türkiye II. Dünya Savaşı boyunca fiilen sıcak çatışmaya girmemek için nasıl bir dış politika izlemiştir?',
        steps: [
          'Taraflar arasında DENGE POLİTİKASI izleyerek ülke topraklarını ve nüfusunu savaş yıkımından korumuş; savaş sonunda BM kurucu üyesi olmak için sembolik olarak Mihver devletlere savaş ilan etmiştir.',
        ],
        answer: 'Tarafsızlık ve denge politikası',
      },
    ],
    comparisonTable: {
      title: 'Atatürk Sonrası Dönem Dönüm Noktaları',
      headers: ['Olay', 'Tarih', 'Önemi'],
      rows: [
        ['Atatürk’ün Vefatı', '10 Kasım 1938', 'Dolmabahçe Sarayı; ardından 1953’te Anıtkabir’e nakil'],
        ['II. Dünya Savaşı', '1939–1945', 'Denge politikası, Varlık Vergisi ve karne uygulaması'],
        ['Çok Partili Demokrasi', '1946–1950', 'Demokrat Parti’nin kurulması ve 1950 seçimleri'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Atatürk vefat eder etmez doğrudan Anıtkabir’e defnedildi.',
        correction: '1938’de geçici olarak Ankara Etnografya Müzesi’ne konulmuş, Anıtkabir tamamlandıktan sonra 10 Kasım 1953’te buraya nakledilmiştir.',
      },
    ],
    miniChecks: [
      {
        prompt: 'Atatürk’ün "Nutuk" adlı eseri hangi yıllar arasındaki olayları kapsar?',
        answer: '1919–1927 yılları arasını',
        why: '19 Mayıs 1919’da Samsun’a çıkışla başlar ve 1927 Gençliğe Hitabe ile sona erer.',
      },
    ],
    studyChecklist: [
      'Atatürk’ün başlıca eserlerini (Nutuk, Geometri, Vatandaş İçin Medeni Bilgiler) ve II. Dünya Savaşı’ndaki Türkiye’nin tutumunu biliyorum.',
    ],
  },
};
