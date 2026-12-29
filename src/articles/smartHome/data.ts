// Números do artigo "Minha casa num painel só". Fonte: estatísticas de longo prazo do Home Assistant da casa
// (leitura local do inversor pela RS485) e os valores informados pelo autor (compras e contas de luz).

/** Energia comprada da concessionária por dia (kWh), medida pelo inversor. */
export interface GridDay {
  /** dia do mês de dezembro de 2026 */
  day: number
  kwh: number
}

// Dia 07/12/2026 entraram as regras novas de energia, junto com o ajuste dos programas 12 e 13 do inversor.
export const CHANGE_DAY = 7

export const gridDaily: GridDay[] = [
  { day: 1, kwh: 5.5 },
  { day: 2, kwh: 4.4 },
  { day: 3, kwh: 6.5 },
  { day: 4, kwh: 4.9 },
  { day: 5, kwh: 5.0 },
  { day: 6, kwh: 6.0 },
  { day: 7, kwh: 3.2 },
  { day: 8, kwh: 1.0 },
  { day: 9, kwh: 2.4 },
  { day: 10, kwh: 2.3 },
  { day: 11, kwh: 4.0 },
  { day: 12, kwh: 1.7 },
  { day: 13, kwh: 1.2 },
  { day: 14, kwh: 0.4 },
  { day: 15, kwh: 0.0 },
  { day: 16, kwh: 2.6 },
  { day: 17, kwh: 3.2 },
]

/** Média da semana do Natal (22 a 28/12), citada no texto porque foi pior que a do gráfico. */
export const LATEST_AVG = 2.8

/** Carga média da bateria (%) em cada hora, das 0h às 23h, de 7 a 16/12/2026 (10 dias). */
export const batteryByHour = [39, 32, 26, 21, 18, 16, 19, 27, 37, 52, 67, 82, 91, 96, 97, 96, 95, 92, 86, 79, 73, 67, 59, 48]

export interface Tank {
  /** litros com a caixa cheia */
  capacity: number
  /** altura da água com a caixa cheia, em cm */
  fullCm: number
  /** altura da água agora, em cm */
  nowCm: number
}

/** Exemplo do texto e do rascunho da tela; não são as medidas da caixa da casa. */
export const tankExample: Tank = { capacity: 1000, fullCm: 80, nowCm: 50 }
export const tankLevel = (t: Tank) => Math.min(1, Math.max(0, t.nowCm / t.fullCm))
/** Litros, arredondados para a dezena: a caixa afunila, então a conta é só uma média. */
export const tankLiters = (t: Tank) => Math.round((tankLevel(t) * t.capacity) / 10) * 10

export const TARIFF_BRL_PER_KWH = 1.08

export function average(values: number[]): number {
  return values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0
}

export const beforeDays = gridDaily.filter((d) => d.day < CHANGE_DAY)
export const afterDays = gridDaily.filter((d) => d.day >= CHANGE_DAY)
export const beforeAvg = average(beforeDays.map((d) => d.kwh))
export const afterAvg = average(afterDays.map((d) => d.kwh))

export interface Milestone {
  when: string
  what: string
}

/** Linha do tempo do projeto (fonte: histórico do repositório e anotações do autor). */
export const timeline: Milestone[] = [
  { when: '11/11', what: 'Primeiro commit. Home Assistant no meu PC, com o que a casa já tinha de inteligente.' },
  { when: '12/11', what: 'Primeira versão do portal com cara de portal.' },
  { when: '14/11', what: 'O primeiro rádio LoRa entra no sistema.' },
  { when: '16/11', what: 'Pedido das peças: mini PC, ESP32, módulo RS485, infravermelho e termômetros.' },
  { when: '23/11', what: 'A casa muda para o mini PC. A máquina era outra, e dois dias depois ela volta para o meu PC.' },
  { when: '27/11', what: 'Chega o N150 certo. Mudança à tarde e, à noite, a primeira leitura do inversor pelo cabo.' },
  { when: '04/12', what: 'As três placas de infravermelho vão para os quartos.' },
  { when: '07/12', what: 'Entram as regras novas de energia.' },
  { when: '13/12', what: 'O histórico do ano inteiro sai da nuvem da Growatt e entra no portal.' },
  { when: '16/12', what: 'O robô aspirador passa a limpar por cômodo, com agenda.' },
  { when: '21/12', what: 'Descubro que metade das gravações das câmeras se perdia, e corrijo.' },
  { when: '25/12', what: 'Regras para gastar menos de madrugada. Exagerei.' },
  { when: '29/12', what: 'Volto atrás: a meta dos quartos passa a ser de 24 a 26 °C.' },
]

export interface CostItem {
  item: string
  detail: string
  brl: number
}

export const purchases: CostItem[] = [
  { item: 'Mini PC Intel N150', detail: '16 GB de RAM, SSD de 512 GB', brl: 2500 },
  { item: '4 placas ESP32', detail: 'R$ 40,00 cada: 1 no inversor e 1 por quarto', brl: 160 },
  { item: 'Módulo RS485', detail: 'leitura local do inversor', brl: 26 },
  {
    item: 'Componentes de infravermelho',
    detail: 'kits de resistores (R$ 33,90), transistores (R$ 21,00), LEDs IR (R$ 20,00) e receptores IR (R$ 22,00)',
    brl: 96.9,
  },
  { item: 'Placa perfurada', detail: 'para as placas de infravermelho', brl: 6.5 },
  { item: '3 termômetros Bluetooth Xiaomi', detail: 'R$ 100,00 cada', brl: 300 },
  { item: '2 rádios LoRa Heltec (V2 e V3)', detail: 'cerca de R$ 200,00 cada', brl: 400 },
  { item: 'Antena 915 MHz de 7 dBi', detail: 'para o rádio da casa', brl: 80 },
  { item: 'Lâmpada RGBCW', detail: 'a luz de status da energia', brl: 33.9 },
]

export const reused: { item: string; detail: string }[] = [
  { item: 'Tablet Positivo', detail: 'já tinha (custou cerca de R$ 300,00); virou a tela das câmeras' },
  { item: 'Celular Samsung antigo', detail: 'estava parado; virou o painel de energia' },
  {
    item: 'Starlink',
    detail:
      'kit padrão e plano Residencial, contratados antes do kit solar. Para referência, em dezembro de 2026 o site da Starlink mostra o Residencial 100 Mbps a R$ 207,90 por mês e o Residencial Max a R$ 273,90, valores de oferta que mudam por região',
  },
  { item: 'Echo Dot 5ª geração', detail: 'já estava em casa; hoje custa cerca de R$ 329 na Amazon' },
  { item: 'Caixinhas e cabos', detail: 'reaproveitados' },
]

export const purchasesTotal = purchases.reduce((sum, p) => sum + p.brl, 0)

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
const num1 = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })

export const formatBRL = (v: number) => brl.format(v)
const brl0 = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })
/** Estimativa em reais, arredondada para a dezena (não finge precisão que a conta não tem). */
export const formatBRLApprox = (v: number) => brl0.format(Math.round(v / 10) * 10)
/** Total médio, arredondado para a centena. */
export const formatBRLHundreds = (v: number) => brl0.format(Math.round(v / 100) * 100)
export const formatLiters = (v: number) => `${v.toLocaleString('pt-BR')} litros`
export const formatKwh = (v: number) => num1.format(v)
