import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Calculator,
  Circle as CircleIcon,
  Download,
  Eraser,
  Grid3X3,
  Highlighter,
  Minus,
  PenTool,
  Redo2,
  Square,
  Trash2,
  Type,
  Undo2,
  X,
} from 'lucide-react';

export type BoardTool =
  | 'pen'
  | 'highlighter'
  | 'line'
  | 'arrow'
  | 'rect'
  | 'circle'
  | 'text'
  | 'eraser';

export type BoardSurface = 'glass' | 'grid' | 'lined' | 'dots' | 'solid';

export interface BoardPoint {
  x: number;
  y: number;
}

export interface BoardElement {
  id: string;
  tool: Exclude<BoardTool, 'eraser'>;
  color: string;
  size: number;
  points: BoardPoint[];
  text?: string;
}

interface WhiteboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  resolvedDark: boolean;
  accentHex: string;
  lowSystemMode?: boolean;
  elements: BoardElement[];
  redoStack: BoardElement[];
  onChangeElements: (next: BoardElement[], nextRedo?: BoardElement[]) => void;
}

const STROKE_SIZES = [
  { id: 'thin', label: 'İnce', size: 2.5 },
  { id: 'medium', label: 'Orta', size: 5 },
  { id: 'thick', label: 'Kalın', size: 9 },
];

const MATH_SYMBOLS = ['+', '−', '×', '÷', '=', '√(', '²', '³', 'π', '∠', '△'];

/** Safe recursive-descent math expression evaluator (no eval/Function). */
function evaluateSafeMath(raw: string): number | null {
  const cleaned = raw
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/π/gi, String(Math.PI))
    .replace(/√\s*\(/g, 'sqrt(')
    .replace(/\s+/g, '');

  if (!cleaned || cleaned.length > 120) return null;
  let pos = 0;

  const parseExpr = (): number => {
    let val = parseTerm();
    while (pos < cleaned.length && (cleaned[pos] === '+' || cleaned[pos] === '-')) {
      const op = cleaned[pos++];
      const rhs = parseTerm();
      val = op === '+' ? val + rhs : val - rhs;
    }
    return val;
  };

  const parseTerm = (): number => {
    let val = parsePower();
    while (pos < cleaned.length && (cleaned[pos] === '*' || cleaned[pos] === '/')) {
      const op = cleaned[pos++];
      const rhs = parsePower();
      if (op === '/') {
        if (rhs === 0) throw new Error('div0');
        val = val / rhs;
      } else {
        val = val * rhs;
      }
    }
    return val;
  };

  const parsePower = (): number => {
    const base = parseUnary();
    if (pos < cleaned.length && cleaned[pos] === '^') {
      pos++;
      const exp = parsePower();
      return Math.pow(base, exp);
    }
    return base;
  };

  const parseUnary = (): number => {
    if (cleaned[pos] === '+') {
      pos++;
      return parseUnary();
    }
    if (cleaned[pos] === '-') {
      pos++;
      return -parseUnary();
    }
    return parsePrimary();
  };

  const parsePrimary = (): number => {
    if (cleaned.slice(pos, pos + 5) === 'sqrt(') {
      pos += 5;
      const inner = parseExpr();
      if (cleaned[pos] !== ')') throw new Error('paren');
      pos++;
      if (inner < 0) throw new Error('sqrt');
      return Math.sqrt(inner);
    }
    if (cleaned[pos] === '(') {
      pos++;
      const inner = parseExpr();
      if (cleaned[pos] !== ')') throw new Error('paren');
      pos++;
      return inner;
    }
    const start = pos;
    while (pos < cleaned.length && ((cleaned[pos] >= '0' && cleaned[pos] <= '9') || cleaned[pos] === '.')) {
      pos++;
    }
    if (start === pos) throw new Error('num');
    const num = Number(cleaned.slice(start, pos));
    if (!Number.isFinite(num)) throw new Error('nan');
    return num;
  };

  try {
    const res = parseExpr();
    if (pos !== cleaned.length || !Number.isFinite(res)) return null;
    return Math.round(res * 100000) / 100000;
  } catch {
    return null;
  }
}

function distanceToSegment(p: BoardPoint, a: BoardPoint, b: BoardPoint): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return Math.hypot(p.x - a.x, p.y - a.y);
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / lenSq));
  return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
}

function isPointNearElement(pt: BoardPoint, el: BoardElement, radius = 16): boolean {
  if (el.tool === 'text' && el.points[0]) {
    const p = el.points[0];
    const width = Math.max(60, (el.text?.length ?? 4) * (el.size * 2.2 + 8));
    return pt.x >= p.x - 10 && pt.x <= p.x + width + 10 && pt.y >= p.y - 26 && pt.y <= p.y + 18;
  }
  if (el.tool === 'rect' && el.points.length >= 2) {
    const [a, b] = [el.points[0], el.points[el.points.length - 1]];
    const minX = Math.min(a.x, b.x);
    const maxX = Math.max(a.x, b.x);
    const minY = Math.min(a.y, b.y);
    const maxY = Math.max(a.y, b.y);
    const c1 = { x: minX, y: minY };
    const c2 = { x: maxX, y: minY };
    const c3 = { x: maxX, y: maxY };
    const c4 = { x: minX, y: maxY };
    return (
      distanceToSegment(pt, c1, c2) <= radius ||
      distanceToSegment(pt, c2, c3) <= radius ||
      distanceToSegment(pt, c3, c4) <= radius ||
      distanceToSegment(pt, c4, c1) <= radius
    );
  }
  if (el.tool === 'circle' && el.points.length >= 2) {
    const [a, b] = [el.points[0], el.points[el.points.length - 1]];
    const r = Math.hypot(b.x - a.x, b.y - a.y);
    const d = Math.hypot(pt.x - a.x, pt.y - a.y);
    return Math.abs(d - r) <= radius;
  }
  if (el.points.length === 1) {
    return Math.hypot(pt.x - el.points[0].x, pt.y - el.points[0].y) <= radius;
  }
  for (let i = 0; i < el.points.length - 1; i++) {
    if (distanceToSegment(pt, el.points[i], el.points[i + 1]) <= radius + el.size) {
      return true;
    }
  }
  return false;
}

function drawElement(ctx: CanvasRenderingContext2D, el: BoardElement) {
  if (el.points.length === 0) return;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = el.color;
  ctx.fillStyle = el.color;

  if (el.tool === 'highlighter') {
    ctx.globalAlpha = 0.34;
    ctx.lineWidth = el.size * 3.4;
  } else {
    ctx.globalAlpha = 1;
    ctx.lineWidth = el.size;
  }

  if (el.tool === 'text' && el.text) {
    const fontSize = Math.round(16 + el.size * 1.4);
    ctx.font = `600 ${fontSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
    ctx.textBaseline = 'middle';
    const lines = el.text.split('\n');
    lines.forEach((line, idx) => {
      ctx.fillText(line, el.points[0].x, el.points[0].y + idx * (fontSize * 1.3));
    });
    ctx.restore();
    return;
  }

  if (el.tool === 'pen' || el.tool === 'highlighter') {
    const pts = el.points;
    ctx.beginPath();
    if (pts.length === 1) {
      ctx.arc(pts[0].x, pts[0].y, Math.max(1.5, ctx.lineWidth / 2), 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length - 1; i++) {
        const midX = (pts[i].x + pts[i + 1].x) / 2;
        const midY = (pts[i].y + pts[i + 1].y) / 2;
        ctx.quadraticCurveTo(pts[i].x, pts[i].y, midX, midY);
      }
      const last = pts[pts.length - 1];
      ctx.lineTo(last.x, last.y);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  const start = el.points[0];
  const end = el.points[el.points.length - 1];

  if (el.tool === 'line') {
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(end.x, end.y);
    ctx.stroke();
  } else if (el.tool === 'arrow') {
    const headLen = Math.max(10, el.size * 2.8);
    const angle = Math.atan2(end.y - start.y, end.x - start.x);
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(end.x, end.y);
    ctx.lineTo(
      end.x - headLen * Math.cos(angle - Math.PI / 6),
      end.y - headLen * Math.sin(angle - Math.PI / 6)
    );
    ctx.moveTo(end.x, end.y);
    ctx.lineTo(
      end.x - headLen * Math.cos(angle + Math.PI / 6),
      end.y - headLen * Math.sin(angle + Math.PI / 6)
    );
    ctx.stroke();
  } else if (el.tool === 'rect') {
    ctx.beginPath();
    ctx.strokeRect(start.x, start.y, end.x - start.x, end.y - start.y);
  } else if (el.tool === 'circle') {
    const radius = Math.hypot(end.x - start.x, end.y - start.y);
    ctx.beginPath();
    ctx.arc(start.x, start.y, radius, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.restore();
}

export const WhiteboardModal: React.FC<WhiteboardModalProps> = ({
  isOpen,
  onClose,
  resolvedDark,
  accentHex,
  lowSystemMode = false,
  elements,
  redoStack,
  onChangeElements,
}) => {
  const [tool, setTool] = useState<BoardTool>('pen');
  const [surface, setSurface] = useState<BoardSurface>('grid');
  const [strokeSize, setStrokeSize] = useState<number>(5);
  const [penColor, setPenColor] = useState<string>(resolvedDark ? '#ffffff' : '#0a0a0a');
  const [draftElement, setDraftElement] = useState<BoardElement | null>(null);
  const [pendingTextPos, setPendingTextPos] = useState<BoardPoint | null>(null);
  const [textDraft, setTextDraft] = useState('');
  const [calcOpen, setCalcOpen] = useState(false);
  const [calcInput, setCalcInput] = useState('');
  const [eraserHover, setEraserHover] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const drawingRef = useRef(false);
  const erasedInDragRef = useRef(false);
  const elementsRef = useRef(elements);
  elementsRef.current = elements;

  const colorPalette = useMemo(
    () => [
      resolvedDark ? '#ffffff' : '#0a0a0a',
      accentHex,
      '#2563eb',
      '#059669',
      '#e11d48',
      '#f59e0b',
      '#a855f7',
    ],
    [resolvedDark, accentHex]
  );

  useEffect(() => {
    if (resolvedDark && (penColor === '#0f172a' || penColor === '#0a0a0a')) {
      setPenColor('#ffffff');
    } else if (!resolvedDark && (penColor === '#f8fafc' || penColor === '#ffffff')) {
      setPenColor('#0a0a0a');
    }
  }, [resolvedDark, penColor]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (pendingTextPos) {
          setPendingTextPos(null);
          setTextDraft('');
        } else {
          onClose();
        }
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z' && !pendingTextPos) {
        e.preventDefault();
        if (elementsRef.current.length > 0) {
          const last = elementsRef.current[elementsRef.current.length - 1];
          onChangeElements(elementsRef.current.slice(0, -1), [last, ...redoStack]);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose, pendingTextPos, redoStack, onChangeElements]);

  const redrawCanvasNow = useCallback(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const rect = wrap.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dpr = lowSystemMode ? 1 : Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.floor(rect.width * dpr);
    const targetH = Math.floor(rect.height * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const ctx =
      canvas.getContext('2d', { alpha: true, desynchronized: true }) ||
      canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, rect.width, rect.height);

    for (const el of elements) {
      drawElement(ctx, el);
    }
    if (draftElement) {
      drawElement(ctx, draftElement);
    }
  }, [elements, draftElement, lowSystemMode]);

  const scheduleRedraw = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      redrawCanvasNow();
    });
  }, [redrawCanvasNow]);

  useEffect(() => {
    if (!isOpen) return;
    scheduleRedraw();
    const wrap = wrapRef.current;
    if (!wrap || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(scheduleRedraw);
    ro.observe(wrap);
    return () => {
      ro.disconnect();
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [isOpen, scheduleRedraw]);

  const getLocalPoint = (e: React.PointerEvent<HTMLCanvasElement>): BoardPoint => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const eraseAt = (pt: BoardPoint) => {
    const current = elementsRef.current;
    const next = current.filter((el) => !isPointNearElement(pt, el, 14 + strokeSize));
    if (next.length !== current.length) {
      erasedInDragRef.current = true;
      onChangeElements(next, []);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const pt = getLocalPoint(e);

    if (tool === 'text') {
      setPendingTextPos(pt);
      setTextDraft('');
      return;
    }

    if (tool === 'eraser') {
      e.currentTarget.setPointerCapture(e.pointerId);
      drawingRef.current = true;
      erasedInDragRef.current = false;
      eraseAt(pt);
      return;
    }

    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    setDraftElement({
      id: `el-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      tool,
      color: penColor,
      size: strokeSize,
      points: [pt],
    });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const pt = getLocalPoint(e);
    if (tool === 'eraser') {
      eraseAt(pt);
      return;
    }
    setDraftElement((prev) => {
      if (!prev) return null;
      if (prev.tool === 'pen' || prev.tool === 'highlighter') {
        return { ...prev, points: [...prev.points, pt] };
      }
      return { ...prev, points: [prev.points[0], pt] };
    });
  };

  const finishStroke = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    if (draftElement) {
      onChangeElements([...elements, draftElement], []);
      setDraftElement(null);
    }
  };

  const handleCommitText = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!pendingTextPos) return;
    const trimmed = textDraft.trim();
    if (trimmed) {
      const el: BoardElement = {
        id: `txt-${Date.now()}`,
        tool: 'text',
        color: penColor,
        size: strokeSize,
        points: [pendingTextPos],
        text: trimmed,
      };
      onChangeElements([...elements, el], []);
    }
    setPendingTextPos(null);
    setTextDraft('');
  };

  const calcResult = useMemo(() => evaluateSafeMath(calcInput), [calcInput]);

  const handleStampCalculation = () => {
    const trimmed = calcInput.trim();
    if (!trimmed) return;
    const wrap = wrapRef.current;
    const w = wrap?.clientWidth ?? 480;
    const h = wrap?.clientHeight ?? 320;
    const offset = (elements.filter((el) => el.tool === 'text').length % 5) * 32;
    const label = calcResult !== null ? `${trimmed} = ${calcResult}` : trimmed;
    const el: BoardElement = {
      id: `calc-${Date.now()}`,
      tool: 'text',
      color: penColor,
      size: Math.max(5, strokeSize),
      points: [{ x: Math.min(w - 180, 44 + offset), y: Math.min(h - 40, 56 + offset) }],
      text: label,
    };
    onChangeElements([...elements, el], []);
  };

  const handleUndo = () => {
    if (elements.length === 0) return;
    const last = elements[elements.length - 1];
    onChangeElements(elements.slice(0, -1), [last, ...redoStack]);
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const [first, ...rest] = redoStack;
    onChangeElements([...elements, first], rest);
  };

  const handleClear = () => {
    if (elements.length === 0) return;
    onChangeElements([], [...elements, ...redoStack]);
  };

  const handleDownloadPng = () => {
    const src = canvasRef.current;
    if (!src) return;
    const out = document.createElement('canvas');
    out.width = src.width;
    out.height = src.height;
    const ctx = out.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = resolvedDark ? '#0b1020' : '#ffffff';
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.drawImage(src, 0, 0);
    const link = document.createElement('a');
    link.download = `dersnotu-tahta-${Date.now()}.png`;
    link.href = out.toDataURL('image/png');
    link.click();
  };

  const surfaceStyle = useMemo<React.CSSProperties>(() => {
    const lineColor = resolvedDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.09)';
    if (surface === 'grid') {
      return {
        backgroundImage: `linear-gradient(to right, ${lineColor} 1px, transparent 1px), linear-gradient(to bottom, ${lineColor} 1px, transparent 1px)`,
        backgroundSize: '28px 28px',
      };
    }
    if (surface === 'lined') {
      return {
        backgroundImage: `linear-gradient(to bottom, transparent 31px, ${lineColor} 32px)`,
        backgroundSize: '100% 32px',
      };
    }
    if (surface === 'dots') {
      return {
        backgroundImage: `radial-gradient(${resolvedDark ? 'rgba(255,255,255,0.22)' : 'rgba(15,23,42,0.22)'} 1.2px, transparent 1.2px)`,
        backgroundSize: '24px 24px',
      };
    }
    if (surface === 'solid') {
      return {
        backgroundColor: resolvedDark ? '#090d18' : '#ffffff',
      };
    }
    return {};
  }, [surface, resolvedDark]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="whiteboard-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[65] flex items-center justify-center p-2 sm:p-4 md:p-5 bg-slate-900/[0.08] dark:bg-black/30"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Tahta Modu"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 14 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full max-w-[1320px] max-h-[94dvh] rounded-3xl liquid-glass-panel shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Top Toolbar */}
            <div className="px-3 sm:px-4 py-2.5 border-b border-[var(--glass-border-outer)] flex flex-wrap items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl accent-bg flex items-center justify-center shrink-0 shadow-xs">
                  <PenTool className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <h2 className="font-display text-sm sm:text-base font-bold text-[var(--text-primary)] leading-tight truncate">
                    Tahta Modu
                  </h2>
                  <p className="hidden sm:block text-[11px] text-[var(--text-secondary)]">
                    Çizim yap, şekil oluştur, hızlı işlem hesaplayıp tahtaya yaz
                  </p>
                </div>
              </div>

              {/* Board Surface Switcher + Quick Actions */}
              <div className="flex items-center gap-1.5 flex-wrap">
                <div className="flex items-center gap-0.5 p-1 rounded-xl liquid-glass-subtle">
                  {(
                    [
                      { id: 'glass', label: 'Cam' },
                      { id: 'grid', label: 'Kareli' },
                      { id: 'lined', label: 'Çizgili' },
                      { id: 'dots', label: 'Noktalı' },
                      { id: 'solid', label: 'Mat' },
                    ] as const
                  ).map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSurface(s.id)}
                      className={`min-h-[30px] px-2 sm:px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${
                        surface === s.id
                          ? 'accent-bg'
                          : 'text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setCalcOpen((v) => !v)}
                  className={`min-h-[36px] px-2.5 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 border transition-colors whitespace-nowrap ${
                    calcOpen
                      ? 'accent-bg border-transparent'
                      : 'liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)]'
                  }`}
                >
                  <Calculator className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">İşlem / Hesap</span>
                </button>

                <button
                  type="button"
                  onClick={handleUndo}
                  disabled={elements.length === 0}
                  title="Geri Al (Ctrl+Z)"
                  aria-label="Geri Al"
                  className="w-9 h-9 rounded-xl liquid-glass-subtle flex items-center justify-center text-[var(--text-primary)] disabled:opacity-35"
                >
                  <Undo2 className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleRedo}
                  disabled={redoStack.length === 0}
                  title="İleri Al"
                  aria-label="İleri Al"
                  className="w-9 h-9 rounded-xl liquid-glass-subtle flex items-center justify-center text-[var(--text-primary)] disabled:opacity-35"
                >
                  <Redo2 className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleDownloadPng}
                  title="Çizimi PNG İndir"
                  aria-label="Çizimi PNG İndir"
                  className="w-9 h-9 rounded-xl liquid-glass-subtle flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--accent)]"
                >
                  <Download className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleClear}
                  disabled={elements.length === 0}
                  title="Tahtayı Temizle"
                  aria-label="Tahtayı Temizle"
                  className="w-9 h-9 rounded-xl liquid-glass-subtle flex items-center justify-center text-rose-500 disabled:opacity-35"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Tahta Modunu Kapat"
                  className="w-9 h-9 rounded-xl liquid-glass-subtle flex items-center justify-center text-[var(--text-primary)] hover:bg-black/10 dark:hover:bg-white/10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Optional Quick Math Calculator & Symbol Strip */}
            <AnimatePresence initial={false}>
              {calcOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden border-b border-[var(--glass-border-outer)] shrink-0"
                >
                  <div className="px-3 sm:px-4 py-2.5 flex flex-col md:flex-row items-stretch md:items-center gap-2.5">
                    <div className="flex-1 flex items-center gap-2">
                      <input
                        type="text"
                        value={calcInput}
                        onChange={(e) => setCalcInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleStampCalculation();
                          }
                        }}
                        placeholder="İşlem yaz: örn. (12^2 + 5^2) veya sqrt(144) * 3"
                        className="flex-1 h-9 px-3 rounded-xl text-xs font-math liquid-glass-subtle text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/65 focus:outline-none focus:border-[var(--accent)]"
                      />
                      <div className="min-w-[76px] h-9 px-3 rounded-xl liquid-glass-subtle flex items-center justify-center font-math text-xs font-bold accent-text tabular-nums shrink-0">
                        {calcResult !== null ? `= ${calcResult}` : '—'}
                      </div>
                      <button
                        type="button"
                        onClick={handleStampCalculation}
                        disabled={!calcInput.trim()}
                        className="h-9 px-3 rounded-xl text-xs font-semibold accent-bg whitespace-nowrap shrink-0 disabled:opacity-45"
                      >
                        Tahtaya Yaz
                      </button>
                    </div>

                    <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
                      {MATH_SYMBOLS.map((sym) => (
                        <button
                          key={sym}
                          type="button"
                          onClick={() => {
                            if (pendingTextPos) {
                              setTextDraft((v) => v + sym);
                            } else {
                              setCalcInput((v) => v + sym);
                            }
                          }}
                          className="w-8 h-8 rounded-lg liquid-glass-subtle text-xs font-math font-bold text-[var(--text-primary)] hover:border-[var(--accent)] shrink-0"
                        >
                          {sym}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Main Drawing Canvas Surface */}
            <div
              ref={wrapRef}
              style={surfaceStyle}
              className={`relative flex-1 min-h-0 overflow-hidden select-none ${
                surface === 'glass' ? 'bg-transparent' : ''
              }`}
            >
              {elements.length === 0 && !draftElement && !pendingTextPos && (
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1.5 text-center px-6 opacity-75">
                  <Grid3X3 className="w-7 h-7 accent-text opacity-85" />
                  <p className="text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                    Parmağınla, kalemle veya fareyle çizim yap ya da işlem çöz
                  </p>
                  <p className="text-[11px] text-[var(--text-secondary)]">
                    Alttaki araç çubuğundan kalem, şekil, yazı ve renk seçebilirsin
                  </p>
                </div>
              )}

              <canvas
                ref={canvasRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={finishStroke}
                onPointerCancel={finishStroke}
                onMouseEnter={() => tool === 'eraser' && setEraserHover(true)}
                onMouseLeave={() => setEraserHover(false)}
                style={{ touchAction: 'none' }}
                className={`w-full h-full block ${
                  tool === 'text'
                    ? 'cursor-text'
                    : tool === 'eraser'
                    ? eraserHover
                      ? 'cursor-cell'
                      : 'cursor-crosshair'
                    : 'cursor-crosshair'
                }`}
              />

              {/* Floating Text / Equation Input Box */}
              {pendingTextPos && (
                <form
                  onSubmit={handleCommitText}
                  style={{
                    left: Math.max(12, Math.min(pendingTextPos.x, (wrapRef.current?.clientWidth ?? 400) - 240)),
                    top: Math.max(12, Math.min(pendingTextPos.y - 20, (wrapRef.current?.clientHeight ?? 300) - 64)),
                  }}
                  className="absolute z-20 flex items-center gap-1.5 p-1.5 rounded-xl liquid-glass-elevated shadow-xl border border-[var(--accent)]"
                >
                  <input
                    autoFocus
                    type="text"
                    value={textDraft}
                    onChange={(e) => setTextDraft(e.target.value)}
                    placeholder="Not veya denklem yaz..."
                    className="w-44 sm:w-56 h-8 px-2.5 rounded-lg text-xs font-medium bg-transparent text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/65 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-8 px-2.5 rounded-lg text-xs font-semibold accent-bg shrink-0"
                  >
                    Ekle
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPendingTextPos(null);
                      setTextDraft('');
                    }}
                    aria-label="İptal"
                    className="w-7 h-8 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-rose-500"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>

            {/* Bottom Floating Liquid Glass Tool Dock */}
            <div className="px-3 sm:px-4 py-2.5 border-t border-[var(--glass-border-outer)] flex flex-wrap items-center justify-between gap-2.5 shrink-0">
              {/* Tool Buttons */}
              <div className="flex items-center gap-1 overflow-x-auto no-scrollbar p-1 rounded-xl liquid-glass-subtle">
                {(
                  [
                    { id: 'pen', label: 'Kalem', icon: PenTool },
                    { id: 'highlighter', label: 'Fosforlu', icon: Highlighter },
                    { id: 'line', label: 'Çizgi', icon: Minus },
                    { id: 'arrow', label: 'Ok', icon: ArrowUpRight },
                    { id: 'rect', label: 'Kare', icon: Square },
                    { id: 'circle', label: 'Çember', icon: CircleIcon },
                    { id: 'text', label: 'Yazı', icon: Type },
                    { id: 'eraser', label: 'Silgi', icon: Eraser },
                  ] as const
                ).map((item) => {
                  const Icon = item.icon;
                  const active = tool === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setTool(item.id);
                        setPendingTextPos(null);
                      }}
                      title={item.label}
                      className={`min-h-[36px] px-2.5 py-1.5 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
                        active
                          ? 'accent-bg shadow-xs'
                          : 'text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span className="hidden md:inline">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Colors & Stroke Size */}
              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center gap-1.5">
                  {colorPalette.map((hex) => {
                    const active = penColor.toLowerCase() === hex.toLowerCase();
                    return (
                      <button
                        key={hex}
                        type="button"
                        onClick={() => {
                          setPenColor(hex);
                          if (tool === 'eraser') setTool('pen');
                        }}
                        aria-label={`Renk ${hex}`}
                        className={`w-6 h-6 rounded-full border transition-transform ${
                          active
                            ? 'ring-2 ring-[var(--accent)] ring-offset-1 dark:ring-offset-slate-900 scale-110 border-white'
                            : 'border-black/15 dark:border-white/25'
                        }`}
                        style={{ backgroundColor: hex }}
                      />
                    );
                  })}
                </div>

                <div className="flex items-center gap-1 p-1 rounded-xl liquid-glass-subtle">
                  {STROKE_SIZES.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setStrokeSize(s.size)}
                      className={`min-h-[30px] px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap ${
                        strokeSize === s.size
                          ? 'accent-bg'
                          : 'text-[var(--text-primary)]'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
