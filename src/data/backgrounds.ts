export type BackgroundCategory = 'glass' | 'pattern' | 'gradient' | 'solid';

export type PatternKind =
  | 'dots'
  | 'grid'
  | 'diagonal'
  | 'hex'
  | 'cubes'
  | 'waves'
  | 'topo'
  | 'triangles'
  | 'stars'
  | 'arcs'
  | 'rings'
  | 'rays'
  | 'leaves'
  | 'circuit'
  | 'diamond'
  | 'terrazzo'
  | 'ribs'
  | 'ripple'
  | 'stardust'
  | 'crystal'
  | 'rosette'
  | 'zigzag'
  | 'circles'
  | 'weave';

export interface BackgroundPreset {
  id: string;
  name: string;
  category: BackgroundCategory;
  isDarkSurface: 'auto' | boolean;
  previewCss: string;
  imageUrl?: string;
  gradientCss?: string;
  solidColor?: string;
  patternKind?: PatternKind;
  defaultBgLight?: string;
  defaultBgDark?: string;
  defaultPatternColor?: string;
  glassDesign?: {
    id: number;
    defaultColor: string;
  };
}

export function buildPatternSvgDataUrl(
  kind: PatternKind,
  color: string,
  opacityPct: number
): string {
  const alpha = Math.min(0.85, Math.max(0.05, opacityPct / 100)).toFixed(2);
  let svgInner = '';
  let size = 40;

  switch (kind) {
    case 'dots':
      size = 24;
      svgInner = `<circle cx="12" cy="12" r="1.8" fill="${color}" fill-opacity="${alpha}"/>`;
      break;
    case 'grid':
      size = 32;
      svgInner = `<path d="M 32 0 L 0 0 0 32" fill="none" stroke="${color}" stroke-opacity="${alpha}" stroke-width="1"/>`;
      break;
    case 'diagonal':
      size = 24;
      svgInner = `<path d="M-4,4 l8,-8 M0,24 l24,-24 M20,28 l8,-8" stroke="${color}" stroke-opacity="${alpha}" stroke-width="1.3"/>`;
      break;
    case 'hex':
      size = 56;
      svgInner = `<path d="M28 0L56 16V48L28 64L0 48V16Z M28 64L56 80 M0 48L-28 64" fill="none" stroke="${color}" stroke-opacity="${alpha}" stroke-width="1.2"/>`;
      break;
    case 'cubes':
      size = 48;
      svgInner = `<path d="M24 2L45 14V38L24 50L3 38V14Z M24 26L45 14 M24 26L3 14 M24 26V50" fill="none" stroke="${color}" stroke-opacity="${alpha}" stroke-width="1.15"/>`;
      break;
    case 'waves':
      size = 64;
      svgInner = `<path d="M0 16 Q16 4 32 16 T64 16 M0 48 Q16 36 32 48 T64 48" fill="none" stroke="${color}" stroke-opacity="${alpha}" stroke-width="1.4"/>`;
      break;
    case 'topo':
      size = 80;
      svgInner = `<path d="M10 40 C22 15, 58 15, 70 40 C58 65, 22 65, 10 40 Z M24 40 C30 26, 50 26, 56 40 C50 54, 30 54, 24 40 Z" fill="none" stroke="${color}" stroke-opacity="${alpha}" stroke-width="1.2"/>`;
      break;
    case 'triangles':
      size = 40;
      svgInner = `<path d="M0 40L20 4L40 40Z" fill="none" stroke="${color}" stroke-opacity="${alpha}" stroke-width="1.2"/>`;
      break;
    case 'stars':
      size = 56;
      svgInner = `<path d="M14 8L15.8 12.2L20 14L15.8 15.8L14 20L12.2 15.8L8 14L12.2 12.2Z M42 36L43.4 39.2L46.6 40.6L43.4 42L42 45.2L40.6 42L37.4 40.6L40.6 39.2Z" fill="${color}" fill-opacity="${alpha}"/>`;
      break;
    case 'arcs':
      size = 48;
      svgInner = `<path d="M0 48 A48 48 0 0 1 48 0 M0 24 A24 24 0 0 1 24 0" fill="none" stroke="${color}" stroke-opacity="${alpha}" stroke-width="1.3"/>`;
      break;
    case 'rings':
      size = 52;
      svgInner = `<circle cx="26" cy="26" r="18" fill="none" stroke="${color}" stroke-opacity="${alpha}" stroke-width="1.2"/><circle cx="26" cy="26" r="8" fill="none" stroke="${color}" stroke-opacity="${alpha}" stroke-width="1.2"/>`;
      break;
    case 'rays':
      size = 44;
      svgInner = `<path d="M22 0V44 M0 22H44 M6 6L38 38 M38 6L6 38" stroke="${color}" stroke-opacity="${alpha}" stroke-width="1"/>`;
      break;
    case 'leaves':
      size = 48;
      svgInner = `<path d="M24 6 C34 14, 34 34, 24 42 C14 34, 14 14, 24 6 Z" fill="none" stroke="${color}" stroke-opacity="${alpha}" stroke-width="1.25"/>`;
      break;
    case 'circuit':
      size = 64;
      svgInner = `<path d="M8 8H28V24H48 M16 56V38H38V52" fill="none" stroke="${color}" stroke-opacity="${alpha}" stroke-width="1.3"/><circle cx="8" cy="8" r="2.5" fill="${color}" fill-opacity="${alpha}"/><circle cx="48" cy="24" r="2.5" fill="${color}" fill-opacity="${alpha}"/>`;
      break;
    case 'diamond':
      size = 36;
      svgInner = `<path d="M18 2L34 18L18 34L2 18Z" fill="none" stroke="${color}" stroke-opacity="${alpha}" stroke-width="1.2"/>`;
      break;
    case 'terrazzo':
      size = 64;
      svgInner = `<polygon points="10,12 22,8 18,22" fill="${color}" fill-opacity="${alpha}"/><polygon points="44,16 56,24 42,30" fill="${color}" fill-opacity="${alpha}"/><polygon points="20,42 32,48 24,58" fill="${color}" fill-opacity="${alpha}"/>`;
      break;
    case 'ribs':
      size = 18;
      svgInner = `<path d="M0 0V18" stroke="${color}" stroke-opacity="${alpha}" stroke-width="2"/>`;
      break;
    case 'ripple':
      size = 72;
      svgInner = `<circle cx="36" cy="36" r="10" fill="none" stroke="${color}" stroke-opacity="${alpha}" stroke-width="1.1"/><circle cx="36" cy="36" r="22" fill="none" stroke="${color}" stroke-opacity="${alpha}" stroke-width="1.1"/><circle cx="36" cy="36" r="33" fill="none" stroke="${color}" stroke-opacity="${alpha}" stroke-width="1.1"/>`;
      break;
    case 'stardust':
      size = 60;
      svgInner = `<circle cx="12" cy="14" r="1.5" fill="${color}" fill-opacity="${alpha}"/><circle cx="44" cy="20" r="2" fill="${color}" fill-opacity="${alpha}"/><circle cx="28" cy="48" r="1.4" fill="${color}" fill-opacity="${alpha}"/><circle cx="52" cy="50" r="1.2" fill="${color}" fill-opacity="${alpha}"/>`;
      break;
    case 'crystal':
      size = 54;
      svgInner = `<path d="M0 27L27 0L54 27L27 54Z M27 0V54 M0 27H54" fill="none" stroke="${color}" stroke-opacity="${alpha}" stroke-width="1"/>`;
      break;
    case 'rosette':
      size = 52;
      svgInner = `<circle cx="26" cy="14" r="10" fill="none" stroke="${color}" stroke-opacity="${alpha}" stroke-width="1.1"/><circle cx="26" cy="38" r="10" fill="none" stroke="${color}" stroke-opacity="${alpha}" stroke-width="1.1"/><circle cx="14" cy="26" r="10" fill="none" stroke="${color}" stroke-opacity="${alpha}" stroke-width="1.1"/><circle cx="38" cy="26" r="10" fill="none" stroke="${color}" stroke-opacity="${alpha}" stroke-width="1.1"/>`;
      break;
    case 'zigzag':
      size = 36;
      svgInner = `<path d="M0 18L9 6L18 18L27 6L36 18" fill="none" stroke="${color}" stroke-opacity="${alpha}" stroke-width="1.4"/>`;
      break;
    case 'circles':
      size = 44;
      svgInner = `<circle cx="22" cy="22" r="20" fill="none" stroke="${color}" stroke-opacity="${alpha}" stroke-width="1.2"/>`;
      break;
    case 'weave':
      size = 32;
      svgInner = `<path d="M0 8H16 M16 24H32 M8 0V16 M24 16V32" stroke="${color}" stroke-opacity="${alpha}" stroke-width="1.6"/>`;
      break;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${svgInner}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

export const BACKGROUNDS: BackgroundPreset[] = [
  // --- SIVI CAM (LIQUID GLASS) - 6 ---
  {
    id: 'liquid-auto',
    name: 'Otomatik Sıvı Cam',
    category: 'glass',
    isDarkSurface: 'auto',
    previewCss: 'linear-gradient(135deg, #cbd5e1 0%, #818cf8 50%, #1e1b4b 100%)',
  },
  {
    id: 'liquid-slate',
    name: 'Sıvı Cam · Gümüş Dalga',
    category: 'glass',
    isDarkSurface: false,
    imageUrl: '/src/assets/images/liquid_glass_slate_1796325884718.jpg',
    previewCss: 'linear-gradient(135deg, #94a3b8 0%, #cbd5e1 55%, #64748b 100%)',
  },
  {
    id: 'liquid-prism',
    name: 'Sıvı Cam · Pastel Prizma',
    category: 'glass',
    isDarkSurface: false,
    imageUrl: '/src/assets/images/liquid_glass_prism_1796325885098.jpg',
    previewCss: 'linear-gradient(135deg, #e0f2fe 0%, #ede9fe 55%, #f8fafc 100%)',
  },
  {
    id: 'liquid-aurora',
    name: 'Sıvı Cam · Gece Aurorası',
    category: 'glass',
    isDarkSurface: true,
    imageUrl: '/src/assets/images/liquid_glass_aurora_1796325884066.jpg',
    previewCss: 'linear-gradient(135deg, #090d24 0%, #312e81 52%, #0f766e 100%)',
  },
  {
    id: 'liquid-obsidian',
    name: 'Sıvı Cam · Obsidyen İpek',
    category: 'glass',
    isDarkSurface: true,
    imageUrl: '/src/assets/images/liquid_glass_obsidian_1796325885500.jpg',
    previewCss: 'linear-gradient(135deg, #090b12 0%, #1e293b 55%, #020617 100%)',
  },
  {
    id: 'liquid-steel',
    name: 'Sıvı Cam · Buzlu Çelik',
    category: 'glass',
    isDarkSurface: true,
    gradientCss:
      'radial-gradient(circle at 18% 22%, rgba(148, 163, 184, 0.35), transparent 45%), radial-gradient(circle at 82% 76%, rgba(99, 102, 241, 0.25), transparent 50%), linear-gradient(135deg, #4b5568 0%, #647087 48%, #3f485b 100%)',
    previewCss: 'linear-gradient(135deg, #4b5568 0%, #647087 50%, #3f485b 100%)',
  },
  {
    id: 'liquid-cobalt',
    name: 'Sıvı Cam · Kobalt Dalga',
    category: 'glass',
    isDarkSurface: true,
    imageUrl: '/src/assets/images/liquid_glass_cobalt_1796327359132.jpg',
    previewCss: 'linear-gradient(135deg, #0f172a 0%, #1d4ed8 55%, #60a5fa 100%)',
  },
  {
    id: 'liquid-emerald',
    name: 'Sıvı Cam · Zümrüt Akış',
    category: 'glass',
    isDarkSurface: true,
    imageUrl: '/src/assets/images/liquid_glass_emerald_1796327358098.jpg',
    previewCss: 'linear-gradient(135deg, #042f2e 0%, #059669 55%, #5eead4 100%)',
  },
  {
    id: 'liquid-rose',
    name: 'Sıvı Cam · İnci Gül',
    category: 'glass',
    isDarkSurface: false,
    imageUrl: '/src/assets/images/liquid_glass_rose_1796327359054.jpg',
    previewCss: 'linear-gradient(135deg, #fff1f2 0%, #fbcfe8 52%, #ddd6fe 100%)',
  },
  {
    id: 'liquid-amber',
    name: 'Sıvı Cam · Kehribar Lens',
    category: 'glass',
    isDarkSurface: true,
    imageUrl: '/src/assets/images/liquid_glass_amber_1796327358490.jpg',
    previewCss: 'linear-gradient(135deg, #111827 0%, #b45309 55%, #fbbf24 100%)',
  },
  {
    id: 'liquid-arctic',
    name: 'Sıvı Cam · Arktik Buzul',
    category: 'glass',
    isDarkSurface: false,
    imageUrl: '/src/assets/images/liquid_glass_arctic_1796327357763.jpg',
    previewCss: 'linear-gradient(135deg, #f0f9ff 0%, #bae6fd 55%, #e0f2fe 100%)',
  },
  {
    id: 'liquid-violet',
    name: 'Sıvı Cam · Ametist İpek',
    category: 'glass',
    isDarkSurface: true,
    imageUrl: '/src/assets/images/liquid_glass_violet_1796327358190.jpg',
    previewCss: 'linear-gradient(135deg, #090d16 0%, #5b21b6 55%, #a78bfa 100%)',
  },
  {
    id: 'liquid-crimson',
    name: 'Sıvı Cam · Yakut Kızıl',
    category: 'glass',
    isDarkSurface: true,
    imageUrl: '/src/assets/images/liquid_glass_crimson_1796452176646.jpg',
    previewCss: 'linear-gradient(135deg, #1b060b 0%, #be123c 55%, #fb7185 100%)',
  },
  {
    id: 'liquid-turquoise',
    name: 'Sıvı Cam · Tropik Turkuaz',
    category: 'glass',
    isDarkSurface: true,
    imageUrl: '/src/assets/images/liquid_glass_turquoise_1796452176461.jpg',
    previewCss: 'linear-gradient(135deg, #041c2c 0%, #0891b2 55%, #67e8f9 100%)',
  },
  {
    id: 'liquid-sunset',
    name: 'Sıvı Cam · Mercan Şafak',
    category: 'glass',
    isDarkSurface: true,
    imageUrl: '/src/assets/images/liquid_glass_sunset_1796452177400.jpg',
    previewCss: 'linear-gradient(135deg, #1a0b1c 0%, #ea580c 55%, #fda4af 100%)',
  },
  {
    id: 'liquid-sage',
    name: 'Sıvı Cam · Adaçayı Ferah',
    category: 'glass',
    isDarkSurface: false,
    imageUrl: '/src/assets/images/liquid_glass_sage_1796452177319.jpg',
    previewCss: 'linear-gradient(135deg, #ecfdf5 0%, #a7f3d0 55%, #f8fafc 100%)',
  },
  {
    id: 'liquid-magenta',
    name: 'Sıvı Cam · Fuşya Orkide',
    category: 'glass',
    isDarkSurface: true,
    imageUrl: '/src/assets/images/liquid_glass_magenta_1796452177664.jpg',
    previewCss: 'linear-gradient(135deg, #12061c 0%, #a21caf 55%, #e879f9 100%)',
  },
  {
    id: 'liquid-champagne',
    name: 'Sıvı Cam · Şampanya İnci',
    category: 'glass',
    isDarkSurface: false,
    imageUrl: '/src/assets/images/liquid_glass_champagne_1796452177564.jpg',
    previewCss: 'linear-gradient(135deg, #fffbeb 0%, #fde68a 55%, #f5f5f4 100%)',
  },
  {
    id: 'liquid-titanium',
    name: 'Sıvı Cam · Titanyum Buz',
    category: 'glass',
    isDarkSurface: true,
    gradientCss:
      'radial-gradient(circle at 20% 20%, rgba(226, 232, 240, 0.34), transparent 44%), radial-gradient(circle at 78% 28%, rgba(148, 163, 184, 0.28), transparent 42%), radial-gradient(circle at 45% 85%, rgba(100, 116, 139, 0.35), transparent 52%), linear-gradient(135deg, #525d72 0%, #738096 46%, #454f63 100%)',
    previewCss: 'linear-gradient(135deg, #525d72 0%, #738096 50%, #454f63 100%)',
  },
  {
    id: 'liquid-mint-prism',
    name: 'Sıvı Cam · Nane Prizması',
    category: 'glass',
    isDarkSurface: false,
    gradientCss:
      'radial-gradient(circle at 18% 22%, rgba(110, 231, 183, 0.45), transparent 48%), radial-gradient(circle at 82% 24%, rgba(125, 211, 252, 0.50), transparent 48%), radial-gradient(circle at 50% 82%, rgba(196, 181, 253, 0.40), transparent 55%), linear-gradient(135deg, #ecfdf5 0%, #f0f9ff 50%, #f5f3ff 100%)',
    previewCss: 'linear-gradient(135deg, #a7f3d0 0%, #bae6fd 50%, #ddd6fe 100%)',
  },
  {
    id: 'liquid-deep-space',
    name: 'Sıvı Cam · Derin Kristal',
    category: 'glass',
    isDarkSurface: true,
    gradientCss:
      'radial-gradient(circle at 15% 25%, rgba(56, 189, 248, 0.32), transparent 46%), radial-gradient(circle at 84% 20%, rgba(129, 140, 248, 0.34), transparent 45%), radial-gradient(circle at 52% 88%, rgba(45, 212, 191, 0.24), transparent 52%), linear-gradient(135deg, #060b19 0%, #0f172a 52%, #131c36 100%)',
    previewCss: 'linear-gradient(135deg, #060b19 0%, #1e3a8a 52%, #0f766e 100%)',
  },
  {
    id: 'liquid-sunset-silk',
    name: 'Sıvı Cam · Şafak İpeği',
    category: 'glass',
    isDarkSurface: false,
    gradientCss:
      'radial-gradient(circle at 20% 20%, rgba(251, 191, 36, 0.32), transparent 46%), radial-gradient(circle at 80% 25%, rgba(244, 114, 182, 0.32), transparent 46%), radial-gradient(circle at 50% 82%, rgba(167, 139, 250, 0.34), transparent 54%), linear-gradient(135deg, #fffbeb 0%, #fff1f2 50%, #f5f3ff 100%)',
    previewCss: 'linear-gradient(135deg, #fde68a 0%, #fbcfe8 50%, #ddd6fe 100%)',
  },
  {
    id: 'liquid-neon-lime',
    name: 'Sıvı Cam · Neon Limon',
    category: 'glass',
    isDarkSurface: true,
    gradientCss:
      'radial-gradient(circle at 18% 22%, rgba(163, 230, 53, 0.34), transparent 46%), radial-gradient(circle at 82% 24%, rgba(16, 185, 129, 0.36), transparent 48%), radial-gradient(circle at 52% 84%, rgba(52, 211, 153, 0.24), transparent 54%), linear-gradient(135deg, #06140e 0%, #0d2b1d 52%, #134e2a 100%)',
    previewCss: 'linear-gradient(135deg, #06140e 0%, #15803d 55%, #a3e635 100%)',
  },
  {
    id: 'liquid-peach-coral',
    name: 'Sıvı Cam · Şeftali Mercan',
    category: 'glass',
    isDarkSurface: false,
    gradientCss:
      'radial-gradient(circle at 20% 20%, rgba(253, 186, 116, 0.48), transparent 48%), radial-gradient(circle at 82% 26%, rgba(251, 113, 133, 0.38), transparent 48%), radial-gradient(circle at 48% 84%, rgba(253, 224, 71, 0.30), transparent 55%), linear-gradient(135deg, #fff7ed 0%, #ffedd5 50%, #ffe4e6 100%)',
    previewCss: 'linear-gradient(135deg, #fed7aa 0%, #fb923c 55%, #fda4af 100%)',
  },
  {
    id: 'liquid-berry-velvet',
    name: 'Sıvı Cam · Böğürtlen Kadife',
    category: 'glass',
    isDarkSurface: true,
    gradientCss:
      'radial-gradient(circle at 18% 22%, rgba(244, 63, 94, 0.38), transparent 46%), radial-gradient(circle at 80% 24%, rgba(192, 38, 211, 0.34), transparent 46%), radial-gradient(circle at 50% 85%, rgba(124, 58, 237, 0.28), transparent 54%), linear-gradient(135deg, #160512 0%, #3b0726 52%, #240b36 100%)',
    previewCss: 'linear-gradient(135deg, #160512 0%, #9f1239 55%, #d946ef 100%)',
  },
  {
    id: 'liquid-electric-cyan',
    name: 'Sıvı Cam · Elektrik Camgöbeği',
    category: 'glass',
    isDarkSurface: true,
    gradientCss:
      'radial-gradient(circle at 16% 24%, rgba(34, 211, 238, 0.40), transparent 46%), radial-gradient(circle at 84% 22%, rgba(59, 130, 246, 0.36), transparent 48%), radial-gradient(circle at 50% 86%, rgba(45, 212, 191, 0.28), transparent 54%), linear-gradient(135deg, #041522 0%, #082f49 52%, #0c4a6e 100%)',
    previewCss: 'linear-gradient(135deg, #041522 0%, #0284c7 55%, #22d3ee 100%)',
  },
  {
    id: 'liquid-lavender-dream',
    name: 'Sıvı Cam · Lavanta Rüyası',
    category: 'glass',
    isDarkSurface: false,
    gradientCss:
      'radial-gradient(circle at 18% 22%, rgba(192, 132, 252, 0.42), transparent 48%), radial-gradient(circle at 82% 24%, rgba(129, 140, 248, 0.38), transparent 48%), radial-gradient(circle at 50% 84%, rgba(244, 114, 182, 0.28), transparent 55%), linear-gradient(135deg, #faf5ff 0%, #f3e8ff 50%, #eef2ff 100%)',
    previewCss: 'linear-gradient(135deg, #e9d5ff 0%, #c084fc 55%, #a5b4fc 100%)',
  },
  {
    id: 'liquid-copper-bronze',
    name: 'Sıvı Cam · Bakır Bronz',
    category: 'glass',
    isDarkSurface: true,
    gradientCss:
      'radial-gradient(circle at 20% 22%, rgba(245, 158, 11, 0.36), transparent 46%), radial-gradient(circle at 80% 28%, rgba(234, 88, 12, 0.34), transparent 46%), radial-gradient(circle at 48% 85%, rgba(180, 83, 9, 0.32), transparent 54%), linear-gradient(135deg, #160c05 0%, #2d1607 52%, #431d08 100%)',
    previewCss: 'linear-gradient(135deg, #160c05 0%, #b45309 55%, #fbbf24 100%)',
  },
  {
    id: 'liquid-sakura-bloom',
    name: 'Sıvı Cam · Sakura Çiçeği',
    category: 'glass',
    isDarkSurface: false,
    gradientCss:
      'radial-gradient(circle at 22% 20%, rgba(251, 113, 133, 0.38), transparent 48%), radial-gradient(circle at 82% 26%, rgba(244, 114, 182, 0.34), transparent 48%), radial-gradient(circle at 48% 84%, rgba(253, 186, 116, 0.26), transparent 55%), linear-gradient(135deg, #fff1f2 0%, #fce7f3 50%, #fff7ed 100%)',
    previewCss: 'linear-gradient(135deg, #fecdd3 0%, #f472b6 55%, #fbcfe8 100%)',
  },
  {
    id: 'liquid-royal-sapphire',
    name: 'Sıvı Cam · Kraliyet Safir',
    category: 'glass',
    isDarkSurface: true,
    gradientCss:
      'radial-gradient(circle at 18% 20%, rgba(99, 102, 241, 0.42), transparent 46%), radial-gradient(circle at 82% 24%, rgba(37, 99, 235, 0.42), transparent 48%), radial-gradient(circle at 50% 85%, rgba(56, 189, 248, 0.28), transparent 54%), linear-gradient(135deg, #070b1e 0%, #111b47 52%, #172554 100%)',
    previewCss: 'linear-gradient(135deg, #070b1e 0%, #1d4ed8 55%, #6366f1 100%)',
  },
  {
    id: 'liquid-nordic-mint',
    name: 'Sıvı Cam · İskandinav Nane',
    category: 'glass',
    isDarkSurface: false,
    gradientCss:
      'radial-gradient(circle at 18% 22%, rgba(45, 212, 191, 0.36), transparent 48%), radial-gradient(circle at 82% 24%, rgba(56, 189, 248, 0.32), transparent 48%), radial-gradient(circle at 50% 84%, rgba(167, 243, 208, 0.42), transparent 55%), linear-gradient(135deg, #f0fdfa 0%, #ecfeff 50%, #f0f9ff 100%)',
    previewCss: 'linear-gradient(135deg, #99f6e4 0%, #5eead4 55%, #bae6fd 100%)',
  },
  {
    id: 'liquid-aurora-gold',
    name: 'Sıvı Cam · Altın Aurora',
    category: 'glass',
    isDarkSurface: true,
    gradientCss:
      'radial-gradient(circle at 20% 22%, rgba(250, 204, 21, 0.34), transparent 45%), radial-gradient(circle at 80% 26%, rgba(16, 185, 129, 0.36), transparent 48%), radial-gradient(circle at 50% 84%, rgba(20, 184, 166, 0.28), transparent 54%), linear-gradient(135deg, #061414 0%, #0c2926 52%, #1a2410 100%)',
    previewCss: 'linear-gradient(135deg, #061414 0%, #0f766e 55%, #facc15 100%)',
  },
  {
    id: 'lg-wave-caustic',
    name: 'Sıvı Cam · Zümrüt Kıvrım',
    category: 'glass',
    isDarkSurface: 'auto',
    glassDesign: { id: 1, defaultColor: '#0f766e' },
    previewCss: 'linear-gradient(135deg, #042f2e 0%, #0f766e 50%, #99f6e4 100%)',
  },
  {
    id: 'lg-crystal-ribbon',
    name: 'Sıvı Cam · Kristal Şerit',
    category: 'glass',
    isDarkSurface: 'auto',
    glassDesign: { id: 2, defaultColor: '#2563eb' },
    previewCss: 'linear-gradient(135deg, #0f172a 0%, #2563eb 52%, #93c5fd 100%)',
  },
  {
    id: 'lg-frost-spheres',
    name: 'Sıvı Cam · Buzul Küreler',
    category: 'glass',
    isDarkSurface: 'auto',
    glassDesign: { id: 3, defaultColor: '#0891b2' },
    previewCss: 'linear-gradient(135deg, #083344 0%, #0891b2 52%, #a5f3fc 100%)',
  },
  {
    id: 'lg-fluted-reeds',
    name: 'Sıvı Cam · Oluklu Cam',
    category: 'glass',
    isDarkSurface: 'auto',
    glassDesign: { id: 4, defaultColor: '#6366f1' },
    previewCss: 'linear-gradient(135deg, #1e1b4b 0%, #6366f1 52%, #c7d2fe 100%)',
  },
  {
    id: 'lg-prism-strata',
    name: 'Sıvı Cam · Prizma Katman',
    category: 'glass',
    isDarkSurface: 'auto',
    glassDesign: { id: 5, defaultColor: '#7c3aed' },
    previewCss: 'linear-gradient(135deg, #1e1036 0%, #7c3aed 52%, #ddd6fe 100%)',
  },
  {
    id: 'lg-satin-silk',
    name: 'Sıvı Cam · İpek Kıvrım',
    category: 'glass',
    isDarkSurface: 'auto',
    glassDesign: { id: 6, defaultColor: '#db2777' },
    previewCss: 'linear-gradient(135deg, #2d0a1e 0%, #db2777 52%, #fbcfe8 100%)',
  },
  {
    id: 'lg-caustic-ripples',
    name: 'Sıvı Cam · Su Halkaları',
    category: 'glass',
    isDarkSurface: 'auto',
    glassDesign: { id: 7, defaultColor: '#0284c7' },
    previewCss: 'linear-gradient(135deg, #082f49 0%, #0284c7 52%, #bae6fd 100%)',
  },
  {
    id: 'lg-sweeping-arc',
    name: 'Sıvı Cam · Kavisli Kalkan',
    category: 'glass',
    isDarkSurface: 'auto',
    glassDesign: { id: 8, defaultColor: '#059669' },
    previewCss: 'linear-gradient(135deg, #052e16 0%, #059669 52%, #a7f3d0 100%)',
  },
  {
    id: 'lg-diamond-facets',
    name: 'Sıvı Cam · Elmas Faset',
    category: 'glass',
    isDarkSurface: 'auto',
    glassDesign: { id: 9, defaultColor: '#4f46e5' },
    previewCss: 'linear-gradient(135deg, #17153b 0%, #4f46e5 52%, #a5b4fc 100%)',
  },
  {
    id: 'lg-glass-veil',
    name: 'Sıvı Cam · Tül Perde',
    category: 'glass',
    isDarkSurface: 'auto',
    glassDesign: { id: 10, defaultColor: '#9333ea' },
    previewCss: 'linear-gradient(135deg, #220b38 0%, #9333ea 52%, #e9d5ff 100%)',
  },
  {
    id: 'lg-optic-torus',
    name: 'Sıvı Cam · Optik Halka',
    category: 'glass',
    isDarkSurface: 'auto',
    glassDesign: { id: 11, defaultColor: '#e11d48' },
    previewCss: 'linear-gradient(135deg, #2d0712 0%, #e11d48 52%, #fecdd3 100%)',
  },
  {
    id: 'lg-ocean-swell',
    name: 'Sıvı Cam · Okyanus Dalgası',
    category: 'glass',
    isDarkSurface: 'auto',
    glassDesign: { id: 12, defaultColor: '#0d9488' },
    previewCss: 'linear-gradient(135deg, #042f2e 0%, #0d9488 52%, #5eead4 100%)',
  },
  {
    id: 'lg-brushed-prism',
    name: 'Sıvı Cam · Fırçalı Prizma',
    category: 'glass',
    isDarkSurface: 'auto',
    glassDesign: { id: 13, defaultColor: '#475569' },
    previewCss: 'linear-gradient(135deg, #0f172a 0%, #475569 52%, #cbd5e1 100%)',
  },
  {
    id: 'lg-glacier-arch',
    name: 'Sıvı Cam · Buzul Kemer',
    category: 'glass',
    isDarkSurface: 'auto',
    glassDesign: { id: 14, defaultColor: '#06b6d4' },
    previewCss: 'linear-gradient(135deg, #083344 0%, #06b6d4 52%, #cffafe 100%)',
  },
  {
    id: 'lg-helix-tunnel',
    name: 'Sıvı Cam · Sarmal Tünel',
    category: 'glass',
    isDarkSurface: 'auto',
    glassDesign: { id: 15, defaultColor: '#8b5cf6' },
    previewCss: 'linear-gradient(135deg, #1e1b4b 0%, #8b5cf6 52%, #ede9fe 100%)',
  },
  {
    id: 'lg-liquid-mirror',
    name: 'Sıvı Cam · Sıvı Ayna',
    category: 'glass',
    isDarkSurface: 'auto',
    glassDesign: { id: 16, defaultColor: '#1d4ed8' },
    previewCss: 'linear-gradient(135deg, #0a1638 0%, #1d4ed8 52%, #bfdbfe 100%)',
  },
  {
    id: 'lg-pleated-fan',
    name: 'Sıvı Cam · Pileli Yelpaze',
    category: 'glass',
    isDarkSurface: 'auto',
    glassDesign: { id: 17, defaultColor: '#d97706' },
    previewCss: 'linear-gradient(135deg, #271504 0%, #d97706 52%, #fde68a 100%)',
  },
  {
    id: 'lg-canyon-refract',
    name: 'Sıvı Cam · Kanyon Kırılma',
    category: 'glass',
    isDarkSurface: 'auto',
    glassDesign: { id: 18, defaultColor: '#ea580c' },
    previewCss: 'linear-gradient(135deg, #291105 0%, #ea580c 52%, #fed7aa 100%)',
  },
  {
    id: 'lg-floating-dome',
    name: 'Sıvı Cam · Yüzen Kubbe',
    category: 'glass',
    isDarkSurface: 'auto',
    glassDesign: { id: 19, defaultColor: '#10b981' },
    previewCss: 'linear-gradient(135deg, #06281e 0%, #10b981 52%, #a7f3d0 100%)',
  },
  {
    id: 'lg-crystal-horizon',
    name: 'Sıvı Cam · Kristal Ufuk',
    category: 'glass',
    isDarkSurface: 'auto',
    glassDesign: { id: 20, defaultColor: '#3b82f6' },
    previewCss: 'linear-gradient(135deg, #091532 0%, #3b82f6 52%, #dbeafe 100%)',
  },

  // --- SADE & TAM SİYAH - 6 ---
  {
    id: 'pure-black',
    name: 'Tamamen Siyah (Saf OLED)',
    category: 'solid',
    isDarkSurface: true,
    solidColor: '#000000',
    previewCss: '#000000',
  },
  {
    id: 'solid-graphite',
    name: 'Koyu Grafit',
    category: 'solid',
    isDarkSurface: true,
    solidColor: '#0c1018',
    previewCss: '#0c1018',
  },
  {
    id: 'solid-midnight',
    name: 'Gece Laciverti',
    category: 'solid',
    isDarkSurface: true,
    solidColor: '#091124',
    previewCss: '#091124',
  },
  {
    id: 'solid-pearl',
    name: 'İnci Beyazı',
    category: 'solid',
    isDarkSurface: false,
    solidColor: '#f5f7fb',
    previewCss: '#f5f7fb',
  },
  {
    id: 'solid-mist',
    name: 'Buzul Sisi',
    category: 'solid',
    isDarkSurface: false,
    solidColor: '#e8eef8',
    previewCss: '#e8eef8',
  },
  {
    id: 'solid-lavender',
    name: 'Yumuşak Lavanta',
    category: 'solid',
    isDarkSurface: false,
    solidColor: '#eef0ff',
    previewCss: '#eef0ff',
  },

  // --- DESENLİ ARKA PLANLAR (RENK DEĞİŞTİRİLEBİLİR) - 24 ---
  {
    id: 'pat-dots',
    name: 'Desen · Noktalı Izgara',
    category: 'pattern',
    isDarkSurface: 'auto',
    patternKind: 'dots',
    defaultBgLight: '#f3f6fd',
    defaultBgDark: '#080c17',
    previewCss: 'radial-gradient(circle, rgba(99,102,241,0.5) 1.5px, transparent 1.5px) 0 0 / 10px 10px, #1e293b',
  },
  {
    id: 'pat-grid',
    name: 'Desen · Kareli Defter',
    category: 'pattern',
    isDarkSurface: 'auto',
    patternKind: 'grid',
    defaultBgLight: '#f6f8fd',
    defaultBgDark: '#090d18',
    previewCss: 'linear-gradient(to right, rgba(99,102,241,0.3) 1px, transparent 1px) 0 0/12px 12px, linear-gradient(to bottom, rgba(99,102,241,0.3) 1px, transparent 1px) 0 0/12px 12px, #0f172a',
  },
  {
    id: 'pat-diagonal',
    name: 'Desen · Çapraz Çizgiler',
    category: 'pattern',
    isDarkSurface: 'auto',
    patternKind: 'diagonal',
    defaultBgLight: '#f3f5fc',
    defaultBgDark: '#0a0e1b',
    previewCss: 'repeating-linear-gradient(45deg, rgba(99,102,241,0.28) 0 2px, transparent 2px 10px), #0f172a',
  },
  {
    id: 'pat-hex',
    name: 'Desen · Altıgen Petek',
    category: 'pattern',
    isDarkSurface: 'auto',
    patternKind: 'hex',
    defaultBgLight: '#f2f7f9',
    defaultBgDark: '#071117',
    previewCss: 'linear-gradient(135deg, #0f2933, #071117)',
  },
  {
    id: 'pat-cubes',
    name: 'Desen · İzometrik Küpler',
    category: 'pattern',
    isDarkSurface: 'auto',
    patternKind: 'cubes',
    defaultBgLight: '#f4f4fc',
    defaultBgDark: '#0c0c1b',
    previewCss: 'linear-gradient(135deg, #312e81, #0c0c1b)',
  },
  {
    id: 'pat-waves',
    name: 'Desen · Deniz Dalgaları',
    category: 'pattern',
    isDarkSurface: 'auto',
    patternKind: 'waves',
    defaultBgLight: '#eef7fc',
    defaultBgDark: '#06131f',
    previewCss: 'linear-gradient(135deg, #0ea5e9, #06131f)',
  },
  {
    id: 'pat-topo',
    name: 'Desen · Topografik Harita',
    category: 'pattern',
    isDarkSurface: 'auto',
    patternKind: 'topo',
    defaultBgLight: '#f3f9f6',
    defaultBgDark: '#07140f',
    previewCss: 'linear-gradient(135deg, #059669, #07140f)',
  },
  {
    id: 'pat-triangles',
    name: 'Desen · Üçgen Mozaik',
    category: 'pattern',
    isDarkSurface: 'auto',
    patternKind: 'triangles',
    defaultBgLight: '#f8f5fc',
    defaultBgDark: '#100a1c',
    previewCss: 'linear-gradient(135deg, #7c3aed, #100a1c)',
  },
  {
    id: 'pat-stars',
    name: 'Desen · Yıldızlı Gece',
    category: 'pattern',
    isDarkSurface: true,
    patternKind: 'stars',
    defaultBgDark: '#050816',
    defaultPatternColor: '#93c5fd',
    previewCss: 'radial-gradient(circle at 30% 30%, #1e293b, #050816)',
  },
  {
    id: 'pat-arcs',
    name: 'Desen · Modern Yaylar',
    category: 'pattern',
    isDarkSurface: 'auto',
    patternKind: 'arcs',
    defaultBgLight: '#fbf6f2',
    defaultBgDark: '#140e0b',
    previewCss: 'linear-gradient(135deg, #ea580c, #140e0b)',
  },
  {
    id: 'pat-rings',
    name: 'Desen · Optik Halkalar',
    category: 'pattern',
    isDarkSurface: 'auto',
    patternKind: 'rings',
    defaultBgLight: '#f2f6fc',
    defaultBgDark: '#08101c',
    previewCss: 'linear-gradient(135deg, #2563eb, #08101c)',
  },
  {
    id: 'pat-rays',
    name: 'Desen · Prizma Işınları',
    category: 'pattern',
    isDarkSurface: 'auto',
    patternKind: 'rays',
    defaultBgLight: '#f4f4fb',
    defaultBgDark: '#0a0a18',
    previewCss: 'linear-gradient(135deg, #4f46e5, #0a0a18)',
  },
  {
    id: 'pat-leaves',
    name: 'Desen · Yaprak Dokusu',
    category: 'pattern',
    isDarkSurface: 'auto',
    patternKind: 'leaves',
    defaultBgLight: '#f1f9f4',
    defaultBgDark: '#06150e',
    previewCss: 'linear-gradient(135deg, #10b981, #06150e)',
  },
  {
    id: 'pat-circuit',
    name: 'Desen · Teknoloji Devresi',
    category: 'pattern',
    isDarkSurface: true,
    patternKind: 'circuit',
    defaultBgDark: '#060c14',
    defaultPatternColor: '#38bdf8',
    previewCss: 'linear-gradient(135deg, #0284c7, #060c14)',
  },
  {
    id: 'pat-diamond',
    name: 'Desen · Elmas Kafes',
    category: 'pattern',
    isDarkSurface: 'auto',
    patternKind: 'diamond',
    defaultBgLight: '#faf4f7',
    defaultBgDark: '#160911',
    previewCss: 'linear-gradient(135deg, #e11d48, #160911)',
  },
  {
    id: 'pat-terrazzo',
    name: 'Desen · Terrazzo Taş',
    category: 'pattern',
    isDarkSurface: 'auto',
    patternKind: 'terrazzo',
    defaultBgLight: '#f7f6f2',
    defaultBgDark: '#12110f',
    previewCss: 'linear-gradient(135deg, #d97706, #12110f)',
  },
  {
    id: 'pat-ribs',
    name: 'Desen · Cam Nervür',
    category: 'pattern',
    isDarkSurface: 'auto',
    patternKind: 'ribs',
    defaultBgLight: '#eff4fa',
    defaultBgDark: '#090e17',
    previewCss: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.2) 0 2px, transparent 2px 6px), #334155',
  },
  {
    id: 'pat-ripple',
    name: 'Desen · Su Dalgası',
    category: 'pattern',
    isDarkSurface: 'auto',
    patternKind: 'ripple',
    defaultBgLight: '#eef8fb',
    defaultBgDark: '#05151a',
    previewCss: 'linear-gradient(135deg, #06b6d4, #05151a)',
  },
  {
    id: 'pat-stardust',
    name: 'Desen · Kozmik Toz',
    category: 'pattern',
    isDarkSurface: true,
    patternKind: 'stardust',
    defaultBgDark: '#04060e',
    defaultPatternColor: '#c4b5fd',
    previewCss: 'radial-gradient(circle, #312e81, #04060e)',
  },
  {
    id: 'pat-crystal',
    name: 'Desen · Kristal Faset',
    category: 'pattern',
    isDarkSurface: 'auto',
    patternKind: 'crystal',
    defaultBgLight: '#f2f5fc',
    defaultBgDark: '#0b1020',
    previewCss: 'linear-gradient(135deg, #6366f1, #0b1020)',
  },
  {
    id: 'pat-rosette',
    name: 'Desen · Geometrik Çiçek',
    category: 'pattern',
    isDarkSurface: 'auto',
    patternKind: 'rosette',
    defaultBgLight: '#f9f3f8',
    defaultBgDark: '#160b16',
    previewCss: 'linear-gradient(135deg, #db2777, #160b16)',
  },
  {
    id: 'pat-zigzag',
    name: 'Desen · Zikzak Şerit',
    category: 'pattern',
    isDarkSurface: 'auto',
    patternKind: 'zigzag',
    defaultBgLight: '#f3f7fc',
    defaultBgDark: '#0a111d',
    previewCss: 'linear-gradient(135deg, #3b82f6, #0a111d)',
  },
  {
    id: 'pat-circles',
    name: 'Desen · Baloncuk Cam',
    category: 'pattern',
    isDarkSurface: 'auto',
    patternKind: 'circles',
    defaultBgLight: '#f1f7fd',
    defaultBgDark: '#08121f',
    previewCss: 'linear-gradient(135deg, #0ea5e9, #08121f)',
  },
  {
    id: 'pat-weave',
    name: 'Desen · İnce Dokuma',
    category: 'pattern',
    isDarkSurface: 'auto',
    patternKind: 'weave',
    defaultBgLight: '#f5f6fa',
    defaultBgDark: '#0d0f17',
    previewCss: 'linear-gradient(135deg, #475569, #0d0f17)',
  },

  // --- ATMOSFER & GRADIENT - 16 ---
  {
    id: 'grad-midnight-aurora',
    name: 'Gece Yarısı Aurorası',
    category: 'gradient',
    isDarkSurface: true,
    gradientCss: 'radial-gradient(at 15% 20%, #312e81 0%, transparent 52%), radial-gradient(at 85% 25%, #0f766e 0%, transparent 50%), radial-gradient(at 50% 90%, #4c1d95 0%, transparent 55%), #060913',
    previewCss: 'linear-gradient(135deg, #312e81, #0f766e, #060913)',
  },
  {
    id: 'grad-ocean-depth',
    name: 'Okyanus Derinliği',
    category: 'gradient',
    isDarkSurface: true,
    gradientCss: 'radial-gradient(at 20% 15%, #0369a1 0%, transparent 55%), radial-gradient(at 80% 80%, #1e3a8a 0%, transparent 55%), #040d1a',
    previewCss: 'linear-gradient(135deg, #0369a1, #1e3a8a, #040d1a)',
  },
  {
    id: 'grad-emerald-forest',
    name: 'Zümrüt Orman',
    category: 'gradient',
    isDarkSurface: true,
    gradientCss: 'radial-gradient(at 25% 20%, #047857 0%, transparent 55%), radial-gradient(at 80% 75%, #065f46 0%, transparent 52%), #04120e',
    previewCss: 'linear-gradient(135deg, #047857, #065f46, #04120e)',
  },
  {
    id: 'grad-cosmic-nebula',
    name: 'Kozmik Bulutsu',
    category: 'gradient',
    isDarkSurface: true,
    gradientCss: 'radial-gradient(at 18% 22%, #7e22ce 0%, transparent 50%), radial-gradient(at 85% 25%, #be185d 0%, transparent 48%), radial-gradient(at 50% 88%, #1d4ed8 0%, transparent 55%), #070514',
    previewCss: 'linear-gradient(135deg, #7e22ce, #be185d, #070514)',
  },
  {
    id: 'grad-sunset-amber',
    name: 'Gün Batımı Amber',
    category: 'gradient',
    isDarkSurface: true,
    gradientCss: 'radial-gradient(at 20% 20%, #c2410c 0%, transparent 55%), radial-gradient(at 80% 80%, #9f1239 0%, transparent 55%), #14080a',
    previewCss: 'linear-gradient(135deg, #c2410c, #9f1239, #14080a)',
  },
  {
    id: 'grad-velvet-plum',
    name: 'Kadife Erik',
    category: 'gradient',
    isDarkSurface: true,
    gradientCss: 'radial-gradient(at 20% 20%, #581c87 0%, transparent 58%), radial-gradient(at 80% 75%, #312e81 0%, transparent 52%), #0b0616',
    previewCss: 'linear-gradient(135deg, #581c87, #312e81, #0b0616)',
  },
  {
    id: 'grad-cyber-night',
    name: 'Siber Gece',
    category: 'gradient',
    isDarkSurface: true,
    gradientCss: 'radial-gradient(at 15% 15%, #0284c7 0%, transparent 48%), radial-gradient(at 85% 85%, #6d28d9 0%, transparent 48%), #030712',
    previewCss: 'linear-gradient(135deg, #0284c7, #6d28d9, #030712)',
  },
  {
    id: 'grad-volcanic-ember',
    name: 'Kızıl Kor',
    category: 'gradient',
    isDarkSurface: true,
    gradientCss: 'radial-gradient(at 25% 25%, #991b1b 0%, transparent 55%), radial-gradient(at 80% 75%, #7c2d12 0%, transparent 55%), #100607',
    previewCss: 'linear-gradient(135deg, #991b1b, #7c2d12, #100607)',
  },
  {
    id: 'grad-lavender-mist',
    name: 'Lavanta Sisi',
    category: 'gradient',
    isDarkSurface: false,
    gradientCss: 'radial-gradient(at 15% 20%, #ddd6fe 0%, transparent 58%), radial-gradient(at 85% 30%, #bae6fd 0%, transparent 56%), radial-gradient(at 50% 90%, #fbcfe8 0%, transparent 60%), #f8fafc',
    previewCss: 'linear-gradient(135deg, #ddd6fe, #bae6fd, #fbcfe8)',
  },
  {
    id: 'grad-glacial-sky',
    name: 'Buzul Gökyüzü',
    category: 'gradient',
    isDarkSurface: false,
    gradientCss: 'radial-gradient(at 20% 15%, #bae6fd 0%, transparent 58%), radial-gradient(at 85% 80%, #c7d2fe 0%, transparent 56%), #f0f9ff',
    previewCss: 'linear-gradient(135deg, #bae6fd, #c7d2fe, #f0f9ff)',
  },
  {
    id: 'grad-dawn-rose',
    name: 'Şafak Pembesi',
    category: 'gradient',
    isDarkSurface: false,
    gradientCss: 'radial-gradient(at 20% 20%, #fecdd3 0%, transparent 58%), radial-gradient(at 85% 75%, #fed7aa 0%, transparent 56%), #fff1f2',
    previewCss: 'linear-gradient(135deg, #fecdd3, #fed7aa, #fff1f2)',
  },
  {
    id: 'grad-mint-lagoon',
    name: 'Nane Lagünü',
    category: 'gradient',
    isDarkSurface: false,
    gradientCss: 'radial-gradient(at 20% 20%, #a7f3d0 0%, transparent 58%), radial-gradient(at 85% 75%, #bae6fd 0%, transparent 56%), #ecfdf5',
    previewCss: 'linear-gradient(135deg, #a7f3d0, #bae6fd, #ecfdf5)',
  },
  {
    id: 'grad-silver-frost',
    name: 'Gümüş Kırağı',
    category: 'gradient',
    isDarkSurface: false,
    gradientCss: 'radial-gradient(at 20% 18%, #e2e8f0 0%, transparent 55%), radial-gradient(at 82% 80%, #cbd5e1 0%, transparent 55%), #f8fafc',
    previewCss: 'linear-gradient(135deg, #e2e8f0, #cbd5e1, #f8fafc)',
  },
  {
    id: 'grad-golden-hour',
    name: 'Altın Saat',
    category: 'gradient',
    isDarkSurface: false,
    gradientCss: 'radial-gradient(at 25% 20%, #fde68a 0%, transparent 55%), radial-gradient(at 80% 80%, #fecaca 0%, transparent 55%), #fffbeb',
    previewCss: 'linear-gradient(135deg, #fde68a, #fecaca, #fffbeb)',
  },
  {
    id: 'grad-turquoise-bay',
    name: 'Turkuaz Koy',
    category: 'gradient',
    isDarkSurface: false,
    gradientCss: 'radial-gradient(at 20% 20%, #99f6e4 0%, transparent 56%), radial-gradient(at 82% 82%, #bfdbfe 0%, transparent 56%), #f0fdfa',
    previewCss: 'linear-gradient(135deg, #99f6e4, #bfdbfe, #f0fdfa)',
  },
  {
    id: 'grad-arctic-peak',
    name: 'Kuzey Zirvesi',
    category: 'gradient',
    isDarkSurface: true,
    gradientCss: 'radial-gradient(at 25% 15%, #334155 0%, transparent 55%), radial-gradient(at 85% 80%, #1e293b 0%, transparent 55%), #090d16',
    previewCss: 'linear-gradient(135deg, #334155, #1e293b, #090d16)',
  },
];
