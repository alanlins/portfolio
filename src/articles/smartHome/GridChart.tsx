import { useState } from 'react'
import { CHANGE_DAY, afterAvg, afterDays, beforeAvg, beforeDays, formatKwh, gridDaily } from './data'

// Desenhado no tamanho de celular (400 px de largura) e escalado para cima no computador.
const W = 400
const H = 250
const M = { top: 34, right: 12, bottom: 30, left: 30 }
const PLOT_W = W - M.left - M.right
const PLOT_H = H - M.top - M.bottom
const Y_MAX = 8
const Y_TICKS = [0, 2, 4, 6, 8]

const slot = PLOT_W / gridDaily.length
const barW = Math.min(20, slot * 0.6)
const x = (i: number) => M.left + slot * i + slot / 2
const y = (v: number) => M.top + PLOT_H - (v / Y_MAX) * PLOT_H

/** Coluna com o topo arredondado (4 px) e a base reta, crescendo da linha de base. */
function columnPath(cx: number, value: number): string {
  const top = y(value)
  const base = y(0)
  const r = Math.min(4, (base - top) / 2, barW / 2)
  const l = cx - barW / 2
  const rr = cx + barW / 2
  return `M${l},${base} V${top + r} Q${l},${top} ${l + r},${top} H${rr - r} Q${rr},${top} ${rr},${top + r} V${base} Z`
}

function periodLine(days: typeof gridDaily, avg: number) {
  const first = gridDaily.indexOf(days[0])
  const last = gridDaily.indexOf(days[days.length - 1])
  return { x1: x(first) - slot / 2 + 4, x2: x(last) + slot / 2 - 4, y: y(avg) }
}

export function GridChart() {
  const [hover, setHover] = useState<number | null>(null)
  const before = periodLine(beforeDays, beforeAvg)
  const after = periodLine(afterDays, afterAvg)
  const changeX = x(gridDaily.findIndex((d) => d.day === CHANGE_DAY)) - slot / 2
  const hovered = hover === null ? null : gridDaily[hover]

  return (
    <figure className="my-10">
      <p className="text-sm font-semibold text-ink-900 dark:text-paper-100">
        Energia comprada da concessionária por dia, dezembro de 2026 (kWh)
      </p>
      <p className="mt-1 text-xs text-ink-900/60 dark:text-paper-100/60">
        Linha tracejada: média de cada período. As regras novas e o ajuste do inversor entraram juntos no dia {CHANGE_DAY}.
      </p>
      <div className="relative mt-3 max-w-2xl">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-auto w-full text-ink-900 dark:text-paper-100"
          role="img"
          aria-label={`Antes do dia ${CHANGE_DAY}, média de ${formatKwh(beforeAvg)} kWh por dia; depois, ${formatKwh(afterAvg)} kWh por dia.`}
          onMouseLeave={() => setHover(null)}
        >
          {Y_TICKS.map((t) => (
            <g key={t}>
              <line x1={M.left} x2={W - M.right} y1={y(t)} y2={y(t)} stroke="currentColor" strokeOpacity={t === 0 ? 0.35 : 0.1} strokeWidth={1} />
              <text x={M.left - 6} y={y(t) + 3.5} textAnchor="end" fontSize={10} fill="currentColor" fillOpacity={0.6}>
                {t}
              </text>
            </g>
          ))}

          <line x1={changeX} x2={changeX} y1={M.top - 14} y2={y(0)} stroke="currentColor" strokeOpacity={0.35} strokeWidth={1} />
          <text x={changeX + 5} y={M.top - 6} fontSize={10} fill="currentColor" fillOpacity={0.75}>
            regras novas
          </text>

          {gridDaily.map((d, i) => (
            <path
              key={d.day}
              d={columnPath(x(i), d.kwh)}
              className="fill-[#d9530b] dark:fill-[#f0651a]"
              opacity={hover === null || hover === i ? 1 : 0.45}
            />
          ))}

          {[{ ...before, v: beforeAvg }, { ...after, v: afterAvg }].map((p) => (
            <g key={p.x1}>
              <line x1={p.x1} x2={p.x2} y1={p.y} y2={p.y} stroke="currentColor" strokeWidth={1.5} strokeDasharray="4 3" strokeOpacity={0.8} />
              <text x={(p.x1 + p.x2) / 2} y={p.y - 6} textAnchor="middle" fontSize={11} fontWeight={600} fill="currentColor" strokeWidth={4} strokeLinejoin="round" paintOrder="stroke" className="stroke-paper-50 dark:stroke-ink-950">
                média {formatKwh(p.v)}
              </text>
            </g>
          ))}

          {gridDaily.map((d, i) => (
            <text key={d.day} x={x(i)} y={H - M.bottom + 15} textAnchor="middle" fontSize={10} fill="currentColor" fillOpacity={0.6}>
              {String(d.day).padStart(2, '0')}
            </text>
          ))}

          {/* alvos de toque maiores que a coluna */}
          {gridDaily.map((d, i) => (
            <rect
              key={d.day}
              x={x(i) - slot / 2}
              y={M.top}
              width={slot}
              height={PLOT_H}
              fill="transparent"
              tabIndex={0}
              aria-label={`${String(d.day).padStart(2, '0')}/12: ${formatKwh(d.kwh)} kWh`}
              onMouseEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
              onTouchStart={() => setHover(i)}
            />
          ))}
        </svg>
        {hovered && hover !== null && (
          <div
            className="pointer-events-none absolute -translate-x-1/2 rounded-md border border-ink-600/15 bg-paper-50 px-2 py-1 text-xs whitespace-nowrap text-ink-900 shadow-sm dark:border-paper-100/15 dark:bg-ink-800 dark:text-paper-100"
            style={{ left: `${(x(hover) / W) * 100}%`, top: 0 }}
            role="status"
          >
            {String(hovered.day).padStart(2, '0')}/12: <strong>{formatKwh(hovered.kwh)} kWh</strong>
          </div>
        )}
      </div>
      <details className="mt-3 text-sm text-ink-900/80 dark:text-paper-100/80">
        <summary className="cursor-pointer text-accent">Ver os números em tabela</summary>
        <table className="mt-2 w-full max-w-xs text-left">
          <thead>
            <tr className="border-b border-ink-600/15 dark:border-paper-100/15">
              <th className="py-1 font-semibold">Dia</th>
              <th className="py-1 text-right font-semibold">kWh da rede</th>
            </tr>
          </thead>
          <tbody>
            {gridDaily.map((d) => (
              <tr key={d.day} className="border-b border-ink-600/5 dark:border-paper-100/5">
                <td className="py-1">{String(d.day).padStart(2, '0')}/12</td>
                <td className="py-1 text-right tabular-nums">{formatKwh(d.kwh)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  )
}
