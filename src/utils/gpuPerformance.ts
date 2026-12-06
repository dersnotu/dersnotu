export interface HardwareCapabilities {
  hasHardwareGpu: boolean;
  rendererName: string;
  lowHardwareSpecs: boolean;
  prefersReducedMotion: boolean;
  shouldAutoLowSystem: boolean;
  isMobileOrTablet: boolean;
  reason: string;
}

export interface FirstVisitFpsResult {
  fps: number;
  lowSystemTriggered: boolean;
  checkedAt: string;
}

const SOFTWARE_RENDERER_REGEX =
  /swiftshader|llvmpipe|softpipe|mesa offscreen|microsoft basic render|virtualbox|vmware|parallels|software rasterizer|subzero/i;

const MOBILE_OR_TABLET_UA_REGEX =
  /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini|mobile|tablet|silk|kindle/i;

export const FIRST_FPS_PROBE_STORAGE_KEY = 'dersnotu_first_fps_probe_v1';
export const FPS_LOW_SYSTEM_THRESHOLD = 55;

export function detectMobileOrTabletDevice(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false;
  try {
    const ua = navigator.userAgent || '';
    if (MOBILE_OR_TABLET_UA_REGEX.test(ua)) return true;
    // iPadOS Safari desktop-mode detection (Macintosh UA + multi-touch screen)
    if (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1) return true;
    const coarseNoHover = window.matchMedia?.('(hover: none) and (pointer: coarse)').matches;
    if (coarseNoHover) return true;
  } catch {
    // ignore detection errors
  }
  return false;
}

export function readFirstVisitFpsResult(): FirstVisitFpsResult | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(FIRST_FPS_PROBE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<FirstVisitFpsResult>;
    if (typeof parsed.fps === 'number' && typeof parsed.lowSystemTriggered === 'boolean') {
      return {
        fps: parsed.fps,
        lowSystemTriggered: parsed.fps < FPS_LOW_SYSTEM_THRESHOLD,
        checkedAt: parsed.checkedAt ?? '',
      };
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

export function writeFirstVisitFpsResult(result: FirstVisitFpsResult): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(FIRST_FPS_PROBE_STORAGE_KEY, JSON.stringify(result));
  } catch {
    // ignore storage errors
  }
}

export function clearFirstVisitFpsResult(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(FIRST_FPS_PROBE_STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
}

export function detectHardwareCapabilities(): HardwareCapabilities {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return {
      hasHardwareGpu: true,
      rendererName: 'GPU',
      lowHardwareSpecs: false,
      prefersReducedMotion: false,
      shouldAutoLowSystem: false,
      isMobileOrTablet: false,
      reason: 'Donanım ivmesi aktif',
    };
  }

  const nav = navigator as Navigator & { deviceMemory?: number };
  const cores = typeof nav.hardwareConcurrency === 'number' ? nav.hardwareConcurrency : 4;
  const memory = typeof nav.deviceMemory === 'number' ? nav.deviceMemory : 4;
  const lowHardwareSpecs = cores <= 2 || memory <= 2;
  const prefersReducedMotion = Boolean(
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );
  const isMobileOrTablet = detectMobileOrTabletDevice();

  let hasHardwareGpu = false;
  let rendererName = 'Yazılım Çizimi (CPU)';

  try {
    const canvas = document.createElement('canvas');
    const gl = (canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: true }) ||
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl')) as WebGLRenderingContext | null;

    if (gl) {
      const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
      const rawRenderer = debugInfo
        ? String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || '')
        : String(gl.getParameter(gl.RENDERER) || '');

      if (rawRenderer && SOFTWARE_RENDERER_REGEX.test(rawRenderer)) {
        hasHardwareGpu = false;
        rendererName = 'Yazılım GPU (CPU Modu)';
      } else {
        const strictGl =
          canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true }) ||
          canvas.getContext('webgl', { failIfMajorPerformanceCaveat: true });
        if (!strictGl && !rawRenderer) {
          hasHardwareGpu = false;
          rendererName = 'Kısıtlı Grafik (CPU Modu)';
        } else {
          hasHardwareGpu = true;
          rendererName = rawRenderer
            ? rawRenderer.replace(/ANGLE \((?:[^,]+, )?([^,)]+).*?\)/i, '$1').trim()
            : 'Ekran Kartı (GPU)';
        }
      }

      const loseCtx = gl.getExtension('WEBGL_lose_context');
      loseCtx?.loseContext();
    }
  } catch {
    hasHardwareGpu = false;
    rendererName = 'Grafik Algılanamadı (CPU)';
  }

  let shouldAutoLowSystem = false;
  let reason = 'Ekran kartı donanım ivmesi aktif';

  if (!hasHardwareGpu) {
    shouldAutoLowSystem = true;
    reason = 'Donanım GPU bulunamadı, CPU koruması için açıldı';
  } else if (prefersReducedMotion) {
    shouldAutoLowSystem = true;
    reason = 'Sistem azaltılmış hareket tercihi algılandı';
  } else if (lowHardwareSpecs) {
    shouldAutoLowSystem = true;
    reason = 'Düşük bellek veya çekirdek sayısı algılandı';
  }

  return {
    hasHardwareGpu,
    rendererName,
    lowHardwareSpecs,
    prefersReducedMotion,
    shouldAutoLowSystem,
    isMobileOrTablet,
    reason,
  };
}

/**
 * One-time FPS measurement for phones & tablets right after first entry/setup.
 * Measures real frame rate over ~900ms:
 * - >= 55 FPS -> keeps normal visuals
 * - < 55 FPS  -> enables Low System Mode
 */
export function probeFirstVisitFps(
  onMeasured: (result: FirstVisitFpsResult) => void
): () => void {
  if (typeof window === 'undefined' || typeof requestAnimationFrame !== 'function') {
    return () => {};
  }

  let cancelled = false;
  let rafId = 0;

  const startTimer = window.setTimeout(() => {
    if (cancelled) return;
    let lastTime = performance.now();
    let warmupFrames = 0;
    let validFrames = 0;
    let validElapsedMs = 0;

    const tick = (now: number) => {
      if (cancelled) return;

      // Skip measurement while tab is hidden so background throttling isn't counted
      if (typeof document !== 'undefined' && document.hidden) {
        lastTime = now;
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      const delta = now - lastTime;
      lastTime = now;
      warmupFrames += 1;

      // Ignore the first 3 warmup frames and extreme tab-switch pauses
      if (warmupFrames > 3 && delta > 0 && delta < 350) {
        validFrames += 1;
        validElapsedMs += delta;
      }

      if (validElapsedMs < 900 && warmupFrames < 140) {
        rafId = window.requestAnimationFrame(tick);
      } else if (validElapsedMs > 200 && validFrames > 0) {
        const fps = Math.max(1, Math.round((validFrames * 1000) / validElapsedMs));
        const result: FirstVisitFpsResult = {
          fps,
          lowSystemTriggered: fps < FPS_LOW_SYSTEM_THRESHOLD,
          checkedAt: new Date().toISOString().slice(0, 10),
        };
        writeFirstVisitFpsResult(result);
        onMeasured(result);
      }
    };

    rafId = window.requestAnimationFrame(tick);
  }, 350);

  return () => {
    cancelled = true;
    window.clearTimeout(startTimer);
    if (rafId) window.cancelAnimationFrame(rafId);
  };
}
