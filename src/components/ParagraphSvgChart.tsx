import React from 'react';
import { ParagraphSvgChart as ParagraphSvgChartType } from '../types/paragraph';

interface ParagraphSvgChartProps {
  chart: ParagraphSvgChartType;
}

const CHART_PALETTE = [
  'var(--accent)',
  '#10b981',
  '#f59e0b',
  '#ec4899',
  '#8b5cf6',
  '#06b6d4',
];

export const ParagraphSvgChart: React.FC<ParagraphSvgChartProps> = ({ chart }) => {
  const { kind, title, subtitle, xLabel, yLabel, columns, data } = chart;

  if (!data || data.length === 0) return null;

  if (kind === 'table') {
    const hasSecondary = data.some((d) => d.secondaryValue !== undefined);
    const hasNote = data.some((d) => Boolean(d.note));
    const headers =
      columns && columns.length > 0
        ? columns
        : [
            xLabel || 'Öge',
            yLabel || 'Değer',
            ...(hasSecondary ? ['İkinci Değer'] : []),
            ...(hasNote ? ['Not'] : []),
          ];

    return (
      <div className="rounded-2xl liquid-glass-subtle p-4 border border-[var(--glass-border-outer)] space-y-2.5">
        <div>
          <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">{title}</div>
          {subtitle && (
            <div className="text-[11px] text-[var(--text-secondary)]">{subtitle}</div>
          )}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="border-b border-[var(--glass-border-outer)]">
                {headers.map((h, i) => (
                  <th
                    key={i}
                    className="py-2 px-3 text-left font-bold text-[var(--text-primary)] whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((row, idx) => (
                <tr
                  key={idx}
                  className="border-t border-[var(--glass-border-outer)] hover:bg-black/[0.03] dark:hover:bg-white/[0.04]"
                >
                  <td className="py-2 px-3 font-semibold text-[var(--text-primary)]">
                    {row.label}
                  </td>
                  <td className="py-2 px-3 tabular-nums text-[var(--text-primary)]">
                    {row.value}
                    {row.unit ? ` ${row.unit}` : ''}
                  </td>
                  {hasSecondary && (
                    <td className="py-2 px-3 tabular-nums text-[var(--text-secondary)]">
                      {row.secondaryValue !== undefined
                        ? `${row.secondaryValue}${row.unit ? ` ${row.unit}` : ''}`
                        : '—'}
                    </td>
                  )}
                  {hasNote && (
                    <td className="py-2 px-3 text-[var(--text-secondary)]">{row.note ?? '—'}</td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (kind === 'infographic') {
    const maxVal = Math.max(1, ...data.map((d) => d.value));
    return (
      <div className="rounded-2xl liquid-glass-subtle p-4 border border-[var(--glass-border-outer)] space-y-3">
        <div>
          <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">{title}</div>
          {subtitle && (
            <div className="text-[11px] text-[var(--text-secondary)]">{subtitle}</div>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {data.map((item, idx) => {
            const pct = Math.min(100, Math.round((item.value / maxVal) * 100));
            const color = item.color || CHART_PALETTE[idx % CHART_PALETTE.length];
            return (
              <div
                key={idx}
                className="rounded-xl p-3 border border-[var(--glass-border-outer)] bg-black/[0.02] dark:bg-white/[0.03] space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-[var(--text-primary)]">{item.label}</span>
                  <span className="font-extrabold tabular-nums" style={{ color }}>
                    {item.value}
                    {item.unit ? ` ${item.unit}` : ''}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${pct}%`, backgroundColor: color }}
                  />
                </div>
                {item.note && (
                  <div className="text-[11px] text-[var(--text-secondary)]">{item.note}</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (kind === 'pie') {
    const total = Math.max(
      1,
      data.reduce((sum, d) => sum + Math.max(0, d.value), 0)
    );
    const radius = 56;
    const cx = 74;
    const cy = 74;
    let cumulativeAngle = -Math.PI / 2;

    return (
      <div className="rounded-2xl liquid-glass-subtle p-4 border border-[var(--glass-border-outer)] space-y-3">
        <div>
          <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">{title}</div>
          {subtitle && (
            <div className="text-[11px] text-[var(--text-secondary)]">{subtitle}</div>
          )}
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <svg viewBox="0 0 148 148" className="w-36 h-36 shrink-0" role="img" aria-label={title}>
            {data.map((d, idx) => {
              const frac = Math.max(0, d.value) / total;
              const sliceAngle = frac * Math.PI * 2;
              const startAngle = cumulativeAngle;
              const endAngle = startAngle + sliceAngle;
              cumulativeAngle = endAngle;

              const x1 = cx + radius * Math.cos(startAngle);
              const y1 = cy + radius * Math.sin(startAngle);
              const x2 = cx + radius * Math.cos(endAngle);
              const y2 = cy + radius * Math.sin(endAngle);
              const largeArc = sliceAngle > Math.PI ? 1 : 0;
              const color = d.color || CHART_PALETTE[idx % CHART_PALETTE.length];

              if (frac >= 0.999) {
                return <circle key={idx} cx={cx} cy={cy} r={radius} fill={color} />;
              }

              const pathD = [
                `M ${cx} ${cy}`,
                `L ${x1.toFixed(2)} ${y1.toFixed(2)}`,
                `A ${radius} ${radius} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`,
                'Z',
              ].join(' ');

              return (
                <path
                  key={idx}
                  d={pathD}
                  fill={color}
                  stroke="rgba(255,255,255,0.25)"
                  strokeWidth={1.5}
                />
              );
            })}
            <circle cx={cx} cy={cy} r={24} fill="var(--bg-primary)" opacity={0.85} />
          </svg>

          <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-2">
            {data.map((d, idx) => {
              const color = d.color || CHART_PALETTE[idx % CHART_PALETTE.length];
              const pct = Math.round((d.value / total) * 100);
              return (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] text-xs"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: color }}
                    />
                    <span className="truncate text-[var(--text-primary)] font-medium">
                      {d.label}
                    </span>
                  </span>
                  <span className="font-bold tabular-nums text-[var(--text-primary)] shrink-0">
                    {d.value}
                    {d.unit ? ` ${d.unit}` : ''} ({pct}%)
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Bar or Line SVG Chart
  const maxVal = Math.max(
    1,
    ...data.map((d) => Math.max(d.value, d.secondaryValue ?? 0))
  );
  const svgW = 460;
  const svgH = 210;
  const padL = 42;
  const padR = 16;
  const padT = 22;
  const padB = 42;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;
  const hasSecondary = data.some((d) => d.secondaryValue !== undefined);

  if (kind === 'line') {
    const stepX = data.length > 1 ? plotW / (data.length - 1) : plotW / 2;
    const pts1 = data.map((d, i) => ({
      x: padL + (data.length > 1 ? i * stepX : plotW / 2),
      y: padT + plotH - (d.value / maxVal) * plotH,
      val: d.value,
      label: d.label,
    }));
    const pts2 = hasSecondary
      ? data.map((d, i) => ({
          x: padL + (data.length > 1 ? i * stepX : plotW / 2),
          y: padT + plotH - ((d.secondaryValue ?? 0) / maxVal) * plotH,
          val: d.secondaryValue ?? 0,
        }))
      : [];

    return (
      <div className="rounded-2xl liquid-glass-subtle p-4 border border-[var(--glass-border-outer)] space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">{title}</div>
            {subtitle && (
              <div className="text-[11px] text-[var(--text-secondary)]">{subtitle}</div>
            )}
          </div>
          {yLabel && (
            <span className="text-[10px] font-semibold text-[var(--text-secondary)]">
              {yLabel}
            </span>
          )}
        </div>
        <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-auto" role="img" aria-label={title}>
          {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
            const y = padT + plotH * (1 - t);
            return (
              <g key={i}>
                <line
                  x1={padL}
                  x2={svgW - padR}
                  y1={y}
                  y2={y}
                  stroke="currentColor"
                  strokeOpacity={0.12}
                  strokeDasharray="3 3"
                />
                <text
                  x={padL - 6}
                  y={y + 3}
                  textAnchor="end"
                  fontSize="10"
                  fill="currentColor"
                  opacity={0.7}
                >
                  {Math.round(maxVal * t)}
                </text>
              </g>
            );
          })}

          <polyline
            fill="none"
            stroke="var(--accent)"
            strokeWidth={2.5}
            points={pts1.map((p) => `${p.x},${p.y}`).join(' ')}
          />
          {hasSecondary && pts2.length > 0 && (
            <polyline
              fill="none"
              stroke="#10b981"
              strokeWidth={2.5}
              strokeDasharray="4 2"
              points={pts2.map((p) => `${p.x},${p.y}`).join(' ')}
            />
          )}

          {pts1.map((p, i) => (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r={4} fill="var(--accent)" />
              <text
                x={p.x}
                y={p.y - 8}
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill="currentColor"
              >
                {p.val}
              </text>
              <text
                x={p.x}
                y={svgH - 16}
                textAnchor="middle"
                fontSize="10"
                fill="currentColor"
                opacity={0.8}
              >
                {p.label.length > 10 ? `${p.label.slice(0, 9)}…` : p.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    );
  }

  // Default: Bar chart
  const groupW = plotW / Math.max(1, data.length);
  const barW = hasSecondary ? Math.min(22, groupW * 0.32) : Math.min(34, groupW * 0.56);

  return (
    <div className="rounded-2xl liquid-glass-subtle p-4 border border-[var(--glass-border-outer)] space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">{title}</div>
          {subtitle && (
            <div className="text-[11px] text-[var(--text-secondary)]">{subtitle}</div>
          )}
        </div>
        {yLabel && (
          <span className="text-[10px] font-semibold text-[var(--text-secondary)]">{yLabel}</span>
        )}
      </div>

      <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-auto" role="img" aria-label={title}>
        {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
          const y = padT + plotH * (1 - t);
          return (
            <g key={i}>
              <line
                x1={padL}
                x2={svgW - padR}
                y1={y}
                y2={y}
                stroke="currentColor"
                strokeOpacity={0.12}
                strokeDasharray="3 3"
              />
              <text
                x={padL - 6}
                y={y + 3}
                textAnchor="end"
                fontSize="10"
                fill="currentColor"
                opacity={0.7}
              >
                {Math.round(maxVal * t)}
              </text>
            </g>
          );
        })}

        {data.map((d, i) => {
          const centerX = padL + i * groupW + groupW / 2;
          const h1 = (Math.max(0, d.value) / maxVal) * plotH;
          const y1 = padT + plotH - h1;
          const color = d.color || CHART_PALETTE[i % CHART_PALETTE.length];

          const x1 = hasSecondary ? centerX - barW - 2 : centerX - barW / 2;
          const h2 =
            hasSecondary && d.secondaryValue !== undefined
              ? (Math.max(0, d.secondaryValue) / maxVal) * plotH
              : 0;
          const y2 = padT + plotH - h2;

          return (
            <g key={i}>
              <rect x={x1} y={y1} width={barW} height={Math.max(2, h1)} rx={4} fill={color} />
              <text
                x={x1 + barW / 2}
                y={y1 - 5}
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill="currentColor"
              >
                {d.value}
              </text>

              {hasSecondary && d.secondaryValue !== undefined && (
                <>
                  <rect
                    x={centerX + 2}
                    y={y2}
                    width={barW}
                    height={Math.max(2, h2)}
                    rx={4}
                    fill="#10b981"
                  />
                  <text
                    x={centerX + 2 + barW / 2}
                    y={y2 - 5}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fill="currentColor"
                  >
                    {d.secondaryValue}
                  </text>
                </>
              )}

              <text
                x={centerX}
                y={svgH - 14}
                textAnchor="middle"
                fontSize="10"
                fill="currentColor"
                opacity={0.85}
              >
                {d.label.length > 12 ? `${d.label.slice(0, 11)}…` : d.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
