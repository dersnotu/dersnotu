import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  Compass,
  Cpu,
  Image as ImageIcon,
  Monitor,
  Moon,
  Palette,
  Plus,
  RotateCcw,
  Sliders,
  Sparkles,
  Sun,
  Trash2,
  Type,
  Upload,
  Volume2,
  X,
} from 'lucide-react';
import { BACKGROUNDS, BackgroundCategory } from '../data/backgrounds';
import { CustomWallpaper, ThemeSettings } from '../types/curriculum';
import { FirstVisitFpsResult, HardwareCapabilities } from '../utils/gpuPerformance';
import { playTimerChime, TIMER_SOUNDS } from '../utils/timerSounds';
import {
  probeImageUrlMetadata,
  processCustomWallpaperFile,
} from '../utils/wallpaperUtils';
import { getWallpaperMatchedAccent } from '../utils/wallpaperUtils';
import { getLiquidGlassThumbnailDataUrl } from '../utils/liquidGlassRenderer';
import { GlassSwitch } from './GlassSwitch';
import {
  FONT_COMBINATIONS,
  FontCombination,
  applyFontCombination,
  getStoredFontCombination,
} from '../utils/typographyConfig';

const ACCENT_SWATCHES = [
  { name: 'İndigo', hex: '#6366f1' },
  { name: 'Kobalt Mavi', hex: '#2563eb' },
  { name: 'Zümrüt', hex: '#10b981' },
  { name: 'Kehribar', hex: '#f59e0b' },
  { name: 'Mercan', hex: '#f43f5e' },
  { name: 'Eflatun', hex: '#a855f7' },
  { name: 'Camgöbeği', hex: '#06b6d4' },
  { name: 'Kurşun', hex: '#475569' },
];

const PATTERN_COLOR_SWATCHES = [
  { name: 'İndigo', hex: '#6366f1' },
  { name: 'Gök Mavi', hex: '#38bdf8' },
  { name: 'Zümrüt', hex: '#10b981' },
  { name: 'Altın', hex: '#f59e0b' },
  { name: 'Mercan', hex: '#f43f5e' },
  { name: 'Mor', hex: '#a855f7' },
  { name: 'Gümüş', hex: '#94a3b8' },
  { name: 'Koyu Slate', hex: '#334155' },
];

const BG_COLOR_SWATCHES = [
  { name: 'Tam Siyah', hex: '#000000' },
  { name: 'Gece Laciverti', hex: '#090d1a' },
  { name: 'Koyu Antrasit', hex: '#111827' },
  { name: 'Derin İndigo', hex: '#1e1b4b' },
  { name: 'Orman Gece', hex: '#06201a' },
  { name: 'Buz Beyazı', hex: '#eef2fa' },
  { name: 'Gümüş Gri', hex: '#e2e8f0' },
  { name: 'Soft Lavanta', hex: '#ede9fe' },
];

const GLASS_COLOR_SWATCHES = [
  { name: 'Zümrüt', hex: '#0f766e' },
  { name: 'Kobalt', hex: '#2563eb' },
  { name: 'İndigo', hex: '#6366f1' },
  { name: 'Ametist', hex: '#9333ea' },
  { name: 'Yakut', hex: '#e11d48' },
  { name: 'Turkuaz', hex: '#06b6d4' },
  { name: 'Orman', hex: '#059669' },
  { name: 'Kehribar', hex: '#d97706' },
  { name: 'Mercan', hex: '#f97316' },
  { name: 'Gümüş', hex: '#64748b' },
];

type SettingsTab = 'appearance' | 'typography' | 'backgrounds' | 'audio';

interface SettingsPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  theme: ThemeSettings;
  resolvedDark: boolean;
  hardwareCapabilities?: HardwareCapabilities;
  firstVisitFps?: FirstVisitFpsResult | null;
  autoLowSystem?: boolean;
  effectiveLowSystemMode?: boolean;
  onChangeTheme: (next: ThemeSettings) => void;
  dailyGoal: number;
  onChangeDailyGoal: (goal: number) => void;
  onResetProgress: () => void;
  onFactoryReset: () => void;
  onReplayTour: () => void;
  onReplaySetup: () => void;
}

export const SettingsPopover: React.FC<SettingsPopoverProps> = ({
  isOpen,
  onClose,
  theme,
  resolvedDark,
  hardwareCapabilities,
  firstVisitFps,
  autoLowSystem = false,
  effectiveLowSystemMode = false,
  onChangeTheme,
  dailyGoal,
  onChangeDailyGoal,
  onResetProgress,
  onFactoryReset,
  onReplayTour,
  onReplaySetup,
}) => {
  const [activeTab, setActiveTab] = useState<SettingsTab>('appearance');
  const [currentFontCombo, setCurrentFontCombo] = useState<FontCombination>(() => getStoredFontCombination());
  const [bgCategory, setBgCategory] = useState<BackgroundCategory | 'custom' | 'all'>('all');
  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmFactory, setConfirmFactory] = useState(false);
  const [addWallpaperOpen, setAddWallpaperOpen] = useState(false);
  const [wallpaperUrl, setWallpaperUrl] = useState('');
  const [wallpaperName, setWallpaperName] = useState('');
  const [wallpaperDark, setWallpaperDark] = useState(true);
  const [wallpaperError, setWallpaperError] = useState<string | null>(null);
  const [wallpaperBusy, setWallpaperBusy] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setConfirmReset(false);
      setConfirmFactory(false);
      setAddWallpaperOpen(false);
      setWallpaperError(null);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const customWallpapers = useMemo(
    () => theme.customWallpapers ?? [],
    [theme.customWallpapers]
  );

  const activeBgId = theme.backgroundId ?? 'liquid-auto';
  const activeBgPreset = useMemo(
    () => BACKGROUNDS.find((b) => b.id === activeBgId) ?? BACKGROUNDS[0],
    [activeBgId]
  );

  const filteredBackgrounds = useMemo(() => {
    if (bgCategory === 'custom') return [];
    if (bgCategory === 'all') return BACKGROUNDS;
    return BACKGROUNDS.filter((b) => b.category === bgCategory);
  }, [bgCategory]);

  const pureGlass = Boolean(theme.pureGlass);
  const lowModeSetting = theme.lowSystemMode ?? 'auto';
  const autoAccentEnabled = theme.autoAccentFromBg !== false;
  const timerSoundId = theme.timerSoundId ?? 'crystal';
  const patternOpacity = theme.patternOpacity ?? 26;
  const patternColor = theme.patternColor ?? theme.accent;

  const handleUploadWallpaperFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setWallpaperBusy(true);
    setWallpaperError(null);
    try {
      const processed = await processCustomWallpaperFile(file);
      const newWp: CustomWallpaper = {
        id: `custom-wp-${Date.now()}`,
        name:
          wallpaperName.trim() ||
          file.name.replace(/\.[^.]+$/, '').slice(0, 26) ||
          'Özel Duvar Kağıdı',
        imageUrl: processed.dataUrl,
        isDarkSurface: processed.isDarkSurface,
        suggestedAccent: processed.suggestedAccent,
      };
      onChangeTheme({
        ...theme,
        customWallpapers: [newWp, ...customWallpapers],
        backgroundId: newWp.id,
        customBgColor: undefined,
      });
      setWallpaperName('');
      setAddWallpaperOpen(false);
    } catch (err) {
      setWallpaperError(
        err instanceof Error ? err.message : 'Duvar kağıdı yüklenemedi.'
      );
    } finally {
      setWallpaperBusy(false);
    }
  };

  const handleAddWallpaperUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = wallpaperUrl.trim();
    if (!trimmed) {
      setWallpaperError('Geçerli bir görsel bağlantısı (URL) gir.');
      return;
    }
    let normalized = trimmed;
    if (!normalized.startsWith('http://') && !normalized.startsWith('https://') && !normalized.startsWith('data:image/')) {
      normalized = `https://${normalized}`;
    }
    setWallpaperBusy(true);
    setWallpaperError(null);
    try {
      const meta = await probeImageUrlMetadata(normalized);
      const newWp: CustomWallpaper = {
        id: `custom-wp-${Date.now()}`,
        name: wallpaperName.trim() || `Özel Zemin #${customWallpapers.length + 1}`,
        imageUrl: normalized,
        isDarkSurface: wallpaperDark,
        suggestedAccent: meta.suggestedAccent,
      };
      onChangeTheme({
        ...theme,
        customWallpapers: [newWp, ...customWallpapers],
        backgroundId: newWp.id,
        customBgColor: undefined,
      });
      setWallpaperUrl('');
      setWallpaperName('');
      setAddWallpaperOpen(false);
    } catch {
      setWallpaperError('Görsel bağlantısı eklenemedi.');
    } finally {
      setWallpaperBusy(false);
    }
  };

  const handleDeleteCustomWallpaper = (id: string) => {
    const nextList = customWallpapers.filter((w) => w.id !== id);
    onChangeTheme({
      ...theme,
      customWallpapers: nextList,
      backgroundId: activeBgId === id ? 'liquid-auto' : theme.backgroundId,
    });
  };

  const selectPatternColor = (hex: string) => {
    // Prevent low-contrast collision with chosen solid background color
    if (theme.customBgColor && theme.customBgColor.toLowerCase() === hex.toLowerCase()) {
      return;
    }
    onChangeTheme({ ...theme, patternColor: hex });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="settings-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-end sm:items-start justify-center sm:justify-end p-0 sm:p-6 bg-slate-900/[0.04] dark:bg-black/20"
        >
          <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="settings-title"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 sm:mt-14 w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl liquid-glass-panel shadow-2xl p-4 sm:p-5 pb-6 sm:pb-5 space-y-3.5 max-h-[90dvh] flex flex-col"
          >
            {/* Mobile grab handle */}
            <div className="sm:hidden w-10 h-1.5 rounded-full bg-slate-400/50 dark:bg-white/25 mx-auto -mt-1 shrink-0" />

            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-[var(--glass-border-outer)] shrink-0">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl accent-soft-bg glass-icon-box flex items-center justify-center shrink-0">
                  <Sliders className="w-4 h-4" />
                </span>
                <div>
                  <h2 id="settings-title" className="font-display text-base font-bold text-[var(--text-primary)]">
                    Ayarlar
                  </h2>
                  <p className="text-[11px] text-[var(--text-secondary)]">
                    Görünüm, performans, zemin ve ses ayarları
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Ayarları kapat"
                className="w-10 h-10 flex items-center justify-center rounded-xl text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 4 Clean Tabs */}
            <div className="grid grid-cols-4 gap-1 p-1 rounded-xl liquid-glass-subtle shrink-0">
              {(
                [
                  { id: 'appearance', label: 'Görünüm', icon: Palette },
                  { id: 'typography', label: 'Yazı', icon: Type },
                  { id: 'backgrounds', label: 'Zemin', icon: ImageIcon },
                  { id: 'audio', label: 'Diğer', icon: Volume2 },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`min-h-[38px] flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-[11px] font-semibold transition-all whitespace-nowrap ${
                      active
                        ? 'glass-active-pill shadow-xs'
                        : 'text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto pr-1 space-y-3.5 flex-1">
              {activeTab === 'appearance' && (
                <div className="space-y-3.5">
                  {/* Görünüm Modu */}
                  <div className="rounded-2xl liquid-glass-subtle p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[var(--text-primary)]">
                        Görünüm Modu
                      </span>
                      {theme.mode === 'system' && (
                        <span className="text-[11px] font-medium text-[var(--text-secondary)]">
                          Cihaz: {resolvedDark ? 'Koyu' : 'Açık'}
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl liquid-glass-subtle">
                      <button
                        type="button"
                        onClick={() => onChangeTheme({ ...theme, mode: 'system' })}
                        className={`min-h-[38px] flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                          theme.mode === 'system'
                            ? 'glass-active-pill accent-bg shadow-sm'
                            : 'text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10'
                        }`}
                      >
                        <Monitor className="w-3.5 h-3.5 shrink-0" />
                        <span>Cihaz</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onChangeTheme({ ...theme, mode: 'light' })}
                        className={`min-h-[38px] flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                          theme.mode === 'light'
                            ? 'glass-active-pill accent-bg shadow-sm'
                            : 'text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10'
                        }`}
                      >
                        <Sun className="w-3.5 h-3.5 shrink-0" />
                        <span>Açık</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onChangeTheme({ ...theme, mode: 'dark' })}
                        className={`min-h-[38px] flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                          theme.mode === 'dark'
                            ? 'glass-active-pill accent-bg shadow-sm'
                            : 'text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10'
                        }`}
                      >
                        <Moon className="w-3.5 h-3.5 shrink-0" />
                        <span>Koyu</span>
                      </button>
                    </div>
                  </div>

                  {/* Vurgu Rengi (Accent Color) */}
                  <div className="rounded-2xl liquid-glass-subtle p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[var(--text-primary)]">
                        Vurgu Rengi
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          if (!autoAccentEnabled) {
                            onChangeTheme({
                              ...theme,
                              autoAccentFromBg: true,
                              accent: getWallpaperMatchedAccent(
                                theme.backgroundId,
                                theme.customWallpapers,
                                theme.customBgColor,
                                theme.customGlassColor
                              ),
                            });
                          }
                        }}
                        className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border transition-colors ${
                          autoAccentEnabled
                            ? 'accent-bg border-transparent'
                            : 'liquid-glass-subtle border-[var(--glass-border-outer)] text-[var(--text-primary)] hover:border-[var(--accent)]'
                        }`}
                      >
                        {autoAccentEnabled ? 'Zemine Uyumlu (Oto)' : 'Zemine Uyarla'}
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5 flex-wrap">
                      {ACCENT_SWATCHES.map((swatch) => {
                        const isSelected =
                          theme.accent.toLowerCase() === swatch.hex.toLowerCase();
                        return (
                          <button
                            key={swatch.hex}
                            type="button"
                            onClick={() =>
                              onChangeTheme({
                                ...theme,
                                accent: swatch.hex,
                                autoAccentFromBg: false,
                              })
                            }
                            title={swatch.name}
                            aria-label={`Vurgu rengi ${swatch.name}`}
                            className={`w-7 h-7 rounded-lg border transition-transform flex items-center justify-center ${
                              isSelected
                                ? 'ring-2 ring-[var(--accent)] ring-offset-1 dark:ring-offset-slate-900 scale-110 border-white'
                                : 'border-black/15 dark:border-white/25'
                            }`}
                            style={{ backgroundColor: swatch.hex }}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                          </button>
                        );
                      })}

                      <label
                        title="Özel vurgu rengi seç"
                        className="w-7 h-7 rounded-lg border border-[var(--glass-border-outer)] liquid-glass-subtle flex items-center justify-center cursor-pointer hover:border-[var(--accent)] overflow-hidden"
                      >
                        <Palette className="w-3.5 h-3.5 text-[var(--text-primary)]" />
                        <input
                          type="color"
                          value={theme.accent}
                          aria-label="Özel vurgu rengi seç"
                          onChange={(e) =>
                            onChangeTheme({
                              ...theme,
                              accent: e.target.value,
                              autoAccentFromBg: false,
                            })
                          }
                          className="sr-only"
                        />
                      </label>
                    </div>
                  </div>

                  {/* Saf Renksiz Cam Modu */}
                  <div className="rounded-2xl liquid-glass-subtle p-3.5 space-y-2.5">
                    <div
                      className={`w-full px-3 py-2.5 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                        pureGlass
                          ? 'liquid-glass border-[var(--accent)] ambient-accent-glow'
                          : 'border-[var(--glass-border-outer)]'
                      }`}
                    >
                      <div className="space-y-0.5 min-w-0">
                        <div className="text-xs font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 accent-text shrink-0" />
                          <span>Saf Renksiz Cam Modu</span>
                        </div>
                        <p className="text-[11px] text-[var(--text-secondary)] leading-snug">
                          Kutular renksiz saydam cam olur.
                        </p>
                      </div>
                      <GlassSwitch
                        checked={pureGlass}
                        onChange={(checked) => onChangeTheme({ ...theme, pureGlass: checked })}
                        ariaLabel="Saf Renksiz Cam Modu"
                      />
                    </div>

                    {/* Düşük Sistem Modu & Donanım İvmesi */}
                    <div
                      className={`w-full px-3 py-2.5 rounded-xl border transition-all space-y-2 ${
                        effectiveLowSystemMode
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                          : 'border-[var(--glass-border-outer)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="space-y-0.5 min-w-0">
                          <div className="text-xs font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                            <Cpu className="w-3.5 h-3.5 accent-text shrink-0" />
                            <span>Düşük Sistem Modu</span>
                          </div>
                          <p className="text-[11px] text-[var(--text-secondary)] leading-snug">
                            Bulanıklık, gölge ve karmaşık animasyonları kapatarak akıcılığı artırır.
                          </p>
                        </div>
                        <GlassSwitch
                          checked={effectiveLowSystemMode}
                          onChange={(checked) =>
                            onChangeTheme({
                              ...theme,
                              lowSystemMode: checked ? 'on' : 'off',
                            })
                          }
                          ariaLabel="Düşük Sistem Modu"
                        />
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-[var(--glass-border-outer)] text-[10px]">
                        <span className="font-medium text-[var(--text-secondary)] truncate max-w-[240px]">
                          {hardwareCapabilities?.hasHardwareGpu
                            ? `GPU: ${hardwareCapabilities.rendererName}`
                            : hardwareCapabilities?.rendererName ?? 'Donanım Algılanıyor'}
                        </span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="font-semibold px-1.5 py-0.5 rounded-md accent-bg">
                            {lowModeSetting === 'auto'
                              ? autoLowSystem
                                ? firstVisitFps?.lowSystemTriggered
                                  ? `Oto: Açık (${firstVisitFps.fps} FPS)`
                                  : 'Oto: Açık'
                                : firstVisitFps
                                ? `Oto: Akıcı (${firstVisitFps.fps} FPS)`
                                : 'Oto: GPU Akıcı'
                              : lowModeSetting === 'on'
                              ? 'Elle: Açık'
                              : 'Elle: Kapalı'}
                          </span>
                          {lowModeSetting !== 'auto' && (
                            <button
                              type="button"
                              onClick={() =>
                                onChangeTheme({ ...theme, lowSystemMode: 'auto' })
                              }
                              className="px-1.5 py-0.5 rounded-md border border-[var(--glass-border-outer)] font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]"
                            >
                              Oto’ya Dön
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Günlük Konu Hedefi */}
                  <div className="rounded-2xl liquid-glass-subtle p-3.5 space-y-2.5">
                    <div className="text-xs font-bold text-[var(--text-primary)]">
                      Günlük Konu Hedefi
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {[3, 5, 8, 10].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => onChangeDailyGoal(num)}
                          className={`min-h-[40px] py-2 rounded-xl text-xs font-semibold tabular-nums transition-colors ${
                            dailyGoal === num
                              ? 'accent-bg'
                              : 'liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)]'
                          }`}
                        >
                          {num} konu
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'typography' && (
                <div className="space-y-3.5">
                  <div className="rounded-2xl liquid-glass-subtle p-3.5 space-y-1">
                    <h3 className="text-xs font-bold text-[var(--text-primary)] flex items-center gap-2">
                      <Type className="w-4 h-4 accent-text" />
                      <span>Hazır Yazı Tipi Kombinasyonları (10 Stil)</span>
                    </h3>
                    <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                      Başlıklar, yan başlıklar ve gövde yazıları için göz yormayan, birbiriyle uyumlu 10 hazır tipografi kombinasyonu. Seçtiğin an tüm sitede anında uygulanır ve saklanır.
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    {FONT_COMBINATIONS.map((combo) => {
                      const isSelected = currentFontCombo.id === combo.id;
                      return (
                        <div
                          key={combo.id}
                          onClick={() => {
                            applyFontCombination(combo);
                            setCurrentFontCombo(combo);
                          }}
                          className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                            isSelected
                              ? 'accent-soft-bg border-[var(--accent)] shadow-sm ring-1 ring-[var(--accent)]/30'
                              : 'liquid-glass-subtle border-[var(--glass-border-outer)] hover:border-[var(--accent)]/60'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <div className="flex items-center gap-2">
                              <span
                                className="font-bold text-xs text-[var(--text-primary)]"
                                style={{ fontFamily: combo.headingFont }}
                              >
                                {combo.name}
                              </span>
                              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full accent-bg text-white">
                                {combo.badge}
                              </span>
                            </div>
                            {isSelected && (
                              <div className="w-5 h-5 rounded-full accent-bg flex items-center justify-center text-white shrink-0">
                                <Check className="w-3 h-3 stroke-[3]" />
                              </div>
                            )}
                          </div>

                          {/* Live Preview Box */}
                          <div className="p-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--glass-border-outer)]/50 space-y-1">
                            <h4
                              style={{ fontFamily: combo.headingFont }}
                              className="text-sm font-bold text-[var(--text-primary)] tracking-tight leading-snug"
                            >
                              8. Sınıf LGS Başarı Rehberi
                            </h4>
                            <h5
                              style={{ fontFamily: combo.subheadingFont }}
                              className="text-xs font-semibold text-[var(--text-primary)] opacity-85 leading-snug"
                            >
                              1. Dönem Konu Anlatımı &amp; Altın Kurallar
                            </h5>
                            <p
                              style={{ fontFamily: combo.bodyFont }}
                              className="text-[11px] text-[var(--text-secondary)] leading-relaxed pt-1"
                            >
                              {combo.sampleQuote}
                            </p>
                          </div>

                          {/* Font Family Breakdown */}
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-[var(--text-secondary)] mt-2 pt-1 border-t border-[var(--glass-border-outer)]/30">
                            <span><strong>Başlık:</strong> {combo.headingFont.split(',')[0].replace(/['"]/g, '')}</span>
                            <span><strong>Alt Başlık:</strong> {combo.subheadingFont.split(',')[0].replace(/['"]/g, '')}</span>
                            <span><strong>Gövde:</strong> {combo.bodyFont.split(',')[0].replace(/['"]/g, '')}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeTab === 'backgrounds' && (
                <div className="space-y-4">
                  {/* Duvar Kağıdı Ekle + Uyumlu Renk */}
                  <div className="rounded-2xl liquid-glass-subtle p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[var(--text-primary)]">
                          Kendi Duvar Kağıdını Ekle
                        </div>
                        <p className="text-[11px] text-[var(--text-secondary)] leading-snug">
                          Cihazından fotoğraf yükle veya görsel URL’si yapıştır.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setAddWallpaperOpen((v) => !v)}
                        className="min-h-[36px] px-3 py-1.5 rounded-xl accent-bg text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 shadow-xs"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Duvar Kağıdı Ekle</span>
                      </button>
                    </div>

                    <AnimatePresence initial={false}>
                      {addWallpaperOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="pt-2 border-t border-[var(--glass-border-outer)] space-y-2.5">
                            <input
                              ref={fileInputRef}
                              type="file"
                              accept="image/*"
                              onChange={handleUploadWallpaperFile}
                              className="hidden"
                            />
                            <input
                              type="text"
                              value={wallpaperName}
                              onChange={(e) => setWallpaperName(e.target.value)}
                              placeholder="Duvar kağıdı adı (isteğe bağlı)"
                              className="w-full h-9 px-3 rounded-xl text-xs liquid-glass-subtle text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/65 focus:outline-none focus:border-[var(--accent)]"
                            />
                            <button
                              type="button"
                              disabled={wallpaperBusy}
                              onClick={() => fileInputRef.current?.click()}
                              className="w-full min-h-[38px] px-3 py-2 rounded-xl accent-soft-bg border border-[var(--accent)]/40 text-xs font-semibold inline-flex items-center justify-center gap-2 disabled:opacity-60"
                            >
                              <Upload className="w-3.5 h-3.5" />
                              <span>
                                {wallpaperBusy ? 'İşleniyor...' : 'Cihazdan Görsel Seç'}
                              </span>
                            </button>

                            <form onSubmit={handleAddWallpaperUrl} className="space-y-2">
                              <div className="flex items-center gap-1.5">
                                <input
                                  type="text"
                                  value={wallpaperUrl}
                                  onChange={(e) => {
                                    setWallpaperUrl(e.target.value);
                                    if (wallpaperError) setWallpaperError(null);
                                  }}
                                  placeholder="veya görsel URL yapıştır (https://...)"
                                  className="flex-1 h-9 px-2.5 rounded-xl text-xs liquid-glass-subtle text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/65 focus:outline-none focus:border-[var(--accent)]"
                                />
                                <button
                                  type="submit"
                                  disabled={wallpaperBusy}
                                  className="h-9 px-3 rounded-xl liquid-glass-subtle border border-[var(--glass-border-outer)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] shrink-0"
                                >
                                  Ekle
                                </button>
                              </div>
                              <div className="flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
                                <span>URL zemin tonu:</span>
                                <div className="flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() => setWallpaperDark(true)}
                                    className={`px-2 py-0.5 rounded-md text-[10px] font-semibold ${
                                      wallpaperDark
                                        ? 'accent-bg'
                                        : 'liquid-glass-subtle text-[var(--text-primary)]'
                                    }`}
                                  >
                                    Koyu
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setWallpaperDark(false)}
                                    className={`px-2 py-0.5 rounded-md text-[10px] font-semibold ${
                                      !wallpaperDark
                                        ? 'accent-bg'
                                        : 'liquid-glass-subtle text-[var(--text-primary)]'
                                    }`}
                                  >
                                    Açık
                                  </button>
                                </div>
                              </div>
                            </form>

                            {wallpaperError && (
                              <p className="text-[11px] text-rose-500 dark:text-rose-400 font-medium">
                                {wallpaperError}
                              </p>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Hızlı Zemin Kısayolları */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onChangeTheme({
                          ...theme,
                          backgroundId: 'pure-black',
                          customBgColor: undefined,
                          customGlassColor: undefined,
                        })
                      }
                      className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold border transition-all flex items-center justify-center gap-2 ${
                        activeBgId === 'pure-black'
                          ? 'accent-bg border-transparent shadow-sm'
                          : 'liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)]'
                      }`}
                    >
                      <span className="w-3.5 h-3.5 rounded-full bg-black border border-white/40 shrink-0" />
                      <span>Tamamen Siyah</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onChangeTheme({
                          ...theme,
                          backgroundId: 'liquid-auto',
                          customBgColor: undefined,
                        })
                      }
                      className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold border transition-all flex items-center justify-center gap-2 ${
                        activeBgId === 'liquid-auto'
                          ? 'accent-bg border-transparent shadow-sm'
                          : 'liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)]'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5 shrink-0" />
                      <span>Sıvı Cam (Oto)</span>
                    </button>
                  </div>

                  {/* Tasarım & Sıvı Cam Rengi Özelleştirici */}
                  <div className="rounded-2xl liquid-glass-subtle p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                          <Palette className="w-3.5 h-3.5 accent-text shrink-0" />
                          <span>Tasarım &amp; Sıvı Cam Rengi</span>
                        </div>
                        <p className="text-[11px] text-[var(--text-secondary)] leading-snug">
                          Seçtiğin renk tüm tasarımlara ve önizlemelere anında uygulanır.
                        </p>
                      </div>
                      {theme.customGlassColor && (
                        <button
                          type="button"
                          onClick={() =>
                            onChangeTheme({
                              ...theme,
                              customGlassColor: undefined,
                            })
                          }
                          className="inline-flex items-center gap-1 text-[11px] font-semibold accent-text hover:underline shrink-0"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Varsayılan</span>
                        </button>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 flex-wrap">
                      {GLASS_COLOR_SWATCHES.map((swatch) => {
                        const isSelected =
                          theme.customGlassColor?.toLowerCase() === swatch.hex.toLowerCase();
                        return (
                          <button
                            key={swatch.hex}
                            type="button"
                            onClick={() =>
                              onChangeTheme({
                                ...theme,
                                customGlassColor: swatch.hex,
                                customBgColor: undefined,
                              })
                            }
                            title={swatch.name}
                            aria-label={`Tasarım rengi ${swatch.name}`}
                            className={`w-7 h-7 rounded-lg border transition-transform flex items-center justify-center ${
                              isSelected
                                ? 'ring-2 ring-[var(--accent)] ring-offset-1 dark:ring-offset-slate-900 scale-110 border-white'
                                : 'border-black/15 dark:border-white/25'
                            }`}
                            style={{ backgroundColor: swatch.hex }}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                          </button>
                        );
                      })}

                      <label
                        title="Özel tasarım rengi seç"
                        className="w-7 h-7 rounded-lg border border-[var(--glass-border-outer)] liquid-glass-subtle flex items-center justify-center cursor-pointer hover:border-[var(--accent)] overflow-hidden"
                      >
                        <Palette className="w-3.5 h-3.5 text-[var(--text-primary)]" />
                        <input
                          type="color"
                          value={
                            theme.customGlassColor ??
                            activeBgPreset.glassDesign?.defaultColor ??
                            theme.accent
                          }
                          aria-label="Özel tasarım rengi seç"
                          onChange={(e) =>
                            onChangeTheme({
                              ...theme,
                              customGlassColor: e.target.value,
                              customBgColor: undefined,
                            })
                          }
                          className="sr-only"
                        />
                      </label>
                    </div>
                  </div>

                  {/* Belirli Desen & Zemin Renkleri */}
                  <div className="rounded-2xl liquid-glass-subtle p-3.5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[var(--text-primary)]">
                        Desen &amp; Zemin Rengi
                      </span>
                      {(theme.customBgColor || theme.patternColor) && (
                        <button
                          type="button"
                          onClick={() =>
                            onChangeTheme({
                              ...theme,
                              customBgColor: undefined,
                              patternColor: undefined,
                              patternOpacity: 26,
                            })
                          }
                          className="inline-flex items-center gap-1 text-[11px] font-semibold accent-text hover:underline shrink-0"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Sıfırla</span>
                        </button>
                      )}
                    </div>

                    {/* Desen Çizgi Rengi (Belirli renkler) */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
                        <span className="font-medium">Desen Çizgi Rengi</span>
                        <span className="font-medium">
                          {PATTERN_COLOR_SWATCHES.find(
                            (p) => p.hex.toLowerCase() === patternColor.toLowerCase()
                          )?.name ?? 'Vurgu Rengi'}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {PATTERN_COLOR_SWATCHES.map((swatch) => {
                          const isSameAsBg =
                            theme.customBgColor?.toLowerCase() === swatch.hex.toLowerCase();
                          const active = patternColor.toLowerCase() === swatch.hex.toLowerCase();
                          return (
                            <button
                              key={swatch.hex}
                              type="button"
                              disabled={isSameAsBg}
                              onClick={() => selectPatternColor(swatch.hex)}
                              title={swatch.name}
                              aria-label={`Desen rengi ${swatch.name}`}
                              className={`w-7 h-7 rounded-lg border transition-transform flex items-center justify-center disabled:opacity-25 ${
                                active
                                  ? 'ring-2 ring-[var(--accent)] ring-offset-1 dark:ring-offset-slate-900'
                                  : 'border-black/15 dark:border-white/25'
                              }`}
                              style={{ backgroundColor: swatch.hex }}
                            >
                              {active && <Check className="w-3.5 h-3.5 text-white" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Arka Plan Zemin Rengi (Belirli renkler) */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
                        <span className="font-medium">Zemin Rengi</span>
                        <span className="font-medium">
                          {BG_COLOR_SWATCHES.find(
                            (b) => b.hex.toLowerCase() === theme.customBgColor?.toLowerCase()
                          )?.name ?? 'Varsayılan'}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {BG_COLOR_SWATCHES.map((swatch) => {
                          const active =
                            theme.customBgColor?.toLowerCase() === swatch.hex.toLowerCase();
                          const isLightSwatch = ['#eef2fa', '#e2e8f0', '#ede9fe'].includes(
                            swatch.hex
                          );
                          return (
                            <button
                              key={swatch.hex}
                              type="button"
                              onClick={() =>
                                onChangeTheme({ ...theme, customBgColor: swatch.hex })
                              }
                              title={swatch.name}
                              aria-label={`Zemin rengi ${swatch.name}`}
                              className={`w-7 h-7 rounded-lg border transition-transform flex items-center justify-center ${
                                active
                                  ? 'ring-2 ring-[var(--accent)] ring-offset-1 dark:ring-offset-slate-900'
                                  : 'border-black/15 dark:border-white/25'
                              }`}
                              style={{ backgroundColor: swatch.hex }}
                            >
                              {active && (
                                <Check
                                  className={`w-3.5 h-3.5 ${
                                    isLightSwatch ? 'text-[#0a0a0a]' : 'text-white'
                                  }`}
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Desen Yoğunluğu */}
                    {activeBgPreset.category === 'pattern' && (
                      <div className="space-y-1 pt-1">
                        <div className="flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
                          <span>Desen Belirginliği</span>
                          <span className="font-math font-semibold accent-text tabular-nums">
                            %{patternOpacity}
                          </span>
                        </div>
                        <input
                          type="range"
                          min={10}
                          max={60}
                          step={2}
                          value={patternOpacity}
                          onChange={(e) =>
                            onChangeTheme({ ...theme, patternOpacity: Number(e.target.value) })
                          }
                          className="w-full accent-[var(--accent)] cursor-pointer h-1.5"
                        />
                      </div>
                    )}
                  </div>

                  {/* Kategori Filtresi */}
                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                    {(
                      [
                        {
                          id: 'all',
                          label: `Tümü (${BACKGROUNDS.length + customWallpapers.length})`,
                        },
                        ...(customWallpapers.length > 0
                          ? [
                              {
                                id: 'custom' as const,
                                label: `Özel (${customWallpapers.length})`,
                              },
                            ]
                          : []),
                        {
                          id: 'glass',
                          label: `Sıvı Cam (${BACKGROUNDS.filter((b) => b.category === 'glass').length})`,
                        },
                        { id: 'pattern', label: 'Desenli' },
                        { id: 'gradient', label: 'Atmosfer' },
                        { id: 'solid', label: 'Sade & Siyah' },
                      ] as const
                    ).map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setBgCategory(cat.id)}
                        className={`min-h-[34px] px-3 py-1.5 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                          bgCategory === cat.id
                            ? 'accent-bg'
                            : 'liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)]'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>

                  {/* Arka Plan Galerisi (Özel Duvar Kağıtları + Hazır Presetler) */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {(bgCategory === 'all' || bgCategory === 'custom') &&
                      customWallpapers.map((cw) => {
                        const isSelected = activeBgId === cw.id;
                        return (
                          <div
                            key={cw.id}
                            className={`group relative text-left rounded-xl overflow-hidden border transition-all ${
                              isSelected
                                ? 'border-[var(--accent)] ring-2 ring-[var(--accent)]/40'
                                : 'border-[var(--glass-border-outer)] hover:border-[var(--accent)]/60'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() =>
                                onChangeTheme({
                                  ...theme,
                                  backgroundId: cw.id,
                                  customBgColor: undefined,
                                })
                              }
                              className="w-full text-left"
                            >
                              <div
                                className="h-14 w-full relative overflow-hidden"
                                style={{
                                  backgroundImage: `url(${cw.imageUrl})`,
                                  backgroundSize: 'cover',
                                  backgroundPosition: 'center',
                                }}
                              >
                                {isSelected && (
                                  <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full accent-bg flex items-center justify-center shadow">
                                    <Check className="w-3 h-3" />
                                  </span>
                                )}
                              </div>
                              <div className="px-2 py-1.5 liquid-glass-subtle border-t border-[var(--glass-border-outer)] text-[10px] font-semibold text-[var(--text-primary)] truncate pr-6">
                                {cw.name}
                              </div>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteCustomWallpaper(cw.id)}
                              aria-label={`${cw.name} sil`}
                              className="absolute bottom-1 right-1 w-5 h-5 rounded-md flex items-center justify-center text-[var(--text-secondary)] hover:text-rose-500"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        );
                      })}
                    {filteredBackgrounds.map((bg) => {
                      const isSelected = activeBgId === bg.id;
                      const previewDark =
                        bg.isDarkSurface === 'auto'
                          ? resolvedDark
                          : Boolean(bg.isDarkSurface);
                      const glassThumbUrl = bg.glassDesign
                        ? getLiquidGlassThumbnailDataUrl(
                            bg.glassDesign.id,
                            theme.customGlassColor ?? bg.glassDesign.defaultColor,
                            previewDark
                          )
                        : null;
                      const showTintOverlay =
                        Boolean(theme.customGlassColor) &&
                        !bg.glassDesign &&
                        bg.id !== 'pure-black';

                      return (
                        <button
                          key={bg.id}
                          type="button"
                          onClick={() =>
                            onChangeTheme({
                              ...theme,
                              backgroundId: bg.id,
                              customBgColor: undefined,
                              customGlassColor:
                                bg.id === 'pure-black' ? undefined : theme.customGlassColor,
                            })
                          }
                          className={`group text-left rounded-xl overflow-hidden border transition-all ${
                            isSelected
                              ? 'border-[var(--accent)] ring-2 ring-[var(--accent)]/40'
                              : 'border-[var(--glass-border-outer)] hover:border-[var(--accent)]/60'
                          }`}
                        >
                          <div
                            className="h-14 w-full relative overflow-hidden"
                            style={
                              glassThumbUrl
                                ? {
                                    backgroundImage: `url(${glassThumbUrl})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                  }
                                : bg.imageUrl
                                ? {
                                    backgroundImage: `url(${bg.imageUrl})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                  }
                                : { background: bg.previewCss }
                            }
                          >
                            {showTintOverlay && (
                              <div
                                className="absolute inset-0 pointer-events-none"
                                style={{
                                  backgroundColor: theme.customGlassColor,
                                  mixBlendMode: 'color',
                                  opacity: 0.85,
                                }}
                              />
                            )}
                            {isSelected && (
                              <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full accent-bg flex items-center justify-center shadow">
                                <Check className="w-3 h-3" />
                              </span>
                            )}
                          </div>
                          <div className="px-2 py-1.5 liquid-glass-subtle border-t border-[var(--glass-border-outer)] text-[10px] font-semibold text-[var(--text-primary)] truncate">
                            {bg.name}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeTab === 'audio' && (
                <div className="space-y-4">
                  {/* Zamanlayıcı Bitiş Sesi (10 Tür) */}
                  <div className="rounded-2xl liquid-glass-subtle p-3.5 space-y-2.5">
                    <div className="space-y-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                          <Volume2 className="w-3.5 h-3.5 accent-text" />
                          <span>Zamanlayıcı Bitiş Sesi (10 Tür)</span>
                        </span>
                        <span className="text-[11px] text-[var(--text-secondary)]">
                          Dokun &amp; Dinle
                        </span>
                      </div>
                      <p className="text-[11px] text-[var(--text-secondary)] leading-snug">
                        Çalışma sayacı bittiğinde çalacak zil tonunu seçer ve anında önizler.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5">
                      {TIMER_SOUNDS.map((sound) => {
                        const selected = timerSoundId === sound.id;
                        return (
                          <button
                            key={sound.id}
                            type="button"
                            onClick={() => {
                              onChangeTheme({ ...theme, timerSoundId: sound.id });
                              playTimerChime(sound.id);
                            }}
                            className={`min-h-[48px] px-2.5 py-2 rounded-xl text-left border transition-all flex items-center justify-between gap-2 ${
                              selected
                                ? 'accent-bg border-transparent'
                                : 'liquid-glass-subtle border-[var(--glass-border-outer)] text-[var(--text-primary)] hover:border-[var(--accent)]/60'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="text-[11px] font-bold truncate">{sound.name}</div>
                              <div className="text-[10px] opacity-85 truncate">{sound.desc}</div>
                            </div>
                            <Volume2
                              className={`w-3.5 h-3.5 shrink-0 ${
                                selected ? '' : 'opacity-65'
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Eğitici Tur & Kurulum */}
                  <div className="rounded-2xl liquid-glass-subtle p-3.5 space-y-2.5">
                    <div className="space-y-0.5">
                      <div className="text-xs font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                        <Compass className="w-3.5 h-3.5 accent-text" />
                        <span>Kurulum &amp; Arayüz Eğiticisi</span>
                      </div>
                      <p className="text-[11px] text-[var(--text-secondary)] leading-snug">
                        İsim değiştirme, başlangıç sihirbazını açma veya adım adım arayüz turunu yeniden başlatma.
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onReplayTour();
                        }}
                        className="min-h-[42px] px-3 py-2 rounded-xl text-xs font-semibold accent-soft-bg border border-[var(--accent)]/30 hover:opacity-95"
                      >
                        Arayüzü Öğren
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onReplaySetup();
                        }}
                        className="min-h-[42px] px-3 py-2 rounded-xl text-xs font-semibold liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)]"
                      >
                        Kurulumu Aç
                      </button>
                    </div>
                  </div>

                  {/* Çalışma İlerlemesini Sıfırla */}
                  <div className="rounded-2xl liquid-glass-subtle p-3.5 space-y-2">
                    <div className="space-y-0.5">
                      <div className="text-xs font-bold text-[var(--text-primary)]">
                        Çalışma İlerlemesini Sıfırla
                      </div>
                      <p className="text-[11px] text-[var(--text-secondary)] leading-snug">
                        Sadece tamamlanan konular, test puanları ve kişisel notları temizler; tema ayarların kalır.
                      </p>
                    </div>
                    {!confirmReset ? (
                      <button
                        type="button"
                        onClick={() => setConfirmReset(true)}
                        className="w-full min-h-[40px] flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-semibold text-amber-700 dark:text-amber-300 bg-amber-500/10 border border-amber-500/25 hover:bg-amber-500/15 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>İlerlemeyi Temizle</span>
                      </button>
                    ) : (
                      <div className="space-y-2 rounded-xl bg-amber-500/10 border border-amber-500/30 p-2.5">
                        <p className="text-[11px] text-amber-800 dark:text-amber-200 font-medium text-center">
                          Notların ve test skorların silinecek. Emin misin?
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setConfirmReset(false)}
                            className="min-h-[36px] rounded-lg text-xs font-semibold liquid-glass-subtle text-[var(--text-primary)]"
                          >
                            Vazgeç
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onResetProgress();
                              setConfirmReset(false);
                            }}
                            className="min-h-[36px] rounded-lg text-xs font-semibold bg-amber-600 text-white hover:bg-amber-700"
                          >
                            Evet, Temizle
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Fabrika Ayarlarına Sıfırla */}
                  <div className="rounded-2xl liquid-glass-subtle p-3.5 space-y-2 border border-rose-500/25">
                    <div className="space-y-0.5">
                      <div className="text-xs font-bold text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Fabrika Ayarlarına Sıfırla</span>
                      </div>
                      <p className="text-[11px] text-[var(--text-secondary)] leading-snug">
                        Tüm tema, zemin, müzik listesi, isim ve ders verilerini sıfırlar.
                      </p>
                    </div>
                    {!confirmFactory ? (
                      <button
                        type="button"
                        onClick={() => setConfirmFactory(true)}
                        className="w-full min-h-[42px] flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-semibold bg-rose-500/12 text-rose-600 dark:text-rose-300 border border-rose-500/30 hover:bg-rose-500/20 transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Fabrika Ayarlarına Sıfırla</span>
                      </button>
                    ) : (
                      <div className="space-y-2.5 rounded-xl bg-rose-500/12 border border-rose-500/35 p-3">
                        <p className="text-[11px] text-rose-700 dark:text-rose-200 font-semibold text-center">
                          Tüm veriler silinecek ve uygulama ilk kurulum ekranına dönecek. Onaylıyor musun?
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setConfirmFactory(false)}
                            className="min-h-[38px] rounded-xl text-xs font-semibold liquid-glass-subtle text-[var(--text-primary)]"
                          >
                            İptal
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setConfirmFactory(false);
                              onClose();
                              onFactoryReset();
                            }}
                            className="min-h-[38px] rounded-xl text-xs font-semibold bg-rose-600 text-white hover:bg-rose-700"
                          >
                            Evet, Sıfırla
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
