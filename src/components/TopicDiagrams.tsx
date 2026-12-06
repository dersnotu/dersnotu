import React, { useState } from 'react';
import { DiagramType } from '../types/curriculum';

interface TopicDiagramProps {
  type: DiagramType;
  caption: string;
}

export const TopicDiagram: React.FC<TopicDiagramProps> = ({ type, caption }) => {
  const [seasonIndex, setSeasonIndex] = useState<0 | 1 | 2>(0);
  const [phValue, setPhValue] = useState<number>(3);
  const [slopeM, setSlopeM] = useState<number>(1);

  const renderSvg = () => {
    switch (type) {
      case 'math-ebob-ekok':
        return (
          <svg viewBox="0 0 560 220" className="w-full h-auto">
            <rect x="16" y="16" width="235" height="188" rx="12" className="fill-slate-100/80 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
            <text x="133" y="42" textAnchor="middle" className="fill-[var(--text-primary)] text-xs font-semibold">Bölen Listesi (24 ve 36)</text>
            <line x1="150" y1="54" x2="150" y2="188" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="2" />
            {[
              ['24', '36', '2*', true],
              ['12', '18', '2*', true],
              ['6', '9', '2', false],
              ['3', '9', '3*', true],
              ['1', '3', '3', false],
              ['', '1', '', false],
            ].map(([a, b, p, shared], i) => (
              <g key={i} transform={`translate(0, ${74 + i * 22})`} className="font-math text-[13px]">
                <text x="72" y="0" textAnchor="middle" className="fill-[var(--text-primary)]">{a as string}</text>
                <text x="116" y="0" textAnchor="middle" className="fill-[var(--text-primary)]">{b as string}</text>
                <text x="176" y="0" textAnchor="middle" className={shared ? 'fill-[var(--accent)] font-bold' : 'fill-[var(--text-secondary)]'}>{p as string}</text>
              </g>
            ))}

            <rect x="275" y="16" width="269" height="86" rx="12" className="fill-emerald-500/10 stroke-emerald-500/40" strokeWidth="1.5" />
            <text x="295" y="44" className="fill-emerald-700 dark:fill-emerald-300 text-xs font-bold">EBOB (Ortak Yıldızlı Bölenler)</text>
            <text x="295" y="68" className="fill-[var(--text-primary)] font-math text-sm font-semibold">EBOB(24, 36) = 2 · 2 · 3 = 12</text>
            <text x="295" y="88" className="fill-[var(--text-secondary)] text-[11px]">Bütünden eşit parçalara bölmede kullanılır</text>

            <rect x="275" y="118" width="269" height="86" rx="12" className="fill-[var(--accent-soft)] stroke-[var(--accent)]" strokeWidth="1.5" />
            <text x="295" y="146" className="fill-[var(--accent)] text-xs font-bold">EKOK (Sağdaki Tüm Bölenler)</text>
            <text x="295" y="170" className="fill-[var(--text-primary)] font-math text-sm font-semibold">EKOK(24, 36) = 2³ · 3² = 72</text>
            <text x="295" y="190" className="fill-[var(--text-secondary)] text-[11px]">Parçalardan buluşma / kat oluşturmada kullanılır</text>
          </svg>
        );

      case 'math-exponents':
        return (
          <svg viewBox="0 0 560 200" className="w-full h-auto">
            <rect x="20" y="20" width="520" height="72" rx="12" className="fill-slate-100/80 dark:fill-slate-800/60 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
            <text x="42" y="48" className="fill-[var(--text-secondary)] text-xs font-semibold">Bilimsel Gösterim: a · 10ⁿ (1 ≤ |a| &lt; 10)</text>
            <text x="42" y="75" className="fill-[var(--text-primary)] font-math text-base font-bold">0,00038 = 3,8 · 10⁻⁴</text>
            <text x="315" y="75" className="fill-[var(--accent)] font-math text-base font-bold">64.000.000 = 6,4 · 10⁷</text>

            <g transform="translate(20, 112)">
              <rect x="0" y="0" width="250" height="68" rx="12" className="fill-[var(--accent-soft)] stroke-[var(--accent)]" strokeWidth="1.2" />
              <text x="16" y="26" className="fill-[var(--accent)] text-xs font-bold">Negatif Üs Ters Çevirir</text>
              <text x="16" y="50" className="fill-[var(--text-primary)] font-math text-sm">(2/3)⁻² = (3/2)² = 9/4</text>

              <rect x="270" y="0" width="250" height="68" rx="12" className="fill-amber-500/10 stroke-amber-500/40" strokeWidth="1.2" />
              <text x="286" y="26" className="fill-amber-700 dark:fill-amber-300 text-xs font-bold">Parantez Dikkat!</text>
              <text x="286" y="50" className="fill-[var(--text-primary)] font-math text-sm">(-3)² = +9   ≠   -3² = -9</text>
            </g>
          </svg>
        );

      case 'math-roots':
        return (
          <svg viewBox="0 0 560 210" className="w-full h-auto">
            {/* Number line */}
            <line x1="40" y1="62" x2="520" y2="62" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="2.5" />
            {[
              [70, '6', '√36'],
              [230, '√42', '≈6,5'],
              [490, '7', '√49'],
            ].map(([x, top, bot], i) => (
              <g key={i}>
                <circle cx={x as number} cy="62" r={i === 1 ? 7 : 5} className={i === 1 ? 'fill-[var(--accent)]' : 'fill-slate-700 dark:fill-slate-200'} />
                <text x={x as number} y="38" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-xs font-bold">{top as string}</text>
                <text x={x as number} y="88" textAnchor="middle" className="fill-[var(--text-secondary)] font-math text-xs">{bot as string}</text>
              </g>
            ))}
            {/* Venn Diagram */}
            <rect x="45" y="106" width="470" height="90" rx="14" className="fill-slate-100 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
            <text x="62" y="128" className="fill-[var(--text-primary)] text-xs font-bold">ℝ (Gerçek Sayılar) = ℚ ∪ 𝕀</text>
            <rect x="60" y="138" width="275" height="46" rx="10" className="fill-sky-500/15 stroke-sky-500/50" strokeWidth="1.2" />
            <text x="197" y="165" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 text-[11px] font-semibold">ℚ Rasyonel: ℕ ⊂ ℤ ⊂ ℚ (-3, 0, 1/2, 0,4̅)</text>
            <rect x="348" y="138" width="152" height="46" rx="10" className="fill-rose-500/15 stroke-rose-500/50" strokeWidth="1.2" />
            <text x="424" y="165" textAnchor="middle" className="fill-rose-800 dark:fill-rose-200 text-[11px] font-semibold">𝕀 İrrasyonel (√2, π)</text>
          </svg>
        );

      case 'math-data':
        return (
          <svg viewBox="0 0 560 210" className="w-full h-auto">
            {/* Bar chart */}
            <line x1="40" y1="168" x2="250" y2="168" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="2" />
            <line x1="40" y1="30" x2="40" y2="168" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="2" />
            <rect x="65" y="68" width="38" height="100" rx="4" className="fill-[var(--accent)] opacity-90" />
            <rect x="125" y="98" width="38" height="70" rx="4" className="fill-emerald-500 opacity-85" />
            <rect x="185" y="128" width="38" height="40" rx="4" className="fill-amber-500 opacity-85" />
            <text x="84" y="186" textAnchor="middle" className="fill-[var(--text-primary)] text-xs font-semibold">A (50)</text>
            <text x="144" y="186" textAnchor="middle" className="fill-[var(--text-primary)] text-xs font-semibold">B (35)</text>
            <text x="204" y="186" textAnchor="middle" className="fill-[var(--text-primary)] text-xs font-semibold">C (15)</text>

            {/* Arrow */}
            <path d="M275 105H325M318 98L326 105L318 112" className="stroke-[var(--accent)]" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <text x="300" y="90" textAnchor="middle" className="fill-[var(--text-secondary)] text-[11px] font-medium">360° Orantı</text>

            {/* Pie Chart */}
            <circle cx="430" cy="104" r="64" className="fill-[var(--accent)] opacity-85" />
            <path d="M430 104 L430 40 A64 64 0 0 1 482 141 Z" className="fill-emerald-500" />
            <path d="M430 104 L482 141 A64 64 0 0 1 430 168 Z" className="fill-amber-500" />
            <text x="396" y="102" textAnchor="middle" className="fill-white font-math text-xs font-bold">180°</text>
            <text x="458" y="88" textAnchor="middle" className="fill-white font-math text-xs font-bold">126°</text>
            <text x="452" y="142" textAnchor="middle" className="fill-white font-math text-xs font-bold">54°</text>
            <text x="430" y="188" textAnchor="middle" className="fill-[var(--text-primary)] text-xs font-semibold">Toplam = 360° (%100)</text>
          </svg>
        );

      case 'math-probability':
        return (
          <svg viewBox="0 0 560 190" className="w-full h-auto">
            <line x1="50" y1="78" x2="510" y2="78" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="6" strokeLinecap="round" />
            <line x1="50" y1="78" x2="280" y2="78" className="stroke-[var(--accent)]" strokeWidth="6" strokeLinecap="round" />
            {[
              [50, '0', 'İmkânsız Olay'],
              [280, '1/2 (%50)', 'Eş Olasılık'],
              [510, '1 (%100)', 'Kesin Olay'],
            ].map(([x, val, lbl], idx) => (
              <g key={idx}>
                <circle cx={x as number} cy="78" r="8" className="fill-[var(--accent)] stroke-white dark:stroke-slate-900" strokeWidth="2.5" />
                <text x={x as number} y="54" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-xs font-bold">{val as string}</text>
                <text x={x as number} y="106" textAnchor="middle" className="fill-[var(--text-secondary)] text-xs font-medium">{lbl as string}</text>
              </g>
            ))}
            <rect x="90" y="128" width="380" height="44" rx="10" className="fill-slate-100 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.2" />
            <text x="280" y="155" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-sm font-semibold">P(A) + P(A′) = 1   |   0 ≤ P(A) ≤ 1</text>
          </svg>
        );

      case 'math-algebra':
        return (
          <svg viewBox="0 0 560 200" className="w-full h-auto">
            {/* (a+b)^2 geometric tiles */}
            <g transform="translate(45, 22)">
              <rect x="0" y="0" width="92" height="92" className="fill-[var(--accent-soft)] stroke-[var(--accent)]" strokeWidth="1.5" />
              <text x="46" y="50" textAnchor="middle" className="fill-[var(--accent)] font-math text-sm font-bold">a²</text>
              <rect x="92" y="0" width="54" height="92" className="fill-emerald-500/15 stroke-emerald-500" strokeWidth="1.5" />
              <text x="119" y="50" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-math text-sm font-bold">a·b</text>
              <rect x="0" y="92" width="92" height="54" className="fill-emerald-500/15 stroke-emerald-500" strokeWidth="1.5" />
              <text x="46" y="124" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-math text-sm font-bold">a·b</text>
              <rect x="92" y="92" width="54" height="54" className="fill-amber-500/20 stroke-amber-500" strokeWidth="1.5" />
              <text x="119" y="124" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 font-math text-sm font-bold">b²</text>
              <text x="73" y="168" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-xs font-semibold">(a + b)² = a² + 2ab + b²</text>
            </g>

            {/* a^2 - b^2 */}
            <g transform="translate(310, 22)">
              <rect x="0" y="0" width="146" height="146" className="fill-sky-500/12 stroke-sky-500" strokeWidth="1.5" />
              <rect x="92" y="0" width="54" height="54" className="fill-rose-500/20 stroke-rose-500 stroke-dasharray-4" strokeWidth="1.5" />
              <text x="48" y="88" textAnchor="middle" className="fill-sky-700 dark:fill-sky-200 font-math text-sm font-bold">a² − b²</text>
              <text x="119" y="32" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 font-math text-xs font-bold">-b²</text>
              <text x="73" y="168" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-xs font-semibold">a² − b² = (a − b)(a + b)</text>
            </g>
          </svg>
        );

      case 'math-linear':
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 px-2">
              <span className="text-xs font-medium text-[var(--text-primary)]">
                Etkileşimli Eğim Önizleme (<span className="font-math font-semibold">y = {slopeM}x + 1</span>):
              </span>
              <div className="flex items-center gap-1.5">
                {[
                  { label: 'm = 1 (Sağa Yatık)', val: 1 },
                  { label: 'm = 2 (Dik)', val: 2 },
                  { label: 'm = -1 (Sola Yatık)', val: -1 },
                ].map((opt) => (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => setSlopeM(opt.val)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                      slopeM === opt.val
                        ? 'accent-bg'
                        : 'liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
            <svg viewBox="0 0 560 200" className="w-full h-auto">
              {/* Grid */}
              <line x1="60" y1="100" x2="500" y2="100" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.8" />
              <line x1="280" y1="16" x2="280" y2="184" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.8" />
              <text x="495" y="92" className="fill-[var(--text-secondary)] text-xs font-math">x</text>
              <text x="290" y="26" className="fill-[var(--text-secondary)] text-xs font-math">y</text>
              <text x="360" y="54" className="fill-[var(--text-secondary)] text-[11px]">I. Bölge (+,+)</text>
              <text x="150" y="54" className="fill-[var(--text-secondary)] text-[11px]">II. Bölge (−,+)</text>
              <text x="150" y="156" className="fill-[var(--text-secondary)] text-[11px]">III. Bölge (−,−)</text>
              <text x="360" y="156" className="fill-[var(--text-secondary)] text-[11px]">IV. Bölge (+,−)</text>
              {/* Line: y = m*x + 1 scaled 20px per unit, origin (280, 100) */}
              <line
                x1={280 - 3 * 30}
                y1={100 - (slopeM * -3 + 1) * 20}
                x2={280 + 3 * 30}
                y2={100 - (slopeM * 3 + 1) * 20}
                className="stroke-[var(--accent)]"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx="280" cy="80" r="4.5" className="fill-[var(--accent)]" />
              <text x="290" y="76" className="fill-[var(--accent)] font-math text-xs font-bold">(0, 1)</text>
            </svg>
          </div>
        );

      case 'math-inequality':
        return (
          <svg viewBox="0 0 560 190" className="w-full h-auto">
            {/* Case 1: x >= -1 */}
            <text x="45" y="34" className="fill-[var(--text-primary)] font-math text-sm font-bold">x ≥ -1 (İçi dolu ●)</text>
            <line x1="45" y1="58" x2="515" y2="58" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="3" />
            <line x1="210" y1="58" x2="515" y2="58" className="stroke-[var(--accent)]" strokeWidth="5" />
            <circle cx="210" cy="58" r="7" className="fill-[var(--accent)]" />
            <text x="210" y="80" textAnchor="middle" className="fill-[var(--text-secondary)] font-math text-xs">-1</text>

            {/* Case 2: x < 3 */}
            <text x="45" y="122" className="fill-[var(--text-primary)] font-math text-sm font-bold">x &lt; 3 (İçi boş ○)</text>
            <line x1="45" y1="146" x2="515" y2="146" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="3" />
            <line x1="45" y1="146" x2="365" y2="146" className="stroke-emerald-500" strokeWidth="5" />
            <circle cx="365" cy="146" r="7" className="fill-white dark:fill-slate-900 stroke-emerald-500" strokeWidth="3" />
            <text x="365" y="170" textAnchor="middle" className="fill-[var(--text-secondary)] font-math text-xs">3</text>
          </svg>
        );

      case 'math-triangles':
        return (
          <svg viewBox="0 0 560 210" className="w-full h-auto">
            {/* Right triangle */}
            <polygon points="80,165 80,45 260,165" className="fill-[var(--accent-soft)] stroke-[var(--accent)]" strokeWidth="2.5" />
            <rect x="80" y="149" width="16" height="16" className="fill-none stroke-[var(--accent)]" strokeWidth="1.8" />
            <text x="58" y="110" className="fill-[var(--text-primary)] font-math text-sm font-bold">a = 6</text>
            <text x="170" y="186" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-sm font-bold">b = 8</text>
            <text x="184" y="96" className="fill-[var(--accent)] font-math text-sm font-bold">c = 10 (Hipotenüs)</text>

            <rect x="300" y="34" width="236" height="140" rx="12" className="fill-slate-100 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
            <text x="318" y="64" className="fill-[var(--text-primary)] text-xs font-bold">Pisagor &amp; Eşitsizlik</text>
            <text x="318" y="92" className="fill-[var(--accent-text)] font-math text-sm font-bold">a² + b² = c²</text>
            <text x="318" y="118" className="fill-[var(--text-secondary)] font-math text-[11px]">6² + 8² = 36 + 64 = 100 = 10²</text>
            <text x="318" y="148" className="fill-[var(--text-secondary)] font-math text-[11px]">|b − c| &lt; a &lt; b + c</text>
          </svg>
        );

      case 'math-similarity':
        return (
          <svg viewBox="0 0 560 200" className="w-full h-auto">
            <polygon points="75,165 145,45 215,165" className="fill-emerald-500/15 stroke-emerald-500" strokeWidth="2.2" />
            <text x="145" y="185" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-xs font-semibold">ΔABC (Kenar = 4, Alan = A)</text>

            <text x="255" y="112" textAnchor="middle" className="fill-[var(--accent)] font-math text-lg font-bold">~ (k = 2)</text>

            <polygon points="315,170 415,24 515,170" className="fill-[var(--accent-soft)] stroke-[var(--accent)]" strokeWidth="2.2" />
            <text x="415" y="189" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-xs font-semibold">ΔDEF (Kenar = 8, Alan = 4A)</text>
          </svg>
        );

      case 'math-transform':
        return (
          <svg viewBox="0 0 560 200" className="w-full h-auto">
            <line x1="60" y1="100" x2="500" y2="100" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.6" />
            <line x1="280" y1="16" x2="280" y2="184" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.6" />
            {/* Original triangle in Q2 */}
            <polygon points="150,76 220,76 150,36" className="fill-[var(--accent-soft)] stroke-[var(--accent)]" strokeWidth="2" />
            <text x="180" y="28" textAnchor="middle" className="fill-[var(--accent)] text-xs font-bold">Orijinal (x, y)</text>
            {/* Reflected across y-axis in Q1 */}
            <polygon points="410,76 340,76 410,36" className="fill-emerald-500/15 stroke-emerald-500" strokeWidth="2" />
            <text x="380" y="28" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-300 text-xs font-bold">y Yansıması (−x, y)</text>
            {/* Reflected across x-axis in Q3 */}
            <polygon points="150,124 220,124 150,164" className="fill-amber-500/15 stroke-amber-500" strokeWidth="2" />
            <text x="180" y="184" textAnchor="middle" className="fill-amber-600 dark:fill-amber-300 text-xs font-bold">x Yansıması (x, −y)</text>
          </svg>
        );

      case 'math-solids':
        return (
          <svg viewBox="0 0 560 200" className="w-full h-auto">
            {/* Cylinder */}
            <ellipse cx="105" cy="48" rx="45" ry="14" className="fill-[var(--accent-soft)] stroke-[var(--accent)]" strokeWidth="2" />
            <line x1="60" y1="48" x2="60" y2="148" className="stroke-[var(--accent)]" strokeWidth="2" />
            <line x1="150" y1="48" x2="150" y2="148" className="stroke-[var(--accent)]" strokeWidth="2" />
            <path d="M60 148 A45 14 0 0 0 150 148" className="fill-none stroke-[var(--accent)]" strokeWidth="2" />
            <path d="M60 148 A45 14 0 0 1 150 148" className="fill-none stroke-[var(--accent)] stroke-dasharray-4 opacity-50" strokeWidth="1.5" />
            <text x="105" y="182" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-xs font-bold">Silindir V = πr²h</text>

            {/* Unfolded net */}
            <rect x="215" y="54" width="150" height="86" className="fill-emerald-500/12 stroke-emerald-500" strokeWidth="2" />
            <circle cx="290" cy="30" r="22" className="fill-emerald-500/12 stroke-emerald-500" strokeWidth="1.8" />
            <circle cx="290" cy="164" r="22" className="fill-emerald-500/12 stroke-emerald-500" strokeWidth="1.8" />
            <text x="290" y="102" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-math text-xs font-bold">Yanal Alan = 2πr · h</text>

            {/* Cone */}
            <path d="M475 34 L430 148 A45 14 0 0 0 520 148 Z" className="fill-amber-500/12 stroke-amber-500" strokeWidth="2" />
            <text x="475" y="182" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-xs font-bold">Koni V = πr²h / 3</text>
          </svg>
        );

      case 'fen-seasons': {
        const scenes = [
          { title: '21 Haziran (KYK Yaz)', note: 'Güneş ışınları Yengeç Dönencesi’ne dik düşer; KYK en uzun gündüzü yaşar.', sunX: 430 },
          { title: '21 Aralık (KYK Kış)', note: 'Güneş ışınları Oğlak Dönencesi’ne dik düşer; KYK en uzun geceyi yaşar.', sunX: 130 },
          { title: '21 Mart / 23 Eylül (Ekinoks)', note: 'Işınlar Ekvator’a dik düşer; tüm dünyada 12 saat gece – 12 saat gündüz.', sunX: 280 },
        ];
        const active = scenes[seasonIndex];
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <span className="text-xs font-semibold text-[var(--text-primary)]">{active.title}</span>
              <div className="flex items-center gap-1.5">
                {['21 Haziran', '21 Aralık', 'Ekinoks'].map((lbl, i) => (
                  <button
                    key={lbl}
                    type="button"
                    onClick={() => setSeasonIndex(i as 0 | 1 | 2)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                      seasonIndex === i
                        ? 'accent-bg'
                        : 'liquid-glass-subtle text-[var(--text-primary)] hover:border-[var(--accent)]'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>
            <svg viewBox="0 0 560 185" className="w-full h-auto">
              <circle cx={active.sunX} cy="84" r="28" className="fill-amber-400" />
              <circle cx={active.sunX} cy="84" r="36" className="fill-amber-400/20" />
              <text x={active.sunX} y="88" textAnchor="middle" className="fill-amber-950 text-[11px] font-bold">Güneş</text>

              {/* Tilted Earth at center or opposite */}
              <g transform="translate(280, 92) rotate(23.5)">
                <circle cx="0" cy="0" r="36" className="fill-sky-500/25 stroke-sky-500" strokeWidth="2" />
                <line x1="0" y1="-48" x2="0" y2="48" className="stroke-rose-500" strokeWidth="2" strokeDasharray="4 3" />
                <line x1="-36" y1="0" x2="36" y2="0" className="stroke-emerald-500" strokeWidth="1.5" />
                <text x="10" y="-42" className="fill-rose-500 text-[10px] font-bold">23°27′</text>
              </g>
              <text x="280" y="168" textAnchor="middle" className="fill-[var(--text-secondary)] text-xs font-medium">{active.note}</text>
            </svg>
          </div>
        );
      }

      case 'fen-dna':
        return (
          <svg viewBox="0 0 560 190" className="w-full h-auto">
            {/* Double helix representation */}
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const x = 60 + i * 78;
              const pairs = [
                ['A', 'T', 'fill-emerald-500'],
                ['G', 'C', 'fill-sky-500'],
                ['T', 'A', 'fill-amber-500'],
                ['C', 'G', 'fill-[var(--accent)]'],
                ['A', 'T', 'fill-emerald-500'],
                ['G', 'C', 'fill-sky-500'],
              ];
              const [b1, b2, cls] = pairs[i];
              return (
                <g key={i}>
                  <line x1={x} y1="44" x2={x} y2="132" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="3" />
                  <circle cx={x} cy="44" r="16" className={cls} />
                  <text x={x} y="49" textAnchor="middle" className="fill-white font-math text-xs font-bold">{b1}</text>
                  <circle cx={x} cy="132" r="16" className={cls} opacity="0.82" />
                  <text x={x} y="137" textAnchor="middle" className="fill-white font-math text-xs font-bold">{b2}</text>
                </g>
              );
            })}
            <line x1="40" y1="44" x2="480" y2="44" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="2.5" />
            <line x1="40" y1="132" x2="480" y2="132" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="2.5" />
            <text x="280" y="174" textAnchor="middle" className="fill-[var(--text-primary)] text-xs font-semibold">
              Kromozom &gt; DNA &gt; Gen &gt; Nükleotid (Fosfat + Deoksiriboz Şeker + Baz)
            </text>
          </svg>
        );

      case 'fen-pressure':
        return (
          <svg viewBox="0 0 560 190" className="w-full h-auto">
            {/* Solid Pressure comparison */}
            <rect x="35" y="45" width="70" height="70" className="fill-[var(--accent-soft)] stroke-[var(--accent)]" strokeWidth="2" />
            <line x1="20" y1="115" x2="235" y2="115" className="stroke-slate-400" strokeWidth="3" />
            <text x="70" y="85" textAnchor="middle" className="fill-[var(--accent)] font-math text-xs font-bold">G, 2S → P</text>
            <rect x="145" y="45" width="35" height="70" className="fill-rose-500/15 stroke-rose-500" strokeWidth="2" />
            <text x="163" y="142" textAnchor="middle" className="fill-rose-600 dark:fill-rose-300 font-math text-xs font-bold">G, S → 2P</text>

            {/* Pascal U-tube */}
            <path d="M310 50 V140 H490 V75" className="fill-none stroke-slate-500" strokeWidth="3" />
            <rect x="313" y="85" width="174" height="52" className="fill-sky-500/25" />
            <line x1="335" y1="52" x2="335" y2="85" className="stroke-[var(--accent)]" strokeWidth="3" />
            <polygon points="335,88 329,76 341,76" className="fill-[var(--accent)]" />
            <text x="400" y="168" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-xs font-semibold">
              Pascal: P₁ = P₂ ⇒ F₁/S₁ = F₂/S₂
            </text>
          </svg>
        );

      case 'fen-matter':
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <span className="text-xs font-semibold text-[var(--text-primary)]">
                Etkileşimli pH Cetveli: <span className="font-math font-bold">pH = {phValue}</span> ({phValue < 7 ? 'Asit (H⁺)' : phValue === 7 ? 'Nötr' : 'Baz (OH⁻)'})
              </span>
              <input
                type="range"
                min={0}
                max={14}
                value={phValue}
                onChange={(e) => setPhValue(Number(e.target.value))}
                aria-label="pH değeri seçici"
                className="w-40 accent-[var(--accent)] cursor-pointer"
              />
            </div>
            <svg viewBox="0 0 560 155" className="w-full h-auto">
              <defs>
                <linearGradient id="phGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#ef4444" />
                  <stop offset="50%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
              <rect x="40" y="45" width="480" height="22" rx="11" fill="url(#phGrad)" />
              <circle cx={40 + (phValue / 14) * 480} cy="56" r="12" className="fill-white dark:fill-slate-900 stroke-slate-900 dark:stroke-white" strokeWidth="3" />
              <text x="40" y="96" className="fill-rose-600 dark:fill-rose-400 text-xs font-bold">0–7 Asit (Mavi → Kırmızı)</text>
              <text x="280" y="96" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-xs font-bold">7 Nötr (Saf Su)</text>
              <text x="520" y="96" textAnchor="end" className="fill-sky-600 dark:fill-sky-400 text-xs font-bold">7–14 Baz (Kırmızı → Mavi)</text>
              <text x="280" y="132" textAnchor="middle" className="fill-[var(--text-secondary)] font-math text-xs">Q = m · c · ΔT  |  Giren Kütle = Ürün Kütle</text>
            </svg>
          </div>
        );

      case 'fen-machines':
        return (
          <svg viewBox="0 0 560 190" className="w-full h-auto">
            {/* Lever */}
            <polygon points="150,140 132,166 168,166" className="fill-[var(--accent)]" />
            <line x1="45" y1="138" x2="275" y2="115" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="5" strokeLinecap="round" />
            <rect x="52" y="106" width="32" height="30" rx="4" className="fill-amber-500" />
            <text x="68" y="125" textAnchor="middle" className="fill-white font-math text-xs font-bold">P</text>
            <text x="265" y="102" textAnchor="middle" className="fill-[var(--accent)] font-math text-xs font-bold">F ↓</text>
            <text x="160" y="182" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-xs">F · Kuvvet Kolu = P · Yük Kolu</text>

            {/* Inclined plane */}
            <polygon points="330,155 505,155 505,75" className="fill-emerald-500/15 stroke-emerald-500" strokeWidth="2.2" />
            <text x="415" y="104" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-math text-xs font-bold">L (Boy)</text>
            <text x="518" y="120" className="fill-emerald-700 dark:fill-emerald-300 font-math text-xs font-bold">h</text>
            <text x="420" y="182" textAnchor="middle" className="fill-[var(--text-primary)] text-xs font-semibold">F · L = P · h (Kuvvetten Kazanç)</text>
          </svg>
        );

      case 'fen-energy':
        return (
          <svg viewBox="0 0 560 200" className="w-full h-auto">
            {/* Ecological Pyramid */}
            <polygon points="160,24 45,172 275,172" className="fill-emerald-500/15 stroke-emerald-500" strokeWidth="2" />
            <line x1="74" y1="135" x2="246" y2="135" className="stroke-emerald-500/50" strokeWidth="1.5" />
            <line x1="103" y1="98" x2="217" y2="98" className="stroke-emerald-500/50" strokeWidth="1.5" />
            <line x1="132" y1="61" x2="188" y2="61" className="stroke-emerald-500/50" strokeWidth="1.5" />
            <text x="160" y="158" textAnchor="middle" className="fill-[var(--text-primary)] text-xs font-bold">Üreticiler (1000 J)</text>
            <text x="160" y="121" textAnchor="middle" className="fill-[var(--text-primary)] text-xs font-semibold">1. Tüketici (100 J)</text>
            <text x="160" y="84" textAnchor="middle" className="fill-[var(--text-primary)] text-xs font-semibold">2. Tüketici (10 J)</text>
            <text x="160" y="50" textAnchor="middle" className="fill-rose-600 dark:fill-rose-300 text-[10px] font-bold">3. (1 J)</text>

            {/* Arrows & note */}
            <rect x="305" y="34" width="225" height="132" rx="12" className="fill-slate-100 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
            <text x="322" y="64" className="fill-[var(--accent)] text-xs font-bold">Yukarı Çıkıldıkça:</text>
            <text x="322" y="88" className="fill-[var(--text-primary)] text-xs">• Aktarılan Enerji Azalır (%10)</text>
            <text x="322" y="110" className="fill-[var(--text-primary)] text-xs">• Biyolojik Birikim (Zehir) Artar</text>
            <text x="322" y="132" className="fill-[var(--text-primary)] text-xs">• Ayrıştırıcılar Her Basamakta</text>
          </svg>
        );

      case 'fen-electric':
        return (
          <svg viewBox="0 0 560 190" className="w-full h-auto">
            {/* Electroscope */}
            <circle cx="135" cy="44" r="18" className="fill-[var(--accent-soft)] stroke-[var(--accent)]" strokeWidth="2" />
            <line x1="135" y1="62" x2="135" y2="112" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="3" />
            <circle cx="135" cy="116" r="46" className="fill-none stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
            <line x1="135" y1="112" x2="115" y2="145" className="stroke-amber-500" strokeWidth="3" strokeLinecap="round" />
            <line x1="135" y1="112" x2="155" y2="145" className="stroke-amber-500" strokeWidth="3" strokeLinecap="round" />
            <text x="135" y="180" textAnchor="middle" className="fill-[var(--text-primary)] text-xs font-semibold">Elektroskop Yaprakları</text>

            {/* Grounding symbol */}
            <rect x="275" y="42" width="245" height="118" rx="12" className="fill-slate-100 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
            <text x="295" y="70" className="fill-[var(--accent)] text-xs font-bold">Topraklama Prensibi</text>
            <text x="295" y="95" className="fill-[var(--text-primary)] text-xs">• (−) Yüklü → e⁻ toprağa akar</text>
            <text x="295" y="117" className="fill-[var(--text-primary)] text-xs">• (+) Yüklü → topraktan e⁻ gelir</text>
            <text x="295" y="140" className="fill-emerald-600 dark:fill-emerald-400 text-xs font-semibold">Sonuç: Cisim daima NÖTR olur.</text>
          </svg>
        );

      case 'turkce-meaning':
      case 'turkce-syntax':
      case 'turkce-visual':
      case 'turkce-logic':
        return (
          <svg viewBox="0 0 560 185" className="w-full h-auto">
            <rect x="24" y="22" width="155" height="140" rx="12" className="fill-[var(--accent-soft)] stroke-[var(--accent)]" strokeWidth="1.5" />
            <text x="101" y="52" textAnchor="middle" className="fill-[var(--accent)] text-xs font-bold">1. Adım: Yüklem</text>
            <text x="101" y="80" textAnchor="middle" className="fill-[var(--text-primary)] text-xs">Tamlamaları ve</text>
            <text x="101" y="98" textAnchor="middle" className="fill-[var(--text-primary)] text-xs">deyimleri bölmeden</text>
            <text x="101" y="116" textAnchor="middle" className="fill-[var(--text-primary)] text-xs">yargıyı belirle.</text>

            <path d="M188 92H208" className="stroke-slate-400" strokeWidth="2" />

            <rect x="212" y="22" width="155" height="140" rx="12" className="fill-emerald-500/12 stroke-emerald-500" strokeWidth="1.5" />
            <text x="289" y="52" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-xs font-bold">2. Adım: Özne &amp; Nesne</text>
            <text x="289" y="80" textAnchor="middle" className="fill-[var(--text-primary)] text-xs">Önce Kim/Ne? (Özne)</text>
            <text x="289" y="98" textAnchor="middle" className="fill-[var(--text-primary)] text-xs">Sonra Neyi/Kimi?</text>
            <text x="289" y="116" textAnchor="middle" className="fill-[var(--text-primary)] text-xs">(Belirtili Nesne)</text>

            <path d="M376 92H396" className="stroke-slate-400" strokeWidth="2" />

            <rect x="400" y="22" width="136" height="140" rx="12" className="fill-amber-500/12 stroke-amber-500" strokeWidth="1.5" />
            <text x="468" y="52" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-xs font-bold">3. Adım: Kontrol</text>
            <text x="468" y="80" textAnchor="middle" className="fill-[var(--text-primary)] text-xs">Fiilimsi · Çatı</text>
            <text x="468" y="98" textAnchor="middle" className="fill-[var(--text-primary)] text-xs">Yazım &amp; Noktalama</text>
            <text x="468" y="116" textAnchor="middle" className="fill-[var(--text-primary)] text-xs">Anlam İlişkisi</text>
          </svg>
        );

      case 'ingilizce-tenses':
      case 'ingilizce-vocab':
        return (
          <svg viewBox="0 0 560 180" className="w-full h-auto">
            <line x1="40" y1="90" x2="520" y2="90" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="3" />
            {[
              [78, 'Past Simple', 'V₂ (went)', 'yesterday / in 2022', 'fill-amber-500'],
              [210, 'Present Perfect', 'have / has + V₃', 'since / for / ever', 'fill-[var(--accent)]'],
              [355, 'Present / Cont.', 'V₁ / am-is-are + -ing', 'usually / right now', 'fill-emerald-500'],
              [488, 'Future', 'will + V₁', 'tomorrow / soon', 'fill-sky-500'],
            ].map(([x, title, form, ex, cls], idx) => (
              <g key={idx}>
                <circle cx={x as number} cy="90" r="8" className={cls as string} />
                <text x={x as number} y="44" textAnchor="middle" className="fill-[var(--text-primary)] text-[11px] font-bold">{title as string}</text>
                <text x={x as number} y="64" textAnchor="middle" className="fill-[var(--accent-text)] text-[10px] font-semibold">{form as string}</text>
                <text x={x as number} y="122" textAnchor="middle" className="fill-[var(--text-secondary)] text-[10px]">{ex as string}</text>
              </g>
            ))}
          </svg>
        );

      case 'inkilap-timeline':
      case 'inkilap-map':
        return (
          <svg viewBox="0 0 560 185" className="w-full h-auto">
            <line x1="45" y1="85" x2="515" y2="85" className="stroke-rose-500/60" strokeWidth="3" />
            {[
              [65, '19 Mayıs 1919', 'Samsun'],
              [155, '22 Haz 1919', 'Amasya'],
              [245, '23 Tem 1919', 'Erzurum'],
              [335, '4 Eyl 1919', 'Sivas'],
              [425, '23 Nis 1920', 'TBMM'],
              [500, '29 Eki 1923', 'Cumhuriyet'],
            ].map(([x, date, label], i) => (
              <g key={i}>
                <circle cx={x as number} cy="85" r="7" className="fill-rose-600 dark:fill-rose-500" />
                <text x={x as number} y={i % 2 === 0 ? 55 : 118} textAnchor="middle" className="fill-[var(--text-primary)] text-xs font-bold">{label as string}</text>
                <text x={x as number} y={i % 2 === 0 ? 38 : 136} textAnchor="middle" className="fill-[var(--text-secondary)] font-math text-[10px]">{date as string}</text>
              </g>
            ))}
          </svg>
        );

      case 'din-pillars':
        return (
          <svg viewBox="0 0 560 180" className="w-full h-auto">
            {[
              [22, 'Kader & İrade', 'Ölçü · Cüz’î İrade · Tevekkül'],
              [198, 'Zekât & İnfak', 'Nisap · 1/40 · Paylaşma'],
              [374, 'Zarurat-ı Hamse', 'Can · Akıl · Nesil · Mal · Din'],
            ].map(([x, t, d], idx) => (
              <g key={idx}>
                <rect x={x as number} y="28" width="164" height="120" rx="12" className="fill-sky-500/12 stroke-sky-500/60" strokeWidth="1.5" />
                <text x={(x as number) + 82} y="66" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-xs font-bold">{t as string}</text>
                <text x={(x as number) + 82} y="98" textAnchor="middle" className="fill-[var(--text-primary)] text-[10px]">{d as string}</text>
              </g>
            ))}
          </svg>
        );
    }
  };

  return (
    <div className="rounded-2xl liquid-glass p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3 mb-3">
        <h3 className="text-sm font-semibold text-[var(--text-primary)]">Görsel Şema &amp; İnceleme</h3>
        <span className="text-xs text-[var(--text-secondary)]">Özel Vektör Diyagram</span>
      </div>
      <div className="rounded-xl liquid-glass-subtle p-2.5 sm:p-3.5 overflow-x-auto no-scrollbar">
        <div className="min-w-[420px] sm:min-w-0 max-w-4xl mx-auto">
          {renderSvg()}
        </div>
      </div>
      <p className="mt-2.5 text-xs text-[var(--text-secondary)]">{caption}</p>
    </div>
  );
};
