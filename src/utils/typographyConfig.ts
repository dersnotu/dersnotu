export interface FontCombination {
  id: string;
  name: string;
  badge: string;
  description: string;
  headingFont: string;
  subheadingFont: string;
  bodyFont: string;
  sampleQuote: string;
}

export const FONT_COMBINATIONS: FontCombination[] = [
  {
    id: 'modern-edu',
    name: 'Modern Eğitsel (Önerilen)',
    badge: 'En Çok Tercih Edilen',
    description: 'Ders notları, özetler ve dijital testler için özel dengelenmiş çağdaş tipografi.',
    headingFont: "'Outfit', 'Plus Jakarta Sans', sans-serif",
    subheadingFont: "'Outfit', 'Plus Jakarta Sans', sans-serif",
    bodyFont: "'Plus Jakarta Sans', system-ui, sans-serif",
    sampleQuote: 'Okuma hızı ve anlama derinliği doğru odaklanmayla gelişir.',
  },
  {
    id: 'academic-clean',
    name: 'Akademik & Net',
    badge: 'Maksimum Netlik',
    description: 'Uluslararası bilimsel yayın ve dijital arayüzlerin altın standardı Inter mimarisi.',
    headingFont: "'Inter', system-ui, sans-serif",
    subheadingFont: "'Inter', system-ui, sans-serif",
    bodyFont: "'Inter', system-ui, sans-serif",
    sampleQuote: 'Her doğru bilgi sağlam temellere ve disiplinli tekrara dayanır.',
  },
  {
    id: 'focus-minimal',
    name: 'Odak & Sade',
    badge: 'Göz Yormayan',
    description: 'Geometrik Space Grotesk başlıklar ve ferah Plus Jakarta gövde metni.',
    headingFont: "'Space Grotesk', 'Plus Jakarta Sans', sans-serif",
    subheadingFont: "'Space Grotesk', 'Plus Jakarta Sans', sans-serif",
    bodyFont: "'Plus Jakarta Sans', system-ui, sans-serif",
    sampleQuote: 'Görsel sadelik zihinsel berraklık ve yüksek dikkat getirir.',
  },
  {
    id: 'literary-serif',
    name: 'Kitap & Edebi',
    badge: 'Roman Hissi',
    description: 'Zarif Playfair Display başlıklar ve akıcı Lora alt başlıklarla kitap okuma hissi.',
    headingFont: "'Playfair Display', Georgia, serif",
    subheadingFont: "'Lora', Georgia, serif",
    bodyFont: "'Plus Jakarta Sans', system-ui, sans-serif",
    sampleQuote: 'Bir cümle binlerce yıllık düşünce dünyasına kapı aralayabilir.',
  },
  {
    id: 'soft-rounded',
    name: 'Yuvarlak & Yumuşak',
    badge: 'Göz Dostu',
    description: 'Kavisli, yumuşak hatlı Nunito font ailesiyle uzun gece çalışmalarında dinlendirici deneyim.',
    headingFont: "'Nunito', sans-serif",
    subheadingFont: "'Nunito', sans-serif",
    bodyFont: "'Nunito', system-ui, sans-serif",
    sampleQuote: 'Zamanı doğru yöneten öğrenci sınav stresini kolayca aşar.',
  },
  {
    id: 'dynamic-poppins',
    name: 'Dinamik & Canlı',
    badge: 'Modern Geometrik',
    description: 'Enerjik Poppins başlıklar ve berrak Open Sans gövde metni uyumu.',
    headingFont: "'Poppins', sans-serif",
    subheadingFont: "'Poppins', sans-serif",
    bodyFont: "'Open Sans', system-ui, sans-serif",
    sampleQuote: 'Hedefine kararlılıkla yürüyenlerin önündeki engeller fırsata dönüşür.',
  },
  {
    id: 'tech-discipline',
    name: 'Teknik & Disiplin',
    badge: 'Analitik Odak',
    description: 'Net oranlı DM Sans başlıklar ve analitik JetBrains mono vurgular.',
    headingFont: "'DM Sans', sans-serif",
    subheadingFont: "'DM Sans', sans-serif",
    bodyFont: "'DM Sans', system-ui, sans-serif",
    sampleQuote: 'Matematik ve fen bilimlerinde kesinlik adımların titizliğindedir.',
  },
  {
    id: 'balanced-manrope',
    name: 'Dengeli Geometrik',
    badge: 'Harmonik Denge',
    description: 'Harf boşlukları kusursuz Manrope yazı karakteriyle derli toplu ve ritmik okuma.',
    headingFont: "'Manrope', sans-serif",
    subheadingFont: "'Manrope', sans-serif",
    bodyFont: "'Manrope', system-ui, sans-serif",
    sampleQuote: 'Düzenli tekrar bilgiyi geçici hafızadan kalıcı öğrenmeye aktarır.',
  },
  {
    id: 'reading-lab',
    name: 'Okuma Laboratuvarı',
    badge: 'Hızlı Okuma Odaklı',
    description: 'Okuma hızını ve kelime tanımayı bilimsel olarak artıran Lexend font sistemi.',
    headingFont: "'Lexend', sans-serif",
    subheadingFont: "'Lexend', sans-serif",
    bodyFont: "'Lexend', system-ui, sans-serif",
    sampleQuote: 'Kelime bloklarını bir bakışta kavramak anlama süresini yarıya indirir.',
  },
  {
    id: 'classic-prestige',
    name: 'Klasik Bilim & Prestij',
    badge: 'Köklü & Asil',
    description: 'Geleneksel akademi havası sunan Lora başlıklar ve modern sans-serif metinler.',
    headingFont: "'Lora', Georgia, serif",
    subheadingFont: "'Lora', Georgia, serif",
    bodyFont: "'Plus Jakarta Sans', system-ui, sans-serif",
    sampleQuote: 'Geçmişin birikimi geleceğin başarısını inşa eden en güçlü harçtır.',
  },
];

export const FONT_STORAGE_KEY = 'dersnotu_font_combo_id';

export function getStoredFontCombination(): FontCombination {
  try {
    const savedId = localStorage.getItem(FONT_STORAGE_KEY);
    if (savedId) {
      const match = FONT_COMBINATIONS.find((c) => c.id === savedId);
      if (match) return match;
    }
  } catch {
    // fallback
  }
  return FONT_COMBINATIONS[0];
}

export function applyFontCombination(combo: FontCombination) {
  if (typeof document === 'undefined') return;
  document.documentElement.style.setProperty('--font-display', combo.headingFont);
  document.documentElement.style.setProperty('--font-subheading', combo.subheadingFont);
  document.documentElement.style.setProperty('--font-body', combo.bodyFont);
  try {
    localStorage.setItem(FONT_STORAGE_KEY, combo.id);
  } catch {
    // fallback
  }
}
