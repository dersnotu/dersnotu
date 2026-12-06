import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  Link2,
  ListMusic,
  Music,
  Pause,
  Play,
  Plus,
  SkipBack,
  SkipForward,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import { PomodoroTrack } from '../types/curriculum';
import {
  ambientFocusEngine,
  DEFAULT_POMODORO_TRACKS,
  extractYouTubeId,
} from '../utils/pomodoroAudio';

const POMODORO_STORAGE_KEY = 'dersnotu_lgs_pomodoro_v1';

interface PomodoroPersistedState {
  customTracks: PomodoroTrack[];
  activeTrackId: string;
  volume: number;
}

export function resetPomodoroStorage() {
  try {
    localStorage.removeItem(POMODORO_STORAGE_KEY);
  } catch {
    // ignore
  }
}

export const PomodoroPlayer: React.FC = React.memo(() => {
  const [persisted, setPersisted] = useState<PomodoroPersistedState>(() => {
    try {
      const saved = localStorage.getItem(POMODORO_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<PomodoroPersistedState>;
        return {
          customTracks: Array.isArray(parsed.customTracks) ? parsed.customTracks : [],
          activeTrackId: parsed.activeTrackId ?? DEFAULT_POMODORO_TRACKS[0].id,
          volume: typeof parsed.volume === 'number' ? parsed.volume : 55,
        };
      }
    } catch {
      // ignore
    }
    return {
      customTracks: [],
      activeTrackId: DEFAULT_POMODORO_TRACKS[0].id,
      volume: 55,
    };
  });

  const [isPlaying, setIsPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [playlistOpen, setPlaylistOpen] = useState(false);
  const [youtubeUrlInput, setYoutubeUrlInput] = useState('');
  const [youtubeTitleInput, setYoutubeTitleInput] = useState('');
  const [urlError, setUrlError] = useState<string | null>(null);
  const [popoverCoords, setPopoverCoords] = useState<{ top: number; right: number }>({
    top: 64,
    right: 12,
  });

  const [supportsHover, setSupportsHover] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return true;
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  });

  const containerRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const hoverTimerRef = useRef<number | null>(null);
  const lastPointerTypeRef = useRef<string>('mouse');

  const allTracks: PomodoroTrack[] = [
    ...DEFAULT_POMODORO_TRACKS,
    ...persisted.customTracks,
  ];
  const activeIndex = Math.max(
    0,
    allTracks.findIndex((t) => t.id === persisted.activeTrackId)
  );
  const activeTrack = allTracks[activeIndex] ?? DEFAULT_POMODORO_TRACKS[0];

  // Persist custom tracks, selected track, and volume
  useEffect(() => {
    try {
      localStorage.setItem(POMODORO_STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // ignore
    }
  }, [persisted]);

  // Sync audio playback engine with activeTrack & isPlaying
  useEffect(() => {
    if (!isPlaying) {
      ambientFocusEngine.stop();
      return;
    }

    if (activeTrack.kind === 'ambient' && activeTrack.ambientMode) {
      ambientFocusEngine.start(activeTrack.ambientMode, persisted.volume / 100);
    } else {
      ambientFocusEngine.stop();
    }
  }, [isPlaying, activeTrack, persisted.volume]);

  useEffect(() => {
    ambientFocusEngine.setVolume(persisted.volume / 100);
  }, [persisted.volume]);

  useEffect(() => {
    return () => {
      ambientFocusEngine.stop();
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setSupportsHover(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const updatePopoverPosition = useCallback(() => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const vw = window.innerWidth;
    const rightOffset =
      vw < 640 ? 12 : Math.min(Math.max(12, vw - 332), Math.max(12, vw - rect.right));
    const topOffset = Math.max(56, rect.bottom + 8);
    setPopoverCoords({ top: topOffset, right: rightOffset });
  }, []);

  // Outside click / Escape closes playlist popover & keep anchor aligned
  useEffect(() => {
    if (!playlistOpen) return;
    updatePopoverPosition();
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node;
      const inTrigger = containerRef.current?.contains(target);
      const inPopover = popoverRef.current?.contains(target);
      if (!inTrigger && !inPopover) {
        setPlaylistOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPlaylistOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', updatePopoverPosition);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', updatePopoverPosition);
    };
  }, [playlistOpen, updatePopoverPosition]);

  const handleMouseEnter = () => {
    if (!supportsHover || lastPointerTypeRef.current !== 'mouse') return;
    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    setHovered(true);
  };

  const handleMouseLeave = () => {
    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = window.setTimeout(() => {
      setHovered(false);
    }, 240);
  };

  const handlePrev = () => {
    const prevIdx = (activeIndex - 1 + allTracks.length) % allTracks.length;
    setPersisted((p) => ({ ...p, activeTrackId: allTracks[prevIdx].id }));
    setIsPlaying(true);
  };

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % allTracks.length;
    setPersisted((p) => ({ ...p, activeTrackId: allTracks[nextIdx].id }));
    setIsPlaying(true);
  };

  const handleAddYouTubeUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const videoId = extractYouTubeId(youtubeUrlInput);
    if (!videoId) {
      setUrlError('Geçerli bir YouTube video veya canlı yayın URL’si gir.');
      return;
    }
    const newTrack: PomodoroTrack = {
      id: `yt-${videoId}-${Date.now()}`,
      title: youtubeTitleInput.trim() || `YouTube Odak #${persisted.customTracks.length + 1}`,
      subtitle: 'YouTube Bağlantısı',
      kind: 'youtube',
      youtubeId: videoId,
      youtubeUrl: youtubeUrlInput.trim(),
    };
    setPersisted((p) => ({
      ...p,
      customTracks: [...p.customTracks, newTrack],
      activeTrackId: newTrack.id,
    }));
    setYoutubeUrlInput('');
    setYoutubeTitleInput('');
    setUrlError(null);
    setIsPlaying(true);
  };

  const handleRemoveCustomTrack = (trackId: string) => {
    setPersisted((p) => {
      const nextCustom = p.customTracks.filter((t) => t.id !== trackId);
      const nextActive =
        p.activeTrackId === trackId ? DEFAULT_POMODORO_TRACKS[0].id : p.activeTrackId;
      return {
        ...p,
        customTracks: nextCustom,
        activeTrackId: nextActive,
      };
    });
  };

  const isExpandedDesktop = supportsHover && (hovered || playlistOpen);

  return (
    <div
      ref={containerRef}
      data-tour="pomodoro"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative flex items-center shrink-0"
    >
      {/* Hidden YouTube Embed when a YouTube track is actively playing */}
      {isPlaying && activeTrack.kind === 'youtube' && activeTrack.youtubeId && (
        <iframe
          key={activeTrack.id}
          title={activeTrack.title}
          src={`https://www.youtube.com/embed/${activeTrack.youtubeId}?autoplay=1&loop=1&playlist=${activeTrack.youtubeId}&rel=0`}
          allow="autoplay; encrypted-media"
          className="fixed -left-[9999px] -top-[9999px] w-1 h-1 opacity-0 pointer-events-none"
        />
      )}

      {/* Tablet & Desktop: Opens playlist directly on touch/tablet, hover-expands on desktop mouse */}
      <div
        data-glow-box="true"
        className={`hidden md:flex items-center h-10 rounded-xl border glass-control overflow-hidden ${
          isPlaying || (playlistOpen && !supportsHover)
            ? 'accent-soft-bg border-[var(--accent)]/60 shadow-[0_0_18px_-6px_var(--accent-glow)]'
            : 'bg-black/[0.04] dark:bg-white/[0.06] border-black/[0.08] dark:border-white/[0.12] text-[var(--text-primary)] hover:border-[var(--accent)]'
        }`}
      >
        <button
          type="button"
          onPointerDown={(e) => {
            lastPointerTypeRef.current = e.pointerType || 'mouse';
            if (e.pointerType !== 'mouse') {
              setHovered(false);
            }
          }}
          onClick={() => {
            if (!supportsHover || lastPointerTypeRef.current !== 'mouse' || !isExpandedDesktop) {
              setPlaylistOpen((v) => !v);
              return;
            }
            setIsPlaying((v) => !v);
          }}
          title={
            supportsHover
              ? `Pomodoro Müziği · ${activeTrack.title}`
              : 'Pomodoro Müzik Menüsü'
          }
          aria-label={
            supportsHover && isExpandedDesktop
              ? isPlaying
                ? 'Pomodoro müziğini duraklat'
                : 'Pomodoro müziğini başlat'
              : 'Pomodoro çalma listesini aç'
          }
          className="capsule-inner-btn rounded-[11px] w-[38px] h-full flex items-center justify-center shrink-0"
        >
          <Music className={`w-4 h-4 ${isPlaying ? 'accent-text' : ''}`} />
        </button>

        <AnimatePresence initial={false}>
          {isExpandedDesktop && (
            <motion.div
              key="pomodoro-hover-controls"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 'auto', opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              className="flex items-center gap-0.5 pr-1.5 overflow-hidden whitespace-nowrap"
            >
              <button
                type="button"
                onClick={handlePrev}
                title="Önceki parça"
                aria-label="Önceki parça"
                className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
              >
                <SkipBack className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setIsPlaying((v) => !v)}
                title={isPlaying ? 'Durdur' : 'Başlat'}
                aria-label={isPlaying ? 'Durdur' : 'Başlat'}
                className="w-7 h-7 rounded-lg accent-bg flex items-center justify-center shadow-xs"
              >
                {isPlaying ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                )}
              </button>

              <button
                type="button"
                onClick={handleNext}
                title="Sonraki parça"
                aria-label="Sonraki parça"
                className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
              >
                <SkipForward className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setPlaylistOpen((v) => !v)}
                title="Parça listesi ve YouTube URL ekle"
                aria-label="Pomodoro çalma listesini aç"
                className={`h-7 px-2 rounded-lg flex items-center gap-1 text-[11px] font-semibold transition-colors ${
                  playlistOpen
                    ? 'bg-black/10 dark:bg-white/15 accent-text'
                    : 'hover:bg-black/10 dark:hover:bg-white/10'
                }`}
              >
                <span className="max-w-[92px] truncate">{activeTrack.title}</span>
                <ListMusic className="w-3.5 h-3.5 shrink-0" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Phone: Compact Button Opening Music Menu Directly (Never Expands Inline) */}
      <button
        type="button"
        onClick={() => setPlaylistOpen((v) => !v)}
        aria-label="Pomodoro Müzik Menüsü"
        title="Pomodoro Müzik Menüsü"
        className={`md:hidden w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center border glass-control shrink-0 ${
          isPlaying || playlistOpen
            ? 'accent-bg border-transparent shadow-sm'
            : 'bg-black/[0.04] dark:bg-white/[0.06] border-black/[0.08] dark:border-white/[0.12] text-[var(--text-primary)]'
        }`}
      >
        <Music className="w-4 h-4" />
      </button>

      {/* Floating Playlist & Custom YouTube URL Popover (Portaled outside header backdrop-root) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {playlistOpen && (
              <motion.div
                ref={popoverRef}
                key="pomodoro-playlist-popover"
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.96 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                style={{ top: popoverCoords.top, right: popoverCoords.right }}
                className="fixed z-50 w-[calc(100vw-1.5rem)] sm:w-80 rounded-2xl liquid-glass-panel shadow-2xl p-3.5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--glass-border-outer)]">
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                      <Music className="w-3.5 h-3.5 accent-text" />
                      <span>Pomodoro Müzik</span>
                    </div>
                    <p className="text-[11px] text-[var(--text-secondary)] truncate">
                      {activeTrack.title} {isPlaying ? '· Çalıyor' : '· Duraklatıldı'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPlaylistOpen(false)}
                    aria-label="Müzik listesini kapat"
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Playback & Volume Controls */}
                <div className="rounded-xl liquid-glass-subtle p-2.5 space-y-2.5">
                  <div className="flex items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Önceki parça"
                      className="w-9 h-9 rounded-xl liquid-glass-subtle flex items-center justify-center hover:border-[var(--accent)]"
                    >
                      <SkipBack className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsPlaying((v) => !v)}
                      aria-label={isPlaying ? 'Durdur' : 'Başlat'}
                      className="h-9 px-4 rounded-xl accent-bg flex items-center gap-1.5 text-xs font-semibold shadow-sm"
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                      <span>{isPlaying ? 'Durdur' : 'Başlat'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Sonraki parça"
                      className="w-9 h-9 rounded-xl liquid-glass-subtle flex items-center justify-center hover:border-[var(--accent)]"
                    >
                      <SkipForward className="w-4 h-4" />
                    </button>
                  </div>

                  {activeTrack.kind === 'ambient' && (
                    <div className="flex items-center gap-2 px-1">
                      <Volume2 className="w-3.5 h-3.5 text-[var(--text-secondary)] shrink-0" />
                      <input
                        type="range"
                        min={10}
                        max={100}
                        value={persisted.volume}
                        onChange={(e) =>
                          setPersisted((p) => ({ ...p, volume: Number(e.target.value) }))
                        }
                        aria-label="Pomodoro ses seviyesi"
                        className="w-full accent-[var(--accent)] cursor-pointer h-1.5"
                      />
                      <span className="font-math text-[10px] font-semibold text-[var(--text-secondary)] tabular-nums w-8 text-right">
                        %{persisted.volume}
                      </span>
                    </div>
                  )}
                </div>

                {/* Track List */}
                <div className="max-h-48 overflow-y-auto space-y-1 pr-0.5">
                  {allTracks.map((track) => {
                    const selected = track.id === activeTrack.id;
                    return (
                      <div
                        key={track.id}
                        className={`flex items-center gap-1.5 rounded-xl px-2.5 py-2 border transition-colors ${
                          selected
                            ? 'accent-bg border-transparent shadow-xs'
                            : 'liquid-glass-subtle border-transparent hover:border-[var(--glass-border-outer)]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setPersisted((p) => ({ ...p, activeTrackId: track.id }));
                            setIsPlaying(true);
                          }}
                          className="flex-1 min-w-0 text-left flex items-center gap-2"
                        >
                          <span
                            className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${
                              selected ? 'bg-black/15' : 'bg-black/5 dark:bg-white/10'
                            }`}
                          >
                            {track.kind === 'youtube' ? (
                              <Link2 className={`w-3 h-3 ${selected ? '' : 'accent-text'}`} />
                            ) : (
                              <Music className={`w-3 h-3 ${selected ? '' : 'accent-text'}`} />
                            )}
                          </span>
                          <div className="min-w-0">
                            <div
                              className={`text-xs font-semibold truncate ${
                                selected ? '' : 'text-[var(--text-primary)]'
                              }`}
                            >
                              {track.title}
                            </div>
                            <div
                              className={`text-[10px] truncate ${
                                selected ? 'opacity-85' : 'text-[var(--text-secondary)]'
                              }`}
                            >
                              {track.subtitle}
                            </div>
                          </div>
                        </button>
                        {track.kind === 'youtube' && (
                          <button
                            type="button"
                            onClick={() => handleRemoveCustomTrack(track.id)}
                            aria-label="Parçayı kaldır"
                            className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                              selected
                                ? 'opacity-85 hover:opacity-100'
                                : 'text-[var(--text-secondary)] hover:text-rose-500'
                            }`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Add Custom YouTube URL */}
                <form
                  onSubmit={handleAddYouTubeUrl}
                  className="pt-2 border-t border-[var(--glass-border-outer)] space-y-2"
                >
                  <div className="text-[11px] font-bold text-[var(--text-primary)]">
                    YouTube URL Ekle
                  </div>
                  <input
                    type="text"
                    value={youtubeUrlInput}
                    onChange={(e) => {
                      setYoutubeUrlInput(e.target.value);
                      if (urlError) setUrlError(null);
                    }}
                    placeholder="https://youtube.com/watch?v=..."
                    className="w-full h-9 px-2.5 rounded-xl text-xs liquid-glass-subtle text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/65 focus:outline-none focus:border-[var(--accent)]"
                  />
                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      value={youtubeTitleInput}
                      onChange={(e) => setYoutubeTitleInput(e.target.value)}
                      placeholder="Parça adı (isteğe bağlı)"
                      className="flex-1 h-9 px-2.5 rounded-xl text-xs liquid-glass-subtle text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/65 focus:outline-none focus:border-[var(--accent)]"
                    />
                    <button
                      type="submit"
                      className="h-9 px-3 rounded-xl accent-bg text-xs font-semibold inline-flex items-center gap-1 shrink-0"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Ekle</span>
                    </button>
                  </div>
                  {urlError && (
                    <p className="text-[11px] text-rose-500 dark:text-rose-400 font-medium">
                      {urlError}
                    </p>
                  )}
                </form>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
});

