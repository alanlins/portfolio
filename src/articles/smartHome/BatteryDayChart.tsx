import { useState } from 'react'
import { batteryByHour } from './data'

// Mesmo desenho do GridChart: tamanho de celular (400 px de largura), escalado para cima no computador.
const W = 400
const H = 250
const M = { top: 34, right: 12, bottom: 30, left: 36 }
const PLOT_W = W - M.left - M.right
const PLOT_H = H - M.top - M.bottom
const slot = PLOT_W / 24
const x = (hour: number) => M.left + slot * hour + slot / 2
const y = (pct: number) => M.top + PLOT_H - (pct / 100) * PLOT_H
const h2 = (hour: number) => `${String(hour).padStart(2, '0')}h`

// faixas [início, fim) em horas: bateria perto de cheia, e horas em que a rede entra
const BANDS = [
  { from: 3, to: 8, label: 'a rede entra' },
  { from: 12, to: 17, label: 'sobra sol' },
]

const line = batteryByHour.map((v, i) => `${i ? 'L' : 'M'}${x(i)},${y(v)}`).join(' ')
const area = `${line} L${x(23)},${y(0)} L${x(0)},${y(0)} Z`

export function BatteryDayChart() {
  const [hover, setHover] = useState<number | null>(null)
  const low = Math.min(...batteryByHour)
  const high = Math.max(...batteryByHour)

  return (
    <figure className="my-10">
      <p className="text-sm font-semibold text-ink-900 dark:text-paper-100">Carga da bateria ao longo do dia (%)</p>
      <p className="mt-1 text-xs text-ink-900/60 dark:text-paper-100/60">
        Média de cada hora, de 7 a 16 de dezembro de 2026. Leitura local do inversor.
      </p>
      <div className="relative mt-3 max-w-2xl">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-auto w-full text-ink-900 dark:text-paper-100"
          role="img"
          aria-label={`A bateria fica perto de cheia do meio-dia às 17h, com ${high}% no pico, e chega a ${low}% de madrugada.`}
          onMouseLeave={() => setHover(null)}
        >
          {BANDS.map((b) => (
            <g key={b.label}>
              <rect x={M.left + slot * b.from} y={M.top} width={slot * (b.to - b.from)} height={PLOT_H} fill="currentColor" fillOpacity={0.06} />
              <text x={M.left + (slot * (b.from + b.to)) / 2} y={M.top - 8} textAnchor="middle" fontSize={10.5} fill="currentColor" fillOpacity={0.8}>
                {b.label}
              </text>
            </g>
          ))}
          {[0, 25, 50, 75, 100].map((t) => (
            <g key={t}>
              <line x1={M.left} x2={W - M.right} y1={y(t)} y2={y(t)} stroke="currentColor" strokeOpacity={t === 0 ? 0.35 : 0.1} strokeWidth={1} />
              <text x={M.left - 6} y={y(t) + 3.5} textAnchor="end" fontSize={10} fill="currentColor" fillOpacity={0.6}>
                {t}%
              </text>
            </g>
          ))}

          <path d={area} className="fill-[#d9530b] dark:fill-[#f0651a]" fillOpacity={0.1} />
          <path d={line} fill="none" className="stroke-[#d9530b] dark:stroke-[#f0651a]" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />

          {[0, 6, 12, 18, 23].map((t) => (
            <text key={t} x={x(t)} y={H - M.bottom + 15} textAnchor="middle" fontSize={10} fill="currentColor" fillOpacity={0.6}>
              {h2(t)}
            </text>
          ))}

          {hover !== null && (
            <g>
              <line x1={x(hover)} x2={x(hover)} y1={M.top} y2={y(0)} stroke="currentColor" strokeOpacity={0.35} strokeWidth={1} />
              <circle cx={x(hover)} cy={y(batteryByHour[hover])} r={4.5} className="fill-[#d9530b] stroke-paper-50 dark:fill-[#f0651a] dark:stroke-ink-950" strokeWidth={2} />
            </g>
          )}

          {batteryByHour.map((v, i) => (
            <rect
              key={i}
              x={x(i) - slot / 2}
              y={M.top}
              width={slot}
              height={PLOT_H}
              fill="transparent"
              tabIndex={0}
              aria-label={`${h2(i)}: ${v}%`}
              onMouseEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
              onTouchStart={() => setHover(i)}
            />
          ))}
        </svg>
        {hover !== null && (
          <div
            className="pointer-events-none absolute -translate-x-1/2 rounded-md border border-ink-600/15 bg-paper-50 px-2 py-1 text-xs whitespace-nowrap text-ink-900 shadow-sm dark:border-paper-100/15 dark:bg-ink-800 dark:text-paper-100"
            style={{ left: `${(x(hover) / W) * 100}%`, top: 0 }}
            role="status"
          >
            {h2(hover)}: <strong>{batteryByHour[hover]}%</strong>
          </div>
        )}
      </div>
      <details className="mt-3 text-sm text-ink-900/80 dark:text-paper-100/80">
        <summary className="cursor-pointer text-accent">Ver os números em tabela</summary>
        <table className="mt-2 w-full max-w-xs text-left">
          <thead>
            <tr className="border-b border-ink-600/15 dark:border-paper-100/15">
              <th className="py-1 font-semibold">Hora</th>
              <th className="py-1 text-right font-semibold">Bateria</th>
            </tr>
          </thead>
          <tbody>
            {batteryByHour.map((v, i) => (
              <tr key={i} className="border-b border-ink-600/5 dark:border-paper-100/5">
                <td className="py-1">{h2(i)}</td>
                <td className="py-1 text-right tabular-nums">{v}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  )
}
