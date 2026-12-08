import { ParagraphCategoryGroup, ParagraphSubtopic } from '../types/paragraph';

export const PARAGRAPH_TARGET_TOTAL = 1000;

export const PARAGRAPH_GROUPS: ParagraphCategoryGroup[] = [
  {
    id: 'A',
    title: 'Grup A — Paragrafın Anlam Yönü',
    shortTitle: 'Anlam Yönü',
    targetCount: 370,
    description:
      'Ana düşünce, yardımcı düşünce, başlık, anahtar kavram, soru-cevap ve şiirde ana duygu soruları.',
  },
  {
    id: 'B',
    title: 'Grup B — Paragrafın Yapı Yönü',
    shortTitle: 'Yapı Yönü',
    targetCount: 240,
    description:
      'Giriş-gelişme-sonuç, akışı bozan cümle, ikiye bölme, cümle ekleme ve paragraf oluşturma.',
  },
  {
    id: 'C',
    title: 'Grup C — Anlatım Yönü & Kurgu',
    shortTitle: 'Anlatım & Kurgu',
    targetCount: 190,
    description:
      'Anlatım biçimleri, düşünceyi geliştirme yolları, anlatım ilkeleri, hikâye unsurları ve bakış açısı.',
  },
  {
    id: 'D',
    title: 'Grup D — Yeni Nesil LGS Okuma & Muhakeme',
    shortTitle: 'Yeni Nesil LGS',
    targetCount: 200,
    description:
      'Çoklu metin karşılaştırma, grafik/infografik okuma, sözel mantık bağlantılı okuma ve metin türleri.',
  },
];

export const PARAGRAPH_SUBTOPICS: ParagraphSubtopic[] = [
  // Grup A - 370 soru
  {
    id: 'ana-dusunce',
    groupId: 'A',
    title: 'Ana Düşünce & İleti',
    targetCount: 100,
    hint: 'Yazarın okura vermek istediği temel mesajı ve sonuç cümlesini yakala.',
  },
  {
    id: 'yardimci-dusunce',
    groupId: 'A',
    title: 'Yardımcı Düşünce / Değinilmemiştir',
    targetCount: 95,
    hint: 'Şıklardaki yargıları metindeki ifadelerle birebir eşleştirerek ele.',
  },
  {
    id: 'konu-baslik',
    groupId: 'A',
    title: 'Konu & Başlık Belirleme',
    targetCount: 55,
    hint: 'En çok tekrar eden kavramları birleştir; başlık metnin tamamını kapsamalı.',
  },
  {
    id: 'anahtar-kelime',
    groupId: 'A',
    title: 'Anahtar Kelime & Kavram Çıkarımı',
    targetCount: 40,
    hint: 'Metnin omurgasını taşıyan belirleyici kavramları ve bağlam anlamını çöz.',
  },
  {
    id: 'soru-cevap',
    groupId: 'A',
    title: 'Paragrafta Soru-Cevap',
    targetCount: 45,
    hint: 'Paragrafın ilk cümlelerinin hangi soruya doğrudan yanıt verdiğini kontrol et.',
  },
  {
    id: 'siir-ana-duygu',
    groupId: 'A',
    title: 'Şiirde Ana Duygu & İmge',
    targetCount: 35,
    hint: 'Dizelerdeki duygusal tonu, imgeleri ve şairin hissettirmek istediği duyguyu bul.',
  },

  // Grup B - 240 soru
  {
    id: 'giris-gelisme-sonuc',
    groupId: 'B',
    title: 'Giriş-Gelişme-Sonuç & Geçiş İfadeleri',
    targetCount: 45,
    hint: 'Giriş cümlesi bağlaçla başlamaz; sonuç cümlesi "kısacası, özetle" gibi özet içerir.',
  },
  {
    id: 'akis-bozan',
    groupId: 'B',
    title: 'Düşüncenin Akışını Bozan Cümle',
    targetCount: 55,
    hint: 'Konu bütünlüğünden sapan veya önceki-sonraki cümle bağlantısını kesen cümleyi bul.',
  },
  {
    id: 'ikiye-bolme',
    groupId: 'B',
    title: 'Paragrafı İkiye Bölme',
    targetCount: 45,
    hint: 'Konunun farklı bir yönüne geçildiği ve bağımsız giriş niteliği taşıyan cümleyi yakala.',
  },
  {
    id: 'cumle-ekleme-bosluk',
    groupId: 'B',
    title: 'Paragrafa Cümle Ekleme & Boşluk Doldurma',
    targetCount: 45,
    hint: 'Boşluktan hemen önceki ve sonraki cümlenin zamir/bağlaç uyumuna dikkat et.',
  },
  {
    id: 'olusturma-yer-degistirme',
    groupId: 'B',
    title: 'Paragraf Oluşturma & Yer Değiştirme',
    targetCount: 50,
    hint: 'Önce giriş cümlesini seç, ardından sebep-sonuç ve kronolojik zinciri kur.',
  },

  // Grup C - 190 soru
  {
    id: 'anlatim-bicimleri',
    groupId: 'C',
    title: 'Anlatım Biçimleri',
    targetCount: 55,
    hint: 'Açıklama (bilgi), Tartışma (kanıt/karşı çıkış), Öyküleme (olay), Betimleme (gözlem).',
  },
  {
    id: 'dusunceyi-gelistirme',
    groupId: 'C',
    title: 'Düşünceyi Geliştirme Yolları',
    targetCount: 60,
    hint: 'Tanımlama, örneklendirme, karşılaştırma, tanık gösterme, sayısal veriler ve benzetme.',
  },
  {
    id: 'anlatim-ozellikleri',
    groupId: 'C',
    title: 'Anlatım Özellikleri',
    targetCount: 30,
    hint: 'Özlülük, duruluk, açıklık, akıcılık, yalınlık ve doğallık ilkelerini ayırt et.',
  },
  {
    id: 'hikaye-duyular',
    groupId: 'C',
    title: 'Hikâye Unsurları & Duyular',
    targetCount: 25,
    hint: 'Olay, kişi, yer, zaman ögeleriyle görme, işitme, koklama, tatma ve dokunma duyuları.',
  },
  {
    id: 'anlatici-bakis',
    groupId: 'C',
    title: 'Anlatıcı Türleri & Bakış Açıları',
    targetCount: 20,
    hint: '1. kişi vs 3. kişi anlatıcı; kahraman, gözlemci ve ilahi (hâkim) bakış açısı.',
  },

  // Grup D - 200 soru
  {
    id: 'coklu-metin',
    groupId: 'D',
    title: 'Çoklu Metin Karşılaştırma',
    targetCount: 70,
    hint: 'İki metnin ortak noktasını, çelişen iddialarını ve ortak anlatım tekniklerini kıyasla.',
  },
  {
    id: 'grafik-infografik',
    groupId: 'D',
    title: 'Tablo/Grafik/İnfografik Destekli Paragraf',
    targetCount: 65,
    hint: 'Görsel verilerdeki artış, azalış ve oranları metindeki yargılarla doğrula.',
  },
  {
    id: 'sozel-mantik',
    groupId: 'D',
    title: 'Sözel Mantık Bağlantılı Okuma',
    targetCount: 45,
    hint: 'Metindeki kesin öncülleri sırala ve olasılıkları eleme yöntemiyle daralt.',
  },
  {
    id: 'metin-turleri',
    groupId: 'D',
    title: 'Metin Türleri & Yazılış Amacı',
    targetCount: 20,
    hint: 'Deneme, makale, fıkra, sohbet, eleştiri, anı, biyografi ve haber metni farkları.',
  },
];

export function getParagraphSubtopic(id: string): ParagraphSubtopic | undefined {
  return PARAGRAPH_SUBTOPICS.find((s) => s.id === id);
}

export function getParagraphGroup(id: string): ParagraphCategoryGroup | undefined {
  return PARAGRAPH_GROUPS.find((g) => g.id === id);
}
