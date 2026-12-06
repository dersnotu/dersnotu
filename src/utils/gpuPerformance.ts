export interface HardwareCapabilities {
  hasHardwareGpu: boolean;
  rendererName: string;
  lowHardwareSpecs: boolean;
  prefersReducedMotion: boolean;
  shouldAutoLowSystem: boolean;
  reason: string;
}

const SOFTWARE_RENDERER_REGEX =
  /swiftshader|llvmpipe|softpipe|mesa offscreen|microsoft basic render|virtualbox|vmware|parallels|software rasterizer|subzero/i;

export function detectHardwareCapabilities(): HardwareCapabilities {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return {
      hasHardwareGpu: true,
      rendererName: 'GPU',
      lowHardwareSpecs: false,
      prefersReducedMotion: false,
      shouldAutoLowSystem: false,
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
        // Test if major performance caveat forced software fallback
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
    reason,
  };
}

/**
 * Non-blocking frame-pacing probe after page hydration settles.
 * Resolves true if sustained frame times indicate poor rendering performance (< ~28 FPS).
 */
export function probeFramePerformance(
  onSlowPerformanceDetected: () => void
): () => void {
  if (typeof window === 'undefined' || typeof requestAnimationFrame !== 'function') {
    return () => {};
  }

  let cancelled = false;
  let rafId = 0;
  const startTimer = window.setTimeout(() => {
    if (cancelled) return;
    const deltas: number[] = [];
    let lastTime = performance.now();
    let frameCount = 0;

    const tick = (now: number) => {
      if (cancelled) return;
      const delta = now - lastTime;
      lastTime = now;
      frameCount += 1;

      // Ignore the very first 2 warmup frames
      if (frameCount > 2 && delta < 250) {
        deltas.push(delta);
      }

      if (deltas.length < 14 && frameCount < 24) {
        rafId = window.requestAnimationFrame(tick);
      } else if (deltas.length >= 8) {
        const sorted = [...deltas].sort((a, b) => a - b);
        const median = sorted[Math.floor(sorted.length / 2)];
        if (median > 36) {
          onSlowPerformanceDetected();
        }
      }
    };

    rafId = window.requestAnimationFrame(tick);
  }, 1100);

  return () => {
    cancelled = true;
    window.clearTimeout(startTimer);
    if (rafId) window.cancelAnimationFrame(rafId);
  };
}
