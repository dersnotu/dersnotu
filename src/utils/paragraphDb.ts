import {
  MockExamRecord,
  ParagraphDifficulty,
  ParagraphGroupId,
  ParagraphQuestion,
  ParagraphSolvedRecord,
  ParagraphSvgChart,
  ParagraphSvgDataPoint,
  WrongNotebookEntry,
} from '../types/paragraph';
import { PARAGRAPH_SUBTOPICS } from '../data/paragraphCategories';
import { PARAGRAPH_SEED_QUESTIONS } from '../data/paragraphSeedQuestions';
import { ParagraphDictWord } from '../data/paragraphDictionaryData';

export const PARAGRAPH_DB_NAME = 'dersnotu_paragraf_db';
const DB_VERSION = 1;

const STORE_QUESTIONS = 'questions';
const STORE_SOLVED = 'solved';
const STORE_WRONG = 'wrong_notebook';
const STORE_MOCK_EXAMS = 'mock_exams';
const STORE_CUSTOM_WORDS = 'custom_words';

export const PARAGRAPH_DB_UPDATED_EVENT = 'dersnotu-paragraph-db-updated';

function emitDbUpdated() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(PARAGRAPH_DB_UPDATED_EVENT));
  }
}

// In-memory fallback if IndexedDB is restricted
const memoryStores: {
  questions: Map<string, ParagraphQuestion>;
  solved: Map<string, ParagraphSolvedRecord>;
  wrong: Map<string, WrongNotebookEntry>;
  mockExams: Map<string, MockExamRecord>;
  customWords: Map<string, ParagraphDictWord>;
} = {
  questions: new Map(),
  solved: new Map(),
  wrong: new Map(),
  mockExams: new Map(),
  customWords: new Map(),
};

let dbPromise: Promise<IDBDatabase | null> | null = null;
let seedPromise: Promise<void> | null = null;

function openDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') {
    return Promise.resolve(null);
  }
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve) => {
    try {
      const req = indexedDB.open(PARAGRAPH_DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_QUESTIONS)) {
          const store = db.createObjectStore(STORE_QUESTIONS, { keyPath: 'id' });
          store.createIndex('subtopicId', 'subtopicId', { unique: false });
          store.createIndex('groupId', 'groupId', { unique: false });
          store.createIndex('difficulty', 'difficulty', { unique: false });
        }
        if (!db.objectStoreNames.contains(STORE_SOLVED)) {
          db.createObjectStore(STORE_SOLVED, { keyPath: 'questionId' });
        }
        if (!db.objectStoreNames.contains(STORE_WRONG)) {
          const wrongStore = db.createObjectStore(STORE_WRONG, { keyPath: 'id' });
          wrongStore.createIndex('createdAt', 'createdAt', { unique: false });
          wrongStore.createIndex('nextReview2DaysAt', 'nextReview2DaysAt', { unique: false });
        }
        if (!db.objectStoreNames.contains(STORE_MOCK_EXAMS)) {
          const examStore = db.createObjectStore(STORE_MOCK_EXAMS, { keyPath: 'id' });
          examStore.createIndex('date', 'date', { unique: false });
        }
        if (!db.objectStoreNames.contains(STORE_CUSTOM_WORDS)) {
          db.createObjectStore(STORE_CUSTOM_WORDS, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });

  return dbPromise;
}

function txRequest<T>(req: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function resolveGroupId(rawGroup: unknown, fallbackSubtopicId?: string): ParagraphGroupId {
  if (typeof rawGroup === 'string') {
    const g = rawGroup.trim().toLocaleLowerCase('tr-TR');
    if (g === 'a' || g.includes('anlam') || g.includes('grup a')) return 'A';
    if (g === 'b' || g.includes('yapı') || g.includes('yapi') || g.includes('grup b')) return 'B';
    if (g === 'c' || g.includes('anlatım') || g.includes('anlatim') || g.includes('kurgu') || g.includes('grup c')) return 'C';
    if (g === 'd' || g.includes('yeni nesil') || g.includes('muhakeme') || g.includes('grup d')) return 'D';
  }
  if (fallbackSubtopicId) {
    const found = PARAGRAPH_SUBTOPICS.find((s) => s.id === fallbackSubtopicId);
    if (found) return found.groupId;
  }
  return 'A';
}

function resolveSubtopicId(rawSubtopic: unknown): string {
  if (typeof rawSubtopic !== 'string' || !rawSubtopic.trim()) {
    return PARAGRAPH_SUBTOPICS[0].id;
  }
  const clean = rawSubtopic.trim();
  const exactId = PARAGRAPH_SUBTOPICS.find((s) => s.id === clean);
  if (exactId) return exactId.id;

  const lower = clean.toLocaleLowerCase('tr-TR');
  const exactTitle = PARAGRAPH_SUBTOPICS.find(
    (s) => s.title.toLocaleLowerCase('tr-TR') === lower
  );
  if (exactTitle) return exactTitle.id;

  // Partial keyword match for external prompt packs
  if (lower.includes('ana düşünce') || lower.includes('ana dusunce') || lower.includes('ileti')) return 'ana-dusunce';
  if (lower.includes('yardımcı') || lower.includes('değinilmemiş')) return 'yardimci-dusunce';
  if (lower.includes('konu') || lower.includes('başlık')) return 'konu-baslik';
  if (lower.includes('anahtar') || lower.includes('kavram')) return 'anahtar-kelime';
  if (lower.includes('soru-cevap') || lower.includes('soru cevap')) return 'soru-cevap';
  if (lower.includes('şiir') || lower.includes('duygu') || lower.includes('imge')) return 'siir-ana-duygu';
  if (lower.includes('giriş') || lower.includes('gelişme') || lower.includes('geçiş')) return 'giris-gelisme-sonuc';
  if (lower.includes('akış') || lower.includes('bozan')) return 'akis-bozan';
  if (lower.includes('ikiye böl')) return 'ikiye-bolme';
  if (lower.includes('cümle ekleme') || lower.includes('boşluk')) return 'cumle-ekleme-bosluk';
  if (lower.includes('oluşturma') || lower.includes('yer değiştir')) return 'olusturma-yer-degistirme';
  if (lower.includes('anlatım biçim')) return 'anlatim-bicimleri';
  if (lower.includes('düşünceyi geliştir')) return 'dusunceyi-gelistirme';
  if (lower.includes('anlatım özellik') || lower.includes('anlatım ilke')) return 'anlatim-ozellikleri';
  if (lower.includes('hikâye') || lower.includes('hikaye') || lower.includes('duyu')) return 'hikaye-duyular';
  if (lower.includes('anlatıcı') || lower.includes('bakış açı')) return 'anlatici-bakis';
  if (lower.includes('çoklu metin') || lower.includes('karşılaştır')) return 'coklu-metin';
  if (lower.includes('tablo') || lower.includes('grafik') || lower.includes('infografik')) return 'grafik-infografik';
  if (lower.includes('sözel mantık')) return 'sozel-mantik';
  if (lower.includes('metin tür') || lower.includes('yazılış')) return 'metin-turleri';

  const partial = PARAGRAPH_SUBTOPICS.find(
    (s) =>
      s.title.toLocaleLowerCase('tr-TR').includes(lower) ||
      lower.includes(s.title.toLocaleLowerCase('tr-TR').split('&')[0].trim())
  );
  return partial ? partial.id : PARAGRAPH_SUBTOPICS[0].id;
}

function resolveDifficulty(rawDiff: unknown): ParagraphDifficulty {
  if (typeof rawDiff === 'string') {
    const d = rawDiff.trim().toLocaleLowerCase('tr-TR');
    if (d === 'kolay') return 'kolay';
    if (d === 'orta') return 'orta';
    if (d.includes('zor') || d.includes('lgs')) return 'lgs-zor';
  }
  return 'orta';
}

function normalizeChartData(rawChart: unknown): ParagraphSvgChart | undefined {
  if (!rawChart || typeof rawChart !== 'object') return undefined;
  const obj = rawChart as Record<string, unknown>;
  const rawKind = String(obj.kind ?? obj.type ?? 'bar').toLowerCase();
  const kind: ParagraphSvgChart['kind'] =
    rawKind === 'pie' || rawKind === 'line' || rawKind === 'table' || rawKind === 'infographic'
      ? rawKind
      : 'bar';

  const title = typeof obj.title === 'string' && obj.title.trim() ? obj.title.trim() : 'Veri Görseli';
  const subtitle = typeof obj.subtitle === 'string' ? obj.subtitle : undefined;
  const xLabel = typeof obj.xLabel === 'string' ? obj.xLabel : undefined;
  const yLabel = typeof obj.yLabel === 'string' ? obj.yLabel : undefined;
  const columns = Array.isArray(obj.columns) ? obj.columns.map(String) : undefined;

  let data: ParagraphSvgDataPoint[] = [];
  if (Array.isArray(obj.data)) {
    data = obj.data
      .filter((d): d is Record<string, unknown> => Boolean(d) && typeof d === 'object')
      .map((d) => ({
        label: String(d.label ?? d.name ?? ''),
        value: Number(d.value ?? 0) || 0,
        secondaryValue:
          d.secondaryValue !== undefined ? Number(d.secondaryValue) || 0 : undefined,
        unit: typeof d.unit === 'string' ? d.unit : undefined,
        note: typeof d.note === 'string' ? d.note : undefined,
        color: typeof d.color === 'string' ? d.color : undefined,
      }))
      .filter((d) => d.label.length > 0);
  } else if (Array.isArray(obj.labels) && Array.isArray(obj.values)) {
    data = obj.labels.map((lbl, i) => ({
      label: String(lbl),
      value: Number((obj.values as unknown[])[i] ?? 0) || 0,
    }));
  }

  if (data.length === 0) return undefined;
  return { kind, title, subtitle, xLabel, yLabel, columns, data };
}

export function countWordsInPassage(passage: string, secondPassage?: string): number {
  const combined = `${passage} ${secondPassage ?? ''}`.trim();
  if (!combined) return 0;
  return combined.split(/\s+/).filter(Boolean).length;
}

/**
 * Supports both internal ParagraphQuestion objects AND the user's external 50-question JSON pack format
 */
export function normalizeImportedParagraphQuestion(
  raw: unknown,
  defaultSource: 'seed' | 'import' | 'ai' = 'import',
  fallbackIndex = 0
): ParagraphQuestion | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;

  const passage = typeof obj.passage === 'string' ? obj.passage.trim() : '';
  const question = typeof obj.question === 'string' ? obj.question.trim() : '';
  const explanation =
    typeof obj.explanation === 'string' && obj.explanation.trim()
      ? obj.explanation.trim()
      : 'Metindeki temel yargı doğrultusunda doğru seçenek belirlenir.';

  if (!passage || !question || !Array.isArray(obj.options) || obj.options.length < 4) {
    return null;
  }

  const opts = obj.options.slice(0, 4).map((o) => String(o).trim());
  if (opts.some((o) => !o)) return null;

  const rawCorrect = Number(obj.correctIndex);
  const correctIndex =
    Number.isInteger(rawCorrect) && rawCorrect >= 0 && rawCorrect <= 3 ? rawCorrect : 0;

  const subtopicId = resolveSubtopicId(obj.subtopicId ?? obj.subtopic);
  const groupId = resolveGroupId(obj.groupId ?? obj.group, subtopicId);
  const difficulty = resolveDifficulty(obj.difficulty);

  const rawId = typeof obj.id === 'string' && obj.id.trim() ? obj.id.trim() : '';
  const id =
    rawId ||
    `prg-${defaultSource}-${subtopicId}-${Date.now()}-${fallbackIndex}-${Math.random()
      .toString(36)
      .slice(2, 6)}`;

  const secondPassage =
    typeof obj.secondPassage === 'string' && obj.secondPassage.trim()
      ? obj.secondPassage.trim()
      : undefined;

  const svgChart = normalizeChartData(obj.svgChart ?? obj.chartData);
  const wordCount =
    typeof obj.wordCount === 'number' && obj.wordCount > 0
      ? obj.wordCount
      : countWordsInPassage(passage, secondPassage);

  return {
    id,
    groupId,
    subtopicId,
    difficulty,
    passage,
    secondPassage,
    question,
    options: [opts[0], opts[1], opts[2], opts[3]],
    correctIndex,
    explanation,
    svgChart,
    wordCount,
    source:
      obj.source === 'seed' || obj.source === 'import' || obj.source === 'ai'
        ? obj.source
        : defaultSource,
    createdAt:
      typeof obj.createdAt === 'string' && obj.createdAt
        ? obj.createdAt
        : new Date().toISOString(),
  };
}

function populateMemorySeedFallback() {
  for (const q of PARAGRAPH_SEED_QUESTIONS) {
    if (!memoryStores.questions.has(q.id)) {
      memoryStores.questions.set(q.id, {
        ...q,
        wordCount: q.wordCount ?? countWordsInPassage(q.passage, q.secondPassage),
        source: q.source ?? 'seed',
      });
    }
  }
}

export async function ensureParagraphSeeded(): Promise<void> {
  if (seedPromise) return seedPromise;

  seedPromise = (async () => {
    populateMemorySeedFallback();
    const db = await openDb();
    if (!db) {
      return;
    }

    try {
      const readTx = db.transaction(STORE_QUESTIONS, 'readonly');
      const existingKeys = new Set<string>(
        ((await txRequest(readTx.objectStore(STORE_QUESTIONS).getAllKeys())) as IDBValidKey[]).map(
          String
        )
      );

      const missing = PARAGRAPH_SEED_QUESTIONS.filter((q) => !existingKeys.has(q.id));
      if (missing.length === 0) return;

      const writeTx = db.transaction(STORE_QUESTIONS, 'readwrite');
      const store = writeTx.objectStore(STORE_QUESTIONS);
      for (const q of missing) {
        store.put({
          ...q,
          wordCount: q.wordCount ?? countWordsInPassage(q.passage, q.secondPassage),
          source: q.source ?? 'seed',
        });
      }

      await new Promise<void>((resolve) => {
        writeTx.oncomplete = () => resolve();
        writeTx.onerror = () => resolve();
        writeTx.onabort = () => resolve();
      });

      emitDbUpdated();
    } catch {
      // Fallback remains safely hydrated in memoryStores.questions
    }
  })();

  return seedPromise;
}

export async function getAllParagraphQuestions(): Promise<ParagraphQuestion[]> {
  await ensureParagraphSeeded();
  const db = await openDb();
  if (!db) {
    return Array.from(memoryStores.questions.values());
  }
  try {
    const tx = db.transaction(STORE_QUESTIONS, 'readonly');
    const all = (await txRequest(tx.objectStore(STORE_QUESTIONS).getAll())) as ParagraphQuestion[];
    const rows = all ?? [];
    if (rows.length >= PARAGRAPH_SEED_QUESTIONS.length) {
      return rows;
    }
    // Guarantee every user gets all 1,000 built-in questions even if browser storage was partially cleared/restricted
    const byId = new Map<string, ParagraphQuestion>();
    for (const q of PARAGRAPH_SEED_QUESTIONS) {
      byId.set(q.id, {
        ...q,
        wordCount: q.wordCount ?? countWordsInPassage(q.passage, q.secondPassage),
        source: q.source ?? 'seed',
      });
    }
    for (const q of rows) {
      byId.set(q.id, q);
    }
    return Array.from(byId.values());
  } catch {
    return Array.from(memoryStores.questions.values());
  }
}

export async function getAllSolvedRecords(): Promise<Record<string, ParagraphSolvedRecord>> {
  const db = await openDb();
  const map: Record<string, ParagraphSolvedRecord> = {};
  if (!db) {
    memoryStores.solved.forEach((v, k) => {
      map[k] = v;
    });
    return map;
  }
  const tx = db.transaction(STORE_SOLVED, 'readonly');
  const all = (await txRequest(tx.objectStore(STORE_SOLVED).getAll())) as ParagraphSolvedRecord[];
  for (const rec of all ?? []) {
    map[rec.questionId] = rec;
  }
  return map;
}

export async function saveSolvedRecords(records: ParagraphSolvedRecord[]): Promise<void> {
  if (records.length === 0) return;
  const db = await openDb();
  if (!db) {
    for (const r of records) {
      memoryStores.solved.set(r.questionId, r);
    }
    emitDbUpdated();
    return;
  }
  const tx = db.transaction(STORE_SOLVED, 'readwrite');
  const store = tx.objectStore(STORE_SOLVED);
  for (const r of records) {
    store.put(r);
  }
  await new Promise<void>((resolve) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
  });
  emitDbUpdated();
}

export async function getParagraphSubtopicCounts(): Promise<{
  total: number;
  bySubtopic: Record<string, number>;
  byGroup: Record<ParagraphGroupId, number>;
}> {
  const all = await getAllParagraphQuestions();
  const bySubtopic: Record<string, number> = {};
  const byGroup: Record<ParagraphGroupId, number> = { A: 0, B: 0, C: 0, D: 0 };
  for (const q of all) {
    bySubtopic[q.subtopicId] = (bySubtopic[q.subtopicId] || 0) + 1;
    if (byGroup[q.groupId] !== undefined) {
      byGroup[q.groupId] += 1;
    }
  }
  return { total: all.length, bySubtopic, byGroup };
}

export interface ParagraphFilterOptions {
  groupId?: ParagraphGroupId | 'all';
  subtopicId?: string | 'all';
  difficulty?: ParagraphDifficulty | 'all';
  solvedStatus?: 'all' | 'solved' | 'unsolved';
  search?: string;
}

export async function getFilteredParagraphQuestions(
  filter: ParagraphFilterOptions = {}
): Promise<ParagraphQuestion[]> {
  const [all, solvedMap] = await Promise.all([getAllParagraphQuestions(), getAllSolvedRecords()]);
  const searchLower = filter.search?.trim().toLocaleLowerCase('tr-TR') ?? '';

  return all.filter((q) => {
    if (filter.groupId && filter.groupId !== 'all' && q.groupId !== filter.groupId) {
      return false;
    }
    if (filter.subtopicId && filter.subtopicId !== 'all' && q.subtopicId !== filter.subtopicId) {
      return false;
    }
    if (filter.difficulty && filter.difficulty !== 'all' && q.difficulty !== filter.difficulty) {
      return false;
    }
    if (filter.solvedStatus && filter.solvedStatus !== 'all') {
      const isSolved = Boolean(solvedMap[q.id]);
      if (filter.solvedStatus === 'solved' && !isSolved) return false;
      if (filter.solvedStatus === 'unsolved' && isSolved) return false;
    }
    if (searchLower) {
      const hay = `${q.passage} ${q.secondPassage ?? ''} ${q.question}`.toLocaleLowerCase('tr-TR');
      if (!hay.includes(searchLower)) return false;
    }
    return true;
  });
}

export async function getParagraphQuestionsPaginated(
  filter: ParagraphFilterOptions & { page?: number; pageSize?: number }
): Promise<{
  items: ParagraphQuestion[];
  total: number;
  page: number;
  totalPages: number;
}> {
  const filtered = await getFilteredParagraphQuestions(filter);
  const pageSize = Math.max(1, filter.pageSize ?? 10);
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(Math.max(1, filter.page ?? 1), totalPages);
  const start = (safePage - 1) * pageSize;
  return {
    items: filtered.slice(start, start + pageSize),
    total: filtered.length,
    page: safePage,
    totalPages,
  };
}

export async function importParagraphQuestions(
  rawArray: unknown[],
  defaultSource: 'import' | 'ai' = 'import'
): Promise<{
  added: number;
  skippedDuplicates: number;
  invalid: number;
  insertedQuestions: ParagraphQuestion[];
}> {
  await ensureParagraphSeeded();
  const db = await openDb();
  const existingIds = new Set<string>();

  if (!db) {
    memoryStores.questions.forEach((_v, k) => existingIds.add(k));
  } else {
    const txRead = db.transaction(STORE_QUESTIONS, 'readonly');
    const keys = (await txRequest(txRead.objectStore(STORE_QUESTIONS).getAllKeys())) as IDBValidKey[];
    keys.forEach((k) => existingIds.add(String(k)));
  }

  let skippedDuplicates = 0;
  let invalid = 0;
  const toInsert: ParagraphQuestion[] = [];

  rawArray.forEach((item, idx) => {
    const normalized = normalizeImportedParagraphQuestion(item, defaultSource, idx);
    if (!normalized) {
      invalid += 1;
      return;
    }
    if (existingIds.has(normalized.id)) {
      skippedDuplicates += 1;
      return;
    }
    existingIds.add(normalized.id);
    toInsert.push(normalized);
  });

  if (toInsert.length > 0) {
    if (!db) {
      toInsert.forEach((q) => memoryStores.questions.set(q.id, q));
    } else {
      const txWrite = db.transaction(STORE_QUESTIONS, 'readwrite');
      const store = txWrite.objectStore(STORE_QUESTIONS);
      for (const q of toInsert) {
        store.put(q);
      }
      await new Promise<void>((resolve) => {
        txWrite.oncomplete = () => resolve();
        txWrite.onerror = () => resolve();
      });
    }
    emitDbUpdated();
  }

  return {
    added: toInsert.length,
    skippedDuplicates,
    invalid,
    insertedQuestions: toInsert,
  };
}

export async function exportParagraphDatabaseJson(): Promise<string> {
  const all = await getAllParagraphQuestions();
  return JSON.stringify(all, null, 2);
}

// ============================================================
// YANLIŞ DEFTERİ (HATA KUMBARASI)
// ============================================================

export async function getAllWrongEntries(): Promise<WrongNotebookEntry[]> {
  const db = await openDb();
  if (!db) {
    return Array.from(memoryStores.wrong.values()).sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt)
    );
  }
  const tx = db.transaction(STORE_WRONG, 'readonly');
  const all = (await txRequest(tx.objectStore(STORE_WRONG).getAll())) as WrongNotebookEntry[];
  return (all ?? []).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function saveWrongEntry(
  input: Omit<
    WrongNotebookEntry,
    'id' | 'createdAt' | 'nextReview2DaysAt' | 'nextReview7DaysAt' | 'reviewCount'
  > & { id?: string }
): Promise<WrongNotebookEntry> {
  const now = new Date();
  const in2Days = new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000);
  const in7Days = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

  const entry: WrongNotebookEntry = {
    ...input,
    id:
      input.id ||
      `wrong-${input.questionId}-${now.getTime()}-${Math.random().toString(36).slice(2, 6)}`,
    createdAt: now.toISOString(),
    nextReview2DaysAt: in2Days.toISOString(),
    nextReview7DaysAt: in7Days.toISOString(),
    reviewCount: 0,
    resolved: false,
  };

  const db = await openDb();
  if (!db) {
    memoryStores.wrong.set(entry.id, entry);
    emitDbUpdated();
    return entry;
  }

  const tx = db.transaction(STORE_WRONG, 'readwrite');
  tx.objectStore(STORE_WRONG).put(entry);
  await new Promise<void>((resolve) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
  });
  emitDbUpdated();
  return entry;
}

export async function markWrongEntryReviewed(
  id: string,
  solvedCorrectly: boolean
): Promise<void> {
  const all = await getAllWrongEntries();
  const found = all.find((item) => item.id === id);
  if (!found) return;

  const now = new Date();
  const updated: WrongNotebookEntry = {
    ...found,
    reviewCount: (found.reviewCount || 0) + 1,
    lastReviewedAt: now.toISOString(),
    resolved: solvedCorrectly ? true : found.resolved,
    nextReview7DaysAt: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString(),
  };

  const db = await openDb();
  if (!db) {
    memoryStores.wrong.set(id, updated);
    emitDbUpdated();
    return;
  }
  const tx = db.transaction(STORE_WRONG, 'readwrite');
  tx.objectStore(STORE_WRONG).put(updated);
  await new Promise<void>((resolve) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
  });
  emitDbUpdated();
}

export async function deleteWrongEntry(id: string): Promise<void> {
  const db = await openDb();
  if (!db) {
    memoryStores.wrong.delete(id);
    emitDbUpdated();
    return;
  }
  const tx = db.transaction(STORE_WRONG, 'readwrite');
  tx.objectStore(STORE_WRONG).delete(id);
  await new Promise<void>((resolve) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
  });
  emitDbUpdated();
}

// ============================================================
// DENEME NET TAKİBİ (MOCK EXAMS)
// ============================================================

export async function getAllMockExams(): Promise<MockExamRecord[]> {
  const db = await openDb();
  if (!db) {
    return Array.from(memoryStores.mockExams.values()).sort((a, b) =>
      a.date.localeCompare(b.date)
    );
  }
  const tx = db.transaction(STORE_MOCK_EXAMS, 'readonly');
  const all = (await txRequest(tx.objectStore(STORE_MOCK_EXAMS).getAll())) as MockExamRecord[];
  return (all ?? []).sort((a, b) => a.date.localeCompare(b.date));
}

export async function saveMockExam(record: MockExamRecord): Promise<void> {
  const db = await openDb();
  if (!db) {
    memoryStores.mockExams.set(record.id, record);
    emitDbUpdated();
    return;
  }
  const tx = db.transaction(STORE_MOCK_EXAMS, 'readwrite');
  tx.objectStore(STORE_MOCK_EXAMS).put(record);
  await new Promise<void>((resolve) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
  });
  emitDbUpdated();
}

export async function deleteMockExam(id: string): Promise<void> {
  const db = await openDb();
  if (!db) {
    memoryStores.mockExams.delete(id);
    emitDbUpdated();
    return;
  }
  const tx = db.transaction(STORE_MOCK_EXAMS, 'readwrite');
  tx.objectStore(STORE_MOCK_EXAMS).delete(id);
  await new Promise<void>((resolve) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
  });
  emitDbUpdated();
}

// ============================================================
// PARAGRAF SÖZLÜĞÜ KULLANICI KELİMELERİ
// ============================================================

export async function getAllCustomWords(): Promise<ParagraphDictWord[]> {
  const db = await openDb();
  if (!db) {
    return Array.from(memoryStores.customWords.values());
  }
  const tx = db.transaction(STORE_CUSTOM_WORDS, 'readonly');
  const all = (await txRequest(tx.objectStore(STORE_CUSTOM_WORDS).getAll())) as ParagraphDictWord[];
  return all ?? [];
}

export async function saveCustomWord(word: ParagraphDictWord): Promise<void> {
  const db = await openDb();
  if (!db) {
    memoryStores.customWords.set(word.id, word);
    emitDbUpdated();
    return;
  }
  const tx = db.transaction(STORE_CUSTOM_WORDS, 'readwrite');
  tx.objectStore(STORE_CUSTOM_WORDS).put(word);
  await new Promise<void>((resolve) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
  });
  emitDbUpdated();
}

export async function deleteCustomWord(id: string): Promise<void> {
  const db = await openDb();
  if (!db) {
    memoryStores.customWords.delete(id);
    emitDbUpdated();
    return;
  }
  const tx = db.transaction(STORE_CUSTOM_WORDS, 'readwrite');
  tx.objectStore(STORE_CUSTOM_WORDS).delete(id);
  await new Promise<void>((resolve) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
  });
  emitDbUpdated();
}
