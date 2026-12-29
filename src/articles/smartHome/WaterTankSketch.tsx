import { formatLiters, tankExample, tankLevel, tankLiters } from './data'

/** Rascunho da tela da caixa d'água. Ainda não existe: os números são o exemplo do texto. */
export function WaterTankSketch() {
  const level = tankLevel(tankExample)
  const pct = Math.round(level * 100)
  const liters = tankLiters(tankExample)
  const top = 24
  const height = 150
  const waterY = top + height * (1 - level)
  // caixa mais estreita embaixo: x da parede em cada altura
  const left = (yy: number) => 20 + (16 * (yy - top)) / height
  const right = (yy: number) => 180 - (16 * (yy - top)) / height
  const bottom = top + height

  const rows = [
    ['Nível', `${pct}%`],
    ['Água na caixa', `cerca de ${formatLiters(liters)}`],
    ['Bomba', 'desligada, esperando sobrar sol'],
  ]

  return (
    <figure className="my-8">
      <div className="flex flex-col items-center gap-6 rounded-xl border border-ink-600/15 p-5 sm:flex-row sm:items-center dark:border-paper-100/15">
        <svg
          viewBox="0 0 200 190"
          role="img"
          aria-label={`Desenho de uma caixa d'água com ${pct}% de água e o sensor na tampa`}
          className="h-auto w-44 shrink-0 text-ink-900 dark:text-paper-100"
        >
          <polygon
            points={`${left(waterY)},${waterY} ${right(waterY)},${waterY} ${right(bottom)},${bottom} ${left(bottom)},${bottom}`}
            className="fill-[#2f7fc1] dark:fill-[#4c97d6]"
            fillOpacity={0.55}
          />
          <polygon points={`20,${top} 180,${top} 164,${bottom} 36,${bottom}`} fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" />
          <line x1={12} x2={188} y1={top} y2={top} stroke="currentColor" strokeWidth={4} strokeLinecap="round" />
          <rect x={88} y={12} width={24} height={16} rx={3} className="fill-accent" />
          <line x1={100} x2={100} y1={32} y2={waterY - 4} stroke="currentColor" strokeOpacity={0.6} strokeWidth={1.5} strokeDasharray="3 4" />
          <text x={100} y={(waterY + bottom) / 2 + 7} textAnchor="middle" fontSize={22} fontWeight={700} fill="currentColor">
            {pct}%
          </text>
        </svg>
        <dl className="w-full space-y-3 text-sm">
          {rows.map(([label, value]) => (
            <div key={label} className="border-b border-ink-600/10 pb-2 last:border-0 dark:border-paper-100/10">
              <dt className="text-xs text-ink-900/60 dark:text-paper-100/60">{label}</dt>
              <dd className="font-semibold text-ink-900 dark:text-paper-100">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <figcaption className="mt-2 text-xs text-ink-900/60 dark:text-paper-100/60">
        Rascunho da tela, com números de exemplo. O quadrado laranja é o sensor na tampa, e o pontilhado é a distância que
        ele mede.
      </figcaption>
    </figure>
  )
}
