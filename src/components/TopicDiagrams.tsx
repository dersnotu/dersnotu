import React, { useEffect, useState } from 'react';
import { DiagramType } from '../types/curriculum';

interface TopicDiagramProps {
  type: DiagramType;
  caption: string;
}

export const TopicDiagram: React.FC<TopicDiagramProps> = ({ type, caption }) => {
  const [subMode, setSubMode] = useState<number>(0);
  const [phValue, setPhValue] = useState<number>(3);
  const [rootN, setRootN] = useState<number>(42);
  const [slopeM, setSlopeM] = useState<number>(1);

  useEffect(() => {
    setSubMode(0);
  }, [type]);

  const renderControlBar = (
    title: string,
    options: string[],
    activeIdx: number,
    onSelect: (idx: number) => void
  ) => (
    <div className="flex flex-wrap items-center justify-between gap-2 px-1 pb-2.5 border-b border-[var(--glass-border-outer)] mb-2.5">
      <span className="text-xs font-semibold text-[var(--text-primary)]">{title}</span>
      <div className="flex flex-wrap items-center gap-1.5">
        {options.map((label, idx) => (
          <button
            key={label}
            type="button"
            onClick={() => onSelect(idx)}
            className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg border transition-colors whitespace-nowrap ${
              activeIdx === idx
                ? 'accent-bg border-transparent shadow-xs'
                : 'liquid-glass-subtle border-[var(--glass-border-outer)] text-[var(--text-primary)] hover:border-[var(--accent)]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );

  const renderSvg = () => {
    switch (type) {
      case 'math-ebob-ekok': {
        const presets = [
          {
            label: '24 ve 36',
            rows: [
              ['24', '36', '2*', true],
              ['12', '18', '2*', true],
              ['6', '9', '2', false],
              ['3', '9', '3*', true],
              ['1', '3', '3', false],
              ['', '1', '', false],
            ],
            ebob: 'EBOB(24, 36) = 2 · 2 · 3 = 12',
            ekok: 'EKOK(24, 36) = 2³ · 3² = 72',
            check: '24 × 36 = 864 = 12 × 72',
          },
          {
            label: '18 ve 30',
            rows: [
              ['18', '30', '2*', true],
              ['9', '15', '3*', true],
              ['3', '5', '3', false],
              ['1', '5', '5', false],
              ['', '1', '', false],
            ],
            ebob: 'EBOB(18, 30) = 2 · 3 = 6',
            ekok: 'EKOK(18, 30) = 2 · 3² · 5 = 90',
            check: '18 × 30 = 540 = 6 × 90',
          },
          {
            label: '8 ve 15 (Aralarında Asal)',
            rows: [
              ['8', '15', '2', false],
              ['4', '15', '2', false],
              ['2', '15', '2', false],
              ['1', '15', '3', false],
              ['', '5', '5', false],
              ['', '1', '', false],
            ],
            ebob: 'EBOB(8, 15) = 1 (Ortak yok)',
            ekok: 'EKOK(8, 15) = 8 × 15 = 120',
            check: 'Aralarında asal sayıların EBOB’u 1’dir',
          },
        ];
        const active = presets[subMode % presets.length];
        return (
          <div>
            {renderControlBar(
              'Asal Çarpan Algoritması Seç:',
              presets.map((p) => p.label),
              subMode % presets.length,
              setSubMode
            )}
            <svg viewBox="0 0 560 220" className="w-full h-auto">
              <rect x="16" y="14" width="235" height="192" rx="12" className="fill-slate-100/80 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
              <text x="133" y="40" textAnchor="middle" className="fill-[var(--text-primary)] text-xs font-semibold">Bölen Listesi ({active.label})</text>
              <line x1="150" y1="52" x2="150" y2="192" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="2" />
              {active.rows.map(([a, b, p, shared], i) => (
                <g key={i} transform={`translate(0, ${72 + i * 22})`} className="font-math text-[13px]">
                  <text x="72" y="0" textAnchor="middle" className="fill-[var(--text-primary)]">{a as string}</text>
                  <text x="116" y="0" textAnchor="middle" className="fill-[var(--text-primary)]">{b as string}</text>
                  <text x="176" y="0" textAnchor="middle" className={shared ? 'fill-[var(--accent)] font-bold' : 'fill-[var(--text-secondary)]'}>{p as string}</text>
                </g>
              ))}
              <rect x="275" y="14" width="269" height="88" rx="12" className="fill-emerald-500/10 stroke-emerald-500/40" strokeWidth="1.5" />
              <text x="293" y="40" className="fill-emerald-700 dark:fill-emerald-300 text-xs font-bold">EBOB (Ortak Yıldızlı Bölenler)</text>
              <text x="293" y="64" className="fill-[var(--text-primary)] font-math text-[13px] font-semibold">{active.ebob}</text>
              <text x="293" y="86" className="fill-[var(--text-secondary)] text-[11px]">Bütünden eşit parçalara bölmede kullanılır</text>

              <rect x="275" y="116" width="269" height="90" rx="12" className="fill-[var(--accent-soft)] stroke-[var(--accent)]" strokeWidth="1.5" />
              <text x="293" y="142" className="fill-[var(--accent)] text-xs font-bold">EKOK (Tüm Bölenlerin Çarpımı)</text>
              <text x="293" y="166" className="fill-[var(--text-primary)] font-math text-[13px] font-semibold">{active.ekok}</text>
              <text x="293" y="188" className="fill-[var(--text-secondary)] font-math text-[11px]">{active.check}</text>
            </svg>
          </div>
        );
      }

      case 'math-exponents': {
        const scenes = [
          {
            title: 'Bilimsel Gösterim (1 ≤ |a| < 10)',
            left: '0,00038 = 3,8 · 10⁻⁴',
            leftNote: 'Virgül 4 basamak sağa → Üs 4 azalır',
            right: '64.000.000 = 6,4 · 10⁷',
            rightNote: 'Virgül 7 basamak sola → Üs 7 artar',
          },
          {
            title: 'Taban Eşitleme & Çarpma/Bölme',
            left: '8⁴ · 16² = (2³)⁴ · (2⁴)² = 2²⁰',
            leftNote: 'Üssün üssü çarpılır, tabanlar eşitse üsler toplanır',
            right: '25³ : 5⁴ = (5²)³ : 5⁴ = 5⁶⁻⁴ = 5²',
            rightNote: 'Bölmede payın üssünden paydanın üssü çıkarılır',
          },
          {
            title: 'Parantez & Negatif Üs Kuralları',
            left: '(-3)² = +9   ≠   -3² = -9',
            leftNote: 'Üs parantez dışındaysa işareti de etkiler',
            right: '(2/3)⁻² = (3/2)² = 9/4',
            rightNote: 'Negatif üs tabanı çarpmaya göre ters çevirir',
          },
        ];
        const active = scenes[subMode % scenes.length];
        return (
          <div>
            {renderControlBar(
              'Üslü İfade Modülü:',
              ['Bilimsel Gösterim', 'Taban Eşitleme', 'Negatif Üs & Parantez'],
              subMode % scenes.length,
              setSubMode
            )}
            <svg viewBox="0 0 560 195" className="w-full h-auto">
              <rect x="20" y="16" width="520" height="44" rx="10" className="fill-slate-100/80 dark:fill-slate-800/60 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
              <text x="280" y="43" textAnchor="middle" className="fill-[var(--text-primary)] text-xs font-bold">{active.title}</text>

              <rect x="20" y="76" width="250" height="102" rx="12" className="fill-[var(--accent-soft)] stroke-[var(--accent)]" strokeWidth="1.5" />
              <text x="145" y="114" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-[13px] font-bold">{active.left}</text>
              <text x="145" y="148" textAnchor="middle" className="fill-[var(--text-secondary)] text-[11px]">{active.leftNote}</text>

              <rect x="290" y="76" width="250" height="102" rx="12" className="fill-emerald-500/10 stroke-emerald-500/50" strokeWidth="1.5" />
              <text x="415" y="114" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-[13px] font-bold">{active.right}</text>
              <text x="415" y="148" textAnchor="middle" className="fill-[var(--text-secondary)] text-[11px]">{active.rightNote}</text>
            </svg>
          </div>
        );
      }

      case 'math-roots': {
        const lower = Math.floor(Math.sqrt(rootN));
        const upper = lower + 1;
        const sqLow = lower * lower;
        const sqHigh = upper * upper;
        const ratio = Math.max(0.06, Math.min(0.94, (rootN - sqLow) / Math.max(1, sqHigh - sqLow)));
        const approx = Math.sqrt(rootN).toFixed(1).replace('.', ',');
        const closest = Math.abs(rootN - sqLow) <= Math.abs(sqHigh - rootN) ? lower : upper;
        const markerX = 70 + ratio * 420;

        return (
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1 pb-2 border-b border-[var(--glass-border-outer)]">
              <span className="text-xs font-semibold text-[var(--text-primary)] tabular-nums">
                Kök Tahmini: <span className="font-math font-bold accent-text">√{rootN} ≈ {approx}</span> ({lower} &lt; √{rootN} &lt; {upper} · En yakın: {closest})
              </span>
              <input
                type="range"
                min={2}
                max={99}
                value={rootN}
                onChange={(e) => setRootN(Number(e.target.value))}
                aria-label="Karekök içi sayı seçici"
                className="w-40 accent-[var(--accent)] cursor-pointer"
              />
            </div>
            <svg viewBox="0 0 560 205" className="w-full h-auto">
              <line x1="40" y1="58" x2="520" y2="58" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="2.5" />
              <circle cx="70" cy="58" r="5" className="fill-slate-700 dark:fill-slate-200" />
              <text x="70" y="34" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-xs font-bold">{lower}</text>
              <text x="70" y="84" textAnchor="middle" className="fill-[var(--text-secondary)] font-math text-xs">√{sqLow}</text>

              <circle cx={markerX} cy="58" r="7" className="fill-[var(--accent)]" />
              <text x={markerX} y="32" textAnchor="middle" className="fill-[var(--accent)] font-math text-xs font-bold">√{rootN}</text>
              <text x={markerX} y="84" textAnchor="middle" className="fill-[var(--accent)] font-math text-xs font-semibold">≈{approx}</text>

              <circle cx="490" cy="58" r="5" className="fill-slate-700 dark:fill-slate-200" />
              <text x="490" y="34" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-xs font-bold">{upper}</text>
              <text x="490" y="84" textAnchor="middle" className="fill-[var(--text-secondary)] font-math text-xs">√{sqHigh}</text>

              <rect x="45" y="104" width="470" height="88" rx="14" className="fill-slate-100 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
              <text x="62" y="126" className="fill-[var(--text-primary)] text-xs font-bold">ℝ (Gerçek Sayılar) = ℚ ∪ 𝕀</text>
              <rect x="60" y="136" width="275" height="44" rx="10" className="fill-sky-500/15 stroke-sky-500/50" strokeWidth="1.2" />
              <text x="197" y="162" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 text-[11px] font-semibold">ℚ Rasyonel: Tam Kareler (√36 = 6), 0,4̅</text>
              <rect x="348" y="136" width="152" height="44" rx="10" className="fill-rose-500/15 stroke-rose-500/50" strokeWidth="1.2" />
              <text x="424" y="162" textAnchor="middle" className="fill-rose-800 dark:fill-rose-200 text-[11px] font-semibold">𝕀 İrrasyonel (√2, π)</text>
            </svg>
          </div>
        );
      }

      case 'math-data': {
        const sets = [
          {
            label: 'Sınıf Tercihi (100 Öğrenci)',
            items: [
              { name: 'A (50)', deg: 180, h: 100 },
              { name: 'B (35)', deg: 126, h: 70 },
              { name: 'C (15)', deg: 54, h: 30 },
            ],
          },
          {
            label: 'Kitap Türü (72 Kitap)',
            items: [
              { name: 'Roman (36)', deg: 180, h: 100 },
              { name: 'Bilim (24)', deg: 120, h: 67 },
              { name: 'Tarih (12)', deg: 60, h: 33 },
            ],
          },
          {
            label: 'Spor Branşı (90 Öğrenci)',
            items: [
              { name: 'Futbol (45)', deg: 180, h: 100 },
              { name: 'Voleybol (30)', deg: 120, h: 67 },
              { name: 'Yüzme (15)', deg: 60, h: 33 },
            ],
          },
        ];
        const active = sets[subMode % sets.length];
        const d0 = active.items[0].deg;
        const d1 = active.items[1].deg;
        const polar = (deg: number) => {
          const rad = ((deg - 90) * Math.PI) / 180;
          return { x: 430 + 62 * Math.cos(rad), y: 104 + 62 * Math.sin(rad) };
        };
        const p1 = polar(d0);
        const p2 = polar(d0 + d1);
        return (
          <div>
            {renderControlBar(
              'Veri Seti Dönüşümü:',
              sets.map((s) => s.label.split(' ')[0]),
              subMode % sets.length,
              setSubMode
            )}
            <svg viewBox="0 0 560 205" className="w-full h-auto">
              <line x1="40" y1="164" x2="255" y2="164" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="2" />
              <line x1="40" y1="26" x2="40" y2="164" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="2" />
              <rect x="65" y={164 - active.items[0].h} width="40" height={active.items[0].h} rx="4" className="fill-[var(--accent)] opacity-90" />
              <rect x="125" y={164 - active.items[1].h} width="40" height={active.items[1].h} rx="4" className="fill-emerald-500 opacity-85" />
              <rect x="185" y={164 - active.items[2].h} width="40" height={active.items[2].h} rx="4" className="fill-amber-500 opacity-85" />
              <text x="85" y="184" textAnchor="middle" className="fill-[var(--text-primary)] text-[11px] font-semibold">{active.items[0].name}</text>
              <text x="145" y="184" textAnchor="middle" className="fill-[var(--text-primary)] text-[11px] font-semibold">{active.items[1].name}</text>
              <text x="205" y="184" textAnchor="middle" className="fill-[var(--text-primary)] text-[11px] font-semibold">{active.items[2].name}</text>

              <path d="M275 104H325M318 97L326 104L318 111" className="stroke-[var(--accent)]" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <text x="300" y="88" textAnchor="middle" className="fill-[var(--text-secondary)] text-[11px] font-medium">360° Orantı</text>

              <circle cx="430" cy="104" r="62" className="fill-[var(--accent)] opacity-90" />
              <path d={`M430 104 L${p1.x} ${p1.y} A62 62 0 ${d1 > 180 ? 1 : 0} 1 ${p2.x} ${p2.y} Z`} className="fill-emerald-500" />
              <path d={`M430 104 L${p2.x} ${p2.y} A62 62 0 0 1 430 42 Z`} className="fill-amber-500" />
              <text x="398" y="106" textAnchor="middle" className="fill-white font-math text-xs font-bold">{active.items[0].deg}°</text>
              <text x="458" y="88" textAnchor="middle" className="fill-white font-math text-xs font-bold">{active.items[1].deg}°</text>
              <text x="450" y="140" textAnchor="middle" className="fill-white font-math text-xs font-bold">{active.items[2].deg}°</text>
              <text x="430" y="186" textAnchor="middle" className="fill-[var(--text-primary)] text-xs font-semibold">{active.label} · Toplam 360°</text>
            </svg>
          </div>
        );
      }

      case 'math-probability': {
        const events = [
          { label: 'Zarda 7 gelmesi', frac: '0/6 = 0', pct: 0, desc: 'İmkânsız Olay (0)' },
          { label: 'Zarda 1 gelmesi', frac: '1/6', pct: 16.7, desc: 'Az Olasılıklı (%16,7)' },
          { label: 'Zarda asal sayı (2,3,5)', frac: '3/6 = 1/2', pct: 50, desc: 'Eş Olasılıklı (%50)' },
          { label: 'Zarda 2’den büyük', frac: '4/6 = 2/3', pct: 66.7, desc: 'Daha Fazla Olasılıklı' },
          { label: 'Zarda < 7 gelmesi', frac: '6/6 = 1', pct: 100, desc: 'Kesin Olay (1)' },
        ];
        const active = events[subMode % events.length];
        const xPos = 50 + (active.pct / 100) * 460;
        return (
          <div>
            {renderControlBar(
              'Olay Seç (1 Zar):',
              ['7 gelme (0)', '1 gelme (1/6)', 'Asal (1/2)', '>2 (2/3)', '<7 (1)'],
              subMode % events.length,
              setSubMode
            )}
            <svg viewBox="0 0 560 185" className="w-full h-auto">
              <line x1="50" y1="74" x2="510" y2="74" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="6" strokeLinecap="round" />
              <line x1="50" y1="74" x2={xPos} y2="74" className="stroke-[var(--accent)]" strokeWidth="6" strokeLinecap="round" />
              <circle cx={xPos} cy="74" r="9" className="fill-[var(--accent)] stroke-white dark:stroke-slate-900" strokeWidth="2.5" />
              <text x="50" y="102" textAnchor="middle" className="fill-[var(--text-secondary)] font-math text-xs">0</text>
              <text x="280" y="102" textAnchor="middle" className="fill-[var(--text-secondary)] font-math text-xs">1/2</text>
              <text x="510" y="102" textAnchor="middle" className="fill-[var(--text-secondary)] font-math text-xs">1</text>
              <text x={xPos} y="48" textAnchor="middle" className="fill-[var(--accent)] font-math text-xs font-bold">{active.frac}</text>
              <rect x="60" y="120" width="440" height="48" rx="10" className="fill-slate-100 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.2" />
              <text x="280" y="142" textAnchor="middle" className="fill-[var(--text-primary)] text-xs font-bold">
                {active.label} → {active.desc}
              </text>
              <text x="280" y="159" textAnchor="middle" className="fill-[var(--text-secondary)] font-math text-[11px]">
                P(A) + P(A′) = 1   |   Tümleyen: %{(100 - active.pct).toFixed(1).replace('.', ',')}
              </text>
            </svg>
          </div>
        );
      }

      case 'math-algebra': {
        const mode = subMode % 3;
        return (
          <div>
            {renderControlBar(
              'Geometrik Özdeşlik Modeli:',
              ['(a + b)² Toplam Kare', '(a − b)² Fark Kare', 'a² − b² İki Kare Farkı'],
              mode,
              setSubMode
            )}
            <svg viewBox="0 0 560 198" className="w-full h-auto">
              {mode === 0 && (
                <g transform="translate(80, 18)">
                  <rect x="0" y="0" width="92" height="92" className="fill-[var(--accent-soft)] stroke-[var(--accent)]" strokeWidth="1.5" />
                  <text x="46" y="50" textAnchor="middle" className="fill-[var(--accent)] font-math text-sm font-bold">a²</text>
                  <rect x="92" y="0" width="54" height="92" className="fill-emerald-500/15 stroke-emerald-500" strokeWidth="1.5" />
                  <text x="119" y="50" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-math text-sm font-bold">ab</text>
                  <rect x="0" y="92" width="92" height="54" className="fill-emerald-500/15 stroke-emerald-500" strokeWidth="1.5" />
                  <text x="46" y="124" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-math text-sm font-bold">ab</text>
                  <rect x="92" y="92" width="54" height="54" className="fill-amber-500/20 stroke-amber-500" strokeWidth="1.5" />
                  <text x="119" y="124" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 font-math text-sm font-bold">b²</text>
                  <text x="200" y="55" className="fill-[var(--text-primary)] font-math text-base font-bold">(a + b)² = a² + 2ab + b²</text>
                  <text x="200" y="84" className="fill-[var(--text-secondary)] text-xs">Örnek: (x + 3)² = x² + 6x + 9</text>
                  <text x="200" y="108" className="fill-[var(--text-secondary)] text-xs">Sayısal: 32² = (30+2)² = 900 + 120 + 4 = 1024</text>
                </g>
              )}
              {mode === 1 && (
                <g transform="translate(80, 18)">
                  <rect x="0" y="0" width="146" height="146" className="fill-slate-200/50 dark:fill-slate-800/60 stroke-slate-400" strokeWidth="1.5" />
                  <rect x="0" y="0" width="96" height="96" className="fill-[var(--accent-soft)] stroke-[var(--accent)]" strokeWidth="2" />
                  <text x="48" y="52" textAnchor="middle" className="fill-[var(--accent)] font-math text-sm font-bold">(a−b)²</text>
                  <rect x="96" y="0" width="50" height="146" className="fill-rose-500/15 stroke-rose-500/70" strokeDasharray="4 3" strokeWidth="1.2" />
                  <rect x="0" y="96" width="96" height="50" className="fill-rose-500/15 stroke-rose-500/70" strokeDasharray="4 3" strokeWidth="1.2" />
                  <text x="200" y="55" className="fill-[var(--text-primary)] font-math text-base font-bold">(a − b)² = a² − 2ab + b²</text>
                  <text x="200" y="84" className="fill-[var(--text-secondary)] text-xs">Orta terim eksi (−2ab), son terim daima artı (+b²)</text>
                  <text x="200" y="108" className="fill-[var(--text-secondary)] text-xs">Örnek: (2x − 5)² = 4x² − 20x + 25</text>
                </g>
              )}
              {mode === 2 && (
                <g transform="translate(80, 18)">
                  <rect x="0" y="0" width="146" height="146" className="fill-sky-500/12 stroke-sky-500" strokeWidth="1.5" />
                  <rect x="92" y="0" width="54" height="54" className="fill-rose-500/20 stroke-rose-500" strokeDasharray="4 3" strokeWidth="1.5" />
                  <text x="52" y="90" textAnchor="middle" className="fill-sky-700 dark:fill-sky-200 font-math text-sm font-bold">a² − b²</text>
                  <text x="119" y="32" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 font-math text-xs font-bold">−b²</text>
                  <text x="200" y="55" className="fill-[var(--text-primary)] font-math text-base font-bold">a² − b² = (a − b)(a + b)</text>
                  <text x="200" y="84" className="fill-[var(--text-secondary)] text-xs">Köşeden b² kesilince kalan L şekli (a−b)·(a+b) olur</text>
                  <text x="200" y="108" className="fill-[var(--text-secondary)] text-xs">Örnek: 99² − 1² = (99−1)(99+1) = 9800</text>
                </g>
              )}
            </svg>
          </div>
        );
      }

      case 'math-linear':
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1 pb-2 border-b border-[var(--glass-border-outer)]">
              <span className="text-xs font-medium text-[var(--text-primary)]">
                Etkileşimli Eğim Önizleme (<span className="font-math font-semibold">y = {slopeM}x + 1</span>):
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  { label: 'm = 1 (Sağa Yatık)', val: 1 },
                  { label: 'm = 2 (Dik)', val: 2 },
                  { label: 'm = 0 (Yatay)', val: 0 },
                  { label: 'm = -1 (Sola Yatık)', val: -1 },
                ].map((opt) => (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => setSlopeM(opt.val)}
                    className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                      slopeM === opt.val
                        ? 'accent-bg border-transparent shadow-xs'
                        : 'liquid-glass-subtle border-[var(--glass-border-outer)] text-[var(--text-primary)] hover:border-[var(--accent)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
            <svg viewBox="0 0 560 200" className="w-full h-auto">
              <line x1="60" y1="100" x2="500" y2="100" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.8" />
              <line x1="280" y1="16" x2="280" y2="184" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.8" />
              <text x="495" y="92" className="fill-[var(--text-secondary)] text-xs font-math">x</text>
              <text x="290" y="26" className="fill-[var(--text-secondary)] text-xs font-math">y</text>
              <text x="360" y="54" className="fill-[var(--text-secondary)] text-[11px]">I. Bölge (+,+)</text>
              <text x="150" y="54" className="fill-[var(--text-secondary)] text-[11px]">II. Bölge (−,+)</text>
              <text x="150" y="156" className="fill-[var(--text-secondary)] text-[11px]">III. Bölge (−,−)</text>
              <text x="360" y="156" className="fill-[var(--text-secondary)] text-[11px]">IV. Bölge (+,−)</text>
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

      case 'math-inequality': {
        const cases = [
          { label: 'x ≥ −1', title: 'x ≥ −1 (Dahil: İçi Dolu ●)', start: 195, end: 515, fillStart: true, fillEnd: true, leftLbl: '−1', rightLbl: '' },
          { label: 'x < 3', title: 'x < 3 (Hariç: İçi Boş ○)', start: 45, end: 365, fillStart: false, fillEnd: false, leftLbl: '', rightLbl: '3' },
          { label: '−2 ≤ x < 4', title: '−2 ≤ x < 4 (Karma Aralık)', start: 165, end: 420, fillStart: true, fillEnd: false, leftLbl: '−2', rightLbl: '4' },
        ];
        const active = cases[subMode % cases.length];
        return (
          <div>
            {renderControlBar(
              'Eşitsizlik Gösterimi:',
              cases.map((c) => c.label),
              subMode % cases.length,
              setSubMode
            )}
            <svg viewBox="0 0 560 155" className="w-full h-auto">
              <text x="280" y="34" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-sm font-bold">{active.title}</text>
              <line x1="45" y1="74" x2="515" y2="74" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="3" />
              <line x1={active.start} y1="74" x2={active.end} y2="74" className="stroke-[var(--accent)]" strokeWidth="6" strokeLinecap="round" />
              {active.leftLbl && (
                <g>
                  <circle cx={active.start} cy="74" r="8" className={active.fillStart ? 'fill-[var(--accent)]' : 'fill-white dark:fill-slate-900 stroke-[var(--accent)]'} strokeWidth="3" />
                  <text x={active.start} y="102" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-xs font-bold">{active.leftLbl}</text>
                </g>
              )}
              {active.rightLbl && (
                <g>
                  <circle cx={active.end} cy="74" r="8" className={active.fillEnd ? 'fill-[var(--accent)]' : 'fill-white dark:fill-slate-900 stroke-[var(--accent)]'} strokeWidth="3" />
                  <text x={active.end} y="102" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-xs font-bold">{active.rightLbl}</text>
                </g>
              )}
              <text x="280" y="136" textAnchor="middle" className="fill-[var(--text-secondary)] text-xs font-medium">
                Negatif sayıyla çarpma / bölmede eşitsizlik yönü ters döner!
              </text>
            </svg>
          </div>
        );
      }

      case 'math-triangles': {
        const triples = [
          { a: 6, b: 8, c: 10, k: '2×(3-4-5)', cond: '|6−8| < 10 < 6+8 (Doğru)' },
          { a: 5, b: 12, c: 13, k: 'Temel Özel Üçgen', cond: '5² + 12² = 25 + 144 = 169 = 13²' },
          { a: 8, b: 15, c: 17, k: 'Temel Özel Üçgen', cond: '8² + 15² = 64 + 225 = 289 = 17²' },
        ];
        const active = triples[subMode % triples.length];
        return (
          <div>
            {renderControlBar(
              'Özel Dik Üçgen Seç:',
              triples.map((t) => `${t.a}-${t.b}-${t.c}`),
              subMode % triples.length,
              setSubMode
            )}
            <svg viewBox="0 0 560 205" className="w-full h-auto">
              <polygon points="75,165 75,45 255,165" className="fill-[var(--accent-soft)] stroke-[var(--accent)]" strokeWidth="2.5" />
              <rect x="75" y="149" width="16" height="16" className="fill-none stroke-[var(--accent)]" strokeWidth="1.8" />
              <text x="52" y="110" textAnchor="end" className="fill-[var(--text-primary)] font-math text-sm font-bold">a = {active.a}</text>
              <text x="165" y="186" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-sm font-bold">b = {active.b}</text>
              <text x="178" y="95" className="fill-[var(--accent)] font-math text-sm font-bold">c = {active.c}</text>

              <rect x="295" y="34" width="245" height="140" rx="12" className="fill-slate-100 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
              <text x="315" y="64" className="fill-[var(--text-primary)] text-xs font-bold">{active.k}</text>
              <text x="315" y="92" className="fill-[var(--accent)] font-math text-sm font-bold">a² + b² = c²</text>
              <text x="315" y="120" className="fill-[var(--text-secondary)] font-math text-[11px]">{active.cond}</text>
              <text x="315" y="148" className="fill-[var(--text-secondary)] font-math text-[11px]">|a − b| &lt; c &lt; a + b</text>
            </svg>
          </div>
        );
      }

      case 'math-similarity': {
        const scales = [
          { k: 1.5, side: 6, area: '2,25A', scale: 1.25 },
          { k: 2, side: 8, area: '4A', scale: 1.5 },
          { k: 3, side: 12, area: '9A', scale: 1.75 },
        ];
        const active = scales[subMode % scales.length];
        return (
          <div>
            {renderControlBar(
              'Benzerlik Oranı (k):',
              ['k = 1,5', 'k = 2', 'k = 3'],
              subMode % scales.length,
              setSubMode
            )}
            <svg viewBox="0 0 560 200" className="w-full h-auto">
              <polygon points="65,165 125,65 185,165" className="fill-emerald-500/15 stroke-emerald-500" strokeWidth="2.2" />
              <text x="125" y="185" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-xs font-semibold">ΔABC (Kenar = 4, Alan = A)</text>
              <text x="245" y="116" textAnchor="middle" className="fill-[var(--accent)] font-math text-lg font-bold">~ (k = {active.k})</text>
              <polygon
                points={`${415 - 60 * active.scale},170 415,${170 - 100 * active.scale * 0.85} ${415 + 60 * active.scale},170`}
                className="fill-[var(--accent-soft)] stroke-[var(--accent)]"
                strokeWidth="2.2"
              />
              <text x="415" y="189" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-xs font-semibold">
                ΔDEF (Kenar = {active.side}, Alan = {active.area})
              </text>
            </svg>
          </div>
        );
      }

      case 'math-transform': {
        const mode = subMode % 3;
        return (
          <div>
            {renderControlBar(
              'Dönüşüm Hareketi:',
              ['y Eksenine Yansıma', 'x Eksenine Yansıma', 'Öteleme (+6 Sağ)'],
              mode,
              setSubMode
            )}
            <svg viewBox="0 0 560 200" className="w-full h-auto">
              <line x1="60" y1="100" x2="500" y2="100" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.6" />
              <line x1="280" y1="16" x2="280" y2="184" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.6" />
              <polygon points="150,76 220,76 150,36" className="fill-[var(--accent-soft)] stroke-[var(--accent)]" strokeWidth="2" />
              <text x="180" y="26" textAnchor="middle" className="fill-[var(--accent)] text-xs font-bold">Orijinal (x, y)</text>

              {mode === 0 && (
                <g>
                  <polygon points="410,76 340,76 410,36" className="fill-emerald-500/15 stroke-emerald-500" strokeWidth="2" />
                  <text x="380" y="26" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-300 text-xs font-bold">y Yansıması (−x, y)</text>
                </g>
              )}
              {mode === 1 && (
                <g>
                  <polygon points="150,124 220,124 150,164" className="fill-amber-500/15 stroke-amber-500" strokeWidth="2" />
                  <text x="180" y="184" textAnchor="middle" className="fill-amber-600 dark:fill-amber-300 text-xs font-bold">x Yansıması (x, −y)</text>
                </g>
              )}
              {mode === 2 && (
                <g>
                  <polygon points="340,76 410,76 340,36" className="fill-sky-500/15 stroke-sky-500" strokeWidth="2" />
                  <text x="380" y="26" textAnchor="middle" className="fill-sky-600 dark:fill-sky-300 text-xs font-bold">Öteleme (x + 6, y)</text>
                </g>
              )}
            </svg>
          </div>
        );
      }

      case 'math-solids': {
        const mode = subMode % 3;
        return (
          <div>
            {renderControlBar(
              'Geometrik Cisim İncele:',
              ['Silindir & Açınımı', 'Dik Koni', 'Dik Piramit'],
              mode,
              setSubMode
            )}
            <svg viewBox="0 0 560 195" className="w-full h-auto">
              {mode === 0 && (
                <g>
                  <ellipse cx="115" cy="48" rx="45" ry="14" className="fill-[var(--accent-soft)] stroke-[var(--accent)]" strokeWidth="2" />
                  <line x1="70" y1="48" x2="70" y2="148" className="stroke-[var(--accent)]" strokeWidth="2" />
                  <line x1="160" y1="48" x2="160" y2="148" className="stroke-[var(--accent)]" strokeWidth="2" />
                  <path d="M70 148 A45 14 0 0 0 160 148" className="fill-none stroke-[var(--accent)]" strokeWidth="2" />
                  <text x="115" y="180" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-xs font-bold">Silindir V = πr²h</text>
                  <rect x="240" y="54" width="160" height="86" className="fill-emerald-500/12 stroke-emerald-500" strokeWidth="2" />
                  <circle cx="320" cy="30" r="22" className="fill-emerald-500/12 stroke-emerald-500" strokeWidth="1.8" />
                  <circle cx="320" cy="164" r="22" className="fill-emerald-500/12 stroke-emerald-500" strokeWidth="1.8" />
                  <text x="320" y="102" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-math text-xs font-bold">Yanal Alan = 2πr · h</text>
                </g>
              )}
              {mode === 1 && (
                <g>
                  <path d="M160 32 L105 148 A55 16 0 0 0 215 148 Z" className="fill-amber-500/15 stroke-amber-500" strokeWidth="2" />
                  <line x1="160" y1="32" x2="160" y2="148" className="stroke-rose-500" strokeDasharray="4 3" strokeWidth="1.8" />
                  <text x="160" y="178" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-xs font-bold">V = (πr²h) / 3</text>
                  <rect x="275" y="42" width="245" height="114" rx="12" className="fill-slate-100 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
                  <text x="295" y="72" className="fill-[var(--accent)] text-xs font-bold">Dik Koni Elemanları</text>
                  <text x="295" y="98" className="fill-[var(--text-primary)] text-xs font-math">• Ana doğru (a)² = r² + h²</text>
                  <text x="295" y="122" className="fill-[var(--text-primary)] text-xs font-math">• Açınım merkez açısı: r/a = α/360°</text>
                </g>
              )}
              {mode === 2 && (
                <g>
                  <polygon points="160,28 95,148 225,148" className="fill-sky-500/15 stroke-sky-500" strokeWidth="2" />
                  <line x1="160" y1="28" x2="160" y2="128" className="stroke-rose-500" strokeDasharray="4 3" strokeWidth="1.8" />
                  <text x="160" y="178" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-xs font-bold">Kare Dik Piramit</text>
                  <rect x="275" y="42" width="245" height="114" rx="12" className="fill-slate-100 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
                  <text x="295" y="72" className="fill-[var(--accent)] text-xs font-bold">Piramit Özeti</text>
                  <text x="295" y="98" className="fill-[var(--text-primary)] text-xs">• Yan yüzler ikizkenar üçgendir</text>
                  <text x="295" y="122" className="fill-[var(--text-primary)] text-xs font-math">• Hacim = (Taban Alanı · h) / 3</text>
                </g>
              )}
            </svg>
          </div>
        );
      }

      case 'fen-seasons': {
        const scenes = [
          { title: '21 Haziran (KYK Yaz · GYK Kış)', note: 'Güneş ışınları Yengeç Dönencesi’ne dik düşer; KYK en uzun gündüzü yaşar.', sunX: 430 },
          { title: '21 Aralık (KYK Kış · GYK Yaz)', note: 'Güneş ışınları Oğlak Dönencesi’ne dik düşer; KYK en uzun geceyi yaşar.', sunX: 130 },
          { title: '21 Mart / 23 Eylül (Ekinoks)', note: 'Işınlar Ekvator’a dik düşer; tüm dünyada 12 saat gece – 12 saat gündüz.', sunX: 280 },
        ];
        const active = scenes[subMode % scenes.length];
        return (
          <div>
            {renderControlBar(
              active.title,
              ['21 Haziran', '21 Aralık', 'Ekinoks'],
              subMode % scenes.length,
              setSubMode
            )}
            <svg viewBox="0 0 560 185" className="w-full h-auto">
              <circle cx={active.sunX} cy="84" r="28" className="fill-amber-400" />
              <circle cx={active.sunX} cy="84" r="36" className="fill-amber-400/20" />
              <text x={active.sunX} y="88" textAnchor="middle" className="fill-amber-950 text-[11px] font-bold">Güneş</text>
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

      case 'fen-dna': {
        const mode = subMode % 3;
        return (
          <div>
            {renderControlBar(
              'Kalıtım & DNA Görünümü:',
              ['Nükleotid Eşleşmesi', 'Mendel Aa × Aa Çaprazlama', 'Hiyerarşi (KeDiGeNi)'],
              mode,
              setSubMode
            )}
            <svg viewBox="0 0 560 185" className="w-full h-auto">
              {mode === 0 && (
                <g>
                  {[
                    ['A', 'T', 'fill-emerald-500'],
                    ['G', 'C', 'fill-sky-500'],
                    ['T', 'A', 'fill-amber-500'],
                    ['C', 'G', 'fill-[var(--accent)]'],
                    ['A', 'T', 'fill-emerald-500'],
                    ['G', 'C', 'fill-sky-500'],
                  ].map(([b1, b2, cls], i) => {
                    const x = 70 + i * 80;
                    return (
                      <g key={i}>
                        <line x1={x} y1="42" x2={x} y2="128" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="3" />
                        <circle cx={x} cy="42" r="16" className={cls} />
                        <text x={x} y="47" textAnchor="middle" className="fill-white font-math text-xs font-bold">{b1}</text>
                        <circle cx={x} cy="128" r="16" className={cls} opacity="0.82" />
                        <text x={x} y="133" textAnchor="middle" className="fill-white font-math text-xs font-bold">{b2}</text>
                      </g>
                    );
                  })}
                  <text x="280" y="170" textAnchor="middle" className="fill-[var(--text-primary)] text-xs font-semibold">
                    A = T (2 Hidrojen Bağı)  ·  G ≡ C (3 Hidrojen Bağı)  ·  P = Ş = Toplam Nükleotid
                  </text>
                </g>
              )}
              {mode === 1 && (
                <g>
                  <rect x="65" y="22" width="430" height="140" rx="12" className="fill-slate-100 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
                  <text x="280" y="48" textAnchor="middle" className="fill-[var(--accent)] text-xs font-bold">Melez × Melez (Aa × Aa) Çaprazlama</text>
                  {[
                    ['AA', 'Saf Baskın %25', 95],
                    ['Aa', 'Melez Baskın %25', 195],
                    ['Aa', 'Melez Baskın %25', 295],
                    ['aa', 'Saf Çekinik %25', 395],
                  ].map(([gen, txt, x], idx) => (
                    <g key={idx}>
                      <rect x={x as number} y="66" width="76" height="54" rx="8" className={gen === 'aa' ? 'fill-amber-500/15 stroke-amber-500' : 'fill-[var(--accent-soft)] stroke-[var(--accent)]'} strokeWidth="1.5" />
                      <text x={(x as number) + 38} y="92" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-base font-bold">{gen as string}</text>
                      <text x={(x as number) + 38} y="112" textAnchor="middle" className="fill-[var(--text-secondary)] text-[9px]">{txt as string}</text>
                    </g>
                  ))}
                  <text x="280" y="146" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-xs font-semibold">Fenotip Oranı: %75 Baskın : %25 Çekinik</text>
                </g>
              )}
              {mode === 2 && (
                <g>
                  {['Kromozom', 'DNA', 'Gen', 'Nükleotid'].map((item, idx) => (
                    <g key={item}>
                      <rect x={36 + idx * 128} y="54" width="110" height="72" rx="12" className="fill-[var(--accent-soft)] stroke-[var(--accent)]" strokeWidth="1.5" />
                      <text x={91 + idx * 128} y="94" textAnchor="middle" className="fill-[var(--text-primary)] text-xs font-bold">{item}</text>
                    </g>
                  ))}
                  <text x="280" y="160" textAnchor="middle" className="fill-[var(--text-secondary)] text-xs font-semibold">Büyükten Küçüğe Kodlama: KeDiGeNi (Kromozom &gt; DNA &gt; Gen &gt; Nükleotid)</text>
                </g>
              )}
            </svg>
          </div>
        );
      }

      case 'fen-pressure': {
        const mode = subMode % 3;
        return (
          <div>
            {renderControlBar(
              'Basınç Türü:',
              ['Katı Basıncı (G/S)', 'Sıvı Basıncı (h·d·g)', 'Pascal & Torricelli (76 cm)'],
              mode,
              setSubMode
            )}
            <svg viewBox="0 0 560 185" className="w-full h-auto">
              {mode === 0 && (
                <g>
                  <rect x="65" y="42" width="80" height="70" className="fill-[var(--accent-soft)] stroke-[var(--accent)]" strokeWidth="2" />
                  <text x="105" y="82" textAnchor="middle" className="fill-[var(--accent)] font-math text-xs font-bold">G, 2S → P</text>
                  <rect x="215" y="42" width="40" height="70" className="fill-rose-500/15 stroke-rose-500" strokeWidth="2" />
                  <text x="235" y="138" textAnchor="middle" className="fill-rose-600 dark:fill-rose-300 font-math text-xs font-bold">G, S → 2P</text>
                  <rect x="315" y="42" width="210" height="96" rx="12" className="fill-slate-100 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
                  <text x="332" y="72" className="fill-[var(--text-primary)] font-math text-xs font-bold">P = G / S</text>
                  <text x="332" y="96" className="fill-[var(--text-secondary)] text-xs">• Ağırlık (G) ile doğru orantılı</text>
                  <text x="332" y="118" className="fill-[var(--text-secondary)] text-xs">• Yüzey alanı (S) ile ters orantılı</text>
                </g>
              )}
              {mode === 1 && (
                <g>
                  <rect x="75" y="34" width="130" height="120" rx="6" className="fill-sky-500/20 stroke-sky-500" strokeWidth="2" />
                  <circle cx="205" cy="70" r="4" className="fill-[var(--accent)]" />
                  <path d="M205 70 Q245 75 260 154" className="fill-none stroke-sky-500" strokeWidth="2" />
                  <circle cx="205" cy="126" r="4" className="fill-[var(--accent)]" />
                  <path d="M205 126 Q285 130 320 154" className="fill-none stroke-sky-500" strokeWidth="2.5" />
                  <text x="355" y="74" className="fill-[var(--text-primary)] font-math text-sm font-bold">P = h · d · g</text>
                  <text x="355" y="102" className="fill-[var(--text-secondary)] text-xs">Derinlik (h) arttıkça fışkırma mesafesi artar.</text>
                  <text x="355" y="124" className="fill-[var(--text-secondary)] text-xs">Kabın şekline veya sıvı miktarına bağlı değildir!</text>
                </g>
              )}
              {mode === 2 && (
                <g>
                  <path d="M80 48 V138 H260 V74" className="fill-none stroke-slate-500" strokeWidth="3" />
                  <rect x="83" y="84" width="174" height="51" className="fill-sky-500/25" />
                  <text x="170" y="164" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-xs font-semibold">Pascal: F₁/S₁ = F₂/S₂</text>
                  <rect x="300" y="42" width="225" height="106" rx="12" className="fill-slate-100 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
                  <text x="318" y="72" className="fill-[var(--accent)] text-xs font-bold">Torricelli Açık Hava Basıncı</text>
                  <text x="318" y="98" className="fill-[var(--text-primary)] font-math text-xs">0°C Deniz Seviyesi = 76 cmHg</text>
                  <text x="318" y="122" className="fill-[var(--text-secondary)] text-xs">Yukarı çıkıldıkça P₀ azalır (h düşer).</text>
                </g>
              )}
            </svg>
          </div>
        );
      }

      case 'fen-matter':
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1 pb-2 border-b border-[var(--glass-border-outer)]">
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
              <text x="280" y="132" textAnchor="middle" className="fill-[var(--text-secondary)] font-math text-xs">Q = m · c · ΔT  |  Kimyasal Tepkimede Toplam Kütle Korunur</text>
            </svg>
          </div>
        );

      case 'fen-machines': {
        const mode = subMode % 3;
        return (
          <div>
            {renderControlBar(
              'Basit Makine Türü:',
              ['Kaldıraç', 'Hareketli & Sabit Makara', 'Eğik Düzlem'],
              mode,
              setSubMode
            )}
            <svg viewBox="0 0 560 185" className="w-full h-auto">
              {mode === 0 && (
                <g>
                  <polygon points="165,132 145,160 185,160" className="fill-[var(--accent)]" />
                  <line x1="65" y1="132" x2="310" y2="108" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="5" strokeLinecap="round" />
                  <rect x="74" y="100" width="34" height="30" rx="4" className="fill-amber-500" />
                  <text x="91" y="119" textAnchor="middle" className="fill-white font-math text-xs font-bold">P</text>
                  <text x="295" y="96" textAnchor="middle" className="fill-[var(--accent)] font-math text-xs font-bold">F ↓</text>
                  <text x="380" y="75" className="fill-[var(--text-primary)] font-math text-sm font-bold">F · Kuvvet Kolu = P · Yük Kolu</text>
                  <text x="380" y="102" className="fill-[var(--text-secondary)] text-xs">Kuvvet kolu uzarsa uygulanan F küçülür.</text>
                  <text x="380" y="124" className="fill-[var(--text-secondary)] text-xs">Hiçbir basit makinede İŞ/ENERJİ kazancı yoktur!</text>
                </g>
              )}
              {mode === 1 && (
                <g>
                  <circle cx="135" cy="70" r="28" className="fill-[var(--accent-soft)] stroke-[var(--accent)]" strokeWidth="2.5" />
                  <text x="135" y="132" textAnchor="middle" className="fill-[var(--text-primary)] text-xs font-bold">Sabit Makara: F = P (Yön değiştirir)</text>
                  <circle cx="385" cy="84" r="28" className="fill-emerald-500/15 stroke-emerald-500" strokeWidth="2.5" />
                  <text x="385" y="138" textAnchor="middle" className="fill-[var(--text-primary)] text-xs font-bold">Hareketli Makara: F = P/2 (2 kat yoldan kayıp)</text>
                </g>
              )}
              {mode === 2 && (
                <g>
                  <polygon points="85,150 285,150 285,68" className="fill-emerald-500/15 stroke-emerald-500" strokeWidth="2.5" />
                  <text x="180" y="96" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-math text-xs font-bold">L (Boy)</text>
                  <text x="298" y="114" className="fill-emerald-700 dark:fill-emerald-300 font-math text-xs font-bold">h</text>
                  <text x="355" y="88" className="fill-[var(--text-primary)] font-math text-sm font-bold">F · L = P · h</text>
                  <text x="355" y="116" className="fill-[var(--text-secondary)] text-xs">Boy (L) büyüdükçe veya eğim azaldıkça kuvvet kazancı artar.</text>
                </g>
              )}
            </svg>
          </div>
        );
      }

      case 'fen-energy': {
        const mode = subMode % 2;
        return (
          <div>
            {renderControlBar(
              'Ekoloji & Enerji Şeması:',
              ['Besin Piramidi (%10 Yasası)', 'Fotosentez ↔ Solunum Döngüsü'],
              mode,
              setSubMode
            )}
            <svg viewBox="0 0 560 195" className="w-full h-auto">
              {mode === 0 ? (
                <g>
                  <polygon points="160,22 45,168 275,168" className="fill-emerald-500/15 stroke-emerald-500" strokeWidth="2" />
                  <line x1="74" y1="131" x2="246" y2="131" className="stroke-emerald-500/50" strokeWidth="1.5" />
                  <line x1="103" y1="94" x2="217" y2="94" className="stroke-emerald-500/50" strokeWidth="1.5" />
                  <line x1="132" y1="57" x2="188" y2="57" className="stroke-emerald-500/50" strokeWidth="1.5" />
                  <text x="160" y="154" textAnchor="middle" className="fill-[var(--text-primary)] text-xs font-bold">Üreticiler (1000 J)</text>
                  <text x="160" y="117" textAnchor="middle" className="fill-[var(--text-primary)] text-xs font-semibold">1. Tüketici (100 J)</text>
                  <text x="160" y="80" textAnchor="middle" className="fill-[var(--text-primary)] text-xs font-semibold">2. Tüketici (10 J)</text>
                  <text x="160" y="47" textAnchor="middle" className="fill-rose-600 dark:fill-rose-300 text-[10px] font-bold">3. (1 J)</text>
                  <rect x="305" y="32" width="225" height="132" rx="12" className="fill-slate-100 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
                  <text x="322" y="62" className="fill-[var(--accent)] text-xs font-bold">Yukarı Çıkıldıkça:</text>
                  <text x="322" y="86" className="fill-[var(--text-primary)] text-xs">• Aktarılan Enerji Azalır (%10)</text>
                  <text x="322" y="108" className="fill-[var(--text-primary)] text-xs">• Biyolojik Birikim (Zehir) Artar</text>
                  <text x="322" y="130" className="fill-[var(--text-primary)] text-xs">• Ayrıştırıcılar Her Basamakta</text>
                </g>
              ) : (
                <g>
                  <rect x="45" y="38" width="205" height="114" rx="12" className="fill-emerald-500/12 stroke-emerald-500" strokeWidth="1.8" />
                  <text x="147" y="68" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-xs font-bold">Fotosentez (Kloroplast)</text>
                  <text x="147" y="96" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-xs">CO₂ + H₂O + Işık</text>
                  <text x="147" y="118" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-xs font-bold">→ Besin + O₂</text>

                  <rect x="310" y="38" width="205" height="114" rx="12" className="fill-[var(--accent-soft)] stroke-[var(--accent)]" strokeWidth="1.8" />
                  <text x="412" y="68" textAnchor="middle" className="fill-[var(--accent)] text-xs font-bold">O₂’li Solunum (Mitokondri)</text>
                  <text x="412" y="96" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-xs">Besin + O₂</text>
                  <text x="412" y="118" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-xs font-bold">→ CO₂ + H₂O + ATP</text>
                </g>
              )}
            </svg>
          </div>
        );
      }

      case 'fen-electric': {
        const states = [
          { label: 'Nötr Elektroskop', spread: 6, note: 'Pozitif (+) ve negatif (−) yük sayısı eşit → Yapraklar kapalı' },
          { label: 'Yüklü Yaklaştırma (Etki)', spread: 24, note: 'Aynı cins yükler yapraklara itilir → Yapraklar açılır' },
          { label: 'Topraklama Bağlı', spread: 6, note: 'Fazla elektronlar (e⁻) toprakla dengelenir → Yapraklar tamamen kapanır' },
        ];
        const active = states[subMode % states.length];
        return (
          <div>
            {renderControlBar(
              'Elektroskop Durumu:',
              ['Nötr', 'Etki / Dokunma', 'Topraklama'],
              subMode % states.length,
              setSubMode
            )}
            <svg viewBox="0 0 560 185" className="w-full h-auto">
              <circle cx="135" cy="42" r="18" className="fill-[var(--accent-soft)] stroke-[var(--accent)]" strokeWidth="2" />
              <line x1="135" y1="60" x2="135" y2="110" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="3" />
              <circle cx="135" cy="114" r="46" className="fill-none stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
              <line x1="135" y1="110" x2={135 - active.spread} y2="145" className="stroke-amber-500" strokeWidth="3" strokeLinecap="round" />
              <line x1="135" y1="110" x2={135 + active.spread} y2="145" className="stroke-amber-500" strokeWidth="3" strokeLinecap="round" />
              <text x="135" y="176" textAnchor="middle" className="fill-[var(--text-primary)] text-xs font-semibold">{active.label}</text>

              <rect x="260" y="38" width="275" height="114" rx="12" className="fill-slate-100 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
              <text x="280" y="68" className="fill-[var(--accent)] text-xs font-bold">Temel Fiziksel İlke</text>
              <text x="280" y="96" className="fill-[var(--text-primary)] text-xs">Sadece negatif yükler (e⁻) hareket eder!</text>
              <text x="280" y="122" className="fill-[var(--text-secondary)] text-[11px]">{active.note}</text>
            </svg>
          </div>
        );
      }

      case 'turkce-meaning': {
        const mode = subMode % 3;
        return (
          <div>
            {renderControlBar(
              'Türkçe Anlam Rehberi:',
              ['Sözcük & Söz Sanatları', 'Cümlede Anlam İlişkileri', 'Paragraf & Anlatım'],
              mode,
              setSubMode
            )}
            <svg viewBox="0 0 560 178" className="w-full h-auto">
              {[
                mode === 0
                  ? [
                      ['Gerçek & Mecaz', 'Bağlam dışına çıkan yeni anlam'],
                      ['Benzetme / Kişileştirme', 'İnsan niteliğini doğaya aktarma'],
                      ['Abartma / Konuşturma', 'Ölçüsüz büyütme & konuşturma'],
                    ]
                  : mode === 1
                  ? [
                      ['Neden − Sonuç', 'Eylem gerçekleşmiş (-dığı için)'],
                      ['Amaç − Sonuç', 'Hedef var, sonuç belirsiz (-mek için)'],
                      ['Koşul − Sonuç', 'Bir şartın gerçekleşmesi (-se / -sa)'],
                    ]
                  : [
                      ['Ana Düşünce', 'Yazarın asıl vermek istediği mesaj'],
                      ['Anlatım Biçimleri', 'Öyküleme · Betimleme · Açıklama · Tartışma'],
                      ['Düşünceyi Geliştirme', 'Tanımlama · Örnekleme · Karşılaştırma'],
                    ],
              ][0].map(([t, d], i) => (
                <g key={t}>
                  <rect x={22 + i * 178} y="24" width="162" height="130" rx="12" className={i === 1 ? 'fill-emerald-500/12 stroke-emerald-500' : 'fill-[var(--accent-soft)] stroke-[var(--accent)]'} strokeWidth="1.5" />
                  <text x={103 + i * 178} y="64" textAnchor="middle" className="fill-[var(--text-primary)] text-xs font-bold">{t}</text>
                  <text x={103 + i * 178} y="102" textAnchor="middle" className="fill-[var(--text-secondary)] text-[10px]">{d}</text>
                </g>
              ))}
            </svg>
          </div>
        );
      }

      case 'turkce-syntax': {
        const mode = subMode % 3;
        return (
          <div>
            {renderControlBar(
              'Dil Bilgisi Çözümleme:',
              ['Cümlenin Ögeleri (YÖN)', 'Fiilimsiler (3 Tür)', 'Fiilde Çatı (Özne / Nesne)'],
              mode,
              setSubMode
            )}
            <svg viewBox="0 0 560 178" className="w-full h-auto">
              {mode === 0 && (
                <g>
                  <rect x="24" y="24" width="160" height="128" rx="12" className="fill-[var(--accent-soft)] stroke-[var(--accent)]" strokeWidth="1.5" />
                  <text x="104" y="58" textAnchor="middle" className="fill-[var(--accent)] text-xs font-bold">1. Yüklem</text>
                  <text x="104" y="92" textAnchor="middle" className="fill-[var(--text-primary)] text-xs">Tamlamaları ve deyimleri bölme</text>
                  <rect x="200" y="24" width="160" height="128" rx="12" className="fill-emerald-500/12 stroke-emerald-500" strokeWidth="1.5" />
                  <text x="280" y="58" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-xs font-bold">2. Özne (Kim / Ne?)</text>
                  <text x="280" y="92" textAnchor="middle" className="fill-[var(--text-primary)] text-xs">İşi yapanı önce bul, nesneyle karıştırma</text>
                  <rect x="376" y="24" width="160" height="128" rx="12" className="fill-amber-500/12 stroke-amber-500" strokeWidth="1.5" />
                  <text x="456" y="58" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-xs font-bold">3. Nesne &amp; Tümleç</text>
                  <text x="456" y="92" textAnchor="middle" className="fill-[var(--text-primary)] text-xs">Neyi/Kimi · Nerede · Nasıl · Ne zaman?</text>
                </g>
              )}
              {mode === 1 && (
                <g>
                  <rect x="24" y="24" width="160" height="128" rx="12" className="fill-[var(--accent-soft)] stroke-[var(--accent)]" strokeWidth="1.5" />
                  <text x="104" y="58" textAnchor="middle" className="fill-[var(--accent)] text-xs font-bold">İsim-Fiil</text>
                  <text x="104" y="92" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-xs">-ma, -ış, -mak (MaYıŞMaK)</text>
                  <rect x="200" y="24" width="160" height="128" rx="12" className="fill-emerald-500/12 stroke-emerald-500" strokeWidth="1.5" />
                  <text x="280" y="58" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-xs font-bold">Sıfat-Fiil</text>
                  <text x="280" y="92" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-[11px]">An-ası-mez-ar-dik-ecek-miş</text>
                  <rect x="376" y="24" width="160" height="128" rx="12" className="fill-amber-500/12 stroke-amber-500" strokeWidth="1.5" />
                  <text x="456" y="58" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-xs font-bold">Zarf-Fiil</text>
                  <text x="456" y="92" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-[11px]">-ken, -alı, -ıp, -arak, -meden</text>
                </g>
              )}
              {mode === 2 && (
                <g>
                  <rect x="32" y="24" width="236" height="128" rx="12" className="fill-[var(--accent-soft)] stroke-[var(--accent)]" strokeWidth="1.5" />
                  <text x="150" y="58" textAnchor="middle" className="fill-[var(--accent)] text-xs font-bold">Öznesine Göre</text>
                  <text x="150" y="88" textAnchor="middle" className="fill-[var(--text-primary)] text-xs">Etken (Gerçek/Gizli Özne) vs Edilgen (-l/-n eki + Sözde Özne)</text>
                  <rect x="292" y="24" width="236" height="128" rx="12" className="fill-emerald-500/12 stroke-emerald-500" strokeWidth="1.5" />
                  <text x="410" y="58" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-xs font-bold">Nesnesine Göre</text>
                  <text x="410" y="88" textAnchor="middle" className="fill-[var(--text-primary)] text-xs">Başına &ldquo;Onu&rdquo; alırsa Geçişli; almazsa Geçişsiz!</text>
                </g>
              )}
            </svg>
          </div>
        );
      }

      case 'turkce-visual':
      case 'turkce-logic': {
        const isLogic = type === 'turkce-logic';
        const mode = subMode % 2;
        return (
          <div>
            {renderControlBar(
              isLogic ? 'Sözel Mantık Tablosu:' : 'Grafik & Yazım Kuralları:',
              isLogic
                ? ['1. Adım: Sabitleri Yerleştir', '2. Adım: Olasılıkları Ele']
                : ['Grafik & Tablo Okuma', 'Yazım & Noktalama Kontrolü'],
              mode,
              setSubMode
            )}
            <svg viewBox="0 0 560 175" className="w-full h-auto">
              {[1, 2, 3, 4].map((col, idx) => (
                <g key={col}>
                  <rect x={44 + idx * 120} y="32" width="110" height="44" rx="8" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-600" strokeWidth="1.5" />
                  <text x={99 + idx * 120} y="59" textAnchor="middle" className="fill-[var(--text-primary)] text-xs font-bold">
                    {isLogic ? `${col}. Sıra` : `Veri ${col}`}
                  </text>
                  <rect x={44 + idx * 120} y="86" width="110" height="48" rx="8" className={idx === mode ? 'fill-[var(--accent-soft)] stroke-[var(--accent)]' : 'fill-emerald-500/10 stroke-emerald-500/50'} strokeWidth="1.5" />
                  <text x={99 + idx * 120} y="114" textAnchor="middle" className="fill-[var(--text-primary)] font-math text-xs font-semibold">
                    {isLogic ? (idx === 0 ? 'Ali ✓' : idx === 2 ? 'Ece ✓' : mode === 0 ? '?' : 'Can ✓') : `%${(idx + 1) * 15 + 10}`}
                  </text>
                </g>
              ))}
              <text x="280" y="162" textAnchor="middle" className="fill-[var(--text-secondary)] text-xs font-medium">
                {isLogic
                  ? 'Kesin bilinenleri sabitle, iki ihtimalli durumları ayrı satırda tut!'
                  : 'Grafikte başlık, eksen birimi ve "en az / yalnızca" kelimelerini kontrol et.'}
              </text>
            </svg>
          </div>
        );
      }

      case 'ingilizce-tenses':
      case 'ingilizce-vocab': {
        const mode = subMode % 2;
        return (
          <div>
            {renderControlBar(
              type === 'ingilizce-tenses' ? 'Grammar Focus:' : 'Dialogue & Vocabulary Map:',
              type === 'ingilizce-tenses'
                ? ['4 Core Tenses Timeline', 'Connectors & Modals']
                : ['Accepting / Refusing Invitations', 'Key Connectors'],
              mode,
              setSubMode
            )}
            <svg viewBox="0 0 560 178" className="w-full h-auto">
              {mode === 0 && type === 'ingilizce-tenses' ? (
                <g>
                  <line x1="40" y1="88" x2="520" y2="88" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="3" />
                  {[
                    [78, 'Past Simple', 'V₂ (went)', 'yesterday', 'fill-amber-500'],
                    [210, 'Present Perfect', 'have/has + V₃', 'since / for', 'fill-[var(--accent)]'],
                    [355, 'Present Simple', 'V₁ / V-s', 'usually / never', 'fill-emerald-500'],
                    [488, 'Future', 'will + V₁', 'tomorrow', 'fill-sky-500'],
                  ].map(([x, title, form, ex, cls], idx) => (
                    <g key={idx}>
                      <circle cx={x as number} cy="88" r="8" className={cls as string} />
                      <text x={x as number} y="42" textAnchor="middle" className="fill-[var(--text-primary)] text-[11px] font-bold">{title as string}</text>
                      <text x={x as number} y="62" textAnchor="middle" className="fill-[var(--accent)] text-[10px] font-semibold">{form as string}</text>
                      <text x={x as number} y="122" textAnchor="middle" className="fill-[var(--text-secondary)] text-[10px]">{ex as string}</text>
                    </g>
                  ))}
                </g>
              ) : (
                <g>
                  <rect x="28" y="28" width="240" height="122" rx="12" className="fill-emerald-500/12 stroke-emerald-500" strokeWidth="1.5" />
                  <text x="148" y="58" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-xs font-bold">Accepting / Reason</text>
                  <text x="148" y="88" textAnchor="middle" className="fill-[var(--text-primary)] text-xs">Sounds awesome! / I’d love to.</text>
                  <text x="148" y="114" textAnchor="middle" className="fill-[var(--text-secondary)] text-[11px]">because (neden) · so (sonuç)</text>

                  <rect x="292" y="28" width="240" height="122" rx="12" className="fill-rose-500/12 stroke-rose-500" strokeWidth="1.5" />
                  <text x="412" y="58" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-xs font-bold">Refusing / Contrast</text>
                  <text x="412" y="88" textAnchor="middle" className="fill-[var(--text-primary)] text-xs">I’m sorry, I can’t. Maybe later.</text>
                  <text x="412" y="114" textAnchor="middle" className="fill-[var(--text-secondary)] text-[11px]">although / however (zıtlık)</text>
                </g>
              )}
            </svg>
          </div>
        );
      }

      case 'inkilap-timeline':
      case 'inkilap-map': {
        const mode = subMode % 2;
        return (
          <div>
            {renderControlBar(
              type === 'inkilap-map' ? 'Cepheler & Antlaşmalar:' : 'Kronoloji Dönemi:',
              ['Millî Mücadele 1919–1923', 'Cepheler & Antlaşmalar Özeti'],
              mode,
              setSubMode
            )}
            <svg viewBox="0 0 560 182" className="w-full h-auto">
              {mode === 0 ? (
                <g>
                  <line x1="45" y1="84" x2="515" y2="84" className="stroke-rose-500/60" strokeWidth="3" />
                  {[
                    [65, '19 Mayıs 1919', 'Samsun'],
                    [155, '22 Haz 1919', 'Amasya'],
                    [245, '23 Tem 1919', 'Erzurum'],
                    [335, '4 Eyl 1919', 'Sivas'],
                    [425, '23 Nis 1920', 'TBMM'],
                    [500, '29 Eki 1923', 'Cumhuriyet'],
                  ].map(([x, date, label], i) => (
                    <g key={i}>
                      <circle cx={x as number} cy="84" r="7" className="fill-rose-600 dark:fill-rose-500" />
                      <text x={x as number} y={i % 2 === 0 ? 54 : 117} textAnchor="middle" className="fill-[var(--text-primary)] text-xs font-bold">{label as string}</text>
                      <text x={x as number} y={i % 2 === 0 ? 37 : 135} textAnchor="middle" className="fill-[var(--text-secondary)] font-math text-[10px]">{date as string}</text>
                    </g>
                  ))}
                </g>
              ) : (
                <g>
                  {[
                    ['Doğu Cephesi', 'Kâzım Karabekir', 'Gümrü Ant.'],
                    ['Güney Cephesi', 'Kuvayımilliye', 'Ankara Ant.'],
                    ['Batı Cephesi', 'Düzenli Ordu', 'Mudanya & Lozan'],
                  ].map(([title, cmd, treaty], idx) => (
                    <g key={title}>
                      <rect x={22 + idx * 178} y="26" width="162" height="126" rx="12" className="fill-rose-500/10 stroke-rose-500/50" strokeWidth="1.5" />
                      <text x={103 + idx * 178} y="60" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-xs font-bold">{title}</text>
                      <text x={103 + idx * 178} y="92" textAnchor="middle" className="fill-[var(--text-primary)] text-xs">{cmd}</text>
                      <text x={103 + idx * 178} y="122" textAnchor="middle" className="fill-[var(--accent)] text-xs font-semibold">{treaty}</text>
                    </g>
                  ))}
                </g>
              )}
            </svg>
          </div>
        );
      }

      case 'din-pillars': {
        const mode = subMode % 2;
        return (
          <div>
            {renderControlBar(
              'Kavram Haritası Seç:',
              ['Temel 3 Direk', 'Zekât Nisap Oranları'],
              mode,
              setSubMode
            )}
            <svg viewBox="0 0 560 175" className="w-full h-auto">
              {(mode === 0
                ? [
                    ['Kader & İrade', 'Ölçü · Cüz’î İrade · Tevekkül'],
                    ['Zekât & İnfak', 'Nisap · 1/40 · Paylaşma'],
                    ['Zarurat-ı Hamse', 'Can · Akıl · Nesil · Mal · Din'],
                  ]
                : [
                    ['Altın, Para & Ticaret', '1/40 (%2,5) · 80,18 g Nisap'],
                    ['Toprak Ürünleri (Öşür)', '1/10 (Doğal Sulama) · 1/20'],
                    ['Hayvanlar', 'Sığır 1/30 · Koyun/Keçi 1/40'],
                  ]
              ).map(([t, d], idx) => (
                <g key={t}>
                  <rect x={22 + idx * 176} y="26" width="164" height="120" rx="12" className="fill-sky-500/12 stroke-sky-500/60" strokeWidth="1.5" />
                  <text x={104 + idx * 176} y="66" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-xs font-bold">{t}</text>
                  <text x={104 + idx * 176} y="102" textAnchor="middle" className="fill-[var(--text-primary)] text-[10px]">{d}</text>
                </g>
              ))}
            </svg>
          </div>
        );
      }
    }
  };

  return (
    <div className="rounded-2xl liquid-glass p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3 mb-3">
        <h3 className="text-sm font-semibold text-[var(--text-primary)]">Etkileşimli Görsel Şema &amp; İnceleme</h3>
        <span className="text-xs text-[var(--text-secondary)]">Etkileşimli Diyagram</span>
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
