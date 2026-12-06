import { BACKGROUNDS } from '../data/backgrounds';
import { CustomWallpaper } from '../types/curriculum';

const ACCENT_CANDIDATES = [
  '#6366f1',
  '#2563eb',
  '#059669',
  '#ea580c',
  '#e11d48',
  '#0891b2',
  '#9333ea',
  '#d97706',
];

const BG_ACCENT_MAP: Record<string, string> = {
  'liquid-auto': '#6366f1',
  'liquid-slate': '#2563eb',
  'liquid-prism': '#6366f1',
  'liquid-aurora': '#0891b2',
  'liquid-obsidian': '#6366f1',
  'liquid-steel': '#2563eb',
  'liquid-cobalt': '#2563eb',
  'liquid-emerald': '#059669',
  'liquid-rose': '#e11d48',
  'liquid-amber': '#d97706',
  'liquid-arctic': '#0891b2',
  'liquid-violet': '#9333ea',
  'liquid-crimson': '#e11d48',
  'liquid-turquoise': '#0891b2',
  'liquid-sunset': '#ea580c',
  'liquid-sage': '#059669',
  'liquid-magenta': '#9333ea',
  'liquid-champagne': '#d97706',
  'liquid-titanium': '#2563eb',
  'liquid-mint-prism': '#059669',
  'liquid-deep-space': '#0891b2',
  'liquid-sunset-silk': '#ea580c',
  'liquid-neon-lime': '#059669',
  'liquid-peach-coral': '#ea580c',
  'liquid-berry-velvet': '#e11d48',
  'liquid-electric-cyan': '#0891b2',
  'liquid-lavender-dream': '#9333ea',
  'liquid-copper-bronze': '#d97706',
  'liquid-sakura-bloom': '#e11d48',
  'liquid-royal-sapphire': '#2563eb',
  'liquid-nordic-mint': '#059669',
  'liquid-aurora-gold': '#d97706',
  'pure-black': '#6366f1',
  'solid-graphite': '#0891b2',
  'solid-midnight': '#2563eb',
  'solid-pearl': '#6366f1',
  'solid-mist': '#2563eb',
  'solid-lavender': '#9333ea',
  'pat-dots': '#6366f1',
  'pat-grid': '#2563eb',
  'pat-diagonal': '#6366f1',
  'pat-hex': '#0891b2',
  'pat-cubes': '#6366f1',
  'pat-waves': '#0891b2',
  'pat-topo': '#059669',
  'pat-triangles': '#9333ea',
  'pat-stars': '#2563eb',
  'pat-arcs': '#ea580c',
  'pat-rings': '#2563eb',
  'pat-rays': '#6366f1',
  'pat-leaves': '#059669',
  'pat-circuit': '#0891b2',
  'pat-diamond': '#e11d48',
  'pat-terrazzo': '#d97706',
  'pat-ribs': '#2563eb',
  'pat-ripple': '#0891b2',
  'pat-stardust': '#9333ea',
  'pat-crystal': '#6366f1',
  'pat-rosette': '#e11d48',
  'pat-zigzag': '#2563eb',
  'pat-circles': '#0891b2',
  'pat-weave': '#6366f1',
  'grad-midnight-aurora': '#0891b2',
  'grad-ocean-depth': '#2563eb',
  'grad-emerald-forest': '#059669',
  'grad-cosmic-nebula': '#9333ea',
  'grad-sunset-amber': '#ea580c',
  'grad-velvet-plum': '#9333ea',
  'grad-cyber-night': '#0891b2',
  'grad-volcanic-ember': '#e11d48',
  'grad-lavender-mist': '#9333ea',
  'grad-glacial-sky': '#2563eb',
  'grad-dawn-rose': '#e11d48',
  'grad-mint-lagoon': '#059669',
  'grad-silver-frost': '#2563eb',
  'grad-golden-hour': '#d97706',
  'grad-turquoise-bay': '#0891b2',
  'grad-arctic-peak': '#2563eb',
};

function parseRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return [99, 102, 241];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function nearestAccentPreset(r: number, g: number, b: number): string {
  let bestHex = '#6366f1';
  let bestDist = Number.POSITIVE_INFINITY;
  for (const hex of ACCENT_CANDIDATES) {
    const [pr, pg, pb] = parseRgb(hex);
    const dist = (r - pr) ** 2 + (g - pg) ** 2 + (b - pb) ** 2;
    if (dist < bestDist) {
      bestDist = dist;
      bestHex = hex;
    }
  }
  return bestHex;
}

export function getWallpaperMatchedAccent(
  backgroundId: string | undefined,
  customWallpapers: CustomWallpaper[] | undefined,
  customBgColor: string | undefined,
  customGlassColor?: string | undefined
): string {
  if (customGlassColor) {
    const [r, g, b] = parseRgb(customGlassColor);
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    if (max - min >= 18) return customGlassColor;
    return '#6366f1';
  }

  if (customBgColor) {
    const [r, g, b] = parseRgb(customBgColor);
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    if (max - min < 18) return '#6366f1';
    return nearestAccentPreset(r, g, b);
  }

  const id = backgroundId ?? 'liquid-auto';
  const customMatch = customWallpapers?.find((w) => w.id === id);
  if (customMatch?.suggestedAccent) {
    return customMatch.suggestedAccent;
  }

  if (BG_ACCENT_MAP[id]) {
    return BG_ACCENT_MAP[id];
  }

  const preset = BACKGROUNDS.find((b) => b.id === id);
  if (!preset) return '#6366f1';
  if (preset.glassDesign?.defaultColor) {
    return preset.glassDesign.defaultColor;
  }
  return '#6366f1';
}

function analyzeCanvasColors(canvas: HTMLCanvasElement): {
  isDarkSurface: boolean;
  suggestedAccent: string;
} {
  const ctx = canvas.getContext('2d');
  if (!ctx) return { isDarkSurface: true, suggestedAccent: '#6366f1' };

  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  let lumSum = 0;
  let pixelCount = 0;
  let vibR = 0;
  let vibG = 0;
  let vibB = 0;
  let vibWeightSum = 0;

  for (let i = 0; i < data.length; i += 4) {
    const a = data[i + 3];
    if (a < 32) continue;
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    lumSum += lum;
    pixelCount += 1;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const chroma = (max - min) / 255;
    if (chroma > 0.16 && lum > 0.1 && lum < 0.9) {
      const weight = chroma * chroma;
      vibR += r * weight;
      vibG += g * weight;
      vibB += b * weight;
      vibWeightSum += weight;
    }
  }

  const avgLum = pixelCount > 0 ? lumSum / pixelCount : 0.2;
  const isDarkSurface = avgLum < 0.44;
  const suggestedAccent =
    vibWeightSum > 0.01
      ? nearestAccentPreset(
          vibR / vibWeightSum,
          vibG / vibWeightSum,
          vibB / vibWeightSum
        )
      : '#6366f1';

  return { isDarkSurface, suggestedAccent };
}

export function processCustomWallpaperFile(file: File): Promise<{
  dataUrl: string;
  isDarkSurface: boolean;
  suggestedAccent: string;
}> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Görsel dosyası okunamadı.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Geçerli bir görsel formatı seçin.'));
      img.onload = () => {
        const maxDim = 1600;
        const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
        const width = Math.max(1, Math.round((img.naturalWidth || 800) * scale));
        const height = Math.max(1, Math.round((img.naturalHeight || 600) * scale));

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Görsel işlenemedi.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);

        // Downscale tiny 48x48 sample canvas for fast color analysis
        const sample = document.createElement('canvas');
        sample.width = 48;
        sample.height = 48;
        const sCtx = sample.getContext('2d');
        let meta = { isDarkSurface: true, suggestedAccent: '#6366f1' };
        if (sCtx) {
          sCtx.drawImage(canvas, 0, 0, 48, 48);
          meta = analyzeCanvasColors(sample);
        }

        const dataUrl = canvas.toDataURL('image/jpeg', 0.84);
        resolve({ dataUrl, ...meta });
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function probeImageUrlMetadata(url: string): Promise<{
  isDarkSurface: boolean;
  suggestedAccent: string;
}> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const sample = document.createElement('canvas');
        sample.width = 48;
        sample.height = 48;
        const ctx = sample.getContext('2d');
        if (!ctx) {
          resolve({ isDarkSurface: true, suggestedAccent: '#6366f1' });
          return;
        }
        ctx.drawImage(img, 0, 0, 48, 48);
        resolve(analyzeCanvasColors(sample));
      } catch {
        resolve({ isDarkSurface: true, suggestedAccent: '#6366f1' });
      }
    };
    img.onerror = () => resolve({ isDarkSurface: true, suggestedAccent: '#6366f1' });
    img.src = url;
  });
}
