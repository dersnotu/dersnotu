import { TopicEnrichment } from '../../types/curriculum';

export const FEN_ENRICHMENT: Record<string, TopicEnrichment> = {
  'fen-1': {
    introStory:
      'Kışın ortasında Avustralya’da insanların denize girerken Türkiye’de kar yağmasının sırrı Dünya’nın Güneş’e yaklaşması değil, 23°27′ eğik duruşudur. Bu ünitede mevsimlerin matematiğini, rüzgârların neden estiğini ve iklimle hava durumunun farkını gerçek deney mantığıyla çözeceksin.',
    conceptDetails: {
      0: {
        analogy:
          'El fenerini deftere dik tuttuğunda küçük ama çok parlak bir daire oluşur; eğik tuttuğunda ise ışık geniş bir alana yayılır ve birim alana düşen sıcaklık azalır.',
        examTip:
          'Dünya 3 Ocak’ta Güneş’e en yakın (günberi), 4 Temmuz’da en uzak (günöte) konumdadır. Yani mesafe mevsimi belirlemez!',
      },
      1: {
        analogy:
          'Kuzey ve Güney Yarım Küre tahterevallinin iki ucu gibidir: Biri en uzun gündüzü yaşarken diğeri aynı anda en uzun geceyi yaşar.',
        examTip:
          '21 Haziran’dan sonra Kuzey Yarım Küre’de yaz devam eder ama gündüzler kısalmaya başlar. LGS bu geçiş tarihlerini çok sorar.',
      },
      2: {
        analogy:
          'Sıcak kaloriferin üstündeki hava hafifleyip tavana yükselir; pencereden gelen soğuk hava ise aşağı çöküp boşluğu doldurur — işte odadaki bu esinti minik bir rüzgârdır.',
        examTip:
          'Rüzgâr her zaman Yüksek Basınç (soğuk, alçalıcı, açık gökyüzü) → Alçak Basınç (sıcak, yükselici, bulutlu) yönünde eser.',
      },
      3: {
        analogy:
          'Hava durumu bugün ne giyeceğine karar vermeni sağlar; iklim ise dolabında ağırlıklı olarak mont mu yoksa tişört mü bulundurman gerektiğini belirler.',
        examTip:
          'Verilerde "ortalama, en az 30–35 yıl, genel özellik, kurak/yağışlı" ifadeleri geçiyorsa İKLİM; "yarın, saatlik, tahmin, bekleniyor" geçiyorsa HAVA OLAYI seç.',
      },
    },
    extraConcepts: [
      {
        title: 'Gölge Boyu ve Işın Gelme Açısı İlişkisi',
        detail:
          'Öğle vakti güneş ışınları bir bölgeye ne kadar dik (90°’ye yakın) gelirse o cismin gölge boyu o kadar kısa olur ve birim yüzeye aktarılan ısı enerjisi artar. 21 Haziran’da Yengeç Dönencesi’nde, 21 Aralık’ta Oğlak Dönencesi’nde, ekinokslarda ise Ekvator’da öğle vakti gölge boyu sıfır ölçülür.',
        analogy:
          'Öğlen tam tepende duran sokak lambasının altında gölgen neredeyse yok olur; akşamüstü lamba uzaktayken gölgen uzar.',
        examTip:
          'Türkiye Yengeç Dönencesi’nin kuzeyinde yer aldığı için ülkemizde gölge boyu hiçbir tarihte tam sıfır olmaz; en kısa gölge 21 Haziran öğlen ölçülür.',
      },
      {
        title: 'Basınç Alanları ve Nem – Yağış Oluşumu',
        detail:
          'Alçak basınç alanlarında ısınan hava yükselir, yükselirken soğur ve su buharı yoğunlaşarak bulut ile yağış oluşturur. Yüksek basınç alanlarında ise soğuk hava alçalır, bu yüzden gökyüzü genellikle açık ve güneşlidir; bulutlanma azdır.',
        analogy:
          'Buzdolabından çıkardığın soğuk su şişesinin dışında havadaki nemin damlacıklara dönüşmesi, gökyüzünde bulut ve çiy oluşumuyla aynı yoğuşma mantığıdır.',
        examTip:
          'Soğuk bölgede hava tanecikleri birbirine yaklaşır, yoğunluk artar ve basınç YÜKSELİR; sıcak bölgede ise hava seyrelir ve basınç DÜŞER.',
      },
    ],
    workedExamples: [
      {
        title: 'Örnek 2 · Gündüz Süresi Değişimi',
        level: 'Orta',
        question:
          'Kuzey Yarım Küre’de yaşayan Zeynep, yılın iki farklı tarihinde öğle vakti diktiği çubuğun gölge boyunu ölçüyor: 1. ölçümde gölge en kısa, 2. ölçümde ise gündüz ile gece süresi tam eşit çıkıyor. Bu tarihler hangileridir?',
        steps: [
          'Kuzey Yarım Küre’de Güneş ışınlarının en dik geldiği ve gölge boyunun en kısa olduğu tarih 21 Haziran’dır.',
          'Gece ve gündüz süresinin dünyanın her yerinde 12 saat olarak eşitlendiği tarihler ekinoks günleridir (21 Mart veya 23 Eylül).',
          'Dolayısıyla 1. ölçüm 21 Haziran, 2. ölçüm ise 21 Mart veya 23 Eylül tarihinde yapılmıştır.',
        ],
        answer: '1. ölçüm: 21 Haziran · 2. ölçüm: 21 Mart veya 23 Eylül',
      },
      {
        title: 'Örnek 3 · Rüzgâr Tulumu ve Basınç Deneyi',
        level: 'LGS Yeni Nesil',
        question:
          'Özdeş iki şehir olan X ve Y arasında kurulan rüzgâr gülünün yön oku X’ten Y’ye doğru dönmektedir. Bu iki şehirdeki hava sıcaklığı ve hava hareketi nasıldır?',
        steps: [
          'Rüzgâr daima yüksek basınç alanından alçak basınç alanına doğru eser.',
          'Rüzgâr X’ten Y’ye estiğine göre X şehri Yüksek Basınç (YB), Y şehri Alçak Basınç (AB) alanıdır.',
          'YB alanı olan X daha soğuktur ve alçalıcı hava hareketi görülür; AB alanı olan Y daha sıcaktır, yükselici hava hareketi ve bulutlanma olasılığı fazladır.',
        ],
        answer: 'X soğuk (alçalıcı hava, YB), Y sıcak (yükselici hava, AB)',
      },
      {
        title: 'Örnek 4 · Eksen Eğikliği Olmasaydı Senaryosu',
        level: 'LGS Yeni Nesil',
        question:
          'Bir öğrenci "Dünya’nın eksen eğikliği 23°27′ yerine 0° olsaydı ne değişirdi?" sorusunu araştırıyor. Hangi sonuçlara ulaşır?',
        steps: [
          'Işınların yıl boyunca aynı enleme gelme açısı hiç değişmezdi; dolayısıyla mevsimler ortadan kalkardı.',
          'Güneş ışınları yalnızca Ekvator’a dik gelirdi ve yıl boyunca tüm dünyada 12 saat gündüz – 12 saat gece yaşanırdı.',
          'Ancak gece-gündüz oluşumu Dünya’nın kendi ekseni etrafında dönmesine bağlı olduğu için günler ve geceler oluşmaya devam ederdi.',
        ],
        answer: 'Mevsimler oluşmaz, gece-gündüz hep 12 saat olur; günlük dönüş sürerdi.',
      },
    ],
    comparisonTable: {
      title: 'İklim ve Hava Olayları Karşılaştırması',
      headers: ['Özellik', 'İklim', 'Hava Olayları'],
      rows: [
        ['İncelediği Alan', 'Geniş bölgeler (ülke, kıta)', 'Dar alanlar (ilçe, şehir)'],
        ['Zaman Dilimi', 'En az 30–35 yıllık ortalama', 'Saatlik, günlük, haftalık'],
        ['Kesinlik', 'Kesinliğe yakındır, kolay değişmez', 'Tahminidir, gün içinde değişebilir'],
        ['Bilim Dalı / Uzman', 'Klimatoloji / Klimatolog', 'Meteoroloji / Meteorolog'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Dünya Güneş’e yaklaştığında yaz, uzaklaştığında kış yaşanır.',
        correction: 'Mevsimleri oluşturan mesafe değil 23°27′ eksen eğikliğidir; Kuzey Yarım Küre Ocak ayında Güneş’e en yakınken kış yaşar.',
      },
      {
        mistake: 'Sıcak bölgede basınç yüksektir.',
        correction: 'Tam tersi! Sıcak bölgede hava ısınıp yükseldiği için zemine yaptığı basınç düşer (Alçak Basınç).',
      },
      {
        mistake: '21 Haziran’dan sonra Kuzey Yarım Küre’de gündüzler uzamaya devam eder.',
        correction: '21 Haziran en uzun gündüz zirvesidir; 22 Haziran’dan itibaren yaz sürse de gündüzler kısalmaya başlar.',
      },
    ],
    miniChecks: [
      {
        prompt: '23 Eylül tarihinde Güney Yarım Küre’de hangi mevsim başlar?',
        answer: 'İlkbahar',
        why: '23 Eylül’de Kuzey Yarım Küre sonbahara girerken Güney Yarım Küre tam zıttı olan ilkbahara girer.',
      },
      {
        prompt: 'Gökyüzüne yakın bölgede su buharı aniden donarsa hangi yağış oluşur?',
        answer: 'Dolu',
        why: 'Hava akımlarıyla yükselen su damlacıkları soğuk hava tabakasında donarak buz toplarına (dolu) dönüşür.',
      },
      {
        prompt: 'Rüzgâr hızı iki şehir arasındaki sıcaklık ve basınç farkı büyüdükçe nasıl değişir?',
        answer: 'Artar',
        why: 'Basınç farkı ne kadar büyükse hava o kadar hızlı yer değiştirir ve rüzgâr şiddetlenir.',
      },
    ],
    studyChecklist: [
      '21 Haziran, 21 Aralık, 21 Mart ve 23 Eylül tarihlerinde iki yarım kürede yaşanan mevsimleri söyleyebiliyorum.',
      'Yüksek basınç ve alçak basınç alanlarının sıcaklık, hava hareketi ve bulutluluk özelliklerini ayırt edebiliyorum.',
      'Günlük metinlerde iklim ile hava olayları cümlelerini karıştırmadan seçebiliyorum.',
    ],
  },
  'fen-2': {
    introStory:
      'Saç renginden göz şekline kadar tüm bilgilerin mikroskobik bir sarmal şifrede yazılı olması inanılmaz değil mi? Bu ünitede DNA şifresini çözecek, bezelye çaprazlamalarını bulmaca gibi hesaplayacak ve mutasyon-modifikasyon farkını şıp diye ayıracaksın.',
    conceptDetails: {
      0: {
        analogy:
          'DNA bir kitaplık gibidir: Kütüphane = Kromozom, Ansiklopedi = DNA, Bölüm = Gen, Harfler = Nükleotid.',
        examTip:
          'Her DNA molekülünde toplam Nükleotid = Fosfat = Deoksiriboz Şekeri = (A + T + G + C).',
      },
      1: {
        analogy:
          'Anne ve babadan gelen aleller birer kart gibidir; büyük harfli (baskın) kart masada varsa daima onun sözü geçer, küçük harfli (çekinik) ise ancak iki küçük kart yan yana gelince görünür.',
        examTip:
          'Mendel çaprazlamalarında her doğum bağımsızdır: İlk 3 çocuk kız olsa bile 4. çocuğun erkek olma ihtimali yine %50’dir.',
      },
      2: {
        analogy:
          'Mutasyon kitabın harflerinin silinip değişmesi gibidir; modifikasyon ise kitabın ışıklı ya da loş odada farklı görünmesi gibidir — harfler aynı kalır.',
        examTip:
          'Adaptasyon aynı türün tüm bireylerinde görülür ve kalıtsaldır; modifikasyon ise çevre şartı ortadan kalkınca eski haline dönebilir.',
      },
      3: {
        analogy:
          'Bakteriye insan insülin genini eklemek, bir makineye yeni bir yazılım yükleyip düzenli olarak ilaç üretmesini sağlamak gibidir.',
        examTip:
          'Klonlama işleminde oluşan yavru, çekirdeği alınan (DNA’yı veren) canlının genetik kopyasıdır; yumurta veya taşıyıcı annenin genetiğini almaz.',
      },
    },
    extraConcepts: [
      {
        title: 'DNA Eşlenmesi Adımları (Hücre Bölünmesi Öncesi)',
        detail:
          '1) İki zincir arasındaki zayıf bağlar enzimler yardımıyla fermuar gibi açılır. 2) Sitoplazmada serbest halde bulunan nükleotidler çekirdeğe girer. 3) A’nın karşısına T, G’nin karşısına C gelecek şekilde dizilir. Sonuçta başlangıçtaki DNA ile nükleotid dizilimi birebir aynı iki yeni DNA molekülü oluşur.',
        analogy:
          'Bir fermuarın iki dişini açıp her bir yarımın karşısına yeni eş parçalar takarak birbirinin tıpkısı iki fermuar elde etmeye benzer.',
        examTip:
          'Eşlenme sırasında sitoplazmadaki serbest fosfat, şeker ve organik baz sayısı azalırken; çekirdekteki sayı iki katına çıkar!',
      },
      {
        title: 'Akraba Evlilikleri ve Genetik Hastalık Riski',
        detail:
          'Aynı soydan gelen bireylerin genetik yapıları birbirine daha çok benzediği için, hastalık taşıyan çekinik (a) alellerin anne ve babada (Aa × Aa) aynı anda bulunma olasılığı yükselir. Bu durumda çocukta çekinik kalıtsal hastalık (aa) görülme ihtimali artar.',
        examTip:
          'Akraba evliliğinde çocuğun hasta doğması KESİN değildir; sadece hastalık genlerinin bir araya gelme OLASILIĞI artar.',
      },
    ],
    workedExamples: [
      {
        title: 'Örnek 2 · DNA Eşlenmesi ve Sitoplazma Değişimi',
        level: 'Orta',
        question:
          'Toplam 800 nükleotidlik bir DNA molekülünde 150 Adenin vardır. Bu DNA kendini bir kez hatasız eşlerse sitoplazmadan çekirdeğe kaç Guanin ve kaç Deoksiriboz şekeri geçer?',
        steps: [
          'Başlangıç DNA’sında A = 150 ise T = 150 olur (A + T = 300).',
          'Kalan nükleotid sayısı 800 − 300 = 500’dür. G = C olduğundan G = 250, C = 250 bulunur.',
          'DNA 1 kez eşlendiğinde kendisinin tıpkısı 1 yeni DNA kadar malzeme sitoplazmadan çekirdeğe çekilir.',
          'Yani 250 adet Guanin ve toplam nükleotid sayısı kadar (800 adet) Deoksiriboz şekeri kullanılır.',
        ],
        answer: '250 Guanin ve 800 Deoksiriboz şekeri',
      },
      {
        title: 'Örnek 3 · Bezelyede Çekinik Karakter Çaprazlaması',
        level: 'Orta',
        question:
          'Fenotipi mor çiçekli (baskın) olan iki bezelye çaprazlandığında oluşan yavruların içinde beyaz çiçekli (çekinik) bezelye olduğu görülüyor. Ata bezelyelerin genotipleri nedir?',
        steps: [
          'Beyaz çiçek çekinik (mm) olduğuna göre yavru bir "m" genini anneden, bir "m" genini babadan almalıdır.',
          'İki ata da mor çiçekli göründüğüne göre her ikisinde de en az bir baskın "M" geni bulunmalıdır.',
          'Sonuç olarak iki ata da melez (Mm × Mm) genotiptedir.',
        ],
        answer: 'Her iki ata bezelye de melezdir (Mm × Mm)',
      },
      {
        title: 'Örnek 4 · Mutasyon, Modifikasyon, Adaptasyon Ayırımı',
        level: 'LGS Yeni Nesil',
        question:
          '1) Spor yapan kişinin kaslarının gelişmesi, 2) Çöl tilkisinin ısı kaybı için uzun kulaklı olması, 3) Radyasyon sonucu tohumda çekirdeksiz meyve oluşması. Bu örnekleri sınıflandır.',
        steps: [
          'Kas gelişimi antrenman bırakıldığında gerileyebilen, gen işleyişi değişimidir → Modifikasyon.',
          'Çöl tilkisinin kulak yapısı yaşama şansını artıran ve yavrulara aktarılan özelliktir → Adaptasyon.',
          'Radyasyonla DNA yapısının bozulması sonucu oluşan değişim → Mutasyon.',
        ],
        answer: '1: Modifikasyon · 2: Adaptasyon · 3: Mutasyon',
      },
    ],
    comparisonTable: {
      title: 'Mutasyon, Modifikasyon ve Adaptasyon Farkları',
      headers: ['Özellik', 'Mutasyon', 'Modifikasyon', 'Adaptasyon'],
      rows: [
        ['Neyi Değiştirir?', 'Genin yapısını (DNA dizilimi)', 'Genin işleyişini', 'Kalıtsal uyum özelliklerini'],
        ['Kalıtsal mıdır?', 'Üreme hücresindeyse evet', 'Hayır, kalıtsal değildir', 'Evet, daima kalıtsaldır'],
        ['Geri Döner mi?', 'Genellikle kalıcıdır', 'Etken kalkınca dönebilir', 'Nesiller boyu korunur'],
        ['Örnek', 'Van kedisi, albinoluk', 'Bronzlaşma, çuha çiçeği', 'Kaktüs dikeni, bukalemun'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Tüm mutasyonlar zararlıdır ve kalıtsaldır.',
        correction: 'Vücut hücresinde oluşan mutasyon yavruya geçmez; ayrıca Van kedisinin göz rengi veya bitki verim artışı gibi yararlı mutasyonlar da vardır.',
      },
      {
        mistake: 'Aynı kromozom sayısına sahip canlılar aynı türdür.',
        correction: 'İnsan ve moli balığı ikisi de 46 kromozomludur ama farklı türlerdir! Canlıyı belirleyen kromozom sayısı değil gen dizilimidir.',
      },
    ],
    miniChecks: [
      {
        prompt: 'DNA zincirindeki Fosfat / Deoksiriboz oranı her canlıda kaçtır?',
        answer: '1 (Eşittir)',
        why: 'Her nükleotidde mutlaka 1 fosfat ve 1 şeker bulunduğu için sayıları her zaman eşittir.',
      },
      {
        prompt: 'Güneşlenince tenin bronzlaşması yavruya aktarılır mı?',
        answer: 'Hayır, aktarılmaz',
        why: 'Bronzlaşma çevre (güneş) kaynaklı bir modifikasyondur ve DNA yapısını değiştirmez.',
      },
      {
        prompt: 'Klonlanan koyunun genetik yapısı hangi koyunun aynısıdır?',
        answer: 'Çekirdeği alınan koyunun',
        why: 'DNA çekirdek içinde yer aldığı için genetik özellikler çekirdeği alınan canlıdan gelir.',
      },
    ],
    studyChecklist: [
      'Nükleotid hesaplamalarında A=T ve G=C eşitliğini hatasız uygulayabiliyorum.',
      'Çaprazlamalarda fenotip ve genotip yüzdelerini çıkarabiliyorum.',
      'Verilen bir olayın mutasyon, modifikasyon veya adaptasyon olduğunu ayırt edebiliyorum.',
    ],
  },
  'fen-3': {
    introStory:
      'Karda batmadan yürüyen kar ayakkabısından dev iş makinelerini kaldıran hidrolik liftlere kadar hepsinin sırrı aynı: Basınç! Bu ünitede katı, sıvı ve gaz basıncını günlük hayat örnekleriyle zihnine kazıyacaksın.',
    conceptDetails: {
      0: {
        analogy:
          'Karlı zeminde topuklu ayakkabıyla yürürsen yüzey küçük olduğu için hemen batarsın; geniş kar ayakkabısı ise ağırlığı dağıtarak basıncı azaltır.',
        examTip:
          'Katı cisimler üzerine uygulanan KUVVETİ aynı yönde ve büyüklükte iletir; ancak basıncı yüzey alanına göre değiştiği için basıncı aynen iletmez!',
      },
      1: {
        analogy:
          'Su dolu şişenin farklı yüksekliklerinden 3 delik açarsan, en alttaki delik üstündeki su yüksekliği en fazla olduğu için suyu en uzağa fışkırtır.',
        examTip:
          'Sıvı basıncı kabın şekline, ağzının genişliğine veya toplam sıvı miktarına bağlı DEĞİLDİR; yalnızca derinlik (h) ve yoğunluğa (d) bağlıdır.',
      },
      2: {
        analogy:
          'İçi boş plastik şişenin havasını emdiğinde şişenin içeri doğru büzülmesinin nedeni, dışarıdaki açık hava basıncının şişeyi ezmesidir.',
        examTip:
          'Torricelli deneyinde cam borunun kalınlığı, eğik tutulması veya şekli cıva yüksekliğini (76 cm) değiştirmez; sadece yükseklik ve sıvı cinsi etkiler.',
      },
      3: {
        analogy:
          'Diş macunu tüpünün arka ucunu sıktığında macunun ön ağızdan eşit şekilde çıkması, sıvı/akışkanların basıncı her yöne iletmesinin canlı kanıtıdır.',
        examTip:
          'Hidrolik sistemlerde küçük pistona az kuvvet uygulayıp büyük pistondan dev yükler kaldırmak kuvvetten kazanç sağlar.',
      },
    },
    extraConcepts: [
      {
        title: 'Düzgün Katıların Bölünmesi Kuralı (LGS Klasiği)',
        detail:
          'Küp, dikdörtgenler prizması veya silindir gibi tabanı ile tavanı eşit düzgün katılar dikey olarak bölündüğünde ağırlık (G) hangi oranda azalırsa temas alanı (S) da aynı oranda azalır; bu yüzden zemine etki eden katı basıncı değişmez. Ancak yatay kesilirse yüzey alanı sabit kalıp ağırlık azaldığı için basınç azalır.',
        analogy:
          'Eşit dilimlenmiş bir dikdörtgen pastayı dik kesip yarısını alırsan, taban alanı da ağırlıkla birlikte yarıya düştüğü için tabağa yaptığı basınç aynı kalır.',
        examTip:
          'Pasta gibi dilimlerken kesik "dikey" mi "yatay" mı yoksa "eğik" mi diye mutlaka kontrol et!',
      },
      {
        title: 'Yükseklik Artıkça Açık Hava Basıncının Azalması',
        detail:
          'Deniz seviyesinden dağların tepesine çıkıldıkça üzerimizdeki atmosfer tabakasının kalınlığı ve hava yoğunluğu azalır. Bu yüzden açık hava basıncı düşer. Deniz seviyesinde 76 cm ölçülen cıva yüksekliği dağ zirvesinde 70 cm gibi daha küçük bir değere iner.',
        examTip:
          'Kapalı kaplardaki gaz basıncı manometre ile, açık hava basıncı ise barometre ile ölçülür.',
      },
    ],
    workedExamples: [
      {
        title: 'Örnek 2 · Sıvı Basıncı ve Kap Şekli',
        level: 'Orta',
        question:
          'Taban alanları farklı, biri genişleyen diğeri daralan iki kaba aynı yükseklikte (h) su konuluyor. Kapların tabanındaki sıvı basınçları nasıl karşılaştırılır?',
        steps: [
          'Sıvı basıncı formülü P = h · d · g şeklindedir.',
          'İki kapta da aynı sıvı (su, aynı yoğunluk d) ve aynı derinlik (h) bulunduğuna göre sıvı basınçları birbirine eşittir.',
          'Kabın ağzının geniş veya dar olması sıvı basıncını etkilemez (yalnızca kap tabanının zemine yaptığı katı basıncını etkiler).',
        ],
        answer: 'İki kabın tabanındaki sıvı basınçları eşittir (P₁ = P₂).',
      },
      {
        title: 'Örnek 3 · Pascal Hidrolik Kaldıraç Hesabı',
        level: 'LGS Yeni Nesil',
        question:
          'Bir hidrolik kriko sisteminde küçük pistonun yüzey alanı S = 2 cm², büyük pistonun yüzey alanı 5S = 10 cm² dir. Büyük pistondaki 400 N ağırlığındaki yükü dengelemek için küçük pistona kaç N kuvvet uygulanmalıdır?',
        steps: [
          'Pascal prensibine göre iki pistondaki basınçlar eşittir: F₁ / S₁ = F₂ / S₂.',
          'Değerleri yerine yazalım: F₁ / 2 = 400 / 10.',
          '400 / 10 = 40 olduğundan F₁ / 2 = 40 ⇒ F₁ = 80 N bulunur.',
        ],
        answer: '80 N kuvvet yeterlidir (5 kat kuvvet kazancı).',
      },
      {
        title: 'Örnek 4 · Torricelli Deneyinde Sıvı Yoğunluğu',
        level: 'LGS Yeni Nesil',
        question:
          'Deniz seviyesinde 0°C’de cıva (d = 13,6 g/cm³) yerine yoğunluğu daha küçük olan su (d = 1 g/cm³) kullanılsaydı cam borudaki sıvı yüksekliği nasıl değişirdi?',
        steps: [
          'Açık hava basıncı sabitken P₀ = h · d · g çarpımı sabit kalmalıdır.',
          'Yoğunluk (d) azaldığı için aynı basıncı dengelemek üzere sıvı yüksekliği (h) çok artar.',
          'Cıvada 76 cm olan yükseklik suda yaklaşık 10,3 metreye çıkar.',
        ],
        answer: 'Sıvı yüksekliği artar (~10,3 metre gerekir).',
      },
    ],
    comparisonTable: {
      title: 'Katı, Sıvı ve Gaz Basıncı Özeti',
      headers: ['Basınç Türü', 'Bağlı Olduğu Değişkenler', 'İletim Özelliği'],
      rows: [
        ['Katı Basıncı', 'Ağırlık (doğru), Yüzey alanı (ters)', 'Kuvveti aynı yönde iletir, basıncı değiştirir'],
        ['Sıvı Basıncı', 'Derinlik (h) ve Yoğunluk (d)', 'Basıncı her yöne ve dik olarak aynen iletir'],
        ['Gaz / Açık Hava', 'Yükseklik (ters), Sıcaklık & Molekül sayısı', 'Kapalı kapta tüm çeperlere eşit basınç yapar'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Kabın içindeki su miktarı arttıkça sıvı basıncı kesin artar.',
        correction: 'Çok geniş bir kaba az yükseklikte su koyarsan, dar ama derin bir kaptan daha az sıvı basıncı oluşur; belirleyici olan derinliktir (h).',
      },
      {
        mistake: 'Boruyu eğik tutarsam Torricelli cıva yüksekliği artar.',
        correction: 'Cıvanın boru içindeki eğik uzunluğu artar ama DİK YÜKSEKLİK (h) değişmez, yine 76 cm kalır!',
      },
    ],
    miniChecks: [
      {
        prompt: 'Aynı yükseklikteki zeytinyağı mı yoksa su mu kap tabanına daha fazla basınç uygular?',
        answer: 'Su',
        why: 'Suyun yoğunluğu zeytinyağından büyük olduğu için aynı derinlikte daha yüksek sıvı basıncı oluşturur.',
      },
      {
        prompt: 'Deniz seviyesinden Erciyes Dağı’nın zirvesine çıkınca barometredeki cıva seviyesi ne olur?',
        answer: 'Azalır (76 cm’nin altına düşer)',
        why: 'Yükseldikçe açık hava basıncı düştüğü için cıvayı yukarı iten kuvvet azalır.',
      },
      {
        prompt: 'Bir tuğlayı geniş yüzeyi yerine dar yüzeyi üzerine dik koyarsan zemine uyguladığı basınç kuvveti değişir mi?',
        answer: 'Değişmez (Ağırlık aynı kalır)',
        why: 'Basınç artar ama "basınç kuvveti" cismin ağırlığına eşit olduğu için sabit kalır.',
      },
    ],
    studyChecklist: [
      'Katı basıncında ağırlık ve yüzey alanı değişimlerinin etkisini hesaplayabiliyorum.',
      'Sıvı basıncının kap şeklinden bağımsız olarak derinlik ve yoğunluğa bağlı olduğunu biliyorum.',
      'Pascal prensibi ve açık hava basıncı (Torricelli) deney yorumlarını yapabiliyorum.',
    ],
  },
  'fen-4': {
    introStory:
      'Mutfaktaki limondan temizlikteki sabuna, periyodik tablonun düzenli sıralamasından hamurun pişmesine kadar her şey kimyanın kurallarıyla çalışır. Bu ünitede elementleri tanıyacak, kimyasal tepkimeleri denklem gibi okuyacak ve ısı hesaplarını kavrayacaksın.',
    conceptDetails: {
      0: {
        analogy:
          'Periyodik tablo büyük bir kütüphane rafı gibidir: Katlar (yatay satır = Periyot) elektron katmanı sayısını, dikey sütunlar (Grup) benzer huylu element ailelerini gösterir.',
        examTip:
          'Helyum (He) atom numarası 2 olup son katmanında 2 elektron taşımasına rağmen 2A değil, kararlı soygaz olduğu için 8A grubundadır!',
      },
      1: {
        analogy:
          'Kâğıdı kesmek sadece şeklini değiştirir (fiziksel); kâğıdı yakmak ise yeni bir maddeye (kül ve gaz) dönüştürür (kimyasal).',
        examTip:
          'Çözünme (tuzun suda erimesi) ve hal değişimleri (buzun erimesi, buharlaşma) DAİMA fiziksel değişimdir!',
      },
      2: {
        analogy:
          'Lego parçalarını söküp farklı bir ev yapmak gibi: Toplam lego (atom sayısı ve kütlesi) değişmez ama yeni bir yapı (yeni madde) ortaya çıkar.',
        examTip:
          'Kimyasal tepkimelerde toplam kütle, atom sayısı ve atom cinsi korunur; ancak molekül sayısı ve fiziksel hal değişebilir.',
      },
      3: {
        analogy:
          'Deniz kenarında gündüz kum çabuk ısınıp çabuk soğurken denizin ılık kalmasının sebebi suyun öz ısısının (c) yüksek olmasıdır.',
        examTip:
          'Öz ısısı küçük olan madde aynı ısıyla sıcaklığını çok daha hızlı artırır ve çabuk soğur.',
      },
    },
    extraConcepts: [
      {
        title: 'Asitler, Bazlar ve Günlük Hayat Belirteçleri',
        detail:
          'Sulu çözeltilerine H⁺ iyonu veren ve pH değeri 0–7 arası olan maddeler ASİT (ekşi tat, mavi turnusolu kırmızıya çevirir, mermer ve metalleri aşındırır). OH⁻ iyonu veren ve pH değeri 7–14 arası olanlar ise BAZdır (acı tat, ele kayganlık hissi, kırmızı turnusolu maviye çevirir, cam ve porseleni matlaştırır).',
        analogy:
          'Turnusol kâğıdı bir güvenlik dedektörü gibidir: Asit görünce kırmızı alarm (A-s-i-t → Kırmızı), Baz görünce mavi renk verir (B-a-z → Mavi).',
        examTip:
          'Asit + Baz → Tuz + Su tepkimesi Nötralleşme Tepkimesidir. Asit yağmurları (SO₂, NO₂, CO₂ gazlarından oluşur) tarihi eserleri ve toprağı tahrip eder.',
      },
      {
        title: 'Isınma – Soğuma Grafikleri ve Hal Değişimi',
        detail:
          'Saf bir madde ısıtılırken sıcaklığın arttığı aralıklarda madde tek haldedir (Q = m·c·ΔT); sıcaklığın sabit kaldığı yatay çizgilerde ise HAL DEĞİŞİMİ gerçekleşir (erime veya kaynama). Yatay çizgi sayısı saf katının önce eridiğini (1. düz çizgi), sonra kaynadığını (2. düz çizgi) gösterir.',
        examTip:
          'Hal değişimi sırasında verilen ısı sıcaklığı artırmaya değil, tanecikler arası bağları zayıflatmaya harcanır.',
      },
    ],
    workedExamples: [
      {
        title: 'Örnek 2 · Kütlenin Korunumu Hesabı',
        level: 'Orta',
        question:
          'Kapalı bir kapta 16 g Metan gazı ile bir miktar Oksijen gazı tam verimle tepkimeye girerek 44 g Karbondioksit ve 36 g Su oluşturuyor. Tepkimeye kaç gram Oksijen girmiştir?',
        steps: [
          'Kütlenin Korunumu Kanunu gereği: Girenlerin Toplam Kütlesi = Ürünlerin Toplam Kütlesi.',
          'Ürünler toplamı: 44 g + 36 g = 80 g.',
          'Girenler: 16 g + m(O₂) = 80 g ⇒ m(O₂) = 80 − 16 = 64 gram bulunur.',
        ],
        answer: '64 gram Oksijen gazı tepkimeye girmiştir.',
      },
      {
        title: 'Örnek 3 · Öz Isı ve Sıcaklık Artışı',
        level: 'Orta',
        question:
          'İlk sıcaklıkları ve kütleleri eşit olan Su (c = 4,18 J/g°C) ve Sıvı Yağ (c = 1,9 J/g°C) özdeş ısıtıcılarla 5 dakika ısıtılıyor. Hangisinin son sıcaklığı daha yüksek olur?',
        steps: [
          'Özdeş ısıtıcılar aynı sürede eşit ısı (Q) verir; kütleler (m) de eşittir.',
          'Q = m · c · ΔT denklemine göre öz ısısı (c) küçük olan maddenin sıcaklık artışı (ΔT) daha büyük olur.',
          'Yağın öz ısısı sudan küçük olduğundan sıcaklığı suya göre çok daha fazla artar.',
        ],
        answer: 'Sıvı yağın son sıcaklığı daha yüksek olur.',
      },
      {
        title: 'Örnek 4 · Periyodik Tablo İstisnaları',
        level: 'LGS Yeni Nesil',
        question:
          '1) Hidrojen (1A), 2) Helyum (8A), 3) Bor (3A) elementlerinin sınıfı nedir?',
        steps: [
          'Hidrojen 1A grubunda bulunmasına rağmen bir alkali metal değildir, AMETALdir.',
          'Helyum 2 elektronlu olmasına rağmen kararlı yapıda bir SOYGAZdır (8A).',
          'Bor 3A grubunda bulunur ve metal ile ametal arası özellik gösteren bir YARI METALdir.',
        ],
        answer: 'Hidrojen: Ametal · Helyum: Soygaz · Bor: Yarı Metal',
      },
    ],
    comparisonTable: {
      title: 'Asitler ve Bazların Temel Özellikleri',
      headers: ['Özellik', 'Asitler (0 ≤ pH < 7)', 'Bazlar (7 < pH ≤ 14)'],
      rows: [
        ['Suda Verdiği İyon', 'H⁺ (Hidrojen iyonu)', 'OH⁻ (Hidroksit iyonu)'],
        ['Turnusol Rengi', 'Maviyi KIRMIZIYA çevirir', 'Kırmızıyı MAVİYE çevirir'],
        ['Fenolftalein', 'Renksiz kalır', 'Pembe – Mor renk verir'],
        ['Aşındırdığı Yüzey', 'Metal ve mermeri aşındırır', 'Cam ve porseleni matlaştırır'],
        ['Günlük Örnekler', 'Limon, sirke, tuz ruhu, mide asidi', 'Sabun, deterjan, kabartma tozu, amonyak'],
      ],
    },
    pitfalls: [
      {
        mistake: '1A grubundaki tüm elementler metaldir.',
        correction: 'En üstteki Hidrojen (H) 1A grubunda yer almasına rağmen bir AMETALdir!',
      },
      {
        mistake: 'Kimyasal tepkimede toplam kütle artar veya azalır.',
        correction: 'Kapalı kapta kütle daima korunur; ağzı açık kapta gaz çıkışı olursa tartım azalmış gibi görünür ama toplam madde kütlesi yine aynıdır.',
      },
    ],
    miniChecks: [
      {
        prompt: 'pH değeri 2 olan bir çözelti ile pH değeri 13 olan bir çözelti karıştırılırsa hangi tepkime gerçekleşir?',
        answer: 'Nötralleşme Tepkimesi',
        why: 'Bir asit (pH < 7) ile bir baz (pH > 7) tepkimeye girerek tuz ve su oluşturur.',
      },
      {
        prompt: 'Suyun donması fiziksel midir kimyasal mıdır?',
        answer: 'Fiziksel değişim',
        why: 'Su donduğunda yine H₂O molekülü olarak kalır, yeni madde oluşmaz.',
      },
      {
        prompt: 'Hal değişimi sırasında maddenin sıcaklığı nasıl değişir?',
        answer: 'Sabit kalır (değişmez)',
        why: 'Saf maddeler erirken ve kaynarken alınan ısı bağları kırmaya gider, sıcaklık artmaz.',
      },
    ],
    studyChecklist: [
      'Periyodik tabloda grup, periyot bulmayı ve H, He, B istisnalarını biliyorum.',
      'Asit-baz belirteçlerini ve günlük örnekleri karıştırmadan ayırt edebiliyorum.',
      'Isınma-soğuma grafiklerinde maddenin halini ve erime-kaynama noktalarını okuyabiliyorum.',
    ],
  },
  'fen-5': {
    introStory:
      'Tek başına kaldıramayacağın dev bir kayayı uzun bir kaldıraçla ya da eğik düzlemle kolayca hareket ettirebilirsin! Bu ünitede basit makinelerin işten değil kuvvetten kazanç sağladığını keşfedeceksin.',
    conceptDetails: {
      0: {
        analogy:
          'Tahterevallide ağır olan kardeşini kaldırmak için desteğe daha uzak uca oturursun; yani kuvvet kolunu uzattıkça daha az kuvvetle daha büyük yükü dengelersin.',
        examTip:
          'Hiçbir basit makine İŞTEN veya ENERJİDEN kazanç sağlamaz! Kuvvetten kaç kat kazanç varsa yoldan da aynı kat kayıp vardır.',
      },
      1: {
        analogy:
          'Bayrak direğinin tepesindeki makara ipi aşağı çekerek bayrağı yukarı çıkarmanı sağlar (Sabit Makara = yalnızca yön değiştirir); vinçlerdeki makara ise yükü yarı ağırlıkla kaldırır (Hareketli Makara).',
        examTip:
          'Sürtünmesiz ve makara ağırlıksız bir palangada yükü yukarı çeken ip sayısını sayarak F = P / (ip sayısı) formülünü kolayca uygula.',
      },
      2: {
        analogy:
          'Merdivenle çıkılan dik bir yokuş yerine zikzaklı ve uzun bir rampa yapmak yokuşu uzatır ama arabanın motorunu yormaz (Kuvvetten Kazanç!).',
        examTip:
          'Eğik düzlemde DAİMA kuvvetten kazanç, yoldan kayıp vardır (L > h olduğu sürece).',
      },
      3: {
        analogy:
          'Bisiklet pedalı ile arka tekerlekteki dişli ya da su kuyusu çıkrığı aynı mantıktadır: Büyük kolu çevirerek küçük silindirdeki ağır kovayı rahatça çekersin.',
        examTip:
          'Birbirine temas eden dişliler zıt yönde döner; eş merkezli (perçinli) dişliler ise aynı yönde ve eşit tur sayısında döner.',
      },
    },
    extraConcepts: [
      {
        title: 'Kaldıraç Tipleri ve Günlük Hayat Örnekleri',
        detail:
          '1) Desteğin ortada olduğu kaldıraçlar: Makas, kerpeten, eşit kollu terazi, tahterevalli (kuvvetten kazanç da kayıp da olabilir). 2) Yükün ortada olduğu kaldıraçlar: El arabası, ceviz kıracağı, gazoz açacağı (kuvvet kolu her zaman büyük olduğu için DAİMA kuvvetten kazanç sağlar). 3) Kuvvetin ortada olduğu kaldıraçlar: Maşa, cımbız, tenis raketi, kürek (DAİMA kuvvetten kayıp, yoldan/hızdan kazanç sağlar).',
        examTip:
          'LGS’de günlük aletlerin hangi kaldıraç tipine girdiği sıkça sorulur; tuttuğun yer Kuvvet, sıkıştırdığın cisim Yük, menteşe/eklem ise Destektir!',
      },
    ],
    workedExamples: [
      {
        title: 'Örnek 2 · Eğik Düzlemde Kuvvet Kazancı',
        level: 'Orta',
        question:
          'Boyu L = 6 m ve yüksekliği h = 2 m olan sürtünmesiz bir eğik düzlemde 120 N ağırlığındaki sandığı sabit hızla yukarı çıkarmak için kaç N kuvvet gerekir?',
        steps: [
          'Eğik düzlem denge formülü: F · L = P · h.',
          'Verilenleri yazalım: F · 6 = 120 · 2.',
          '6F = 240 ⇒ F = 40 N bulunur. Kuvvet kazancı 120 / 40 = 3 kattır.',
        ],
        answer: '40 N kuvvet uygulanmalıdır.',
      },
      {
        title: 'Örnek 3 · Makara Ağırlıklı Hareketli Makara',
        level: 'LGS Yeni Nesil',
        question:
          'Ağırlığı 10 N olan bir hareketli makaraya 70 N’luk bir yük asılıyor. Yükü dengelemek için ipi yukarı çeken kuvvet kaç N olmalıdır?',
        steps: [
          'Hareketli makarada hem yük hem de makaranın kendi ağırlığı iki ip tarafından taşınır.',
          'Toplam taşınacak ağırlık: 70 N + 10 N = 80 N.',
          'İki kola eşit bölünür: F = 80 / 2 = 40 N.',
        ],
        answer: '40 N',
      },
      {
        title: 'Örnek 4 · Dişli Çarkların Dönme Yönü ve Tur Sayısı',
        level: 'Orta',
        question:
          'Yarıçapı 3r olan X dişlisi saat yönünde 4 tur dönerse, ona dıştan temas eden r yarıçaplı Y dişlisi hangi yönde kaç tur döner?',
        steps: [
          'Birbirine dıştan temas eden dişliler ZIT yönde döner; X saat yönündeyse Y saat yönünün tersine döner.',
          'Tur sayısı × yarıçap eşitliği: n₁ · r₁ = n₂ · r₂.',
          '4 · 3r = n₂ · r ⇒ n₂ = 12 tur bulunur.',
        ],
        answer: 'Saat yönünün tersine 12 tur döner.',
      },
    ],
    comparisonTable: {
      title: 'Basit Makinelerde Kuvvet Kazancı Tablosu',
      headers: ['Basit Makine', 'Kuvvet Kazancı Durumu', 'Ana Özelliği / Formülü'],
      rows: [
        ['Sabit Makara', 'Kazanç yok (F = P)', 'Kuvvetin yönünü değiştirerek iş kolaylığı sağlar'],
        ['Hareketli Makara', '2 kat kazanç (F = P/2)', 'Yükü 1 m çıkarmak için ipi 2 m çekmek gerekir'],
        ['Eğik Düzlem', 'Daima kazanç var (F = P·h/L)', 'Rampa uzadıkça uygulanan kuvvet azalır'],
        ['Yük Ortada Kaldıraç', 'Daima kazanç var', 'El arabası, ceviz kıracağı, delgeç'],
        ['Kuvvet Ortada Kaldıraç', 'Kuvvetten kayıp (F > P)', 'Cımbız, maşa, hassas tutma kolaylığı sağlar'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Basit makineler işten veya enerjiden kazanç sağlar.',
        correction: 'Asla! Yapılan iş daima aynı kalır (veya sürtünme yüzünden biraz daha fazla iş harcanır). Sağlanan şey KUVVET kazancı veya iş kolaylığıdır.',
      },
      {
        mistake: 'Hareketli makarada ipi 1 m çekersem yük de 1 m yükselir.',
        correction: 'Kuvvetten 2 kat kazandığın için yoldan 2 kat kaybedersin; ipi 2 m çektiğinde yük 1 m yükselir.',
      },
    ],
    miniChecks: [
      {
        prompt: 'El arabası hangi kaldıraç türüne örnektir ve kuvvetten kazanç sağlar mı?',
        answer: 'Yük ortada kaldıraç · Evet, sağlar',
        why: 'Kuvvet kolu yük kolundan her zaman uzun olduğu için daima kuvvetten kazanç vardır.',
      },
      {
        prompt: 'Sabit makaranın yarıçapı büyütülürse kuvvet kazancı değişir mi?',
        answer: 'Değişmez',
        why: 'Sabit makarada F = P eşitliği yarıçaptan bağımsızdır.',
      },
      {
        prompt: 'Vida adımı küçültüldüğünde kuvvet kazancı nasıl değişir?',
        answer: 'Artar',
        why: 'Vida bir eğik düzlem sarımıdır; adım küçüldükçe vidayı döndürmek kolaylaşır (daha çok tur, daha az kuvvet).',
      },
    ],
    studyChecklist: [
      'Basit makinelerin işten değil kuvvetten/yoldan kazanç veya yön değiştirme sağladığını biliyorum.',
      'Kaldıraç, makara, palanga ve eğik düzlem denge hesaplarını yapabiliyorum.',
      'Dişli çark ve kasnaklarda dönme yönü ile tur sayısını bulabiliyorum.',
    ],
  },
  'fen-6': {
    introStory:
      'Güneş ışığının bir yaprakta nasıl şeker ve oksijene dönüştüğünü, sonra o enerjinin besin zinciriyle kartala kadar nasıl aktarıldığını hiç düşündün mü? Bu ünitede doğanın mükemmel enerji döngüsünü inceleyeceksin.',
    conceptDetails: {
      0: {
        analogy:
          'Besin piramidindeki enerji geçişi her kata çıkarken %90 vergi kesilen bir merdiven gibidir: Alt katta 1000 birim enerji varsa bir üst kata ancak 100 birim ulaşır.',
        examTip:
          'Biyolojik birikim (zehir/ağır metal) ise enerjinin TAM TERSİNE piramidin en tepesine doğru çıkarıldıkça ARTAR!',
      },
      1: {
        analogy:
          'Fotosentez, bitkinin güneş enerjisini kullanarak karbondioksit ve sudan mutfağında glikoz (besin) pişirmesidir; solunum ise o besini yakıp ATP enerjisi üretmektir.',
        examTip:
          'Mor ve kırmızı ışıkta fotosentez hızı en YÜKSEK, yeşil ışıkta ise yaprak yeşil ışığı yansıttığı için en DÜŞÜKTÜR!',
      },
      2: {
        analogy:
          'Solunum, yakıtı (glikozu) yakıp arabanın motorunu (hücre faaliyetlerini) çalıştıran motordur. Oksijen varsa çok enerji (30-32 ATP), oksijen yoksa az enerji (2 ATP) üretilir.',
        examTip:
          'Fotosentez sadece ışıklı ortamda yapılırken, SOLUNUM gece-gündüz 24 saat kesintisiz devam eder.',
      },
      3: {
        analogy:
          'Karbon ve azot döngüsü doğanın geri dönüşüm fabrikasıdır; ayrıştırıcı mantarlar ve bakteriler olmasaydı dünya ölü yaprak ve atıklarla dolardı.',
        examTip:
          'Ozon tabakası zararlı UV ışınlarını süzer; CFC gazları bu tabakayı inceltirken, sera gazları (CO₂, CH₄) küresel ısınmaya yol açar.',
      },
    },
    extraConcepts: [
      {
        title: 'Fotosentez Hızını Etkileyen Çevresel Faktörler',
        detail:
          'Karbondioksit miktarı, ışık şiddeti ve su miktarı arttıkça fotosentez hızı belirli bir doyma noktasına kadar artar, ardından diğer faktörler sınırladığı için sabit kalır. Sıcaklık ise grafiği çan eğrisi gibi etkiler: en ideal aralık 25°C–35°C civarıdır; aşırı yüksek sıcaklık enzim yapısını bozduğu için fotosentezi sıfırlar.',
        examTip:
          'Kapalı bir cam fanusta bitki ve mum veya bitki ve fare bulunan deney düzeneklerinde ışık olup olmadığına dikkat et; karanlıkta bitki sadece oksijen tüketir!',
      },
    ],
    workedExamples: [
      {
        title: 'Örnek 2 · Besin Ağı Yorumlama (LGS Klasiği)',
        level: 'Orta',
        question:
          'Ot → Çekirge → Kurbağa → Yılan → Kartal besin zincirinde kurbağaların sayısı bir hastalık nedeniyle hızla azalırsa diğer canlıların sayısı nasıl etkilenir?',
        steps: [
          'Kurbağa azaldığı için kurbağanın avladığı Çekirge sayısı artar.',
          'Artan çekirgeler daha fazla Ot tüketeceğinden Ot miktarı azalır.',
          'Kurbağa ile beslenen Yılan ve dolaylı olarak Kartal besin bulmakta zorlandığı için sayıları azalır.',
        ],
        answer: 'Çekirge artar; Ot, Yılan ve Kartal azalır.',
      },
      {
        title: 'Örnek 3 · Işık Rengi ve Fotosentez Deneyi',
        level: 'LGS Yeni Nesil',
        question:
          'Özdeş üç su bitkisi farklı renk ışıklar altına konuyor: 1. Mor ışık, 2. Yeşil ışık, 3. Kırmızı ışık. Çıkan oksijen gazı kabarcığı sayıları nasıl sıralanır?',
        steps: [
          'Klorofil molekülü mor ve kırmızı dalga boylu ışığı yüksek oranda soğurur.',
          'Yeşil yaprak yeşil ışığın büyük kısmını yansıttığı için soğurma çok azdır.',
          'Bu nedenle kabarcık (fotosentez hızı) sıralaması: Mor > Kırmızı > Yeşil olur.',
        ],
        answer: 'Mor > Kırmızı > Yeşil',
      },
    ],
    comparisonTable: {
      title: 'Fotosentez ve Oksijenli Solunum Karşılaştırması',
      headers: ['Özellik', 'Fotosentez', 'Oksijenli Solunum'],
      rows: [
        ['Gerçekleştiği Organel', 'Kloroplast (bitki, alg)', 'Mitokondri (tüm gelişmiş hücreler)'],
        ['Girenler', 'Karbondioksit + Su (+ Işık)', 'Besin (Glikoz) + Oksijen'],
        ['Ürünler', 'Besin (Glikoz) + Oksijen', 'Karbondioksit + Su + ATP Enerjisi'],
        ['Zamanı', 'Yalnızca ışık varlığında', 'Gece ve gündüz kesintisiz'],
        ['Kütle Etkisi', 'Canlı kütlesi artar', 'Depo besin harcandığı için azalabilir'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Bitkiler gündüz fotosentez, gece solunum yapar.',
        correction: 'Bitkiler gece-gündüz 24 saat solunum yapar; gündüz ışıklı ortamda buna ek olarak fotosentez de yaparlar.',
      },
      {
        mistake: 'Ekolojik piramitte en üstteki canlının enerjisi en fazladır.',
        correction: 'En fazla enerji üreticidedir (%10 kuralıyla azalır); en üstte artan şey sadece BİYOLOJİK BİRİKİM (zehir) miktarıdır.',
      },
    ],
    miniChecks: [
      {
        prompt: 'Yoğurt bakterilerinin oksijensiz ortamda yaptığı solunum sonucu ne oluşur?',
        answer: 'Laktik asit (ve 2 ATP)',
        why: 'Kaslarımızda aşırı yorulduğumuzda ve yoğurt yapımında laktik asit fermantasyonu görülür.',
      },
      {
        prompt: 'Ayrıştırıcılar besin piramidinin hangi basamağında bulunur?',
        answer: 'Her basamağında',
        why: 'Üreticiden son tüketiciye kadar tüm ölü organizmaları ayrıştırarak doğaya kazandırırlar.',
      },
    ],
    studyChecklist: [
      'Besin piramidinde yukarı çıktıkça enerji, biyokütle ve zehir birikiminin nasıl değiştiğini biliyorum.',
      'Fotosentez, oksijenli solunum ve fermantasyon denklemlerini karşılaştırabiliyorum.',
      'Madde döngüleri ve küresel çevre sorunlarına karşı sürdürülebilir çözümler önerebiliyorum.',
    ],
  },
  'fen-7': {
    introStory:
      'Kazağını çıkarırken çıkan çıtırtıdan yıldırımın oluşumuna, elektrik faturalarındaki kilovatsaatten elektrik santrallerine kadar tüm süreçlerin ortak dili elektrik yükleridir.',
    conceptDetails: {
      0: {
        analogy:
          'Sürtünme ile elektriklenme iki kişinin para alışverişi gibidir: Yalnızca hareket edebilen eksi yükler (elektronlar) birinden diğerine geçer; artı yükler (protonlar) yerinden kıpırdamaz.',
        examTip:
          'Ebonit (plastik) çubuk yün kumaşa sürtülünce (−) yüklenir; cam çubuk ipek kumaşa sürtülünce (+) yüklenir.',
      },
      1: {
        analogy:
          'Elektroskopun yaprakları kalabalık odadaki insanlar gibidir: Aynı yüklü insanlar birbirini itip açılır; nötrlendiklerinde birbirine yaklaşır.',
        examTip:
          'Bir elektroskopa kendi yükünün ZIT işaretli bir cisim yaklaştırılırsa yapraklar önce biraz kapanır; çok fazla yük varsa tamamen kapanıp tekrar açılabilir!',
      },
      2: {
        analogy:
          'Topraklama, fazla elektriği devasa bir denize (Dünya’ya) bağlayan güvenlik tahliye borusu gibidir; her zaman cismin fazla veya eksik elektronunu dengeleyip NÖTR yapar.',
        examTip:
          'Topraklanan (+) yüklü cisme topraktan elektron gelir; (−) yüklü cisimden ise toprağa elektron akar. Proton hiçbir zaman hareket etmez!',
      },
      3: {
        analogy:
          'Ütü elektrik enerjisini ısıya, vantilatör harekete, LED lamba ise ışık enerjisine dönüştürür; enerji yok olmaz, sadece şekil değiştirir.',
        examTip:
          'Sigorta, aşırı akımda devreyi kesen güvenlik elemanıdır; paralel değil DAİMA ana kola seri bağlanır.',
      },
    },
    extraConcepts: [
      {
        title: 'Elektriklenme Yöntemleri Özeti',
        detail:
          '1) Sürtünme ile elektriklenmede cisimler zıt ve eşit miktarda yüklenir. 2) Dokunma ile elektriklenmede toplam net yük cisimlerin kapasitesine (yarıçapına) göre paylaşılır ve son yük işaretleri aynı veya ikisi de nötr olur. 3) Etki (tesir) ile elektriklenmede dokunma olmadan yükler cismin iki ucunda kutuplaşır, etki kalkınca tekrar eski dağılıma döner.',
        examTip:
          'Nötr bir cisim hem (+) hem de (−) yüklü cisimler tarafından etki ile kutuplanıp ÇEKİLİR; iki cismin birbirini İTMESİ için ise ikisinin de kesinlikle AYNI cins yüklü olması şarttır!',
      },
    ],
    workedExamples: [
      {
        title: 'Örnek 2 · Dokunma ile Yük Paylaşımı',
        level: 'Orta',
        question:
          'Özdeş K ve L iletken kürelerinden K’nin yükü +8q, L’nin yükü −2q dur. Küreler birbirine dokundurulup ayrılırsa son yükleri ne olur?',
        steps: [
          'Özdeş küreler toplam net yükü yarı yarıya paylaşır.',
          'Toplam yük: (+8q) + (−2q) = +6q.',
          'İki özdeş küreye eşit paylaştırılır: +6q / 2 = +3q.',
        ],
        answer: 'Her iki küre de +3q yüklü olur.',
      },
      {
        title: 'Örnek 3 · İtme – Çekme İspatı (LGS Tuzak Sorusu)',
        level: 'LGS Yeni Nesil',
        question:
          'X cismi Y’yi çekiyor; Y cismi ise Z’yi itiyor. Z’nin (−) yüklü olduğu biliniyorsa X ve Y’nin yük durumları hakkında ne kesin söylenir?',
        steps: [
          'İtme kuvveti yalnızca AYNI cins yüklü cisimler arasında gerçekleşir.',
          'Y ve Z birbirini ittiğine göre ve Z (−) olduğuna göre Y kesinlikle (−) yüklüdür.',
          'X, (−) yüklü Y’yi çektiğine göre X ya (+) yüklüdür ya da NÖTR olabilir!',
        ],
        answer: 'Y kesinlikle (−) yüklüdür; X ise (+) yüklü veya nötr olabilir.',
      },
    ],
    comparisonTable: {
      title: 'Elektriklenme Çeşitlerinin Karşılaştırılması',
      headers: ['Yöntem', 'Temas Var mı?', 'Son Yük İşaretleri'],
      rows: [
        ['Sürtünme ile', 'Evet (yalıtkanlar)', 'Zıt işaretli ve eşit miktar (Cam +, İpek −)'],
        ['Dokunma ile', 'Evet (iletkenler)', 'Aynı cins yüklü veya ikisi de nötr'],
        ['Etki (Tesir) ile', 'Hayır (uzaktan)', 'Cisim içinde zıt kutuplaşma oluşur'],
      ],
    },
    pitfalls: [
      {
        mistake: 'Artı (+) yüklü cisim proton kazandığı için artı olmuştur.',
        correction: 'Protonlar çekirdekte sabittir, hareket etmez! Artı yüklü cisim ELEKTRON KAYBETTİĞİ için proton fazlası kalmış cisimdir.',
      },
      {
        mistake: 'İki cisim birbirini çekiyorsa kesin zıt yüklüdür.',
        correction: 'Yüklü bir cisim nötr bir cismi de etkiyle kutuplayıp çeker; çekme tek başına zıt yükü kanıtlamaz, İTME ise aynı yükü kesin kanıtlar.',
      },
    ],
    miniChecks: [
      {
        prompt: 'Plastik tarak yün kazağa sürtüldüğünde tarak nasıl yüklenir?',
        answer: 'Negatif (−)',
        why: 'Yünden plastiğe elektron geçtiği için tarak eksi yükle yüklenir.',
      },
      {
        prompt: 'Evdeki elektrikli aletleri verimli kullanmak için yüksek güçlü cihazları hangi saatlerde çalıştırmak tasarruf sağlar?',
        answer: 'Akıllı sayaçlarda düşük tarife olan gece saatlerinde (22:00–06:00)',
        why: 'Gece tarifesi elektrik şebekesi yükünü dengelemek amacıyla daha ekonomiktir.',
      },
    ],
    studyChecklist: [
      'Sürtünme, dokunma ve etki ile elektriklenmede elektron hareketini çizebiliyorum.',
      'Elektroskop yapraklarının yük durumuna göre nasıl hareket edeceğini yorumlayabiliyorum.',
      'Topraklama, enerji dönüşümleri ve elektrik tasarrufu ilkelerini açıklayabiliyorum.',
    ],
  },
};
