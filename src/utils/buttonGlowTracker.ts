const PROXIMITY_PX = 28;

interface ButtonCandidate {
  el: HTMLElement;
  rect: DOMRect;
  dist: number;
}

/**
 * Tracks real mouse pointer proximity to interactive buttons and updates:
 * - `document.documentElement.dataset.inputDevice` ('mouse' | 'touch') so mobile/touch taps never trigger hover states
 * - Per-button local cursor coordinates (`--btn-glow-x`, `--btn-glow-y`, `--btn-glow-opacity`, `--btn-hover-scale`)
 *   ONLY for buttons directly hovered or within PROXIMITY_PX of their border.
 */
export function initButtonPointerEffects(isEffectsDisabled: () => boolean): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {};
  }

  const root = document.documentElement;
  const fineMouseQuery = window.matchMedia?.('(hover: hover) and (pointer: fine)');
  root.dataset.inputDevice = fineMouseQuery?.matches ? 'mouse' : 'touch';

  const activeButtons = new Set<HTMLElement>();
  let rafId = 0;
  let lastClientX = -9999;
  let lastClientY = -9999;

  const clearButtonGlow = (el: HTMLElement) => {
    el.removeAttribute('data-edge-glow');
    el.style.removeProperty('--btn-glow-x');
    el.style.removeProperty('--btn-glow-y');
    el.style.removeProperty('--btn-glow-opacity');
    el.style.removeProperty('--btn-hover-scale');
  };

  const clearAllGlows = () => {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    activeButtons.forEach(clearButtonGlow);
    activeButtons.clear();
  };

  const updateProximityGlows = () => {
    rafId = 0;

    if (isEffectsDisabled() || root.dataset.inputDevice !== 'mouse') {
      clearAllGlows();
      return;
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const candidates = document.querySelectorAll<HTMLElement>(
      'button:not(:disabled), [role="switch"]:not(:disabled), [data-glow-box="true"]'
    );

    const matched: ButtonCandidate[] = [];

    // Single read pass: measure bounding rects without interleaving DOM writes
    for (let i = 0; i < candidates.length; i++) {
      const el = candidates[i];
      if (el.classList.contains('capsule-inner-btn')) continue;
      if (el.offsetWidth === 0 || el.offsetHeight === 0) continue;

      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) continue;
      if (rect.bottom < -PROXIMITY_PX || rect.top > vh + PROXIMITY_PX) continue;
      if (rect.right < -PROXIMITY_PX || rect.left > vw + PROXIMITY_PX) continue;
      // Skip oversized container wrappers if any exist
      if (rect.width > vw * 0.85 && rect.height > vh * 0.7) continue;

      if (
        lastClientX < rect.left - PROXIMITY_PX ||
        lastClientX > rect.right + PROXIMITY_PX ||
        lastClientY < rect.top - PROXIMITY_PX ||
        lastClientY > rect.bottom + PROXIMITY_PX
      ) {
        continue;
      }

      const dx = Math.max(rect.left - lastClientX, 0, lastClientX - rect.right);
      const dy = Math.max(rect.top - lastClientY, 0, lastClientY - rect.bottom);
      const dist = dx === 0 && dy === 0 ? 0 : Math.hypot(dx, dy);

      if (dist <= PROXIMITY_PX) {
        matched.push({ el, rect, dist });
      }
    }

    const nextActive = new Set<HTMLElement>();

    // Write pass: update matched buttons & clean up buttons that left proximity
    for (let i = 0; i < matched.length; i++) {
      const { el, rect, dist } = matched[i];
      nextActive.add(el);

      const lx = lastClientX - rect.left;
      const ly = lastClientY - rect.top;
      const intensity =
        dist <= 1
          ? 1
          : Math.max(0, 1 - dist / PROXIMITY_PX) * 0.88;

      const maxExpandPx = 4.5;
      const adaptiveScale = Math.min(
        1.04,
        Math.max(1.012, 1 + (maxExpandPx * 2) / Math.max(40, rect.width))
      );

      el.dataset.edgeGlow = 'true';
      el.style.setProperty('--btn-glow-x', `${lx.toFixed(1)}px`);
      el.style.setProperty('--btn-glow-y', `${ly.toFixed(1)}px`);
      el.style.setProperty('--btn-glow-opacity', intensity.toFixed(3));
      el.style.setProperty('--btn-hover-scale', adaptiveScale.toFixed(4));
    }

    activeButtons.forEach((el) => {
      if (!nextActive.has(el)) {
        clearButtonGlow(el);
      }
    });

    activeButtons.clear();
    nextActive.forEach((el) => activeButtons.add(el));
  };

  const scheduleUpdate = () => {
    if (!rafId) {
      rafId = window.requestAnimationFrame(updateProximityGlows);
    }
  };

  const handlePointerMove = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') {
      if (root.dataset.inputDevice !== 'mouse') {
        root.dataset.inputDevice = 'mouse';
      }
      if (isEffectsDisabled()) {
        if (activeButtons.size > 0) clearAllGlows();
        return;
      }
      lastClientX = e.clientX;
      lastClientY = e.clientY;
      scheduleUpdate();
    } else {
      if (root.dataset.inputDevice !== 'touch') {
        root.dataset.inputDevice = 'touch';
      }
      if (activeButtons.size > 0) clearAllGlows();
    }
  };

  const handlePointerDown = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') {
      root.dataset.inputDevice = 'mouse';
      if (!isEffectsDisabled()) {
        lastClientX = e.clientX;
        lastClientY = e.clientY;
        scheduleUpdate();
      }
    } else {
      root.dataset.inputDevice = 'touch';
      clearAllGlows();
    }
  };

  const handleTouchStart = () => {
    root.dataset.inputDevice = 'touch';
    clearAllGlows();
  };

  const handleMouseLeaveViewport = () => {
    lastClientX = -9999;
    lastClientY = -9999;
    clearAllGlows();
  };

  const handleScroll = () => {
    if (root.dataset.inputDevice === 'mouse' && lastClientX > -9000 && !isEffectsDisabled()) {
      scheduleUpdate();
    }
  };

  window.addEventListener('pointermove', handlePointerMove, { passive: true });
  window.addEventListener('pointerdown', handlePointerDown, { passive: true, capture: true });
  window.addEventListener('touchstart', handleTouchStart, { passive: true, capture: true });
  document.addEventListener('pointerleave', handleMouseLeaveViewport);
  window.addEventListener('blur', handleMouseLeaveViewport);
  window.addEventListener('scroll', handleScroll, { passive: true, capture: true });

  return () => {
    window.removeEventListener('pointermove', handlePointerMove);
    window.removeEventListener('pointerdown', handlePointerDown, { capture: true });
    window.removeEventListener('touchstart', handleTouchStart, { capture: true });
    document.removeEventListener('pointerleave', handleMouseLeaveViewport);
    window.removeEventListener('blur', handleMouseLeaveViewport);
    window.removeEventListener('scroll', handleScroll, { capture: true });
    clearAllGlows();
  };
}
