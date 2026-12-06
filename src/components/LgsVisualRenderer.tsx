import React from 'react';
import { LgsQuestionVisual } from '../types/pastExams';

interface LgsVisualRendererProps {
  visual: LgsQuestionVisual;
}

function renderSvgVariant(
  variant: Extract<LgsQuestionVisual, { type: 'svg-diagram' }>['variant']
) {
  switch (variant) {
    case 'reflection-grid':
      return (
        <svg viewBox="0 0 360 180" className="w-full max-w-md mx-auto text-[var(--text-primary)]">
          {/* Grid lines */}
          {Array.from({ length: 13 }).map((_, idx) => {
            const x = 30 + idx * 25;
            return (
              <line
                key={`vx-${idx}`}
                x1={x}
                y1={20}
                x2={x}
                y2={160}
                stroke="currentColor"
                strokeOpacity={0.14}
                strokeWidth={1}
              />
            );
          })}
          {Array.from({ length: 7 }).map((_, idx) => {
            const y = 20 + idx * 23;
            return (
              <line
                key={`hy-${idx}`}
                x1={30}
                y1={y}
                x2={330}
                y2={y}
                stroke="currentColor"
                strokeOpacity={0.14}
                strokeWidth={1}
              />
            );
          })}
          {/* Axis line d at idx=6 => x = 180 */}
          <line x1={180} y1={12} x2={180} y2={168} stroke="var(--accent)" strokeWidth={2.5} />
          <text x={186} y={24} fill="var(--accent-text)" fontSize="13" fontWeight="700">
            d
          </text>
          {/* Point P: 3 units left => x=105, row 3 => y=89 */}
          <circle cx={105} cy={89} r={5.5} fill="#ef4444" />
          <text x={93} y={81} fill="currentColor" fontSize="12" fontWeight="700">
            P
          </text>
          {/* K: 2 units right => x=230, y=89 */}
          <circle cx={230} cy={89} r={5} fill="#6366f1" />
          <text x={225} y={81} fill="currentColor" fontSize="12" fontWeight="700">
            K
          </text>
          {/* L: 3 units right => x=255, y=89 */}
          <circle cx={255} cy={89} r={5} fill="#10b981" />
          <text x={251} y={106} fill="currentColor" fontSize="12" fontWeight="700">
            L
          </text>
          {/* M: 3 units right, 1 up => x=255, y=66 */}
          <circle cx={255} cy={66} r={5} fill="#f59e0b" />
          <text x={251} y={58} fill="currentColor" fontSize="12" fontWeight="700">
            M
          </text>
          {/* N: 4 units right => x=280, y=89 */}
          <circle cx={280} cy={89} r={5} fill="#8b5cf6" />
          <text x={276} y={81} fill="currentColor" fontSize="12" fontWeight="700">
            N
          </text>
        </svg>
      );

    case 'square-identity':
      return (
        <svg viewBox="0 0 280 200" className="w-full max-w-xs mx-auto text-[var(--text-primary)]">
          <rect
            x={40}
            y={20}
            width={100}
            height={100}
            fill="var(--accent-soft)"
            stroke="currentColor"
            strokeOpacity={0.55}
            strokeWidth={1.6}
          />
          <rect
            x={140}
            y={20}
            width={60}
            height={100}
            fill="rgba(16,185,129,0.14)"
            stroke="currentColor"
            strokeOpacity={0.55}
            strokeWidth={1.6}
          />
          <rect
            x={40}
            y={120}
            width={100}
            height={60}
            fill="rgba(16,185,129,0.14)"
            stroke="currentColor"
            strokeOpacity={0.55}
            strokeWidth={1.6}
          />
          <rect
            x={140}
            y={120}
            width={60}
            height={60}
            fill="rgba(245,158,11,0.18)"
            stroke="currentColor"
            strokeOpacity={0.55}
            strokeWidth={1.6}
          />
          <text x={90} y={74} textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="700">
            4x² cm²
          </text>
          <text x={170} y={74} textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="600">
            10x
          </text>
          <text x={90} y={154} textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="600">
            10x
          </text>
          <text x={170} y={154} textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="700">
            25 cm²
          </text>
          <text x={90} y={13} textAnchor="middle" fill="currentColor" fontSize="11">
            2x
          </text>
          <text x={170} y={13} textAnchor="middle" fill="currentColor" fontSize="11">
            5
          </text>
          <text x={26} y={74} textAnchor="middle" fill="currentColor" fontSize="11">
            2x
          </text>
          <text x={28} y={154} textAnchor="middle" fill="currentColor" fontSize="11">
            5
          </text>
        </svg>
      );

    case 'cut-prism':
      return (
        <svg viewBox="0 0 280 185" className="w-full max-w-xs mx-auto text-[var(--text-primary)]">
          <path
            d="M 55 25 L 155 25 L 155 85 L 215 85 L 215 165 L 55 165 Z"
            fill="var(--accent-soft)"
            stroke="currentColor"
            strokeOpacity={0.65}
            strokeWidth={1.8}
          />
          <rect
            x={155}
            y={25}
            width={60}
            height={60}
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.45}
            strokeDasharray="4 3"
            strokeWidth={1.5}
          />
          <text x={135} y={179} textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="600">
            (2x + 4) cm
          </text>
          <text x={32} y={98} textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="600">
            2x+4
          </text>
          <text x={185} y={59} textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="600">
            Kesilen
          </text>
          <text x={185} y={19} textAnchor="middle" fill="currentColor" fontSize="10">
            x + 1
          </text>
          <text x={238} y={59} textAnchor="middle" fill="currentColor" fontSize="10">
            x + 1
          </text>
        </svg>
      );

    case 'similar-triangles':
      return (
        <svg viewBox="0 0 360 165" className="w-full max-w-md mx-auto text-[var(--text-primary)]">
          {/* ABC */}
          <polygon
            points="40,45 40,135 140,135"
            fill="var(--accent-soft)"
            stroke="currentColor"
            strokeOpacity={0.75}
            strokeWidth={1.8}
          />
          <rect x={40} y={123} width={12} height={12} fill="none" stroke="currentColor" strokeOpacity={0.75} />
          <text x={30} y={42} fill="currentColor" fontSize="12" fontWeight="700">A</text>
          <text x={28} y={146} fill="currentColor" fontSize="12" fontWeight="700">B</text>
          <text x={144} y={146} fill="currentColor" fontSize="12" fontWeight="700">C</text>
          <text x={18} y={92} fill="currentColor" fontSize="11" fontWeight="600">6 cm</text>
          <text x={90} y={152} textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="600">8 cm</text>

          {/* DEF */}
          <polygon
            points="210,20 210,135 335,135"
            fill="rgba(16,185,129,0.16)"
            stroke="currentColor"
            strokeOpacity={0.75}
            strokeWidth={1.8}
          />
          <rect x={210} y={123} width={12} height={12} fill="none" stroke="currentColor" strokeOpacity={0.75} />
          <text x={200} y={18} fill="currentColor" fontSize="12" fontWeight="700">D</text>
          <text x={198} y={146} fill="currentColor" fontSize="12" fontWeight="700">E</text>
          <text x={339} y={146} fill="currentColor" fontSize="12" fontWeight="700">F</text>
          <text x={186} y={82} fill="currentColor" fontSize="11" fontWeight="600">9 cm</text>
        </svg>
      );

    case 'seesaw-slope':
      return (
        <svg viewBox="0 0 340 155" className="w-full max-w-sm mx-auto text-[var(--text-primary)]">
          <polygon
            points="45,125 285,125 285,40"
            fill="var(--accent-soft)"
            stroke="currentColor"
            strokeOpacity={0.75}
            strokeWidth={2}
          />
          <rect x={273} y={113} width={12} height={12} fill="none" stroke="currentColor" strokeOpacity={0.75} />
          <text x={165} y={143} textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="700">
            Yatay = 240 cm
          </text>
          <text x={306} y={86} textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="700">
            h cm
          </text>
        </svg>
      );

    case 'divided-equilateral':
      return (
        <svg viewBox="0 0 300 175" className="w-full max-w-xs mx-auto text-[var(--text-primary)]">
          <polygon
            points="60,120 150,25 245,95 165,150"
            fill="var(--accent-soft)"
            stroke="currentColor"
            strokeOpacity={0.75}
            strokeWidth={1.8}
          />
          <line
            x1={150}
            y1={25}
            x2={165}
            y2={150}
            stroke="var(--accent)"
            strokeWidth={2}
            strokeDasharray="5 3"
          />
          <text x={150} y={18} textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="700">A</text>
          <text x={46} y={124} fill="currentColor" fontSize="12" fontWeight="700">B</text>
          <text x={165} y={166} textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="700">C</text>
          <text x={252} y={98} fill="currentColor" fontSize="12" fontWeight="700">D</text>
          <text x={92} y={68} fill="currentColor" fontSize="11" fontWeight="600">7 cm</text>
          <text x={98} y={149} fill="currentColor" fontSize="11" fontWeight="600">5 cm</text>
          <text x={205} y={54} fill="currentColor" fontSize="11" fontWeight="600">9 cm</text>
          <text x={214} y={134} fill="currentColor" fontSize="11" fontWeight="600">4 cm</text>
          <text x={144} y={92} fill="var(--accent-text)" fontSize="12" fontWeight="700">x</text>
        </svg>
      );

    case 'motion-graph':
      return (
        <svg viewBox="0 0 360 190" className="w-full max-w-md mx-auto text-[var(--text-primary)]">
          <line x1={55} y1={20} x2={55} y2={155} stroke="currentColor" strokeOpacity={0.7} strokeWidth={1.6} />
          <line x1={55} y1={155} x2={325} y2={155} stroke="currentColor" strokeOpacity={0.7} strokeWidth={1.6} />
          <line x1={55} y1={35} x2={255} y2={85} stroke="#10b981" strokeWidth={2.5} />
          <line x1={55} y1={155} x2={255} y2={85} stroke="#6366f1" strokeWidth={2.5} />
          <line x1={255} y1={85} x2={255} y2={155} stroke="currentColor" strokeOpacity={0.35} strokeDasharray="4 3" />
          <line x1={55} y1={85} x2={255} y2={85} stroke="currentColor" strokeOpacity={0.35} strokeDasharray="4 3" />
          <circle cx={255} cy={85} r={4.5} fill="var(--accent)" />
          <text x={48} y={39} textAnchor="end" fill="currentColor" fontSize="11" fontWeight="600">300</text>
          <text x={48} y={89} textAnchor="end" fill="currentColor" fontSize="11" fontWeight="600">180</text>
          <text x={48} y={158} textAnchor="end" fill="currentColor" fontSize="11" fontWeight="600">0</text>
          <text x={255} y={170} textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="600">3 sa</text>
          <text x={315} y={170} textAnchor="end" fill="currentColor" fontSize="11">Zaman (sa)</text>
          <text x={150} y={48} fill="#10b981" fontSize="11" fontWeight="700">B</text>
          <text x={150} y={135} fill="#6366f1" fontSize="11" fontWeight="700">A</text>
          <text x={62} y={18} fill="currentColor" fontSize="11">Konum (km)</text>
        </svg>
      );

    case 'combined-cylinders':
      return (
        <svg viewBox="0 0 280 185" className="w-full max-w-xs mx-auto text-[var(--text-primary)]">
          {/* Large Cylinder */}
          <ellipse cx={140} cy={150} rx={72} ry={16} fill="var(--accent-soft)" stroke="currentColor" strokeOpacity={0.65} strokeWidth={1.6} />
          <rect x={68} y={85} width={144} height={65} fill="var(--accent-soft)" />
          <line x1={68} y1={85} x2={68} y2={150} stroke="currentColor" strokeOpacity={0.65} strokeWidth={1.6} />
          <line x1={212} y1={85} x2={212} y2={150} stroke="currentColor" strokeOpacity={0.65} strokeWidth={1.6} />
          <ellipse cx={140} cy={85} rx={72} ry={16} fill="rgba(99,102,241,0.12)" stroke="currentColor" strokeOpacity={0.65} strokeWidth={1.6} />
          {/* Small Cylinder */}
          <rect x={104} y={35} width={72} height={50} fill="rgba(16,185,129,0.22)" />
          <line x1={104} y1={35} x2={104} y2={85} stroke="currentColor" strokeOpacity={0.75} strokeWidth={1.6} />
          <line x1={176} y1={35} x2={176} y2={85} stroke="currentColor" strokeOpacity={0.75} strokeWidth={1.6} />
          <ellipse cx={140} cy={35} rx={36} ry={10} fill="rgba(16,185,129,0.30)" stroke="currentColor" strokeOpacity={0.75} strokeWidth={1.6} />
          <text x={140} y={38} textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700">r = 3</text>
          <text x={186} y={62} fill="currentColor" fontSize="10" fontWeight="600">h = 5</text>
          <text x={222} y={122} fill="currentColor" fontSize="11" fontWeight="600">H = 8</text>
          <text x={140} y={178} textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700">R = 6 cm</text>
        </svg>
      );

    case 'nucleotide':
      return (
        <svg viewBox="0 0 340 130" className="w-full max-w-sm mx-auto text-[var(--text-primary)]">
          <line x1={82} y1={65} x2={132} y2={65} stroke="currentColor" strokeOpacity={0.65} strokeWidth={2} />
          <line x1={182} y1={65} x2={225} y2={65} stroke="currentColor" strokeOpacity={0.65} strokeWidth={2} />
          <circle cx={60} cy={65} r={22} fill="var(--accent-soft)" stroke="currentColor" strokeOpacity={0.7} strokeWidth={1.8} />
          <text x={60} y={69} textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="700">1 (P)</text>
          <polygon points="157,38 184,56 174,88 140,88 130,56" fill="rgba(16,185,129,0.2)" stroke="currentColor" strokeOpacity={0.7} strokeWidth={1.8} />
          <text x={157} y={69} textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="700">2 (D)</text>
          <rect x={225} y={45} width={78} height={40} rx={8} fill="rgba(245,158,11,0.22)" stroke="currentColor" strokeOpacity={0.7} strokeWidth={1.8} />
          <text x={264} y={69} textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700">3 (Guanin)</text>
        </svg>
      );

    case 'engelmann-experiment':
      return (
        <svg viewBox="0 0 360 150" className="w-full max-w-md mx-auto text-[var(--text-primary)]">
          <rect x={30} y={24} width={60} height={24} fill="#8b5cf6" fillOpacity={0.35} />
          <rect x={90} y={24} width={60} height={24} fill="#3b82f6" fillOpacity={0.35} />
          <rect x={150} y={24} width={60} height={24} fill="#22c55e" fillOpacity={0.35} />
          <rect x={210} y={24} width={60} height={24} fill="#eab308" fillOpacity={0.35} />
          <rect x={270} y={24} width={60} height={24} fill="#ef4444" fillOpacity={0.35} />
          <text x={60} y={40} textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700">Mor</text>
          <text x={120} y={40} textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700">Mavi</text>
          <text x={180} y={40} textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700">Yeşil</text>
          <text x={240} y={40} textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700">Sarı</text>
          <text x={300} y={40} textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700">Kırmızı</text>
          {/* Algae filament */}
          <rect x={30} y={76} width={300} height={20} rx={5} fill="rgba(16,185,129,0.3)" stroke="currentColor" strokeOpacity={0.6} />
          <text x={180} y={90} textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="600">İpliksi Alg</text>
          {/* Bacteria dots clustered at Mor/Mavi & Kırmızı */}
          {[40, 52, 62, 72, 95, 106, 118, 128, 280, 290, 302, 314, 322].map((cx, i) => (
            <circle key={`top-${i}`} cx={cx} cy={66 - (i % 2) * 7} r={3} fill="var(--accent)" />
          ))}
          {[178, 238].map((cx, i) => (
            <circle key={`mid-${i}`} cx={cx} cy={68} r={2.5} fill="var(--accent)" />
          ))}
          <text x={180} y={125} textAnchor="middle" fill="currentColor" fontSize="11">
            Noktalar = Oksijen sever bakteri yoğunluğu
          </text>
        </svg>
      );

    case 'carbon-cycle':
      return (
        <svg viewBox="0 0 360 175" className="w-full max-w-md mx-auto text-[var(--text-primary)]">
          <rect x={110} y={14} width={140} height={34} rx={8} fill="var(--accent-soft)" stroke="currentColor" strokeOpacity={0.6} />
          <text x={180} y={35} textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="700">Atmosferdeki CO₂</text>
          <rect x={25} y={115} width={90} height={34} rx={8} fill="rgba(16,185,129,0.2)" stroke="currentColor" strokeOpacity={0.6} />
          <text x={70} y={136} textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700">Bitkiler</text>
          <rect x={135} y={115} width={90} height={34} rx={8} fill="rgba(245,158,11,0.2)" stroke="currentColor" strokeOpacity={0.6} />
          <text x={180} y={136} textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700">Hayvanlar</text>
          <rect x={245} y={115} width={95} height={34} rx={8} fill="rgba(239,68,68,0.18)" stroke="currentColor" strokeOpacity={0.6} />
          <text x={292} y={136} textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700">Fosil Yakıtlar</text>
          {/* Arrows */}
          <line x1={125} y1={48} x2={75} y2={112} stroke="#10b981" strokeWidth={2.2} />
          <text x={82} y={78} fill="#10b981" fontSize="12" fontWeight="700">1 ↓</text>
          <line x1={180} y1={115} x2={180} y2={52} stroke="currentColor" strokeOpacity={0.7} strokeWidth={1.8} />
          <text x={190} y={86} fill="currentColor" fontSize="12" fontWeight="700">2 ↑</text>
          <line x1={285} y1={115} x2={228} y2={52} stroke="#ef4444" strokeWidth={1.8} />
          <text x={268} y={82} fill="#ef4444" fontSize="12" fontWeight="700">3 ↑</text>
          <text x={292} y={165} textAnchor="middle" fill="currentColor" fontSize="10">4: Ayrıştırıcılar → CO₂ ↑</text>
        </svg>
      );

    case 'seasons-sunlight':
      return (
        <svg viewBox="0 0 340 165" className="w-full max-w-sm mx-auto text-[var(--text-primary)]">
          <circle cx={55} cy={82} r={26} fill="#f59e0b" fillOpacity={0.75} />
          <text x={55} y={86} textAnchor="middle" fill="#0a0a0a" fontSize="11" fontWeight="700">Güneş</text>
          {[56, 82, 108].map((y) => (
            <line key={y} x1={90} y1={y} x2={185} y2={y} stroke="#f59e0b" strokeWidth={2} />
          ))}
          <circle cx={245} cy={82} r={48} fill="var(--accent-soft)" stroke="currentColor" strokeOpacity={0.7} strokeWidth={1.8} />
          {/* Tilted axis */}
          <line x1={262} y1={24} x2={228} y2={140} stroke="currentColor" strokeOpacity={0.75} strokeWidth={1.5} strokeDasharray="4 3" />
          {/* Equator & Tropics */}
          <line x1={198} y1={82} x2={292} y2={82} stroke="currentColor" strokeOpacity={0.5} strokeWidth={1.2} />
          <circle cx={215} cy={58} r={4} fill="#ef4444" />
          <text x={224} y={62} fill="currentColor" fontSize="11" fontWeight="700">K (Yengeç)</text>
          <circle cx={210} cy={82} r={4} fill="#10b981" />
          <text x={218} y={92} fill="currentColor" fontSize="10" fontWeight="700">L (Ekvator)</text>
          <circle cx={218} cy={108} r={4} fill="#6366f1" />
          <text x={226} y={115} fill="currentColor" fontSize="10" fontWeight="700">M (Oğlak)</text>
          <text x={245} y={154} textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700">21 Haziran</text>
        </svg>
      );

    case 'pulley-system':
      return (
        <svg viewBox="0 0 360 165" className="w-full max-w-md mx-auto text-[var(--text-primary)]">
          {/* Ceiling */}
          <line x1={25} y1={18} x2={335} y2={18} stroke="currentColor" strokeOpacity={0.7} strokeWidth={3} />
          {/* K: Fixed pulley */}
          <line x1={95} y1={18} x2={95} y2={52} stroke="currentColor" strokeWidth={2} />
          <circle cx={95} cy={52} r={18} fill="var(--accent-soft)" stroke="currentColor" strokeWidth={1.8} />
          <line x1={77} y1={52} x2={77} y2={105} stroke="currentColor" strokeWidth={1.6} />
          <line x1={113} y1={52} x2={113} y2={115} stroke="var(--accent)" strokeWidth={1.8} />
          <rect x={63} y={105} width={28} height={24} rx={4} fill="rgba(16,185,129,0.25)" stroke="currentColor" />
          <text x={77} y={121} textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700">60N</text>
          <text x={122} y={115} fill="var(--accent-text)" fontSize="11" fontWeight="700">F₁ ↓</text>
          <text x={95} y={152} textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700">K (Sabit)</text>

          {/* L: Movable pulley */}
          <line x1={242} y1={18} x2={242} y2={78} stroke="currentColor" strokeWidth={1.6} />
          <line x1={278} y1={78} x2={278} y2={24} stroke="var(--accent)" strokeWidth={1.8} />
          <circle cx={260} cy={78} r={18} fill="var(--accent-soft)" stroke="currentColor" strokeWidth={1.8} />
          <line x1={260} y1={78} x2={260} y2={105} stroke="currentColor" strokeWidth={2} />
          <rect x={246} y={105} width={28} height={24} rx={4} fill="rgba(16,185,129,0.25)" stroke="currentColor" />
          <text x={260} y={121} textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700">60N</text>
          <text x={288} y={40} fill="var(--accent-text)" fontSize="11" fontWeight="700">F₂ ↑</text>
          <text x={260} y={152} textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700">L (Hareketli)</text>
        </svg>
      );

    case 'lever-fulcrum':
      return (
        <svg viewBox="0 0 360 140" className="w-full max-w-md mx-auto text-[var(--text-primary)]">
          <line x1={40} y1={75} x2={320} y2={75} stroke="currentColor" strokeWidth={4} strokeLinecap="round" />
          {[40, 87, 133, 180, 227, 273, 320].map((x) => (
            <line key={x} x1={x} y1={69} x2={x} y2={81} stroke="currentColor" strokeOpacity={0.7} strokeWidth={1.5} />
          ))}
          <polygon points="180,77 166,112 194,112" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={2} />
          <text x={180} y={128} textAnchor="middle" fill="var(--accent-text)" fontSize="11" fontWeight="700">Destek</text>
          <rect x={28} y={45} width={28} height={26} rx={4} fill="rgba(16,185,129,0.28)" stroke="currentColor" />
          <text x={42} y={62} textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700">P</text>
          <line x1={320} y1={75} x2={320} y2={115} stroke="#ef4444" strokeWidth={2.4} />
          <text x={320} y={130} textAnchor="middle" fill="#ef4444" fontSize="11" fontWeight="700">F ↓</text>
        </svg>
      );

    case 'electroscope-spheres':
      return (
        <svg viewBox="0 0 360 145" className="w-full max-w-md mx-auto text-[var(--text-primary)]">
          {/* Rod */}
          <rect x={24} y={48} width={74} height={20} rx={6} fill="rgba(239,68,68,0.22)" stroke="#ef4444" strokeWidth={1.6} />
          <text x={61} y={62} textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="700">− − −</text>
          {/* Spheres X & Y touching */}
          <circle cx={155} cy={58} r={28} fill="var(--accent-soft)" stroke="currentColor" strokeWidth={1.8} />
          <circle cx={211} cy={58} r={28} fill="var(--accent-soft)" stroke="currentColor" strokeWidth={1.8} />
          <text x={155} y={62} textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="700">X</text>
          <text x={211} y={62} textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="700">Y</text>
          {/* Insulating stands */}
          <line x1={155} y1={86} x2={155} y2={125} stroke="currentColor" strokeOpacity={0.55} strokeWidth={4} />
          <line x1={211} y1={86} x2={211} y2={125} stroke="currentColor" strokeOpacity={0.55} strokeWidth={4} />
          <line x1={135} y1={125} x2={175} y2={125} stroke="currentColor" strokeOpacity={0.65} strokeWidth={3} />
          <line x1={191} y1={125} x2={231} y2={125} stroke="currentColor" strokeOpacity={0.65} strokeWidth={3} />
          <text x={295} y={62} textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="600">
            Nötr Küreler
          </text>
        </svg>
      );

    case 'periodic-snippet':
      return (
        <svg viewBox="0 0 360 135" className="w-full max-w-md mx-auto text-[var(--text-primary)]">
          {/* Header labels */}
          <text x={45} y={20} textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700">1A</text>
          <text x={85} y={20} textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700">2A</text>
          <text x={305} y={20} textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700">8A</text>
          {/* Period 1 */}
          <rect x={28} y={28} width={34} height={28} rx={4} fill="rgba(245,158,11,0.26)" stroke="currentColor" />
          <text x={45} y={46} textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="700">X</text>
          <rect x={288} y={28} width={34} height={28} rx={4} fill="none" stroke="currentColor" strokeOpacity={0.4} />
          {/* Period 2 */}
          <rect x={28} y={60} width={34} height={28} rx={4} fill="none" stroke="currentColor" strokeOpacity={0.4} />
          <rect x={68} y={60} width={34} height={28} rx={4} fill="none" stroke="currentColor" strokeOpacity={0.4} />
          {[108, 144, 180, 216, 252].map((x) => (
            <rect key={`p2-${x}`} x={x} y={60} width={32} height={28} rx={4} fill="none" stroke="currentColor" strokeOpacity={0.3} />
          ))}
          <rect x={288} y={60} width={34} height={28} rx={4} fill="var(--accent-soft)" stroke="currentColor" />
          <text x={305} y={78} textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="700">Y</text>
          {/* Period 3 */}
          <rect x={28} y={92} width={34} height={28} rx={4} fill="none" stroke="currentColor" strokeOpacity={0.4} />
          <rect x={68} y={92} width={34} height={28} rx={4} fill="rgba(16,185,129,0.26)" stroke="currentColor" />
          <text x={85} y={110} textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="700">Z</text>
          {[108, 144, 180, 216, 252, 288].map((x) => (
            <rect key={`p3-${x}`} x={x} y={92} width={32} height={28} rx={4} fill="none" stroke="currentColor" strokeOpacity={0.3} />
          ))}
        </svg>
      );

    case 'turkce-grid-rule':
      return (
        <svg viewBox="0 0 360 115" className="w-full max-w-md mx-auto text-[var(--text-primary)]">
          {[
            { name: 'Ankara', score: 6, x: 14, bg: 'var(--accent-soft)' },
            { name: 'Bursa', score: 8, x: 100, bg: 'rgba(16,185,129,0.16)' },
            { name: 'İzmir', score: 4, x: 186, bg: 'rgba(245,158,11,0.18)' },
            { name: 'Konya', score: 11, x: 272, bg: 'rgba(139,92,246,0.18)' },
          ].map((item) => (
            <g key={item.name}>
              <rect
                x={item.x}
                y={16}
                width={74}
                height={76}
                rx={12}
                fill={item.bg}
                stroke="currentColor"
                strokeOpacity={0.45}
                strokeWidth={1.5}
              />
              <text x={item.x + 37} y={44} textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="700">
                {item.name}
              </text>
              <text x={item.x + 37} y={66} textAnchor="middle" fill="currentColor" fontSize="11">
                Puan: {item.score}
              </text>
            </g>
          ))}
        </svg>
      );
  }
}

export const LgsVisualRenderer: React.FC<LgsVisualRendererProps> = ({ visual }) => {
  if (visual.type === 'table') {
    return (
      <div className="rounded-2xl liquid-glass-subtle p-3.5 sm:p-4 space-y-2.5 overflow-x-auto">
        {visual.title && (
          <div className="text-xs font-bold text-[var(--text-primary)]">{visual.title}</div>
        )}
        <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
          <thead>
            <tr className="border-b border-[var(--glass-border-outer)]">
              {visual.headers.map((h, i) => (
                <th key={i} className="py-2 pr-3 font-bold text-[var(--text-primary)] whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--glass-border-outer)]">
            {visual.rows.map((row, rIdx) => (
              <tr key={rIdx}>
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className={`py-2 pr-3 tabular-nums ${
                      cIdx === 0 ? 'font-semibold text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {visual.caption && (
          <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
            {visual.caption}
          </p>
        )}
      </div>
    );
  }

  if (visual.type === 'bar-chart') {
    const maxVal = Math.max(
      10,
      ...visual.categories.flatMap((c) => c.values)
    );
    return (
      <div className="rounded-2xl liquid-glass-subtle p-3.5 sm:p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-bold text-[var(--text-primary)]">{visual.title}</div>
          <div className="flex items-center gap-3 text-[11px] text-[var(--text-secondary)]">
            {visual.series.map((s) => (
              <span key={s.name} className="inline-flex items-center gap-1.5 font-semibold">
                <span
                  className="w-2.5 h-2.5 rounded-xs shrink-0"
                  style={{ backgroundColor: s.color }}
                />
                <span>{s.name}</span>
              </span>
            ))}
          </div>
        </div>

        <div
          className="grid gap-2 sm:gap-3 items-end h-36 pt-4 px-2 border-b border-[var(--glass-border-outer)]"
          style={{
            gridTemplateColumns: `repeat(${Math.max(1, visual.categories.length)}, minmax(0, 1fr))`,
          }}
        >
          {visual.categories.map((cat) => (
            <div key={cat.label} className="flex flex-col items-center justify-end h-full gap-1 min-w-0">
              <div className="flex items-end justify-center gap-1 w-full flex-1">
                {cat.values.map((val, sIdx) => {
                  const pct = Math.max(12, Math.round((val / maxVal) * 100));
                  return (
                    <div
                      key={sIdx}
                      className={`flex flex-col items-center justify-end h-full ${
                        visual.categories.length > 4 ? 'w-3.5 sm:w-6' : 'w-6 sm:w-8'
                      }`}
                    >
                      <span className="text-[10px] font-bold tabular-nums text-[var(--text-primary)] mb-0.5">
                        {val}
                      </span>
                      <div
                        className="w-full rounded-t-md"
                        style={{
                          height: `${pct}%`,
                          backgroundColor: visual.series[sIdx]?.color ?? 'var(--accent)',
                        }}
                      />
                    </div>
                  );
                })}
              </div>
              <span className="text-[10px] sm:text-[11px] font-semibold text-[var(--text-primary)] pb-1 truncate max-w-full">
                {cat.label}
              </span>
            </div>
          ))}
        </div>
        {visual.caption && (
          <p className="text-[11px] text-[var(--text-secondary)]">{visual.caption}</p>
        )}
      </div>
    );
  }

  if (visual.type === 'line-chart') {
    const allValues = visual.series.flatMap((s) => s.points);
    const minVal = Math.min(...allValues, 0);
    const maxVal = Math.max(...allValues, 10);
    const range = Math.max(1, maxVal - minVal);
    const width = 340;
    const height = 150;
    const padL = 34;
    const padR = 16;
    const padT = 16;
    const padB = 26;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;
    const count = Math.max(2, visual.xLabels.length);

    return (
      <div className="rounded-2xl liquid-glass-subtle p-3.5 sm:p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-bold text-[var(--text-primary)]">{visual.title}</div>
          <div className="flex flex-wrap items-center gap-3 text-[11px] text-[var(--text-secondary)]">
            {visual.series.map((s) => (
              <span key={s.name} className="inline-flex items-center gap-1.5 font-semibold">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                <span>{s.name}</span>
              </span>
            ))}
          </div>
        </div>
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full max-w-md mx-auto text-[var(--text-primary)]">
          {[0, 0.5, 1].map((t) => {
            const y = padT + (1 - t) * plotH;
            const labelVal = Math.round(minVal + t * range);
            return (
              <g key={t}>
                <line
                  x1={padL}
                  y1={y}
                  x2={width - padR}
                  y2={y}
                  stroke="currentColor"
                  strokeOpacity={0.14}
                  strokeDasharray="3 3"
                />
                <text x={padL - 6} y={y + 3} textAnchor="end" fill="currentColor" fontSize="9" opacity={0.7}>
                  {labelVal}
                </text>
              </g>
            );
          })}
          <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="currentColor" strokeOpacity={0.35} />
          <line x1={padL} y1={padT + plotH} x2={width - padR} y2={padT + plotH} stroke="currentColor" strokeOpacity={0.35} />
          {visual.xLabels.map((lbl, idx) => {
            const x = padL + (idx / (count - 1)) * plotW;
            return (
              <text key={lbl + idx} x={x} y={height - 8} textAnchor="middle" fill="currentColor" fontSize="9" opacity={0.8}>
                {lbl}
              </text>
            );
          })}
          {visual.series.map((s) => {
            const pts = s.points.map((v, idx) => {
              const x = padL + (idx / (count - 1)) * plotW;
              const y = padT + (1 - (v - minVal) / range) * plotH;
              return { x, y, v };
            });
            return (
              <g key={s.name}>
                <polyline
                  fill="none"
                  stroke={s.color}
                  strokeWidth={2.4}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  points={pts.map((p) => `${p.x},${p.y}`).join(' ')}
                />
                {pts.map((p, i) => (
                  <circle key={i} cx={p.x} cy={p.y} r={3.2} fill={s.color} />
                ))}
              </g>
            );
          })}
        </svg>
        {visual.caption && (
          <p className="text-[11px] text-[var(--text-secondary)]">{visual.caption}</p>
        )}
      </div>
    );
  }

  if (visual.type === 'pie-chart') {
    let cumulative = 0;
    const radius = 48;
    const circumference = 2 * Math.PI * radius;

    return (
      <div className="rounded-2xl liquid-glass-subtle p-3.5 sm:p-4 space-y-3">
        <div className="text-xs font-bold text-[var(--text-primary)]">{visual.title}</div>
        <div className="flex flex-col sm:flex-row items-center gap-5">
          <svg viewBox="0 0 120 120" className="w-32 h-32 -rotate-90 shrink-0">
            {visual.slices.map((slice) => {
              const strokeLength = slice.proportion * circumference;
              const offset = -cumulative * circumference;
              cumulative += slice.proportion;
              return (
                <circle
                  key={slice.label}
                  cx={60}
                  cy={60}
                  r={radius}
                  fill="transparent"
                  stroke={slice.color}
                  strokeWidth={22}
                  strokeDasharray={`${strokeLength} ${circumference}`}
                  strokeDashoffset={offset}
                />
              );
            })}
          </svg>
          <div className="space-y-1.5 text-xs">
            {visual.slices.map((slice) => (
              <div key={slice.label} className="flex items-center gap-2 text-[var(--text-primary)]">
                <span
                  className="w-3 h-3 rounded-xs shrink-0"
                  style={{ backgroundColor: slice.color }}
                />
                <span className="font-semibold">{slice.label}:</span>
                <span className="tabular-nums text-[var(--text-secondary)]">
                  {slice.displayValue}
                </span>
              </div>
            ))}
          </div>
        </div>
        {visual.caption && (
          <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
            {visual.caption}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-2xl liquid-glass-subtle p-3.5 sm:p-4 space-y-2.5">
      {visual.title && (
        <div className="text-xs font-bold text-[var(--text-primary)]">{visual.title}</div>
      )}
      {renderSvgVariant(visual.variant)}
      {visual.caption && (
        <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
          {visual.caption}
        </p>
      )}
    </div>
  );
};
