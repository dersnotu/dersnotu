import { TopicUnit } from '../types/curriculum';

export const INKILAP_UNITS: TopicUnit[] = [
  {
    id: 'inkilap-1',
    subjectId: 'inkilap',
    unitNumber: 1,
    unitTitle: '1. Ünite: Bir Kahraman Doğuyor',
    topicTitle: 'Uyanan Avrupa, Sarsılan Osmanlı ve Mustafa Kemal’in Hayatı',
    summary:
      'Coğrafi Keşifler, Rönesans, Sanayi İnkılabı ve Fransız İhtilali Avrupa’yı güçlendirirken Osmanlı Devleti’ni ekonomik ve siyasi açıdan zorladı. Mustafa Kemal, Selanik’ten Şam’a uzanan eğitim ve ilk görev yıllarında bu ortamı yakından gözlemleyerek fikir dünyasını oluşturdu.',
    goldenKey:
      'Fransız İhtilali’nin yaydığı "milliyetçilik" akımı çok uluslu Osmanlı Devleti’nde azınlık isyanlarını tetiklerken; Sanayi İnkılabı Osmanlı’yı Avrupa mallarının açık pazarı hâline getirdi.',
    keywords: ['sanayi inkılabı', 'fransız ihtilali', 'selanik', 'fikir akımları', 'vatan ve hürriyet', 'trablusgarp'],
    concepts: [
      {
        title: 'Avrupa’daki Gelişmeler ve Osmanlı’ya Etkisi',
        detail:
          'Sanayi İnkılabı ham madde ve pazar arayışını artırarak sömürgeciliği hızlandırdı. Osmanlı Devleti kapitülasyonlar ve Düyun-u Umumiye nedeniyle ekonomik bağımsızlığını kaybetme noktasına geldi.',
      },
      {
        title: 'Osmanlı’yı Kurtarma Fikir Akımları',
        detail:
          'Devletin dağılmasını önlemek amacıyla Osmanlıcılık (din-dil ayrımı olmadan eşitlik), İslamcılık (ümmet birliği), Türkçülük ve Batıcılık fikir akımları ortaya atıldı; ancak hiçbiri imparatorluğun parçalanmasını tek başına durduramadı.',
      },
      {
        title: 'Mustafa Kemal’in Eğitim Hayatı ve Kişilik Özellikleri',
        detail:
          'Selanik’in çok kültürlü ortamı ona farklı düşüncelere açık olma ve sorgulama alışkanlığı kazandırdı. Manastır Askerî İdadisi’nde tarih ve edebiyat bilinci gelişti; İstanbul Harp Akademisi’nden kurmay yüzbaşı olarak mezun oldu.',
      },
      {
        title: 'İlk Görev Yeri ve İlk Askerî Başarıları',
        detail:
          'İlk görev yeri Şam 5. Ordu’da "Vatan ve Hürriyet Cemiyeti"ni kurdu. 31 Mart Vakası’nı bastıran Hareket Ordusu’nda görev aldı. Trablusgarp Savaşı’nda Derne ve Tobruk’ta İtalyanlara karşı yerli halkı örgütleyerek ilk askerî başarısını kazandı.',
      },
    ],
    rules: [
      {
        title: 'Selanik’in Önemi',
        expression: 'Liman & Demiryolu',
        description: 'Avrupa’daki basın-yayının kolayca ulaştığı çok uluslu ve canlı bir ticaret kentiydi.',
      },
      {
        title: 'Etkilendiği Düşünürler',
        expression: 'Yerli & Yabancı',
        description: 'Namık Kemal (vatan), Ziya Gökalp (milliyetçilik), Tevfik Fikret (inkılapçılık), J.J. Rousseau ve Montesquieu (egemenlik).',
      },
      {
        title: 'Trablusgarp (1911-1912)',
        expression: 'Derne ve Tobruk',
        description: 'Mustafa Kemal’in sömürgeciliğe karşı verdiği ilk mücadele ve teşkilatçılık başarısıdır.',
      },
      {
        title: 'Kişilik Özellikleri',
        expression: 'Liderlik Vasıfları',
        description: 'İleri görüşlülük, teşkilatçılık, vatanseverlik, çok yönlülük ve idealistlik.',
      },
    ],
    workedExample: {
      question:
        'Mustafa Kemal’in Trablusgarp’a gönüllü olarak gidip dağınık hâldeki yerel kabileleri İtalyanlara karşı birleştirmesi onun hangi kişilik özelliğini ön plana çıkarır?',
      steps: [
        'Bölgeye resmî ordu gönderilemediği için gazeteci "Mustafa Şerif" kimliğiyle gizlice gitmiştir.',
        'Dağınık halkı düzenli bir direniş gücü hâline getirmesi "teşkilatçılık" ve "vatanseverlik" özelliğini gösterir.',
      ],
      answer: 'Teşkilatçılık ve vatanseverlik',
    },
    diagramType: 'inkilap-timeline',
    diagramCaption: '1881–1913 yılları arası Mustafa Kemal’in eğitim ve ilk görev kronolojisi',
    questions: [
      {
        id: 'inkilap-1-q1',
        question:
          'Fransız İhtilali’nin ortaya çıkardığı aşağıdaki düşüncelerden hangisi çok uluslu imparatorlukların dağılma sürecini doğrudan hızlandırmıştır?',
        options: ['Sömürgecilik', 'Milliyetçilik', 'Merkantilizm', 'Skolastik düşünce'],
        correctIndex: 1,
        explanation:
          '"Her millete bir devlet" ilkesini savunan milliyetçilik akımı Osmanlı ve Avusturya-Macaristan gibi çok uluslu imparatorluklarda azınlık ayaklanmalarına yol açmıştır.',
      },
      {
        id: 'inkilap-1-q2',
        question:
          'Mustafa Kemal’in farklı şehirlerdeki eğitim hayatı düşünüldüğünde, tarih bilincinin gelişmesinde ve Namık Kemal’in eserleriyle tanışmasında etkili olan okul hangisidir?',
        options: [
          'Mahalle Mektebi',
          'Selanik Mülkiye Rüştiyesi',
          'Manastır Askerî İdadisi',
          'Şemsi Efendi Okulu',
        ],
        correctIndex: 2,
        explanation:
          'Manastır Askerî İdadisi’nde tarih öğretmeni Mehmet Tevfik Bilge ve arkadaşı Ömer Naci sayesinde tarih, hitabet ve vatan sevgisi bilinci pekişmiştir.',
      },
      {
        id: 'inkilap-1-q3',
        question:
          'Osmanlı aydınlarının devleti kurtarmak için savunduğu "Dil, din, ırk ayrımı yapmadan tüm tebaayı eşit sayma" düşüncesi hangi fikir akımıdır?',
        options: ['İslamcılık', 'Türkçülük', 'Osmanlıcılık', 'Batıcılık'],
        correctIndex: 2,
        explanation:
          'Osmanlıcılık fikir akımı, Osmanlı sınırları içindeki herkesi eşit vatandaş kabul ederek azınlıkların ayrılmasını önlemeyi amaçlamıştır.',
      },
      {
        id: 'inkilap-1-q4',
        question:
          'Mustafa Kemal’in sömürgeciliğe karşı ilk askerî mücadelesini verdiği ve teşkilatçılığını kanıtladığı cephe aşağıdakilerden hangisidir?',
        options: ['Trablusgarp', 'Sakarya', 'Irak', 'Kafkas'],
        correctIndex: 0,
        explanation:
          'Mustafa Kemal, 1911’de İtalya’nın Trablusgarp’ı işgali üzerine bölgeye giderek Derne ve Tobruk’ta başarılı savunma örgütlemiştir.',
      },
    ],
  },
  {
    id: 'inkilap-2',
    subjectId: 'inkilap',
    unitNumber: 2,
    unitTitle: '2. Ünite: Millî Uyanış: Bağımsızlık Yolunda Atılan Adımlar',
    topicTitle: 'I. Dünya Savaşı, Mondros, Cemiyetler ve TBMM’nin Açılışı',
    summary:
      'I. Dünya Savaşı sonrası imzalanan Mondros Ateşkes Antlaşması ile Anadolu işgallere açık hâle geldi. Bu duruma karşı halk Kuvâ-yı Millîye ve yararlı cemiyetleri kurdu; Mustafa Kemal Samsun’a çıkarak kongrelerle millî iradeyi örgütledi ve TBMM açıldı.',
    goldenKey:
      'Mondros’un 7. maddesi "Güvenliği tehdit eden herhangi bir stratejik noktayı işgal hakkı" vererek İtilaf Devletleri’ne tüm Anadolu’yu işgal etme bahanesi hazırlamıştır.',
    keywords: ['mondros', 'kuva-yı milliye', 'havza', 'amasya', 'erzurum', 'sivas', 'misak-ı milli', 'tbmm'],
    concepts: [
      {
        title: 'I. Dünya Savaşı ve Cepheler',
        detail:
          'Osmanlı Devleti Taarruz (Kafkas, Kanal), Savunma (Çanakkale, Irak, Suriye-Filistin, Hicaz-Yemen) ve Yardım cephelerinde savaştı. Çanakkale Zaferi savaşın süresini uzattı ve Mustafa Kemal’in tüm yurtça tanınmasını sağladı.',
      },
      {
        title: 'Cemiyetler ve Kuvâ-yı Millîye',
        detail:
          'Azınlıkların kurduğu zararlı cemiyetlere (Mavri Mira, Pontus Rum, Hınçak-Taşnak) ve millî varlığa düşman cemiyetlere karşı; Trakya-Paşaeli, Şark Vilayetleri ve Kilikyalılar gibi yararlı cemiyetler Sivas Kongresi’nde tek çatı altında birleştirildi.',
      },
      {
        title: 'Genelgeler ve Kongreler Dönemi',
        detail:
          'Amasya Genelgesi ile Kurtuluş Savaşı’nın amacı, gerekçesi ve yöntemi belirlendi ("Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır"). Erzurum Kongresi’nde ilk kez millî sınırlardan ve manda-himayenin reddedileceğinden söz edildi.',
      },
      {
        title: 'Misak-ı Millî ve TBMM (23 Nisan 1920)',
        detail:
          'Son Osmanlı Mebusan Meclisi’nde kabul edilen Misak-ı Millî kararları üzerine İstanbul işgal edilince Ankara’da Büyük Millet Meclisi açıldı. Hıyanet-i Vataniye Kanunu ile meclis otoritesi korundu; Sevr ise hukuken geçersiz ölü doğmuş bir antlaşma sayıldı.',
      },
    ],
    rules: [
      {
        title: 'Amasya Genelgesi',
        expression: 'Gerekçe & Yöntem',
        description: 'Vatanın bütünlüğü tehlikededir; bağımsızlığı milletin azim ve kararı kurtaracaktır.',
      },
      {
        title: 'Erzurum Kongresi',
        expression: 'Millî Sınırlar',
        description: 'Toplanışı bölgesel, aldığı kararlar ulusaldır; manda ve himaye ilk kez reddedilmiştir.',
      },
      {
        title: 'Sivas Kongresi',
        expression: 'Tam Bağımsızlık',
        description: 'Tüm yararlı cemiyetler "Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti" adı altında birleştirilmiştir.',
      },
      {
        title: 'TBMM’nin Niteliği',
        expression: 'Kurucu Meclis',
        description: 'Güçler birliği ilkesini benimseyen, millî egemenliğe dayalı olağanüstü bir meclistir.',
      },
    ],
    workedExample: {
      question:
        'Amasya Genelgesi’nde yer alan "Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır." maddesi hangi iki kavramı birlikte vurgulamaktadır?',
      steps: [
        '"Milletin bağımsızlığı" tam bağımsızlık hedefini ortaya koyar.',
        '"Milletin azim ve kararı" ise yönetimi halkın iradesine dayandıran millî egemenlik ilkesini işaret eder.',
      ],
      answer: 'Ulusal bağımsızlık ve millî egemenlik',
    },
    diagramType: 'inkilap-timeline',
    diagramCaption: 'Samsun’dan TBMM’nin açılışına Millî Mücadele hazırlık basamakları',
    questions: [
      {
        id: 'inkilap-2-q1',
        question:
          'Sivas Kongresi’nde tüm bölgesel cemiyetlerin tek çatı altında birleştirilmesinin temel amacı aşağıdakilerden hangisidir?',
        options: [
          'İşgalleri sadece doğu illerinde durdurmak',
          'Kurtuluş mücadelesini tek merkezden ve daha güçlü yürütmek',
          'Osmanlı Mebusan Meclisini süresiz kapatmak',
          'Manda yönetimini kabul ettirmek',
        ],
        correctIndex: 1,
        explanation:
          'Dağınık hâldeki bölgesel cemiyetler tek merkezde birleştirilerek millî mücadelede birlik ve koordinasyon sağlanmıştır.',
      },
      {
        id: 'inkilap-2-q2',
        question:
          'Aşağıdakilerden hangisi Mondros Ateşkes Antlaşması’nın 24. maddesinin (Vilayet-i Sitte) temel amacıdır?',
        options: [
          'Boğazların güvenliğini Osmanlı’ya bırakmak',
          'Doğu Anadolu’da bir Ermeni devleti kurulmasına zemin hazırlamak',
          'Kuvâ-yı Millîye birliklerini resmî orduya dönüştürmek',
          'Kapitülasyonları tamamen kaldırmak',
        ],
        correctIndex: 1,
        explanation:
          '24. madde doğudaki altı ilde karışıklık çıkarsa işgal hakkı tanıyarak Ermeni devleti kurulmasına zemin hazırlamayı hedeflemiştir.',
      },
      {
        id: 'inkilap-2-q3',
        question:
          'TBMM’nin açılışından hemen sonra "Meclisin üstünde bir güç yoktur" kararının alınması aşağıdakilerden hangisinin açık göstergesidir?',
        options: [
          'Saltanat yönetiminin güçlendirildiğinin',
          'İstanbul Hükümeti’nin yok sayıldığının ve millî egemenliğin esas alındığının',
          'Sevr Antlaşması’nın onaylandığının',
          'Düzenli ordunun dağıtıldığının',
        ],
        correctIndex: 1,
        explanation:
          'TBMM kendi üstünde hiçbir otorite tanımayarak yeni bir devlet düzeninin ve halk egemenliğinin temelini atmıştır.',
      },
      {
        id: 'inkilap-2-q4',
        question:
          'Sevr Antlaşması’nın hukuken geçersiz sayılmasının en önemli nedeni aşağıdakilerden hangisidir?',
        options: [
          'Paris Barış Konferansı’nda imzalanmış olması',
          'Osmanlı Mebusan Meclisi’nin onayından geçmemiş olması',
          'İtalya’nın konferanstan çekilmesi',
          'Sadece ekonomik maddeler içermesi',
        ],
        correctIndex: 1,
        explanation:
          'Kanun-i Esasi’ye göre bir antlaşmanın yürürlüğe girmesi için Mebusan Meclisi onayı şarttır; meclis kapalı olduğu için Sevr hukuken geçersizdir.',
      },
    ],
  },
  {
    id: 'inkilap-3',
    subjectId: 'inkilap',
    unitNumber: 3,
    unitTitle: '3. Ünite: Millî Bir Destan: Ya İstiklal Ya Ölüm!',
    topicTitle: 'Kurtuluş Savaşı Cepheleri ve Lozan’a Giden Yol',
    summary:
      'Kurtuluş Savaşı Doğu, Güney ve Batı olmak üzere üç ana cephede yürütüldü. Doğu’da Gümrü, Güney’de Ankara Antlaşması ve Batı’da düzenli ordunun İnönü, Sakarya ve Büyük Taarruz zaferleriyle Anadolu düşmandan temizlendi.',
    goldenKey:
      'Sakarya Meydan Muharebesi ile Türk ordusunun 1683 II. Viyana Kuşatması’ndan beri süren geri çekilişi sona ermiş, savunmadan taarruza geçilmiştir.',
    keywords: ['doğu cephesi', 'gümrü', 'güney cephesi', 'inönü', 'sakarya', 'büyük taarruz', 'tekalif-i milliye', 'mudanya'],
    concepts: [
      {
        title: 'Doğu ve Güney Cepheleri',
        detail:
          'Doğu Cephesi’nde Kazım Karabekir komutasındaki 15. Kolordu Ermenileri yenerek Gümrü Antlaşması’nı imzaladı (TBMM’nin ilk askerî ve siyasi başarısı). Güney Cephesi’nde ise Antep, Maraş ve Urfa halkı Kuvâ-yı Millîye ruhuyla Fransızlara karşı destansı bir savunma verdi.',
      },
      {
        title: 'Batı Cephesi ve Düzenli Ordu',
        detail:
          'I. ve II. İnönü Zaferleri düzenli orduya olan güveni artırdı; Londra Konferansı ile TBMM hukuken tanındı. Eskişehir-Kütahya Savaşları sonrası Mustafa Kemal’e Başkomutanlık yetkisi verildi ve ordu ihtiyacını karşılamak için Tekâlif-i Millîye Emirleri yayımlandı.',
      },
      {
        title: 'Maarif Kongresi’nin Önemi',
        detail:
          'Eskişehir-Kütahya Savaşları’nın en kritik günlerinde dahi Ankara’da Eğitim (Maarif) Kongresi’nin toplanması, Atatürk’ün eğitime ve cehaletle mücadeleye verdiği önemi gösterir.',
      },
      {
        title: 'Sakarya, Büyük Taarruz ve Mudanya',
        detail:
          'Sakarya Zaferi sonrası Fransa ile Ankara Antlaşması, Kafkas Cumhuriyetleri ile Kars Antlaşması imzalandı. 26 Ağustos 1922’de başlayan Büyük Taarruz ile Yunan ordusu yurttan atıldı ve Mudanya Ateşkesi ile İstanbul, Boğazlar ve Doğu Trakya savaşsız kurtarıldı.',
      },
    ],
    rules: [
      {
        title: 'Gümrü Antlaşması (1920)',
        expression: 'İlk Askerî & Siyasi Başarı',
        description: 'TBMM’yi uluslararası alanda tanıyan ilk devlet Ermenistan olmuştur.',
      },
      {
        title: 'Tekâlif-i Millîye Emirleri',
        expression: 'Topyekûn Seferberlik',
        description: 'Ordunun giyecek, yiyecek ve ulaşım ihtiyaçlarını karşılamak için halkla tam dayanışma sağlanmıştır.',
      },
      {
        title: 'Sakarya (1921)',
        expression: 'Hattı Müdafaa Yoktur...',
        description: '"Sathı müdafaa vardır. O satıh bütün vatandır." stratejisiyle 22 gün süren zafer kazanılmıştır.',
      },
      {
        title: 'Mudanya Ateşkesi (1922)',
        expression: 'Savaşsız Kurtuluş',
        description: 'İstanbul ve Doğu Trakya diplomatik başarıyla TBMM’ye devredilmiştir.',
      },
    ],
    workedExample: {
      question:
        'Kurtuluş Savaşı’nın en zorlu günlerinde Mustafa Kemal’in "Ordu, Sakarya doğusuna çekilirken" dahi Maarif (Eğitim) Kongresi’ni ertelemeyip açılış konuşması yapması neyin kanıtıdır?',
      steps: [
        'Savaş sürerken bile gelecek nesillerin eğitimi ihmal edilmemiştir.',
        'Bağımsızlığın yalnızca askerî değil eğitim ve kültür alanındaki gelişmeyle kalıcı olacağına inanılmıştır.',
      ],
      answer: 'Eğitime ve çağdaşlaşmaya verilen hayati önemin kanıtıdır.',
    },
    diagramType: 'inkilap-map',
    diagramCaption: 'Kurtuluş Savaşı cepheleri ve antlaşmalar haritası',
    questions: [
      {
        id: 'inkilap-3-q1',
        question:
          'TBMM’yi uluslararası alanda tanıyan ilk devlet ve bu tanımanın gerçekleştiği antlaşma hangi seçenekte doğru verilmiştir?',
        options: [
          'Fransa — Ankara Antlaşması',
          'Ermenistan — Gümrü Antlaşması',
          'Sovyet Rusya — Moskova Antlaşması',
          'İngiltere — Mudanya Ateşkesi',
        ],
        correctIndex: 1,
        explanation:
          'Doğu Cephesi’ndeki zaferin ardından imzalanan Gümrü Antlaşması ile Ermenistan, TBMM’yi tanıyan ilk devlet olmuştur.',
      },
      {
        id: 'inkilap-3-q2',
        question:
          'Halkın elindeki gıda, giyim ve binek araçlarının bir kısmını bedeli sonradan ödenmek üzere orduya vermesini öngören emirler hangisidir?',
        options: [
          'Misak-ı İktisadi',
          'Tekâlif-i Millîye Emirleri',
          'Hıyanet-i Vataniye Kanunu',
          'Takrir-i Sükûn Kanunu',
        ],
        correctIndex: 1,
        explanation:
          'Başkomutan Mustafa Kemal, Sakarya Savaşı öncesinde ordunun lojistik ihtiyaçlarını karşılamak için Tekâlif-i Millîye Emirlerini yayımlamıştır.',
      },
      {
        id: 'inkilap-3-q3',
        question:
          'Millî Mücadele’de düzenli orduya duyulan güveni artıran ve TBMM’nin Londra Konferansı’na davet edilmesini sağlayan zafer hangisidir?',
        options: ['I. İnönü Savaşı', 'Başkomutanlık Meydan Muharebesi', 'Gediz Muharebesi', 'Çanakkale Savaşı'],
        correctIndex: 0,
        explanation:
          'Düzenli ordunun Batı Cephesi’ndeki ilk zaferi olan I. İnönü Savaşı sonrası İtilaf Devletleri TBMM’yi Londra Konferansı’na çağırmak zorunda kalmıştır.',
      },
      {
        id: 'inkilap-3-q4',
        question:
          'İstanbul, Boğazlar ve Doğu Trakya’nın savaş yapılmadan TBMM yönetimine bırakılmasını sağlayan belge hangisidir?',
        options: [
          'Mondros Ateşkesi',
          'Mudanya Ateşkes Antlaşması',
          'Ankara Antlaşması',
          'Kars Antlaşması',
        ],
        correctIndex: 1,
        explanation:
          'Büyük Taarruz zaferi sonrasında imzalanan Mudanya Ateşkesi ile İstanbul ve Doğu Trakya diplomatik yolla kurtarılmıştır.',
      },
    ],
  },
  {
    id: 'inkilap-4',
    subjectId: 'inkilap',
    unitNumber: 4,
    unitTitle: '4. Ünite: Atatürkçülük ve Çağdaşlaşan Türkiye',
    topicTitle: 'Atatürk İlkeleri ve Siyasi, Hukuki, Toplumsal İnkılaplar',
    summary:
      'Lozan Barış Antlaşması ile tam bağımsızlığı tescillenen Türkiye Cumhuriyeti, akıl ve bilimi rehber alan Atatürk İlkeleri doğrultusunda siyasi, hukuki, eğitim, kültür ve ekonomi alanlarında köklü inkılaplar gerçekleştirdi.',
    goldenKey:
      'Atatürk İlkeleri birbirini tamamlayan bir bütündür: Millî egemenlik "Cumhuriyetçilik", eşitlik "Halkçılık", akıl ve din-devlet ayrımı "Laiklik", yenilik ise "İnkılapçılık" ile ilgilidir.',
    keywords: ['lozan', 'cumhuriyetçilik', 'milliyetçilik', 'halkçılık', 'devletçilik', 'laiklik', 'inkılapçılık', 'medeni kanun'],
    concepts: [
      {
        title: 'Lozan Barış Antlaşması (24 Temmuz 1923)',
        detail:
          'Kapitülasyonlar tamamen kaldırıldı, azınlıklar Türk vatandaşı sayıldı, Türkiye’nin tam bağımsızlığı ve egemenliği dünya devletlerince tanındı.',
      },
      {
        title: 'Atatürk’ün Altı Temel İlkesi',
        detail:
          'Cumhuriyetçilik (seçim ve halk iradesi), Milliyetçilik (ortak tarih ve kültür birliği), Halkçılık (ayrıcalıksız eşitlik), Devletçilik (ekonomide devlet yatırımı), Laiklik (din-vicdan özgürlüğü ve akılcılık) ve İnkılapçılık (sürekli çağdaşlaşma).',
      },
      {
        title: 'Siyasi, Hukuk ve Eğitim İnkılapları',
        detail:
          'Saltanatın ve Halifeliğin kaldırılması, Cumhuriyet’in ilanı, Tevhid-i Tedrisat Kanunu ile öğretimin birleştirilmesi, Türk Medeni Kanunu ile kadın-erkek eşitliğinin hukuken sağlanması, Harf İnkılabı ve Türk Tarih/Dil Kurumları.',
      },
      {
        title: 'Ekonomi ve Toplumsal Hayat',
        detail:
          'İzmir İktisat Kongresi’nde millî ekonomi esas alındı; Aşar vergisi kaldırıldı, Kabotaj Kanunu ile denizlerimizde Türk işletme hakkı sağlandı; Soyadı Kanunu, kılık-kıyafet ve ölçü birimlerinde çağdaş düzenlemeler yapıldı.',
      },
    ],
    rules: [
      {
        title: 'Cumhuriyetçilik & Halkçılık',
        expression: 'Seçme + Eşitlik',
        description: 'Kadınlara seçme-seçilme hakkı (1930-1934) hem Cumhuriyetçilik hem Halkçılık ilkesiyle ilgilidir.',
      },
      {
        title: 'Tevhid-i Tedrisat (1924)',
        expression: 'Eğitimde Birlik',
        description: 'Tüm okullar Millî Eğitim Bakanlığına bağlanarak eğitimde ikilik ortadan kaldırılmıştır.',
      },
      {
        title: 'Medeni Kanun (1926)',
        expression: 'Toplumsal Eşitlik',
        description: 'Evlilik, miras ve tanıklıkta kadın-erkek eşitliği sağlanmış; hukuk birliği kurulmuştur.',
      },
      {
        title: 'Kabotaj Kanunu (1926)',
        expression: 'Millî Denizcilik',
        description: 'Türk kara sularında yolcu ve yük taşıma hakkı yalnızca Türk vatandaşlarına verilmiştir.',
      },
    ],
    workedExample: {
      question:
        'Aşar vergisinin kaldırılması ve Soyadı Kanunu ile "ağa, hacı, hoca, molla" gibi ayrıcalık bildiren unvanların yasaklanması öncelikle hangi Atatürk ilkesiyle ilgilidir?',
      steps: [
        'Çiftçinin üzerindeki ağır vergi yükünü kaldırıp sosyal adaleti sağlamak ve toplumda ayrıcalıklı unvanları silmek amaçlanmıştır.',
        'Tüm vatandaşların kanun önünde eşit olmasını savunan ilke Halkçılıktır.',
      ],
      answer: 'Halkçılık',
    },
    diagramType: 'inkilap-timeline',
    diagramCaption: 'Atatürk İlkeleri ve Cumhuriyet dönemi çağdaşlaşma adımları',
    questions: [
      {
        id: 'inkilap-4-q1',
        question:
          'Türk Medeni Kanunu ile kadınlara aşağıdaki haklardan hangisi doğrudan verilmemiştir?',
        options: [
          'Mirasta eşit pay alma hakkı',
          'İstediği mesleğe girebilme hakkı',
          'Milletvekili seçme ve seçilme hakkı',
          'Resmî nikâh ve boşanma hakkı',
        ],
        correctIndex: 2,
        explanation:
          'Medeni Kanun sosyal ve ekonomik haklar tanımıştır; siyasi haklar (belediye, muhtarlık ve milletvekili seçme-seçilme) 1930-1934 yıllarında ayrıca verilmiştir.',
      },
      {
        id: 'inkilap-4-q2',
        question:
          'Türkiye kara sularında limanlar arasında yük ve yolcu taşıma hakkının sadece Türk gemilerine verilmesini sağlayan Kabotaj Kanunu hangi ilkeyle doğrudan ilişkilidir?',
        options: ['Laiklik', 'Milliyetçilik', 'Devletçilik', 'Cumhuriyetçilik'],
        correctIndex: 1,
        explanation:
          'Ekonomik bağımsızlığı ve denizlerde millî egemenliği sağlamaya yönelik Kabotaj Kanunu doğrudan Milliyetçilik ilkesinin bir gereğidir.',
      },
      {
        id: 'inkilap-4-q3',
        question:
          'Lozan Barış Antlaşması ile Osmanlı’dan kalma hangi ekonomik engel kesin olarak kaldırılmıştır?',
        options: ['Aşar vergisi', 'Kapitülasyonlar', 'Kabotaj hakkı', 'Tekâlif-i Millîye'],
        correctIndex: 1,
        explanation:
          'Yabancı devletlere tanınan ekonomik ve adli ayrıcalıklar olan kapitülasyonlar Lozan’da tamamen kaldırılmıştır.',
      },
      {
        id: 'inkilap-4-q4',
        question:
          'Özel sektörün sermaye yetersizliği nedeniyle büyük sanayi yatırımlarının devlet eliyle yapılmasını öngören ilke hangisidir?',
        options: ['Halkçılık', 'Devletçilik', 'Laiklik', 'Cumhuriyetçilik'],
        correctIndex: 1,
        explanation:
          'Ekonomide devletin planlı yatırım ve kalkınma sorumluluğunu üstlenmesi Devletçilik ilkesidir.',
      },
    ],
  },
  {
    id: 'inkilap-5',
    subjectId: 'inkilap',
    unitNumber: 5,
    unitTitle: '5. Ünite: Demokratikleşme Çabaları',
    topicTitle: 'Çok Partili Hayata Geçiş Denemeleri ve Tehditler',
    summary:
      'Cumhuriyetin demokrasiyle taçlandırılması amacıyla çok partili hayata geçiş denemeleri yapıldı. Terakkiperver Cumhuriyet Fırkası ve Serbest Cumhuriyet Fırkası kurulsa da rejim karşıtı girişimler nedeniyle bu süreç ertelendi.',
    goldenKey:
      'Farklı siyasi partilerin kurulması, mecliste hükümetin denetlenmesini ve farklı toplumsal görüşlerin temsil edilmesini amaçlar.',
    keywords: ['chp', 'terakkiperver', 'serbest cumhuriyet fırkası', 'şeyh sait', 'menemen olayı', 'izmir suikastı'],
    concepts: [
      {
        title: 'Çok Partili Hayata Geçiş İhtiyacı',
        detail:
          'Demokrasinin tam anlamıyla işlemesi için iktidarı denetleyecek muhalefet partilerine ihtiyaç vardı. İlk siyasi parti Cumhuriyet Halk Fırkası (CHP) oldu.',
      },
      {
        title: 'Terakkiperver Cumhuriyet Fırkası ve Şeyh Sait İsyanı',
        detail:
          'Kazım Karabekir ve arkadaşları tarafından 1924’te kuruldu. Ancak 1925’te çıkan Şeyh Sait İsyanı nedeniyle Takrir-i Sükûn Kanunu çıkarıldı ve parti kapatıldı. Bu isyan Musul’un kaybedilmesine de yol açtı.',
      },
      {
        title: 'Serbest Cumhuriyet Fırkası ve Menemen Olayı',
        detail:
          '1930’da ekonomik bunalıma çözüm üretmek amacıyla Atatürk’ün isteğiyle Ali Fethi Okyar tarafından kuruldu. Rejim karşıtlarının partiye sızması üzerine kurucusu tarafından feshedildi; ardından Menemen (Kubilay) Olayı yaşandı.',
      },
    ],
    rules: [
      {
        title: 'Terakkiperver (1924)',
        expression: 'İlk Muhalefet',
        description: 'Ekonomide liberalizmi savunan ilk muhalefet partisidir; Şeyh Sait olayından sonra kapatılmıştır.',
      },
      {
        title: 'Serbest Cumhuriyet (1930)',
        expression: 'Denetim & Ekonomi',
        description: '1929 Dünya Ekonomik Krizi ortamında hükümeti denetlemek için kurulmuş, kendi kendini feshetmiştir.',
      },
      {
        title: 'İzmir Suikastı (1926)',
        expression: '"Benim naçiz vücudum..."',
        description: 'Atatürk’ün "Türkiye Cumhuriyeti ilelebet payidar kalacaktır" sözü bu suikast girişimi sonrası söylenmiştir.',
      },
      {
        title: 'Musul Sorunu Bağlantısı',
        expression: '1926 Ankara Antlaşması',
        description: 'Şeyh Sait İsyanı iç güvenliği sarstığı için Türkiye Musul üzerindeki askerî hamlesini yapamamıştır.',
      },
    ],
    workedExample: {
      question:
        'Atatürk’ün 1930 yılında yakın arkadaşı Ali Fethi Okyar’dan yeni bir parti kurmasını istemesinin temel nedeni nedir?',
      steps: [
        'Tek partili meclis yapısında hükümet politikalarının yeterince eleştirilip denetlenememesi bir eksiklik olarak görülüyordu.',
        'Özellikle 1929 ekonomik krizi karşısında alternatif ekonomik çözümlerin tartışılması amaçlandı.',
      ],
      answer: 'Demokrasiyi güçlendirmek ve hükümetin denetlenmesini sağlamak',
    },
    diagramType: 'inkilap-timeline',
    diagramCaption: '1923–1930 arası çok partili hayata geçiş denemeleri kronolojisi',
    questions: [
      {
        id: 'inkilap-5-q1',
        question:
          'Türkiye Cumhuriyeti tarihinde kurulan ilk muhalefet partisi aşağıdakilerden hangisidir?',
        options: [
          'Cumhuriyet Halk Fırkası',
          'Serbest Cumhuriyet Fırkası',
          'Terakkiperver Cumhuriyet Fırkası',
          'Demokrat Parti',
        ],
        correctIndex: 2,
        explanation:
          '1924 yılında Kazım Karabekir, Rauf Orbay ve arkadaşları tarafından kurulan Terakkiperver Cumhuriyet Fırkası ilk muhalefet partisidir.',
      },
      {
        id: 'inkilap-5-q2',
        question:
          'Şeyh Sait İsyanı’nın Türkiye’nin dış politikadaki hangi meselesinde aleyhine sonuçlanmasına yol açtığı söylenebilir?',
        options: ['Hatay sorunu', 'Musul sorunu', 'Batum meselesi', 'Kabotaj hakkı'],
        correctIndex: 1,
        explanation:
          'İsyanın bastırılmasıyla uğraşan Türkiye, 1926 Ankara Antlaşması’yla Musul’u İngiliz mandasındaki Irak’a bırakmak zorunda kalmıştır.',
      },
      {
        id: 'inkilap-5-q3',
        question:
          'Atatürk’ün "Benim naçiz vücudum elbet bir gün toprak olacaktır, fakat Türkiye Cumhuriyeti ilelebet payidar kalacaktır." sözünü söylemesine neden olan olay nedir?',
        options: ['Menemen Olayı', 'İzmir Suikastı Girişimi', '31 Mart Vakası', 'Şeyh Sait İsyanı'],
        correctIndex: 1,
        explanation:
          '1926 yılında Atatürk’e yönelik İzmir Suikastı girişiminin ortaya çıkarılması üzerine bu sözü söylemiştir.',
      },
      {
        id: 'inkilap-5-q4',
        question:
          'Çok partili hayata geçiş denemelerinin Atatürk döneminde başarısız olmasının ortak nedeni aşağıdakilerden hangisidir?',
        options: [
          'Halkın seçimlere katılmak istememesi',
          'Cumhuriyet ve laiklik karşıtı grupların bu partileri araç olarak kullanmaya çalışması',
          'Yabancı devletlerin parti kurmayı yasaklaması',
          'Seçim yaşının çok yüksek olması',
        ],
        correctIndex: 1,
        explanation:
          'Hem 1924 hem 1930 denemelerinde rejim ve inkılap karşıtlarının ortamdan yararlanmaya çalışması çok partili hayatın ertelenmesine neden olmuştur.',
      },
    ],
  },
  {
    id: 'inkilap-6',
    subjectId: 'inkilap',
    unitNumber: 6,
    unitTitle: '6. Ünite: Atatürk Dönemi Türk Dış Politikası',
    topicTitle: 'Yurtta Sulh Cihanda Sulh ve Başlıca Dış Politika Olayları',
    summary:
      'Atatürk dönemi Türk dış politikası "Yurtta sulh, cihanda sulh" ilkesi doğrultusunda tam bağımsızlığı, eşitliği, gerçekçiliği ve hukuka bağlılığı esas almıştır. Boğazlar, Hatay, Balkan Antantı ve Sadabat Paktı bu dönemin kilit adımlarıdır.',
    goldenKey:
      'Türkiye, Milletler Cemiyeti’ne katılarak, Balkan Antantı ve Sadabat Paktı’nı kurarak II. Dünya Savaşı öncesinde sınır güvenliğini ve bölgesel barışı güvence altına almıştır.',
    keywords: ['yurtta sulh', 'nüfus mübadelesi', 'montrö', 'balkan antantı', 'sadabat paktı', 'hatay'],
    concepts: [
      {
        title: 'Dış Politikanın Temel İlkeleri',
        detail:
          'Tam bağımsızlık, mütekabiliyet (karşılıklılık), akılcılık, barışçılık ve hukuka saygı Atatürk dönemi dış politikasının vazgeçilmez ilkeleridir.',
      },
      {
        title: 'Yabancı Okullar, Dış Borçlar ve Mübadele',
        detail:
          'Yabancı okulları iç mesele sayarak MEB denetimine aldı. Osmanlı borçları taksitlendirildi. Yunanistan ile Nüfus Mübadelesi sorunu "Etabli (yerleşik)" anlaşmasıyla çözüldü ve Türk-Yunan dostluğu başladı.',
      },
      {
        title: 'Montrö Boğazlar Sözleşmesi (1936)',
        detail:
          'Lozan’da kurulan Boğazlar Komisyonu kaldırıldı ve Boğazların tam egemenliği Türkiye’ye devredildi.',
      },
      {
        title: 'Balkan Antantı, Sadabat Paktı ve Hatay',
        detail:
          'Batı sınırını korumak için Balkan Antantı (1934), doğu sınırını korumak için Sadabat Paktı (1937) imzalandı. Hatay ise önce bağımsız cumhuriyet oldu, ardından 1939’da kendi meclis kararıyla anavatana katıldı.',
      },
    ],
    rules: [
      {
        title: 'Montrö (1936)',
        expression: 'Boğazlarda Tam Egemenlik',
        description: 'Boğazların yönetim ve savunma yetkisi tamamen Türk devletine geçmiştir.',
      },
      {
        title: 'Balkan Antantı (1934)',
        expression: 'Tayyar (TR-YU-RO-YG)',
        description: 'Türkiye, Yunanistan, Romanya ve Yugoslavya arasında batı sınırlarını korumak için kurulmuştur.',
      },
      {
        title: 'Sadabat Paktı (1937)',
        expression: 'Doğu Sınırı Güvencesi',
        description: 'Türkiye, İran, Irak ve Afganistan arasında bölgesel barış paktı olarak imzalanmıştır.',
      },
      {
        title: 'Hatay’ın Anavatana Katılışı',
        expression: '1939 Meclis Kararı',
        description: 'Atatürk’ün "Kırk asırlık Türk yurdu düşman elinde esir kalamaz" sözüyle savunduğu Hatay 1939’da Türkiye’ye katılmıştır.',
      },
    ],
    workedExample: {
      question:
        'Türkiye’nin 1934’te Balkan Antantı’na ve 1937’de Sadabat Paktı’na öncülük etmesinin temel ortak amacı nedir?',
      steps: [
        '1930’lu yıllarda Almanya ve İtalya’nın saldırgan politikaları yeni bir dünya savaşının habercisiydi.',
        'Türkiye hem batı hem doğu komşularıyla ittifak kurarak sınır güvenliğini ve barışı korumayı hedefledi.',
      ],
      answer: 'Yaklaşan II. Dünya Savaşı tehdidine karşı sınır güvenliğini ve bölgesel barışı sağlamak',
    },
    diagramType: 'inkilap-map',
    diagramCaption: 'Atatürk dönemi dış politika antlaşmaları ve bölgesel paktlar',
    questions: [
      {
        id: 'inkilap-6-q1',
        question:
          'Lozan’da uluslararası bir komisyona bırakılan Boğazların tam egemenliğinin Türkiye’ye geçmesini sağlayan antlaşma hangisidir?',
        options: [
          'Montrö Boğazlar Sözleşmesi',
          'Ankara Antlaşması',
          'Balkan Antantı',
          'Sadabat Paktı',
        ],
        correctIndex: 0,
        explanation:
          '1936 yılında imzalanan Montrö Boğazlar Sözleşmesi ile Boğazlar Komisyonu kaldırılmış ve tam egemenlik Türkiye’ye geçmiştir.',
      },
      {
        id: 'inkilap-6-q2',
        question:
          'Türkiye’nin batı sınırını güvence altına almak amacıyla Yunanistan, Yugoslavya ve Romanya ile imzaladığı ittifak hangisidir?',
        options: ['Sadabat Paktı', 'Balkan Antantı', 'Milletler Cemiyeti', 'Briand-Kellogg Paktı'],
        correctIndex: 1,
        explanation:
          '1934’te Atina’da imzalanan Balkan Antantı batı sınırlarının güvenliği için oluşturulmuştur.',
      },
      {
        id: 'inkilap-6-q3',
        question:
          'Türkiye’nin yabancı okullar konusunda Fransa ile yaptığı görüşmelerde "Bu konu bizim iç işimizdir, başka devletlerle müzakere etmeyiz" tutumu hangi ilkeyle ilgilidir?',
        options: ['Mütekabiliyet', 'Bağımsız devlet egemenliği', 'Sömürgecilik', 'İttifak arayışı'],
        correctIndex: 1,
        explanation:
          'Yabancı okulların statüsünü kendi iç hukukuna göre düzenlemesi egemen ve tam bağımsız devlet anlayışının bir gereğidir.',
      },
      {
        id: 'inkilap-6-q4',
        question:
          'Atatürk’ün "Benim şahsi meselemdir" diyerek büyük önem verdiği ve 1939’da kendi meclis kararıyla Türkiye’ye katılan il hangisidir?',
        options: ['Musul', 'Batum', 'Hatay', 'Kars'],
        correctIndex: 2,
        explanation:
          'Atatürk ömrünün son yıllarında Hatay sorununun çözümü için yoğun çaba göstermiş, Hatay 1939’da anavatana katılmıştır.',
      },
    ],
  },
  {
    id: 'inkilap-7',
    subjectId: 'inkilap',
    unitNumber: 7,
    unitTitle: '7. Ünite: Atatürk’ün Ölümü ve Sonrası',
    topicTitle: '10 Kasım, Eserleri ve II. Dünya Savaşı’nda Türkiye',
    summary:
      '10 Kasım 1938’de vefat eden Mustafa Kemal Atatürk, geride bağımsız bir cumhuriyet ve "Nutuk" gibi eşsiz eserler bıraktı. Ardından patlak veren II. Dünya Savaşı’nda Türkiye, İsmet İnönü liderliğinde denge politikası izleyerek savaşın yıkımından uzak kalmayı başardı.',
    goldenKey:
      'Türkiye II. Dünya Savaşı boyunca hem Mihver hem Müttefik devletlerle dengeli bir diplomasi yürütmüş, savaşın sonunda Birleşmiş Milletler kurucu üyesi olabilmek için sembolik olarak savaş ilan etmiştir.',
    keywords: ['10 kasım', 'anıtkabir', 'nutuk', 'ii. dünya savaşı', 'denge politikası', 'demokrat parti'],
    concepts: [
      {
        title: 'Atatürk’ün Eserleri ve Vefatı',
        detail:
          'Atatürk 1919–1927 yılları arasındaki Millî Mücadele ve inkılap sürecini "Nutuk" adlı eserinde bizzat kaleme almıştır. Ayrıca "Geometri" kitabıyla Türkçe matematik terimlerini kazandırmıştır. 10 Kasım 1938’de Dolmabahçe Sarayı’nda hayata gözlerini yummuş, 1953’te Anıtkabir’e defnedilmiştir.',
      },
      {
        title: 'II. Dünya Savaşı ve Türkiye’nin Tutumu',
        detail:
          '1939–1945 yılları arasında yaşanan II. Dünya Savaşı’nda Türkiye tarafsız ve dengeci bir politika izledi. Savaş ekonomisi nedeniyle Varlık Vergisi, ekmek karnesi ve karartma gibi önlemler alındı.',
      },
      {
        title: 'Savaş Sonrası Çok Partili Demokrasi',
        detail:
          '1945’te Birleşmiş Milletler’in kurulmasıyla birlikte Türkiye’de de demokratikleşme hızlandı; 1946’da Demokrat Parti kuruldu ve 1950 seçimlerinde iktidar barışçıl biçimde değişti.',
      },
    ],
    rules: [
      {
        title: 'Nutuk (1927)',
        expression: '1919–1927 Tarihi',
        description: 'Samsun’a çıkıştan Gençliğe Hitabe’ye kadar Kurtuluş Savaşı’nı belgeleyen temel kaynaktır.',
      },
      {
        title: 'Geometri Kitabı',
        expression: 'Türkçe Terimler',
        description: 'Üçgen, açı, alan, dikey, yatay gibi günümüzde kullandığımız Türkçe terimleri üretmiştir.',
      },
      {
        title: 'Denge Politikası',
        expression: '1939–1945',
        description: 'Türkiye, savaşa fiilen girmeyerek milyonlarca can kaybını ve yıkımı önlemiştir.',
      },
      {
        title: 'Çok Partili Hayata Geçiş',
        expression: '1946 & 1950',
        description: '1946’da çok partili seçimlere geçilmiş, 1950’de Demokrat Parti iktidara gelmiştir.',
      },
    ],
    workedExample: {
      question:
        'Türkiye’nin II. Dünya Savaşı’nın bitimine yakın, Şubat 1945’te Almanya ve Japonya’ya kâğıt üzerinde savaş ilan etmesinin temel amacı nedir?',
      steps: [
        'Savaş sonunda toplanacak San Francisco Konferansı’na ve kurulacak Birleşmiş Milletler teşkilatına yalnızca Mihver devletlere savaş ilan eden ülkeler davet ediliyordu.',
        'Türkiye uluslararası yeni düzende kurucu üye olarak yer almak istemiştir.',
      ],
      answer: 'Birleşmiş Milletler Teşkilatı’na kurucu üye olarak katılabilmek',
    },
    diagramType: 'inkilap-timeline',
    diagramCaption: '1938–1950 dönemi Türkiye ve dünya gelişmeleri kronolojisi',
    questions: [
      {
        id: 'inkilap-7-q1',
        question:
          'Mustafa Kemal Atatürk’ün 1919–1927 yılları arasındaki olayları bizzat kendi kaleminden anlattığı en önemli eseri aşağıdakilerden hangisidir?',
        options: ['Medeni Bilgiler', 'Nutuk', 'Geometri', 'Cumalı Ordugâhı'],
        correctIndex: 1,
        explanation:
          'Atatürk’ün 1927’de okuduğu Nutuk, Millî Mücadele’nin ve Cumhuriyet’in kuruluş yıllarının birinci elden kaynağıdır.',
      },
      {
        id: 'inkilap-7-q2',
        question:
          'Türkiye’nin II. Dünya Savaşı’na fiilen katılmamış olmasına rağmen ülke içinde ekmek karnesi uygulaması ve karartma tedbirleri alması neyi gösterir?',
        options: [
          'Savaşın ekonomik ve sosyal etkilerinin Türkiye’yi de doğrudan etkilediğini',
          'Türkiye’nin savaşı başlattığını',
          'Tarım üretiminin tamamen durduğunu',
          'Çok partili hayatın yasaklandığını',
        ],
        correctIndex: 0,
        explanation:
          'Seferberlik nedeniyle erkek nüfusun askere alınması üretimi düşürmüş ve Türkiye savaş ekonomisi tedbirleri uygulamak zorunda kalmıştır.',
      },
      {
        id: 'inkilap-7-q3',
        question:
          'Aşağıdaki matematik terimlerinden hangileri Atatürk’ün yazdığı Geometri kitabı ile Türkçeye kazandırılmıştır?',
        options: [
          'Zaviye ve müselles',
          'Üçgen, açı ve köşegen',
          'Darp ve taksim',
          'Küsürat ve mecmu',
        ],
        correctIndex: 1,
        explanation:
          'Atatürk, Arapça ve Farsça kökenli terimler yerine üçgen, açı, alan, köşegen ve paralelkenar gibi Türkçe terimleri üretmiştir.',
      },
      {
        id: 'inkilap-7-q4',
        question:
          'II. Dünya Savaşı sonrası kurulan ve Türkiye’nin de kurucu üyeleri arasında yer aldığı uluslararası barış örgütü hangisidir?',
        options: ['Milletler Cemiyeti', 'Birleşmiş Milletler', 'Balkan Antantı', 'Sadabat Paktı'],
        correctIndex: 1,
        explanation:
          'II. Dünya Savaşı sonunda Milletler Cemiyeti’nin yerini alan Birleşmiş Milletler (BM) kurulmuş, Türkiye de kurucu üye olmuştur.',
      },
    ],
  },
];
