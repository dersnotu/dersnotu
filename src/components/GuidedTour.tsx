import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, Compass, SkipForward, X } from 'lucide-react';

interface TourStepItem {
  selector: string;
  title: string;
  description: string;
}

const TOUR_STEPS: TourStepItem[] = [
  {
    selector: '[data-tour="logo"]',
    title: 'dersnotu Logosu & Ana Menü',
    description:
      'İmleci logonun üzerine getirdiğinde Ana Sayfa simgesine dönüşür; tıkladığında istediğin an tüm derslerin yer aldığı ana ekrana dönersin.',
  },
  {
    selector: '[data-tour="search"], [data-tour="mobile-search"]',
    title: 'Anlık Konu, Formül & Kelime Arama',
    description:
      'Buradan (veya ⌘K / Ctrl+K kısayoluyla) tüm 8. sınıf derslerini, kavramları, formülleri ve İngilizce kelimeleri saniyeler içinde bulabilirsin.',
  },
  {
    selector: '[data-tour="mobile-menu"]',
    title: 'Sol Filtre & Ünite Paneli',
    description:
      'Üç çizgi düğmesine tıklayarak tüm cihazlarda açılır ünite paneline ulaşabilir; ders seçimi, favoriler ve günlük hedefinle ilerlemeni takip edebilirsin.',
  },
  {
    selector: '[data-tour="lessons"]',
    title: 'Ders Notları, Kavram Haritası & PDF',
    description:
      '6 ana dersin özetlerini, altın anahtar ipuçlarını ve İngilizce ünite kelimelerini inceleyebilir; notları ve testleri beyaz kağıt PDF indirebilirsin.',
  },
  {
    selector: '[data-tour="quiz-start"]',
    title: 'Test Başlatma & LGS Denemeleri',
    description:
      'Tek dokunuşla ünite testini, genel karma LGS denemesini veya İngilizce tam kelime testini başlatıp anında çözümlü sonuç görebilirsin.',
  },
  {
    selector: '[data-tour="whiteboard"]',
    title: 'Tahta Modu (Çizim & İşlem)',
    description:
      'Cam, kareli, çizgili ve noktalı yüzeylerde kalem, şekil, metin ve yerleşik matematik hesaplayıcıyla işlem yapabilirsin; aktif test çözerken bile açılır!',
  },
  {
    selector: '[data-tour="study-schedule"], [data-tour="sidebar-study-schedule"]',
    title: 'Etkileşimli Ders Programı',
    description:
      'Haftalık çalışma takvimini yönet! Günlük hedefler belirle, ders ve test etkinlikleri ekle, tek tıkla süreyi başlatıp doğrudan ilgili konuya veya teste odaklan.',
  },
  {
    selector: '[data-tour="pomodoro"]',
    title: 'Pomodoro Odak Müziği',
    description:
      'Masaüstünde üzerine gelince genişler, telefonda doğrudan liste açılır: kaliteli odak seslerini seçebilir veya kendi YouTube odak linklerini ekleyebilirsin.',
  },
  {
    selector: '[data-tour="timer"]',
    title: 'Çalışma Zamanlayıcısı',
    description:
      'Geri sayım veya kronometre başlat! Çalışırken süreyi canlı gösterir, süre dolduğunda üstte kırmızı kapatma düğmesi çıkar.',
  },
  {
    selector: '[data-tour="fullscreen"]',
    title: 'Tam Ekran Modu',
    description:
      'Mobil, tablet ve bilgisayarda tek dokunuşla tam ekran çalışma moduna geçip dikkatin dağılmadan odaklanabilirsin.',
  },
  {
    selector: '[data-tour="about"]',
    title: 'Hakkımızda & İletişim',
    description:
      'Platform hakkında detaylı bilgiye ve iletişim kanallarına buradan ulaşabilirsin.',
  },
  {
    selector: '[data-tour="settings"]',
    title: 'Ayarlar & Duvar Kağıtları',
    description:
      'Görünüm modu, saf renksiz cam modu, duvar kağıdına göre otomatik uyarlanan vurgu rengi, sesler ve fabrika sıfırlama burada yer alır.',
  },
  {
    selector: '[data-tour="ai"]',
    title: 'Yapay Zeka Konu Asistanı (AI Beta)',
    description:
      'Anlamadığın konuyu sağ alttaki asistana sorabilir veya hızlı özet isteyebilirsin. Her cihaza özel günlük 15 soru sorma hakkın bulunur.',
  },
];

interface GuidedTourProps {
  isOpen: boolean;
  onClose: () => void;
}

interface TargetRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

function findVisibleTourElement(selector: string): HTMLElement | null {
  const candidates = document.querySelectorAll<HTMLElement>(selector);
  const vw = document.documentElement.clientWidth || window.innerWidth;
  for (const el of candidates) {
    const style = window.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden') continue;
    const r = el.getBoundingClientRect();
    if (r.width >= 8 && r.height >= 8 && r.right > 12 && r.left < vw - 12) {
      return el;
    }
  }
  return null;
}

export const GuidedTour: React.FC<GuidedTourProps> = ({ isOpen, onClose }) => {
  const [stepIdx, setStepIdx] = useState(0);
  const [targetRect, setTargetRect] = useState<TargetRect | null>(null);

  useEffect(() => {
    if (isOpen) {
      setStepIdx(0);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const updateRect = () => {
      const current = TOUR_STEPS[stepIdx];
      const el = findVisibleTourElement(current.selector);
      if (!el) {
        setTargetRect(null);
        return;
      }
      const r = el.getBoundingClientRect();
      const vw = document.documentElement.clientWidth || window.innerWidth;
      const vh = document.documentElement.clientHeight || window.innerHeight;
      if (
        r.width < 8 ||
        r.height < 8 ||
        r.right <= 12 ||
        r.left >= vw - 12 ||
        r.bottom <= 0 ||
        r.top >= vh
      ) {
        setTargetRect(null);
        return;
      }
      setTargetRect({
        top: r.top - 6,
        left: r.left - 6,
        width: r.width + 12,
        height: r.height + 12,
      });
    };

    const current = TOUR_STEPS[stepIdx];
    const targetEl = findVisibleTourElement(current.selector);
    if (targetEl) {
      const rect = targetEl.getBoundingClientRect();
      if (rect.top < 72 || rect.bottom > window.innerHeight - 24) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }

    updateRect();
    const rafId = window.requestAnimationFrame(updateRect);
    const settleId = window.setTimeout(updateRect, 260);
    const settleId2 = window.setTimeout(updateRect, 520);
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' && targetEl
        ? new ResizeObserver(updateRect)
        : null;
    if (resizeObserver && targetEl) {
      resizeObserver.observe(targetEl);
    }
    window.addEventListener('resize', updateRect);
    window.addEventListener('scroll', updateRect, true);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(settleId);
      window.clearTimeout(settleId2);
      resizeObserver?.disconnect();
      window.removeEventListener('resize', updateRect);
      window.removeEventListener('scroll', updateRect, true);
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, stepIdx, onClose]);

  if (!isOpen) return null;

  const currentStep = TOUR_STEPS[stepIdx];
  const isLast = stepIdx === TOUR_STEPS.length - 1;

  const vw =
    typeof document !== 'undefined' && document.documentElement.clientWidth
      ? document.documentElement.clientWidth
      : typeof window !== 'undefined'
      ? window.innerWidth
      : 1280;
  const vh =
    typeof document !== 'undefined' && document.documentElement.clientHeight
      ? document.documentElement.clientHeight
      : typeof window !== 'undefined'
      ? window.innerHeight
      : 800;

  // Clamp target rectangle safely inside viewport bounds
  const hole = targetRect
    ? {
        top: Math.max(0, targetRect.top),
        left: Math.max(0, targetRect.left),
        right: Math.min(vw, targetRect.left + targetRect.width),
        bottom: Math.min(vh, targetRect.top + targetRect.height),
      }
    : null;

  const holeWidth = hole ? Math.max(0, hole.right - hole.left) : 0;
  const holeHeight = hole ? Math.max(0, hole.bottom - hole.top) : 0;

  // Build exact rounded-rectangle (r=16 matching rounded-2xl) SVG evenodd cutout mask
  let backdropMaskStyle: React.CSSProperties | undefined;
  if (hole && holeWidth > 0 && holeHeight > 0) {
    const r = Math.min(16, holeWidth / 2, holeHeight / 2);
    const x = hole.left;
    const y = hole.top;
    const w = holeWidth;
    const h = holeHeight;
    const pathD = [
      `M0 0 H${vw} V${vh} H0 Z`,
      `M${x + r} ${y}`,
      `H${x + w - r}`,
      `A${r} ${r} 0 0 1 ${x + w} ${y + r}`,
      `V${y + h - r}`,
      `A${r} ${r} 0 0 1 ${x + w - r} ${y + h}`,
      `H${x + r}`,
      `A${r} ${r} 0 0 1 ${x} ${y + h - r}`,
      `V${y + r}`,
      `A${r} ${r} 0 0 1 ${x + r} ${y} Z`,
    ].join(' ');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${vw}" height="${vh}" viewBox="0 0 ${vw} ${vh}"><path fill="white" fill-rule="evenodd" d="${pathD}"/></svg>`;
    const maskUrl = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
    backdropMaskStyle = {
      WebkitMaskImage: maskUrl,
      maskImage: maskUrl,
      WebkitMaskRepeat: 'no-repeat',
      maskRepeat: 'no-repeat',
      WebkitMaskSize: `${vw}px ${vh}px`,
      maskSize: `${vw}px ${vh}px`,
    };
  }

  // Place tour card at top if target is in the lower portion of the viewport
  const dockCardTop = hole ? hole.bottom > vh * 0.62 : false;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[75] pointer-events-auto">
        {/* Single blurred dim overlay with rounded-2xl SVG cutout so corners are seamless */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={backdropMaskStyle}
          className="fixed inset-0 bg-slate-900/35 dark:bg-slate-950/55 backdrop-blur-[4px]"
        />

        {/* Spotlight highlight ring hugging the exact rounded-2xl cutout */}
        {hole && holeWidth > 0 && holeHeight > 0 && (
          <motion.div
            key={`spot-${stepIdx}`}
            initial={{
              opacity: 0,
              top: hole.top,
              left: hole.left,
              width: holeWidth,
              height: holeHeight,
            }}
            animate={{
              opacity: 1,
              top: hole.top,
              left: hole.left,
              width: holeWidth,
              height: holeHeight,
            }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            className="fixed rounded-2xl border-2 border-[var(--accent)] shadow-[0_0_22px_var(--accent-glow)] pointer-events-none z-10"
          />
        )}

        {/* Tour Card (auto-docks top/bottom to stay clear of target element) */}
        <motion.div
          key={`tour-card-${stepIdx}`}
          initial={{ opacity: 0, y: dockCardTop ? -14 : 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: dockCardTop ? -10 : 12, scale: 0.96 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className={`fixed left-1/2 -translate-x-1/2 z-20 w-[calc(100vw-1.5rem)] max-w-md rounded-3xl liquid-glass-panel shadow-2xl p-5 space-y-4 ${
            dockCardTop ? 'top-20 sm:top-24' : 'bottom-6'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-xl accent-bg flex items-center justify-center shrink-0">
                <Compass className="w-4 h-4" />
              </span>
              <span className="text-xs font-bold accent-text tabular-nums">
                Arayüz Turu · Adım {stepIdx + 1} / {TOUR_STEPS.length}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Eğiticiyi kapat"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="rounded-2xl liquid-glass-subtle p-4 space-y-1.5">
            <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
              {currentStep.title}
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              {currentStep.description}
            </p>
          </div>

          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-semibold text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10 flex items-center gap-1"
            >
              <SkipForward className="w-3.5 h-3.5" />
              <span>Eğiticiyi Atla</span>
            </button>

            <div className="flex items-center gap-2">
              {stepIdx > 0 && (
                <button
                  type="button"
                  onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                  className="min-h-[40px] px-3 py-1.5 rounded-xl liquid-glass-subtle text-xs font-semibold text-[var(--text-primary)] flex items-center gap-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Geri</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  if (isLast) {
                    onClose();
                  } else {
                    setStepIdx((i) => i + 1);
                  }
                }}
                className="min-h-[40px] px-4 py-1.5 rounded-xl accent-bg text-xs font-bold flex items-center gap-1.5"
              >
                {isLast ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Bitir</span>
                  </>
                ) : (
                  <>
                    <span>Sonraki</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
