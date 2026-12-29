import { ArrowDown } from 'lucide-react'

const devices = [
  'Inversor solar (RS485 numa ESP32)',
  '3 ESP32 de quarto: infravermelho e termômetro',
  '4 câmeras IP',
  'Tomadas e relés (Tuya)',
  'Robô aspirador',
  'Internet Starlink',
  'TVs, PCs e Alexa',
  'Rádio LoRa Meshtastic',
]

const services = [
  { name: 'Home Assistant', role: 'integrações, automações e histórico' },
  { name: 'Portal próprio', role: 'FastAPI + React, a tela da família' },
  { name: 'Frigate', role: 'gravação e detecção de pessoas' },
  { name: 'ESPHome', role: 'firmware das placas' },
  { name: 'Mosquitto', role: 'mensagens MQTT' },
  { name: 'AdGuard Home', role: 'DNS com bloqueio de anúncios' },
  { name: 'Tailscale', role: 'VPN para acesso de fora' },
  { name: 'Ollama', role: 'assistente de IA local' },
]

const users = ['Celulares (app e avisos)', 'PC e notebook', 'Celular antigo: painel de energia', 'Tablet: câmeras', 'De fora de casa, pela VPN']

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-ink-600/15 p-4 dark:border-paper-100/15">
      <p className="mb-3 text-xs font-semibold tracking-wide text-ink-900/60 uppercase dark:text-paper-100/60">{title}</p>
      {children}
    </div>
  )
}

function Link() {
  return (
    <div className="flex items-center justify-center text-accent" aria-hidden="true">
      <ArrowDown size={20} />
    </div>
  )
}

export function ArchitectureDiagram() {
  return (
    <figure className="my-10" aria-label="Arquitetura: aparelhos da casa, servidor e quem usa">
      <div className="flex flex-col gap-3">
        <Column title="Na casa">
          <ul className="gap-x-6 space-y-1.5 text-sm text-ink-900/85 sm:columns-2 dark:text-paper-100/85">
            {devices.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </Column>
        <Link />
        <div className="rounded-xl border-2 border-accent/60 bg-accent-soft p-4">
          <p className="mb-3 text-xs font-semibold tracking-wide text-ink-900/70 uppercase dark:text-paper-100/70">
            Servidor: mini PC N150, Debian e Docker Compose
          </p>
          <ul className="grid gap-2 sm:grid-cols-2 md:grid-cols-4">
            {services.map((s) => (
              <li key={s.name} className="rounded-lg bg-paper-50 px-3 py-2 dark:bg-ink-900">
                <span className="block text-sm font-semibold text-ink-900 dark:text-paper-100">{s.name}</span>
                <span className="block text-xs text-ink-900/65 dark:text-paper-100/65">{s.role}</span>
              </li>
            ))}
          </ul>
        </div>
        <Link />
        <Column title="Quem usa">
          <ul className="gap-x-6 space-y-1.5 text-sm text-ink-900/85 sm:columns-2 dark:text-paper-100/85">
            {users.map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ul>
        </Column>
      </div>
      <figcaption className="mt-3 text-xs text-ink-900/60 dark:text-paper-100/60">
        Tudo roda dentro de casa. A nuvem dos fabricantes ficou só onde ainda não há outro caminho (Tuya, Xiaomi, Alexa e a
        leitura de reserva do inversor).
      </figcaption>
    </figure>
  )
}
