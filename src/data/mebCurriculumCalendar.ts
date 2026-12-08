import { ALL_UNITS } from './curriculum';
import { QuizQuestion, SubjectId, TopicUnit } from '../types/curriculum';

/**
 * 8. Sınıf MEB LGS Yıllık Müfredat Takvimi (Eylül - Haziran, 36 Haftalık Öğretim Planı)
 * Her topicId için o konunun işlenmeye başlandığı akademik hafta indeksi (1 = Eylül 2. hafta ... 36 = Haziran başı).
 * Not: Kasım ara tatili (~10. hafta), Yarıyıl tatili (~19-20. hafta) ve Nisan ara tatili (~28. hafta) dikkate alınmıştır.
 */
const TOPIC_START_WEEK: Record<string, number> = {
  // Matematik (12 ünite)
  'mat-1': 1,  // Çarpanlar ve Katlar (Eylül 2. hafta)
  'mat-2': 5,  // Üslü İfadeler (Ekim)
  'mat-3': 9,  // Kareköklü İfadeler (Kasım)
  'mat-4': 13, // Veri Analizi (Aralık başı)
  'mat-5': 15, // Basit Olayların Olma Olasılığı (Aralık sonu)
  'mat-6': 17, // Cebirsel İfadeler ve Özdeşlikler (Ocak)
  'mat-7': 21, // Doğrusal Denklemler (Şubat)
  'mat-8': 24, // Eşitsizlikler (Mart başı)
  'mat-9': 26, // Üçgenler (Mart sonu)
  'mat-10': 29, // Eşlik ve Benzerlik (Nisan)
  'mat-11': 31, // Dönüşüm Geometrisi (Mayıs başı)
  'mat-12': 33, // Geometrik Cisimler (Mayıs ortası)

  // Fen Bilimleri (7 ünite)
  'fen-1': 1,  // Mevsimler ve İklim (Eylül)
  'fen-2': 5,  // DNA ve Genetik Kod (Ekim - Kasım)
  'fen-3': 11, // Basınç (Kasım sonu - Aralık)
  'fen-4': 16, // Madde ve Endüstri (Ocak - Şubat)
  'fen-5': 23, // Basit Makineler (Mart)
  'fen-6': 27, // Enerji Dönüşümleri ve Çevre Bilimi (Nisan)
  'fen-7': 31, // Elektrik Yükleri ve Elektrik Enerjisi (Mayıs)

  // Türkçe (13 konu)
  'tur-1': 1,  // Sözcükte Anlam (Eylül)
  'tur-2': 3,  // Cümlede Anlam (Eylül sonu - Ekim)
  'tur-3': 6,  // Parçada Anlam (Ekim)
  'tur-4': 9,  // Tablo, Grafik ve Görsel Yorumlama (Kasım)
  'tur-5': 11, // Fiilimsi (Eylemsi) (Kasım sonu)
  'tur-6': 14, // Fiilde Çatı (Aralık)
  'tur-7': 16, // Cümlenin Ögeleri (Ocak)
  'tur-8': 21, // Cümle Çeşitleri (Şubat)
  'tur-9': 24, // Yazım Kuralları (Mart)
  'tur-10': 26, // Noktalama İşaretleri (Mart sonu)
  'tur-11': 29, // Anlatım Bozuklukları (Nisan)
  'tur-12': 31, // Metin Türleri (Mayıs)
  'tur-13': 33, // Sözel Mantık ve Muhakeme (Mayıs ortası)

  // T.C. İnkılap Tarihi ve Atatürkçülük (7 ünite)
  'inkilap-1': 1,  // Bir Kahraman Doğuyor (Eylül)
  'inkilap-2': 5,  // Millî Uyanış (Ekim - Kasım)
  'inkilap-3': 12, // Millî Bir Destan: Ya İstiklal Ya Ölüm! (Aralık)
  'inkilap-4': 18, // Atatürkçülük ve Çağdaşlaşan Türkiye (Ocak - Şubat)
  'inkilap-5': 25, // Demokratikleşme Çabaları (Mart)
  'inkilap-6': 29, // Atatürk Dönemi Türk Dış Politikası (Nisan)
  'inkilap-7': 32, // Atatürk'ün Ölümü ve Sonrası (Mayıs)

  // Din Kültürü ve Ahlak Bilgisi (5 ünite)
  'din-1': 1,  // Kader İnancı (Eylül - Ekim)
  'din-2': 8,  // Zekât ve Sadaka (Kasım - Aralık)
  'din-3': 17, // Din ve Hayat (Ocak - Şubat)
  'din-4': 24, // Hz. Muhammed'in Örnekliği (Mart - Nisan)
  'din-5': 30, // Kur'an-ı Kerim ve Özellikleri (Mayıs)

  // İngilizce (10 ünite)
  'ing-1': 1,  // Friendship (Eylül)
  'ing-2': 4,  // Teen Life (Ekim)
  'ing-3': 8,  // In the Kitchen (Kasım)
  'ing-4': 12, // On the Phone (Aralık)
  'ing-5': 16, // The Internet (Ocak)
  'ing-6': 21, // Adventures (Şubat)
  'ing-7': 25, // Tourism (Mart)
  'ing-8': 28, // Chores (Nisan başı)
  'ing-9': 31, // Science (Nisan sonu - Mayıs)
  'ing-10': 34, // Natural Forces (Mayıs ortası)
};

const TR_MONTHS = [
  'Ocak',
  'Şubat',
  'Mart',
  'Nisan',
  'Mayıs',
  'Haziran',
  'Temmuz',
  'Ağustos',
  'Eylül',
  'Ekim',
  'Kasım',
  'Aralık',
];

/**
 * Verilen tarihe göre 8. sınıf MEB öğretim yılının kaçıncı haftasında olunduğunu hesaplar (1..38).
 * Eylül 2. haftası = 1. hafta. Temmuz-Ağustos yaz döneminde tüm müfredat (38) döner.
 */
export function getAcademicWeekIndex(targetDate: Date = new Date()): number {
  const month = targetDate.getMonth(); // 0 = Jan, 8 = Sep
  const year = targetDate.getFullYear();

  // Haziran ortasından Ağustos sonuna kadar yaz/LGS sonrası dönem: tüm müfredat açık
  if (month === 6 || month === 7) {
    return 38;
  }

  const academicStartYear = month >= 8 ? year : year - 1;
  // Okullar genelde Eylül'ün 8'inde açılır
  const schoolStart = new Date(academicStartYear, 8, 8);

  if (targetDate < schoolStart) {
    return 1;
  }

  const diffDays = Math.floor(
    (targetDate.getTime() - schoolStart.getTime()) / (1000 * 60 * 60 * 24)
  );
  const rawWeek = Math.floor(diffDays / 7) + 1;
  return Math.max(1, Math.min(38, rawWeek));
}

export function getTopicStartWeek(topic: TopicUnit): number {
  if (TOPIC_START_WEEK[topic.id] !== undefined) {
    return TOPIC_START_WEEK[topic.id];
  }
  return Math.max(1, (topic.unitNumber - 1) * 3 + 1);
}

/**
 * Verilen tarihe kadar 8. sınıf MEB LGS müfredatına göre işlenmiş olması gereken konuları döndürür.
 */
export function getCoveredUnitsUpToDate(targetDate: Date = new Date()): TopicUnit[] {
  const currentWeek = getAcademicWeekIndex(targetDate);
  return ALL_UNITS.filter((unit) => getTopicStartWeek(unit) <= currentWeek);
}

/**
 * Şu an okulda aktif olarak işlenen veya en son işlenmiş güncel konuları döndürür (önceliklendirme için).
 */
export function getCurrentFocusUnits(targetDate: Date = new Date()): TopicUnit[] {
  const currentWeek = getAcademicWeekIndex(targetDate);
  const covered = getCoveredUnitsUpToDate(targetDate);
  const recent = covered.filter((unit) => currentWeek - getTopicStartWeek(unit) <= 4);
  if (recent.length > 0) return recent;
  return covered;
}

export function formatTurkishDateFull(targetDate: Date = new Date()): string {
  return `${targetDate.getDate()} ${TR_MONTHS[targetDate.getMonth()]} ${targetDate.getFullYear()}`;
}

export function getAcademicCalendarSummary(targetDate: Date = new Date()) {
  const currentWeek = getAcademicWeekIndex(targetDate);
  const covered = getCoveredUnitsUpToDate(targetDate);
  const recent = getCurrentFocusUnits(targetDate);
  const month = targetDate.getMonth();
  const termLabel =
    month >= 8 || month === 0
      ? '1. Dönem MEB Müfredatı'
      : month >= 1 && month <= 5
      ? '2. Dönem MEB Müfredatı'
      : 'LGS Genel Tekrar Dönemi';

  return {
    formattedDate: formatTurkishDateFull(targetDate),
    academicWeek: currentWeek,
    termLabel,
    coveredCount: covered.length,
    totalCount: ALL_UNITS.length,
    coveredUnits: covered,
    recentUnits: recent,
  };
}

export interface DiagnosticQuestionEntry {
  id: string;
  subjectId: SubjectId;
  topicId: string;
  topicTitle: string;
  unitTitle: string;
  question: QuizQuestion;
}

/**
 * Güncel tarihe kadar işlenen tüm LGS konularından her konu için 1'er adet rastgele soru seçer.
 */
export function buildDiagnosticAssessmentQuestions(
  targetDate: Date = new Date()
): DiagnosticQuestionEntry[] {
  const covered = getCoveredUnitsUpToDate(targetDate);
  const entries: DiagnosticQuestionEntry[] = [];

  for (const unit of covered) {
    if (!unit.questions || unit.questions.length === 0) continue;
    const randomIdx = Math.floor(Math.random() * unit.questions.length);
    const chosen = unit.questions[randomIdx];
    entries.push({
      id: `diag-${unit.id}-${chosen.id}`,
      subjectId: unit.subjectId,
      topicId: unit.id,
      topicTitle: unit.topicTitle,
      unitTitle: unit.unitTitle,
      question: chosen,
    });
  }

  return entries;
}
