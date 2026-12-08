import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  Monitor,
  Moon,
  SkipForward,
  Sparkles,
  Sun,
  User,
} from 'lucide-react';
import { BACKGROUNDS } from '../data/backgrounds';
import { ThemeSettings } from '../types/curriculum';
import { GlassSwitch } from './GlassSwitch';

const DISCOVERY_OPTIONS = [
  'YouTube',
  'Instagram / TikTok',
  'Arkadaş Tavsiyesi',
  'Öğretmenim Önerdi',
  'Google Arama',
  'Diğer',
];

interface OnboardingFlowProps {
  isOpen: boolean;
  theme: ThemeSettings;
  resolvedDark: boolean;
  dailyGoal: number;
  initialName?: string;
  onChangeTheme: (next: ThemeSettings) => void;
  onChangeDailyGoal: (goal: number) => void;
  onFinish: (result: {
    studentName: string;
    discoverySource: string;
    startTour: boolean;
  }) => void;
  onIntroComplete?: () => void;
}

type IntroPhase = 'center' | 'split' | 'fly-corner' | 'done';
type SetupStep = 'welcome' | 'name' | 'discovery' | 'theme' | 'ready';

export const OnboardingFlow: React.FC<OnboardingFlowProps> = ({
  isOpen,
  theme,
  resolvedDark,
  dailyGoal,
  initialName = '',
  onChangeTheme,
  onChangeDailyGoal,
  onFinish,
  onIntroComplete,
}) => {
  const [introPhase, setIntroPhase] = useState<IntroPhase>('center');
  const [step, setStep] = useState<SetupStep>('welcome');
  const [studentName, setStudentName] = useState(initialName);
  const [discoverySource, setDiscoverySource] = useState('Arkadaş Tavsiyesi');
  const [nameError, setNameError] = useState(false);
  const onIntroCompleteRef = useRef(onIntroComplete);
  onIntroCompleteRef.current = onIntroComplete;

  // Reset & play black-screen logo -> slide left -> wordmark -> shrink to top-left corner intro
  useEffect(() => {
    if (!isOpen) return;
    setIntroPhase('center');
    setStep('welcome');
    setStudentName(initialName);
    setNameError(false);

    const t1 = window.setTimeout(() => setIntroPhase('split'), 650);
    const t2 = window.setTimeout(() => setIntroPhase('fly-corner'), 1550);
    const t3 = window.setTimeout(() => setIntroPhase('done'), 2200);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [isOpen, initialName]);

  useEffect(() => {
    if (isOpen && introPhase === 'done') {
      onIntroCompleteRef.current?.();
    }
  }, [isOpen, introPhase]);

  if (!isOpen) return null;

  const handleNameNext = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!studentName.trim()) {
      setNameError(true);
      return;
    }
    setNameError(false);
    setStep('discovery');
  };

  const stepOrder: SetupStep[] = ['welcome', 'name', 'discovery', 'theme', 'ready'];
  const currentStepIdx = stepOrder.indexOf(step);

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-hidden">
      {/* Phase 1-3: Black-screen cinematic logo intro -> slide left -> reveal dersnotu -> shrink to top-left */}
      <AnimatePresence>
        {introPhase !== 'done' && (
          <motion.div
            key="onboarding-black-intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setIntroPhase('done')}
            className="fixed inset-0 z-20 bg-black flex items-center justify-center cursor-pointer select-none"
          >
            <motion.div
              layout
              initial={{ scale: 0.72, opacity: 0 }}
              animate={
                introPhase === 'center'
                  ? { scale: 1.15, opacity: 1, x: 0, y: 0 }
                  : introPhase === 'split'
                  ? { scale: 1.05, opacity: 1, x: -10, y: 0 }
                  : {
                      scale: 0.56,
                      opacity: 0,
                      x: '-38vw',
                      y: '-40vh',
                    }
              }
              transition={{ type: 'spring', stiffness: 210, damping: 24 }}
              className="flex items-center gap-3.5"
            >
              <motion.span
                layout
                className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-zinc-900 via-black to-zinc-950 border border-white/25 backdrop-blur-xl flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),inset_0_-2px_6px_rgba(0,0,0,0.85),0_12px_36px_rgba(0,0,0,0.9),0_0_32px_var(--accent-glow)] overflow-hidden shrink-0"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/30 via-white/5 to-transparent opacity-85"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-5 -left-5 w-12 h-12 rounded-full bg-white/25 blur-md"
                />
                <BookOpen className="relative z-10 w-8 h-8 text-white drop-shadow-[0_2px_8px_rgba(255,255,255,0.28)]" />
              </motion.span>

              <AnimatePresence>
                {(introPhase === 'split' || introPhase === 'fly-corner') && (
                  <motion.div
                    key="intro-wordmark"
                    initial={{ width: 0, opacity: 0, x: -12 }}
                    animate={{ width: 'auto', opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden whitespace-nowrap"
                  >
                    <div className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                      dersnotu
                    </div>
                    <div className="text-xs font-medium text-white/80">
                      LGS 8. Sınıf Çalışma Merkezi
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            <span className="absolute bottom-8 text-xs text-white/40">
              Devam etmek için dokun
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop after intro - lighter during theme selection so changes are visible */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={`fixed inset-0 transition-all duration-300 ${
          step === 'theme'
            ? 'bg-slate-900/12 dark:bg-slate-950/25 backdrop-blur-[1.5px]'
            : 'bg-slate-900/20 dark:bg-slate-950/45 backdrop-blur-[3px]'
        }`}
      />

      {/* Setup Card */}
      {introPhase === 'done' && (
        <motion.div
          key="onboarding-card"
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-[calc(100vw-1.5rem)] max-w-lg rounded-3xl liquid-glass-panel shadow-2xl p-5 sm:p-7 space-y-5 max-h-[90dvh] overflow-y-auto"
        >
          {/* Top Brand Header + Step Dots */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-zinc-900 via-black to-zinc-950 border border-white/25 backdrop-blur-xl flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.38),0_4px_14px_rgba(0,0,0,0.45)] overflow-hidden shrink-0">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-transparent"
                />
                <BookOpen className="relative z-10 w-4 h-4 text-white" />
              </span>
              <div>
                <div className="font-display text-sm font-bold text-[var(--text-primary)] leading-tight">
                  dersnotu Kurulum
                </div>
                <div className="text-[11px] text-[var(--text-secondary)] tabular-nums">
                  Adım {currentStepIdx + 1} / {stepOrder.length}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {stepOrder.map((s, idx) => (
                <span
                  key={s}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === currentStepIdx
                      ? 'w-6 accent-bg'
                      : idx < currentStepIdx
                      ? 'w-2.5 bg-[var(--accent)]/60'
                      : 'w-2 bg-black/20 dark:bg-white/25'
                  }`}
                />
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {step === 'welcome' && (
              <motion.div
                key="step-welcome"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.22 }}
                className="space-y-5"
              >
                <div className="rounded-2xl liquid-glass-subtle p-5 space-y-3">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold accent-text">
                    <Sparkles className="w-4 h-4" />
                    <span>Hoş Geldin</span>
                  </div>
                  <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] leading-tight">
                    dersnotu’ya Hoş Geldin!
                  </h1>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    8. sınıf LGS tüm ders notları, kavram haritaları, haftalık etkileşimli ders programı,
                    beyaz kağıt PDF çıktıları, çözümlü testler ve yapay zeka konu asistanı burada seni bekliyor.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setStep('name')}
                  className="w-full min-h-[48px] rounded-xl accent-bg text-sm font-bold flex items-center justify-center gap-2 shadow-sm"
                >
                  <span>Devam Et</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}

            {step === 'name' && (
              <motion.form
                key="step-name"
                onSubmit={handleNameNext}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.22 }}
                className="space-y-5"
              >
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold accent-text">
                    <User className="w-4 h-4" />
                    <span>Kişiselleştirme</span>
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                    Adın nedir?
                  </h2>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                    Ana ekranda ve indireceğin PDF çalışma kağıtlarında isminle hitap edelim.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <input
                    type="text"
                    autoFocus
                    value={studentName}
                    onChange={(e) => {
                      setStudentName(e.target.value);
                      if (nameError) setNameError(false);
                    }}
                    placeholder="Adını yaz (örn. Ahmet)"
                    className="w-full h-12 px-4 rounded-xl text-sm font-medium liquid-glass-subtle text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/65 focus:outline-none focus:border-[var(--accent)]"
                  />
                  {nameError && (
                    <p className="text-xs text-rose-500 dark:text-rose-400 font-medium">
                      Lütfen devam etmek için adını yaz.
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setStep('welcome')}
                    className="min-h-[46px] px-4 rounded-xl liquid-glass-subtle text-xs font-semibold text-[var(--text-primary)] flex items-center gap-1"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Geri</span>
                  </button>
                  <button
                    type="submit"
                    className="flex-1 min-h-[46px] rounded-xl accent-bg text-sm font-bold flex items-center justify-center gap-2"
                  >
                    <span>Devam Et</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.form>
            )}

            {step === 'discovery' && (
              <motion.div
                key="step-discovery"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.22 }}
                className="space-y-5"
              >
                <div className="space-y-1.5">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                    Bu uygulamayı nereden duydun?
                  </h2>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                    Bizi nereden gördüğünü seçip hemen tema ayarlarına geçebilirsin.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {DISCOVERY_OPTIONS.map((opt) => {
                    const selected = discoverySource === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setDiscoverySource(opt)}
                        className={`min-h-[46px] px-3 py-2 rounded-xl text-xs font-semibold border text-left flex items-center justify-between gap-2 transition-all ${
                          selected
                            ? 'accent-bg border-transparent shadow-sm'
                            : 'liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)]/50'
                        }`}
                      >
                        <span className="truncate">{opt}</span>
                        {selected && <Check className="w-3.5 h-3.5 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setStep('name')}
                    className="min-h-[46px] px-4 rounded-xl liquid-glass-subtle text-xs font-semibold text-[var(--text-primary)] flex items-center gap-1"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Geri</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep('theme')}
                    className="flex-1 min-h-[46px] rounded-xl accent-bg text-sm font-bold flex items-center justify-center gap-2"
                  >
                    <span>Devam Et</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 'theme' && (
              <motion.div
                key="step-theme"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.22 }}
                className="space-y-4"
              >
                <div className="space-y-1">
                  <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                    Görünüm ve Tema Ayarların
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Başlangıçta cihaz teman ({resolvedDark ? 'Koyu' : 'Açık'}) kullanılır; buradan dilediğin gibi özelleştirebilirsin.
                  </p>
                </div>

                {/* Tema Modu */}
                <div className="rounded-2xl liquid-glass-subtle p-3 space-y-2">
                  <div className="text-xs font-bold text-[var(--text-primary)]">
                    Görünüm Modu
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { id: 'system', label: 'Cihaz', icon: Monitor },
                      { id: 'light', label: 'Açık', icon: Sun },
                      { id: 'dark', label: 'Koyu', icon: Moon },
                    ].map((m) => {
                      const Icon = m.icon;
                      const active = theme.mode === m.id;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() =>
                            onChangeTheme({
                              ...theme,
                              mode: m.id as ThemeSettings['mode'],
                            })
                          }
                          className={`min-h-[38px] rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border ${
                            active
                              ? 'accent-bg border-transparent'
                              : 'liquid-glass-subtle text-[var(--text-primary)]'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                          <span>{m.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Cam & Duvar Kağıdı Listesi */}
                <div className="rounded-2xl liquid-glass-subtle p-3 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[var(--text-primary)]">
                      Saf Renksiz Cam Modu
                    </span>
                    <GlassSwitch
                      checked={Boolean(theme.pureGlass)}
                      onChange={(checked) =>
                        onChangeTheme({ ...theme, pureGlass: checked })
                      }
                      ariaLabel="Saf Renksiz Cam Modu"
                    />
                  </div>

                  <div className="pt-1.5 border-t border-[var(--glass-border-outer)] space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--text-primary)]">
                      <span>Tüm Temalar &amp; Duvar Kağıtları</span>
                      <span className="text-[10px] text-[var(--text-secondary)]">
                        Kaydır → ({BACKGROUNDS.length + (theme.customWallpapers?.length ?? 0)})
                      </span>
                    </div>
                    <div className="flex items-center gap-2 overflow-x-auto pb-1.5 snap-x">
                      {(theme.customWallpapers ?? []).map((cw) => {
                        const selected = (theme.backgroundId ?? 'liquid-auto') === cw.id;
                        return (
                          <button
                            key={cw.id}
                            type="button"
                            onClick={() =>
                              onChangeTheme({
                                ...theme,
                                backgroundId: cw.id,
                                customBgColor: undefined,
                              })
                            }
                            className={`w-20 shrink-0 snap-start rounded-xl overflow-hidden border text-left transition-all ${
                              selected
                                ? 'border-[var(--accent)] ring-2 ring-[var(--accent)]/40'
                                : 'border-[var(--glass-border-outer)] hover:border-[var(--accent)]/60'
                            }`}
                          >
                            <div
                              className="h-9 w-full relative"
                              style={{
                                backgroundImage: `url(${cw.imageUrl})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                              }}
                            >
                              {selected && (
                                <span className="absolute top-1 right-1 w-4 h-4 rounded-full accent-bg flex items-center justify-center">
                                  <Check className="w-2.5 h-2.5" />
                                </span>
                              )}
                            </div>
                            <div className="px-1.5 py-1 bg-white/85 dark:bg-slate-900/85 text-[10px] font-semibold text-[var(--text-primary)] truncate">
                              {cw.name}
                            </div>
                          </button>
                        );
                      })}
                      {BACKGROUNDS.map((bg) => {
                        const selected = (theme.backgroundId ?? 'liquid-auto') === bg.id;
                        return (
                          <button
                            key={bg.id}
                            type="button"
                            onClick={() =>
                              onChangeTheme({
                                ...theme,
                                backgroundId: bg.id,
                                customBgColor: undefined,
                              })
                            }
                            className={`w-20 shrink-0 snap-start rounded-xl overflow-hidden border text-left transition-all ${
                              selected
                                ? 'border-[var(--accent)] ring-2 ring-[var(--accent)]/40'
                                : 'border-[var(--glass-border-outer)] hover:border-[var(--accent)]/60'
                            }`}
                          >
                            <div
                              className="h-9 w-full relative"
                              style={
                                bg.imageUrl
                                  ? {
                                      backgroundImage: `url(${bg.imageUrl})`,
                                      backgroundSize: 'cover',
                                      backgroundPosition: 'center',
                                    }
                                  : { background: bg.previewCss }
                              }
                            >
                              {selected && (
                                <span className="absolute top-1 right-1 w-4 h-4 rounded-full accent-bg flex items-center justify-center">
                                  <Check className="w-2.5 h-2.5" />
                                </span>
                              )}
                            </div>
                            <div className="px-1.5 py-1 bg-white/85 dark:bg-slate-900/85 text-[10px] font-semibold text-[var(--text-primary)] truncate">
                              {bg.name}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Günlük Hedef */}
                <div className="rounded-2xl liquid-glass-subtle p-3 space-y-2">
                  <div className="text-xs font-bold text-[var(--text-primary)]">
                    Günlük Çalışma Hedefi
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {[3, 5, 8, 10].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => onChangeDailyGoal(num)}
                        className={`min-h-[36px] rounded-xl text-xs font-semibold tabular-nums ${
                          dailyGoal === num
                            ? 'accent-bg'
                            : 'liquid-glass-subtle text-[var(--text-primary)]'
                        }`}
                      >
                        {num} konu
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setStep('discovery')}
                    className="min-h-[46px] px-4 rounded-xl liquid-glass-subtle text-xs font-semibold text-[var(--text-primary)] flex items-center gap-1"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Geri</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep('ready')}
                    className="flex-1 min-h-[46px] rounded-xl accent-bg text-sm font-bold flex items-center justify-center gap-2"
                  >
                    <span>Kurulumu Tamamla</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 'ready' && (
              <motion.div
                key="step-ready"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.22 }}
                className="space-y-5"
              >
                <div className="rounded-2xl liquid-glass-subtle p-5 text-center space-y-3">
                  <div className="w-14 h-14 rounded-2xl accent-soft-bg mx-auto flex items-center justify-center">
                    <Compass className="w-7 h-7 accent-text" />
                  </div>
                  <h2 className="font-display text-2xl font-extrabold text-[var(--text-primary)]">
                    Artık Hazırsın, {studentName.trim()}!
                  </h2>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    Her şey senin tercihine göre ayarlandı. İstersen 30 saniyelik hızlı turla
                    ders programı, testler ve tüm araçların nerede olduğunu görelim veya doğrudan çalışmaya geçelim.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      onFinish({
                        studentName: studentName.trim(),
                        discoverySource,
                        startTour: true,
                      })
                    }
                    className="w-full min-h-[48px] rounded-xl accent-bg text-sm font-bold flex items-center justify-center gap-2 shadow-sm"
                  >
                    <Compass className="w-4 h-4" />
                    <span>Arayüzü Öğret (Kısa Tur)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onFinish({
                        studentName: studentName.trim(),
                        discoverySource,
                        startTour: false,
                      })
                    }
                    className="w-full min-h-[46px] rounded-xl liquid-glass-subtle text-xs font-semibold text-[var(--text-primary)] flex items-center justify-center gap-2 hover:border-[var(--accent)]"
                  >
                    <SkipForward className="w-4 h-4" />
                    <span>Eğiticiyi Atla ve Başla</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
};
