import { useId } from 'react'

/**
 * Versão digital do rascunho à mão da casa. Agrupa por lugar (telhado, dentro de casa, parede externa, área
 * externa) e não pela posição real: a ordem dos itens é só visual e não revela a planta.
 */

const CHIP_W = 150
const CHIP_H = 30

function Chip({ x, y, label, energy = false }: { x: number; y: number; label: string; energy?: boolean }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={CHIP_W}
        height={CHIP_H}
        rx={6}
        className={energy ? 'text-accent' : undefined}
        fill="currentColor"
        fillOpacity={energy ? 0.14 : 0.06}
        stroke="currentColor"
        strokeWidth={1.5}
      />
      <text x={x + CHIP_W / 2} y={y + CHIP_H / 2 + 4} textAnchor="middle" fontSize={12} fill="currentColor">
        {label}
      </text>
    </g>
  )
}

function Heading({ x, y, children }: { x: number; y: number; children: string }) {
  return (
    <text x={x} y={y} fontSize={11} fontWeight={600} letterSpacing={0.6} fill="currentColor" fillOpacity={0.65}>
      {children.toUpperCase()}
    </text>
  )
}

const inside: { label: string; energy?: boolean }[] = [
  { label: 'A/C 12.000 BTU' },
  { label: 'A/C 9.000 BTU' },
  { label: 'A/C 9.000 BTU' },
  { label: 'Baterias 15 kWh', energy: true },
  { label: 'Servidor N150, 16 GB' },
  { label: 'Roteador Starlink' },
  { label: 'PC' },
  { label: '2 notebooks' },
  { label: 'Echo Dot' },
  { label: 'Luz de status' },
  { label: 'Luz do amanhecer' },
]

const wall = ['Stringbox', 'Disjuntores', 'Inversor 5 kW']
const outside = ['4 câmeras', 'Refletor', 'Entrada']

export function HouseSketchDiagram() {
  const uid = useId().replace(/:/g, '')
  const titleId = `title-${uid}`
  const descId = `desc-${uid}`

  return (
    <figure className="my-10">
      <div className="overflow-x-auto rounded-xl border border-ink-600/15 p-3 dark:border-paper-100/15">
        <svg
          viewBox="0 0 760 470"
          role="img"
          aria-labelledby={`${titleId} ${descId}`}
          className="h-auto w-full min-w-[600px] text-ink-900 dark:text-paper-100"
        >
          <title id={titleId}>O que tem na casa, a partir do rascunho</title>
          <desc id={descId}>
            No telhado, painéis de 5 kWp. Dentro de casa: {inside.map((i) => i.label).join(', ')}. Na parede externa:{' '}
            {wall.join(', ')}. Na área externa: {outside.join(', ')}.
          </desc>

          {/* Telhado com os painéis */}
          <polygon points="30,135 300,40 570,135" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" />
          <g className="text-accent">
            <rect x={240} y={78} width={120} height={22} rx={3} fill="currentColor" fillOpacity={0.14} stroke="currentColor" strokeWidth={2} />
            {[1, 2, 3, 4, 5].map((i) => (
              <line key={i} x1={240 + 20 * i} x2={240 + 20 * i} y1={78} y2={100} stroke="currentColor" strokeWidth={1.5} />
            ))}
          </g>
          <text x={300} y={122} textAnchor="middle" fontSize={12} fill="currentColor">
            Painéis 5 kWp
          </text>

          {/* Dentro de casa */}
          <rect x={40} y={135} width={520} height={200} rx={6} fill="none" stroke="currentColor" strokeWidth={2} />
          <Heading x={60} y={158}>
            Dentro de casa
          </Heading>
          {inside.map((item, i) => (
            <Chip key={`${item.label}-${i}`} x={60 + (i % 3) * 165} y={170 + Math.floor(i / 3) * 40} label={item.label} energy={item.energy} />
          ))}

          {/* Parede externa */}
          <Heading x={585} y={158}>
            Parede externa
          </Heading>
          {wall.map((label, i) => (
            <Chip key={label} x={585} y={170 + i * 40} label={label} energy />
          ))}

          {/* Área externa */}
          <rect x={40} y={360} width={695} height={95} rx={6} fill="none" stroke="currentColor" strokeWidth={1.5} strokeDasharray="6 5" />
          <Heading x={60} y={383}>
            Área externa
          </Heading>
          {outside.map((label, i) => (
            <Chip key={label} x={60 + i * 165} y={395} label={label} />
          ))}
        </svg>
      </div>
      <figcaption className="mt-3 text-xs text-ink-900/60 dark:text-paper-100/60">
        O rascunho da casa passado a limpo, agrupado por lugar. A ordem dos itens é só visual e não segue a planta. Em
        laranja, a parte de energia.
      </figcaption>
    </figure>
  )
}
