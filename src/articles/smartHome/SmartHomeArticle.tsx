import type { ReactNode } from 'react'
import { ArrowLeft, Moon, Sun } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { ArchitectureDiagram } from './ArchitectureDiagram'
import { HouseSketchDiagram } from './HouseSketchDiagram'
import { BatteryDayChart } from './BatteryDayChart'
import { GridChart } from './GridChart'
import { WaterTankSketch } from './WaterTankSketch'
import {
  LATEST_AVG,
  TARIFF_BRL_PER_KWH,
  afterAvg,
  beforeAvg,
  formatBRL,
  formatBRLApprox,
  formatBRLHundreds,
  formatKwh,
  purchases,
  purchasesTotal,
  reused,
  formatLiters,
  tankExample,
  tankLiters,
  timeline,
} from './data'

const IMG = `${import.meta.env.BASE_URL}articles/smart-home/img/`

// largura x altura reais de cada foto (evita o pulo do layout enquanto carrega)
const SIZES: Record<string, [number, number]> = {
  componentes: [900, 810],
  'inversor-portas': [800, 1000],
  lampada: [720, 870],
  meshtastic: [1045, 1350],
  'painel-energia': [640, 350],
  parede: [680, 960],
  'portal-celular-comodo': [780, 1688],
  'portal-celular-inicio': [780, 1688],
  'portal-energia': [1568, 1666],
  'portal-inicio': [1568, 1260],
  'portal-rotinas': [1568, 1085],
  'placas-ir': [820, 510],
  'placas-montadas': [1250, 720],
  'rs485-cabo': [1270, 850],
  'rs485-caixa': [610, 690],
  'servidor-rack': [900, 1020],
  servidor: [750, 770],
}

function Photo({ name, alt, caption }: { name: string; alt: string; caption: string }) {
  const [w, h] = SIZES[name]
  return (
    <figure className="my-6">
      <img
        src={`${IMG}${name}.webp`}
        alt={alt}
        width={w}
        height={h}
        loading="lazy"
        decoding="async"
        className="h-auto max-h-[560px] w-auto max-w-full rounded-xl border border-ink-600/10 dark:border-paper-100/10"
      />
      <figcaption className="mt-2 text-xs text-ink-900/60 dark:text-paper-100/60">{caption}</figcaption>
    </figure>
  )
}

/** Tela do portal: ocupa a coluna inteira e abre em tamanho real com um toque (o texto da tela é pequeno). */
function Screen({ name, alt, caption }: { name: string; alt: string; caption: string }) {
  const [w, h] = SIZES[name]
  const src = `${IMG}${name}.webp`
  return (
    <figure className="my-6">
      <a href={src} target="_blank" rel="noopener noreferrer" className="block rounded-xl">
        <img
          src={src}
          alt={alt}
          width={w}
          height={h}
          loading="lazy"
          decoding="async"
          className="h-auto w-full rounded-xl border border-ink-600/10 dark:border-paper-100/10"
        />
      </a>
      <figcaption className="mt-2 text-xs text-ink-900/60 dark:text-paper-100/60">{caption}</figcaption>
    </figure>
  )
}

function PhotoPair({ children }: { children: ReactNode }) {
  return <div className="my-6 grid items-start gap-4 sm:grid-cols-2 [&_figure]:my-0">{children}</div>
}

function H2({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="mt-14 scroll-mt-20 text-2xl font-bold text-ink-900 sm:text-3xl dark:text-paper-100">
      {children}
    </h2>
  )
}

function H3({ children }: { children: ReactNode }) {
  return <h3 className="mt-8 text-lg font-semibold text-ink-900 dark:text-paper-100">{children}</h3>
}

const TOC = [
  ['inicio', 'Por onde começou'],
  ['requisitos', 'O que eu queria'],
  ['arquitetura', 'Como ficou montado'],
  ['compras', 'As compras e o mini PC errado'],
  ['linha-do-tempo', 'Linha do tempo'],
  ['energia', 'Energia solar'],
  ['clima', 'Ar-condicionado por infravermelho'],
  ['cameras', 'Câmeras'],
  ['rede', 'AdGuard e VPN'],
  ['meshtastic', 'Avisos sem internet'],
  ['robo', 'O robô aspirador'],
  ['portal', 'O portal'],
  ['quebrou', 'O que quebrou depois de pronto'],
  ['resultados', 'Resultados'],
  ['custos', 'Quanto custou'],
  ['balanco', 'Prós, contras e o que eu faria diferente'],
  ['caixa-dagua', "O próximo: a caixa d'água"],
] as const

export function SmartHomeArticle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'
  const monthlyFromBills = (350 - 250) * TARIFF_BRL_PER_KWH
  const savedLow = Math.round(((beforeAvg - LATEST_AVG) * 30) / 10) * 10
  const savedHigh = Math.round(((beforeAvg - afterAvg) * 30) / 10) * 10

  return (
    <>
      <header className="sticky top-0 z-10 border-b border-ink-600/10 bg-paper-50/90 backdrop-blur dark:border-paper-100/10 dark:bg-ink-950/90">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-3">
          <a href={import.meta.env.BASE_URL} className="inline-flex items-center gap-2 text-sm text-ink-900/80 hover:text-accent dark:text-paper-100/80">
            <ArrowLeft size={16} /> Alan Lins · portfólio
          </a>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
            title={isDark ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink-600/20 text-ink-900 transition hover:border-accent hover:text-accent dark:border-paper-100/15 dark:text-paper-100"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 pb-24">
        <article className="leading-relaxed text-ink-900/90 dark:text-paper-100/85 [&_p]:mt-4">
          <p className="mt-12 text-sm text-accent">Projeto pessoal · dezembro de 2026</p>
          <h1 className="mt-2 text-3xl leading-tight font-bold text-ink-900 sm:text-4xl dark:text-paper-100">
            Minha casa num painel só: energia solar, câmeras e ar-condicionado no mesmo sistema
          </h1>
          <p className="text-lg text-ink-900/70 dark:text-paper-100/70">
            Eram cinco aplicativos para cuidar da casa. Hoje é um servidor pequeno preso na parede, com Home Assistant e um
            portal próprio. Aqui está o que comprei, o que deu errado, quanto custou e o que mudou na conta de luz.
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-ink-600/15 py-5 sm:grid-cols-4 dark:border-paper-100/15">
            {[
              ['7 semanas', 'do primeiro commit até este texto'],
              [formatBRLHundreds(purchasesTotal), 'em média, em peças, sem contar o sistema solar'],
              [`${formatKwh(beforeAvg)} kWh`, 'por dia comprados da rede no começo de dezembro'],
              [`${formatKwh(LATEST_AVG)} kWh`, 'por dia na semana do Natal'],
            ].map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-xs leading-snug text-ink-900/65 dark:text-paper-100/65">{label}</dt>
                <dd className="text-xl font-bold text-ink-900 tabular-nums dark:text-paper-100">{value}</dd>
              </div>
            ))}
          </dl>

          <nav aria-label="Neste artigo" className="mt-8 rounded-xl border border-ink-600/15 p-4 text-sm dark:border-paper-100/15">
            <p className="mt-0! font-semibold text-ink-900 dark:text-paper-100">Neste artigo</p>
            <ol className="mt-2 grid list-decimal gap-x-6 gap-y-1 pl-5 sm:grid-cols-2">
              {TOC.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} className="hover:text-accent">
                    {label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <H2 id="inicio">Por onde começou</H2>
          <p>
            Em janeiro a casa ganhou energia solar off-grid: um inversor Growatt SPF5000, painéis (hoje são 5 kWp) e uma
            bateria de 5 kWh. A segunda bateria veio em fevereiro e a terceira em novembro. Antes disso já havia Starlink,
            quatro câmeras na área externa, tomadas e relés inteligentes, um robô aspirador e um Echo Dot.
          </p>
          <p>
            Cada coisa tinha o seu aplicativo. A energia eu via no app da Growatt. As câmeras, no app delas, e no PC eu só
            conseguia abrir uma por vez no VLC. O robô ficava no app da Xiaomi, as tomadas no do fabricante e na Alexa, a
            internet no da Starlink. Os ares nem isso: era só no controle remoto.
          </p>
          <p>
            Eu queria ver e controlar tudo num lugar só, meu, sem depender de aplicativo de terceiro. Comecei em 11 de
            novembro de 2026, com o Home Assistant rodando no meu PC, e este texto vai até 29 de dezembro.
          </p>

          <H2 id="requisitos">O que eu queria</H2>
          <p>Antes de comprar qualquer coisa, escrevi o que o sistema precisava fazer. A lista ficou assim:</p>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            <li>rodar dentro de casa, na rede local, e continuar funcionando quando a internet cai;</li>
            <li>
              ser acessível de fora sem abrir porta no roteador. A Starlink usa CGNAT, então redirecionar porta nem é
              opção;
            </li>
            <li>um painel que a família inteira use, com o login de cada pessoa;</li>
            <li>aproveitar melhor o sol e gastar menos da concessionária;</li>
            <li>avisar no celular o que importa (gente no portão à noite, queda de energia, bateria baixa);</li>
            <li>inteligência artificial só local, sem mandar dado da casa para fora;</li>
            <li>nenhuma senha ou token no código, e tudo versionado para reinstalar do zero se o disco morrer.</li>
          </ul>
          <p>
            Também rabisquei no papel o que havia na casa e, em outra folha, os serviços que o servidor ia rodar. A lista dos
            serviços virou o diagrama da próxima seção. O desenho da casa está abaixo, passado a limpo e agrupado por lugar.
          </p>
          <HouseSketchDiagram />

          <H2 id="arquitetura">Como ficou montado</H2>
          <p>
            O Home Assistant ficou como motor: ele já tem integração com quase tudo o que eu tinha, guarda histórico e roda
            automações. Por cima dele escrevi um portal próprio, com backend em Python (FastAPI) e frontend em React, que
            é a tela que a família usa. O portal faz o que o Home Assistant não faz do jeito que eu queria: painel de
            energia para a parede, inventário dos aparelhos da rede, rotinas por cômodo, saúde do servidor e uma página
            de câmeras que abre todas ao mesmo tempo.
          </p>
          <Screen
            name="portal-inicio"
            alt="Tela Início do portal com atalhos, planta da casa em 3D com a temperatura de cada cômodo, energia agora e ações rápidas"
            caption="A tela Início do portal. As telas deste artigo são as de verdade, mas os cômodos, os nomes e os números são de exemplo. Toque para ampliar."
          />
          <p>
            Em vez do sistema operacional próprio do Home Assistant, usei Debian com Docker Compose. Assim o servidor
            inteiro vira um arquivo versionado: Home Assistant, Frigate, ESPHome, Mosquitto, AdGuard, Tailscale e o portal
            sobem juntos, e o Frigate acessa a GPU integrada do processador direto.
          </p>
          <ArchitectureDiagram />
          <p>
            O login no portal é a própria conta do Home Assistant. Cada ação que alguém faz pelo portal vai com o token
            daquela pessoa, nunca com uma chave mestra do servidor, e o portal só aceita uma lista fechada de comandos.
            Assim um defeito numa tela não consegue mexer no que não devia.
          </p>

          <H2 id="compras">As compras e o mini PC que não era o que dizia ser</H2>
          <p>
            Antes do pedido fiz uma lista por prioridade, com o motivo de cada item. Saiu quase tudo numa compra só, em 16 de
            novembro:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            <li>
              um mini PC com Intel N150, porque gasta pouco (ele fica ligado 24 horas) e tem uma GPU integrada que dá conta
              da detecção das câmeras;
            </li>
            <li>quatro placas ESP32: uma para conversar com o inversor e uma para cada quarto;</li>
            <li>um módulo RS485, de R$ 26,00, para ligar a ESP32 no inversor;</li>
            <li>
              LEDs infravermelhos, transistores, resistores e receptores, para fazer eu mesmo o controle remoto dos ares;
            </li>
            <li>três termômetros Bluetooth da Xiaomi, um por quarto.</li>
          </ul>
          <p>
            Os dois rádios LoRa, a antena e a lâmpada colorida foram comprados à parte. E teve coisa que ficou fora: um
            adaptador pronto para ar Midea, que não serve porque os meus não têm porta USB, um hub Zigbee e um HD só para as
            gravações, que ainda não fez falta.
          </p>
          <p>
            O mini PC foi o problema. Paguei por um N150 com 16 GB e chegou um Core i3-6100U, um processador de 2015, com
            8 GB. A BIOS dizia que eram 32. Quando entendi o que tinha comprado, o sistema já estava instalado e a casa
            rodando nele. Durou uma noite: a decodificação de vídeo derrubava o processo das câmeras a cada minuto. Na hora
            de apagar tudo para devolver, o SSD, que se dizia de 2 TB, sumiu no meio da formatação.
          </p>
          <p>
            Foi a parte que mais me irritou. Devolvi, recebi o reembolso e comprei outro. Nesse intervalo a casa voltou a
            rodar no meu PC, com os mesmos arquivos. Quando o N150 chegou, conferi processador, memória e disco antes de
            instalar qualquer coisa. Dessa vez veio certo.
          </p>
          <PhotoPair>
            <Photo name="servidor" alt="Mini PC preto, pequeno, com dois USB na frente" caption="O mini PC N150 que roda tudo." />
            <Photo
              name="servidor-rack"
              alt="Mini PC apoiado sobre o equipamento de rede, preso na parede"
              caption="No lugar, junto do equipamento de rede."
            />
          </PhotoPair>
          <p>
            O preço de cada item está em{' '}
            <a href="#custos" className="text-accent hover:underline">
              Quanto custou
            </a>
            .
          </p>

          <H2 id="linha-do-tempo">Linha do tempo</H2>
          <ol className="mt-6 space-y-3 border-l border-ink-600/20 pl-5 dark:border-paper-100/20">
            {timeline.map((m) => (
              <li key={m.when} className="grid gap-x-4 sm:grid-cols-[3.5rem_1fr]">
                <strong className="text-accent tabular-nums">{m.when}</strong>
                <span>{m.what}</span>
              </li>
            ))}
          </ol>

          <H2 id="energia">Energia solar: ler o inversor de perto e decidir quando gastar</H2>
          <H3>Off-grid: sobra de dia, falta de noite</H3>
          <p>
            Meu inversor é off-grid. Ele alimenta a casa com os painéis e as baterias e usa a concessionária como reserva. Não
            devolve energia para a rede, então não existe crédito na conta de luz. O que a casa não usa nem guarda na hora se
            perde.
          </p>
          <p>
            Nos dez dias do gráfico abaixo, a bateria já estava perto de cheia às 13h em nove. Dali até o fim da tarde os
            painéis só geram o que a casa está gastando, mesmo com sol para gerar mais. Pelas minhas contas, sobram de 4 a 7
            kWh num dia bom.
          </p>
          <p>
            À noite é o contrário. Entre 18h e 8h a casa gasta uns 12 kWh, metade do consumo do dia. No papel são 15 kWh de
            bateria, mas uma parte fica sempre de reserva, e lá pelas 3h da manhã ela já está no fim. Daí até o sol voltar,
            quem segura é a concessionária.
          </p>
          <BatteryDayChart />
          <p>
            Num dia bom, o sol que se perde à tarde é mais do que a energia que eu compro de madrugada. Quase tudo o que fiz com
            energia foi tentar aproximar as duas pontas.
          </p>

          <H3>Tirar os dados do inversor sem depender da nuvem</H3>
          <p>
            A integração com a nuvem da Growatt funciona, mas atualiza a cada 5 minutos e para quando a internet cai. O
            inversor tem uma porta RS485 livre, então montei uma ESP32 com um módulo RS485 numa caixinha reaproveitada,
            ligada à porta por um cabo de rede. Com ESPHome e Modbus ela lê bateria, painéis, consumo e rede a cada
            10 segundos e entrega tudo ao Home Assistant pela rede local. A nuvem ficou como reserva.
          </p>
          <PhotoPair>
            <Photo name="inversor-portas" alt="Painel do inversor com as portas RS485, BMS e o contato NC C NO" caption="A porta RS485 do inversor." />
            <Photo
              name="rs485-caixa"
              alt="ESP32 e módulo RS485 vermelho dentro de uma caixinha transparente"
              caption="ESP32 e módulo RS485 na caixinha."
            />
          </PhotoPair>
          <Photo
            name="rs485-cabo"
            alt="Caixinha fechada com o cabo de rede amarelo e o cabo USB de energia"
            caption="Fechada: o cabo amarelo vai na porta RS485 e o USB alimenta a placa."
          />
          <p>
            No portal, essas leituras viram a tela de Energia: para onde a energia está indo agora, quanto veio do sol, da
            bateria e da rede, e o dia inteiro num gráfico.
          </p>
          <Screen
            name="portal-energia"
            alt="Tela de Energia do portal com o fluxo entre painéis, rede, inversor, casa e bateria, os totais do dia e o gráfico de potência"
            caption="A tela de Energia, com um dia de exemplo. Perto do meio-dia a bateria enche e a geração cai de 4 kW para o que a casa está gastando. O resto do sol se perde."
          />

          <H3>O detalhe dos 95%</H3>
          <p>
            Com leitura a cada 10 segundos apareceu uma coisa que eu nunca tinha visto no aplicativo: depois de encher, o
            inversor só volta a carregar a bateria quando ela cai abaixo de 95%. Se a casa gasta um pouco mais às 16h, a
            bateria desce de 100% para uns 95% e fica por ali, mesmo com sol. A noite começa com menos do que podia.
          </p>
          <p>As regras de energia saíram quase todas daí.</p>

          <H3>Gastar a sobra do sol</H3>
          <p>
            Com a bateria cheia e sol forte, a casa pode ligar os ares dos quartos e usar a energia que se perderia. Se a
            bateria começa a descarregar, os ares desligam e só voltam depois de uma pausa, para não ficar ligando e
            desligando a cada nuvem. Duas horas antes do pôr do sol ela para de ligar.
          </p>

          <H3>Fazer a bateria durar a noite</H3>
          <p>
            A cada 15 minutos o portal calcula quanta energia vai faltar até o sol voltar. Ele olha a previsão de nuvens, o
            histórico da casa e o consumo das últimas duas horas. Se a conta não fecha, primeiro entra o modo econômico dos
            ares que têm um, e depois a temperatura sobe de grau em grau, até 26 °C. Esse limite eu aprendi errando, e conto
            mais abaixo.
          </p>

          <p>
            Também mudei no próprio inversor os pontos em que ele passa a usar a rede e volta para a bateria (programas 12 e
            13 do SPF5000). Isso é sempre na mão. Nenhuma automação e nenhum teste mexe na configuração do inversor.
          </p>

          <H3>Uma lâmpada que mostra a energia</H3>
          <p>
            Para ninguém precisar abrir o portal, uma lâmpada muda de cor: bateria cheia, sol sobrando, consumo alto,
            sobrecarga. Na hora de dormir fica apagada, a não ser que seja sério. Outra lâmpada clareia o quarto aos poucos de
            manhã, imitando o sol nascendo.
          </p>

          <H3>O que ficou de fora</H3>
          <p>
            Nem toda ideia sobreviveu à medição. Pensei em gelar os quartos à tarde, com sol de graça, para gastar menos à
            noite. Os termômetros mostraram que o frio vai embora em cerca de uma hora, então desisti.
          </p>

          <H3>Dá para crescer</H3>
          <p>
            As baterias foram entrando uma de cada vez, e dá para continuar assim. Depois das regras novas, o pior dia de
            dezembro comprou 4,4 kWh da rede. Uma quarta bateria de 5 kWh cobriria quase todas as noites, desde que o dia
            tivesse sol para encher.
          </p>
          <p>
            Mais painel ajudaria pouco nos dias bons, em que já sobra, e mais nos nublados. E o inversor tem porta para
            trabalhar em paralelo com outro, se um dia os 5 kW ficarem apertados. Por enquanto é só possibilidade.
          </p>
          <p>
            O portal cresce do mesmo jeito. Aparelho novo é mais uma integração no Home Assistant ou mais uma placa de uns
            R$ 40, e aparece na mesma tela.
          </p>
          <PhotoPair>
            <Photo
              name="painel-energia"
              alt="Celular na parede mostrando bateria em 96%, geração solar, consumo e energia do dia"
              caption="Um celular antigo que estava parado virou o painel de energia da parede."
            />
            <Photo name="lampada" alt="Lâmpada acesa em branco presa na parede" caption="A luz de status. Em branco: sol sobrando." />
          </PhotoPair>
          <Photo
            name="parede"
            alt="Tablet na parede com a tela borrada e, abaixo, o celular com o painel de energia"
            caption="Na parede: o tablet com as câmeras (imagem borrada de propósito) e o painel de energia."
          />

          <H2 id="clima">Ar-condicionado por infravermelho</H2>
          <p>
            São três ares: dois Springer Midea e um Electrolux, nenhum com Wi-Fi. Em cada quarto ficou uma ESP32 com LEDs
            infravermelhos, um transistor para dar corrente aos LEDs, um receptor infravermelho e um termômetro Bluetooth
            da Xiaomi, que a própria placa lê. Montei as placas numa placa perfurada, uma por quarto.
          </p>
          <PhotoPair>
            <Photo
              name="componentes"
              alt="Placa perfurada, ESP32, resistor, receptor infravermelho, capacitor e dois LEDs infravermelhos"
              caption="O material de cada quarto, antes de soldar."
            />
            <Photo name="placas-ir" alt="Três placas perfuradas prontas, cada uma com dois LEDs infravermelhos" caption="As três placas prontas." />
          </PhotoPair>
          <Photo
            name="placas-montadas"
            alt="ESP32 e placa de infravermelho dentro de caixinhas transparentes"
            caption="Montadas nas caixinhas, com a ESP32."
          />
          <p>Foi aqui que mais apanhei.</p>

          <H3>O Electrolux sem suporte</H3>
          <p>
            Nenhuma biblioteca pronta acertou o protocolo do controle dele. Capturei os sinais do controle original, mapeei os
            56 bits do quadro e escrevi um componente próprio para o ESPHome, com testes que rodam no PC sem precisar do ar.
          </p>

          <H3>As teclas especiais do Springer</H3>
          <p>
            Eco noite e Turbo mandam quadros parecidos com os do protocolo Coolix, mas com o último byte fora do padrão, e o
            decodificador simplesmente descartava. Gravei o sinal bruto, decodifiquei os tempos fora da placa e criei botões
            para as duas funções no portal.
          </p>

          <H3>O ar não responde</H3>
          <p>
            Infravermelho é mão única. O sistema só sabe o que ele mesmo mandou ou o que o receptor ouviu do controle. Se
            alguém liga o ar com o controle longe do receptor, o portal mostra desligado.
          </p>
          <p>
            A saída foi olhar o termômetro: se o quarto esfria mais de 1 grau em 30 minutos com o ar marcado como desligado,
            chega um aviso. E o desligamento da agenda manda o comando duas vezes, com um minuto de intervalo.
          </p>

          <H2 id="cameras">Câmeras</H2>
          <p>
            As quatro câmeras ficam na área externa e foram para o Frigate, que grava e detecta pessoas, veículos e animais usando a GPU integrada
            do N150. A detecção leva uns 10 milissegundos por imagem. Pessoa em qualquer câmera à noite acende o refletor e
            manda a foto para os celulares. No portal, a página de câmeras abre as quatro ao mesmo tempo, e é nela que o
            tablet da parede fica. Imagem de câmera não entra neste artigo por motivo óbvio.
          </p>

          <H2 id="rede">Rede: anúncio bloqueado no DNS e VPN para sair de casa</H2>
          <H3>AdGuard Home</H3>
          <p>
            O AdGuard Home roda no servidor como DNS da casa. Toda vez que um aparelho pergunta o endereço de um site,
            a consulta passa por ele. Se o domínio está nas listas de anúncio e rastreamento, a resposta volta vazia e o
            anúncio nem carrega. As consultas que passam seguem criptografadas (DNS sobre HTTPS) para o provedor de DNS.
            As TVs ficaram com IP fixo e o servidor como DNS. Num dia de uso de um celular, 26% das consultas foram
            bloqueadas.
          </p>
          <p>
            Nem todo aplicativo aceita isso bem. Uma TV repetia sem parar um endereço de telemetria do Netflix, e liberei esse
            domínio para não atrapalhar. E um app de celular percebe o bloqueio e abre com uma janela que não dá para fechar.
            Do servidor não há o que fazer com a janela, porque quem trava é o próprio app. O caminho é liberar o endereço que
            ele testa, só para aquele celular. Essa exceção ainda vou criar.
          </p>
          <H3>Tailscale</H3>
          <p>
            Como a Starlink não deixa abrir porta, o acesso de fora é pelo Tailscale, uma VPN que monta uma rede privada
            entre os aparelhos sem expor nada na internet. O servidor anuncia a rede de casa e também funciona como saída:
            de fora, o celular acessa o portal e as câmeras como se estivesse em casa, e pode mandar todo o tráfego pela
            internet de casa. O DNS da VPN aponta para o AdGuard, e os celulares da família ficam com a VPN sempre ligada.
            Assim o bloqueio de anúncios vale também no 4G.
          </p>
          <p>
            Com o acesso remoto tive um susto só. Ao ativar a saída pela VPN, o contêiner precisava do encaminhamento
            IPv6 ligado no sistema, não conseguiu e ficou reiniciando. Fiquei uns dois minutos sem acesso de fora até
            voltar a configuração anterior. Hoje a mudança passa por um script que confere tudo antes e desfaz sozinho se
            algo falhar.
          </p>

          <H2 id="meshtastic">Avisos sem internet com Meshtastic</H2>
          <p>
            Para o dia em que a internet cair, usei Meshtastic: rádios LoRa na faixa de 915 MHz que formam uma rede própria,
            sem operadora. Um rádio fica em casa, ligado ao Home Assistant pelo Wi-Fi e com uma antena de 7 dBi. O outro é
            portátil e conversa com o celular por Bluetooth. Quando a Starlink cai, os avisos importantes saem também pelo
            rádio. Do portátil dá para mandar comandos simples, como pedir o status da energia ou ligar o refletor, e a
            casa só obedece aos rádios cadastrados.
          </p>
          <Photo name="meshtastic" alt="Rádio Meshtastic numa caixa verde impressa em 3D com tela pequena acesa" caption="Um dos rádios Meshtastic." />
          <p>
            Deu trabalho também. No Windows, o driver antigo do chip USB do rádio causava tela azul até eu trocar pela versão
            atual. Depois o rádio da casa passou a reiniciar sozinho, num dos dias 30 vezes. Desliguei funções que ele não
            usava, troquei o cabo, mudei o lugar da antena. O que mais ajudou foi colocar o rádio no Wi-Fi do repetidor, que
            chega mais forte onde ele está: caiu para 4 reinícios num dia. Ainda não considero resolvido.
          </p>

          <H2 id="robo">O robô aspirador</H2>
          <p>
            O robô já limpava a casa pelo app da Xiaomi. No portal ele ganhou uma página com o mapa que ele mesmo desenhou:
            a pessoa escolhe os cômodos, a força, a água e quantas passadas, ou deixa agendado por dia da semana.
          </p>
          <p>
            Na estreia ele não obedecia à limpeza por cômodo. Era um defeito da integração, que os autores já conheciam.
            Corrigi na minha cópia para poder usar, e alguns dias depois saiu a versão oficial com o conserto.
          </p>

          <H2 id="portal">O portal</H2>
          <p>
            O portal tem as páginas Início, Cômodos, Energia, Rotinas, Câmeras e Sistema. Cada pessoa entra com a própria
            conta.
          </p>
          <PhotoPair>
            <Screen
              name="portal-celular-inicio"
              alt="Tela Início no celular com os atalhos do ar, da luz da sala e da tomada da máquina de lavar"
              caption="No celular, cada pessoa escolhe os próprios atalhos."
            />
            <Screen
              name="portal-celular-comodo"
              alt="Tela de um quarto no celular com temperatura, umidade, ar-condicionado, luz e ventilador"
              caption="Um quarto: os aparelhos, a temperatura e, mais abaixo, a agenda do ar."
            />
          </PhotoPair>
          <Screen
            name="portal-rotinas"
            alt="Tela de Rotinas do portal com uma linha do tempo de 24 horas para o refletor, os ares e a hora de dormir"
            caption="As rotinas do dia numa linha do tempo. Tocar numa linha abre os horários para mudar."
          />
          <p>O que mais tem dentro dele, além do que já contei:</p>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            <li>
              uma lista de tudo o que está ligado na rede, com o fabricante de cada aparelho e um aviso no celular quando
              aparece um desconhecido;
            </li>
            <li>
              automações criadas pela própria tela, sem escrever código: horário, nascer e pôr do sol, chegada e saída,
              bateria, sol sobrando, pessoa na câmera;
            </li>
            <li>um modo viagem, em que a pessoa escolhe quais rotinas continuam valendo;</li>
            <li>o histórico de energia do ano inteiro, com gráficos por dia, mês e ano;</li>
            <li>uma página de saúde do servidor: disco, temperatura, câmeras, integrações e o último backup;</li>
            <li>
              um assistente de IA que roda no próprio servidor. Ele lê os dados da casa e sugere mudanças, e quem aplica é a
              pessoa.
            </li>
          </ul>
          <p>
            A primeira versão das telas ficou comprida demais no celular. Depois de um mês usando, dividi Energia e Rotinas em
            abas e resumi o resto.
          </p>
          <p>
            Como todo mundo em casa usa, não dá para testar no susto. Mais de 60 cenários rodam num Home Assistant descartável,
            com um inversor de mentira, e conferem as automações antes de elas irem para o servidor. O portal tem outros
            quase 600 testes. O backup da configuração vai todo dia para o meu PC.
          </p>
          <p>
            Programei com ajuda de um assistente de IA, que escreveu e revisou código comigo. Dentro de casa a IA é só local.
          </p>

          <H2 id="quebrou">O que quebrou depois de pronto</H2>
          <p>Uma parte dos defeitos só apareceu com a casa rodando. Separei quatro.</p>
          <H3>Economizei demais</H3>
          <p>
            Para gastar menos de madrugada, criei uma regra que subia todos os ares para 27 °C às duas da manhã. O orçamento da
            noite também ligava o modo de dormir do Electrolux. Só que esse modo sobe a temperatura sozinho com o passar das
            horas, e ele ficava ligado de uma noite para a outra.
          </p>
          <p>
            O consumo baixou, mas os quartos ficaram a 27, 28 graus e a noite ficou desconfortável. Refiz a regra: agora a casa
            olha a temperatura do quarto, aumenta a ventilação primeiro e só depois baixa o ar, para ficar entre 24 e 26 °C.
            Se alguém muda o ar na mão, ela não mexe mais nele até desligar. Isso entrou no dia em que terminei este texto.
            Pela minha estimativa vai custar de 0,5 a 1,5 kWh a mais por noite, e ainda preciso medir.
          </p>
          <H3>Metade das gravações sumindo</H3>
          <p>
            As câmeras apareciam ao vivo e a detecção funcionava, então ninguém percebeu que faltavam pedaços nas gravações.
            A primeira suspeita foi o roteador. Era o relógio que as câmeras mandam junto com o vídeo: a cada 35 minutos e 47
            segundos ele volta para trás, e o gravador se perdia. Uma linha de configuração resolveu, e as gravações passaram
            de cerca de 50% para mais de 99% do tempo. Agora a página de saúde mostra essa porcentagem.
          </p>
          <H3>O aviso que nunca saiu</H3>
          <p>
            Eu tinha criado um aviso para quando o rádio LoRa ficasse mudo. A automação tentava reconectar o rádio e depois
            avisava. Um dia a reconexão travou, e o aviso ficou esperando atrás dela por horas. Hoje ela avisa primeiro.
          </p>
          <H3>A previsão que mudava de ideia</H3>
          <p>
            A previsão da noite chegou a pular de 0,6 para 6,1 kWh em 45 minutos, só porque os ares tinham acabado de ligar.
            Refiz a conta em cima de noites que já tinham passado, comparando com o que aconteceu de fato, até o erro cair.
            Ela ainda erra, só que menos.
          </p>

          <H2 id="resultados">Resultados</H2>
          <p>
            A conta de luz vinha em torno de 350 kWh por mês e a média ficou em 250. Com a tarifa de{' '}
            {formatBRL(TARIFF_BRL_PER_KWH)} por kWh, são uns {formatBRLApprox(monthlyFromBills)} a menos. Só que o sistema
            solar foi crescendo durante o ano, e a terceira bateria chegou poucos dias antes de eu começar o projeto. Então
            essa queda não dá para creditar só às automações.
          </p>
          <p>
            Para separar melhor, olhei a energia comprada da concessionária dia a dia, medida no inversor. A casa consome
            perto de 25 kWh por dia. De 1º a 6 de dezembro, {formatKwh(beforeAvg)} kWh por dia vieram da rede. De 7 a 17, já
            com as regras novas e o ajuste do inversor, a média caiu para {formatKwh(afterAvg)}. Teve dia de zero.
          </p>
          <GridChart />
          <p>
            Na semana do Natal a média voltou para {formatKwh(LATEST_AVG)} kWh. O que mais pesou foi o segundo ar ligado à
            noite: em duas noites com um só, a casa comprou menos de meio kWh em cada. Com dois, perto de 3.
          </p>
          <p>
            Se ficar entre uma coisa e outra, são de {savedLow} a {savedHigh} kWh a menos por mês, algo entre{' '}
            {formatBRLApprox(savedLow * TARIFF_BRL_PER_KWH)} e {formatBRLApprox(savedHigh * TARIFF_BRL_PER_KWH)}. É pouco
            tempo de medição, e as regras entraram junto com o ajuste do inversor, então não sei quanto é de cada um.
          </p>
          <p>
            O que ainda vem da rede vem de madrugada, entre meia-noite e 8h, quando a bateria acaba. E descobri que a casa
            parada, com quase tudo desligado, gasta entre 400 e 500 W o tempo todo. Nas contas que fiz, cada 100 W a menos aí
            tiram pouco mais de 1 kWh da rede por noite.
          </p>
          <p>
            Fora a conta, a família gostou das câmeras, do painel de energia e do bloqueio de anúncios com a VPN.
          </p>

          <H2 id="custos">Quanto custou</H2>
          <p>
            Foram em média {formatBRLHundreds(purchasesTotal)}. Os valores da tabela também são médios, alguns arredondados:
            preço de peça muda com a loja, a época e o frete. O sistema solar (inversor, painéis e baterias) já existia e não
            entra na conta.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-ink-600/20 dark:border-paper-100/20">
                  <th className="py-2 pr-4 font-semibold">Item</th>
                  <th className="py-2 pr-4 font-semibold">Detalhe</th>
                  <th className="py-2 text-right font-semibold">Valor médio</th>
                </tr>
              </thead>
              <tbody>
                {purchases.map((p) => (
                  <tr key={p.item} className="border-b border-ink-600/10 align-top dark:border-paper-100/10">
                    <td className="py-2 pr-4">{p.item}</td>
                    <td className="py-2 pr-4 text-ink-900/65 dark:text-paper-100/65">{p.detail}</td>
                    <td className="py-2 text-right whitespace-nowrap tabular-nums">{formatBRL(p.brl)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td className="py-2 pr-4 font-semibold" colSpan={2}>
                    Total, em média
                  </td>
                  <td className="py-2 text-right font-semibold whitespace-nowrap tabular-nums">{formatBRLHundreds(purchasesTotal)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
          <p>
            Algumas coisas já estavam em casa antes do projeto e não entram no total. Para quem for montar do zero, deixei
            o preço de referência:
          </p>
          <ul className="mt-4 list-disc space-y-1 pl-5">
            {reused.map((r) => (
              <li key={r.item}>
                <strong>{r.item}:</strong> {r.detail}.
              </li>
            ))}
          </ul>
          <p>
            Quase 70% do valor é o mini PC. Em média, cada quarto (ESP32, termômetro e a parte dos componentes) ficou em
            R$ 175,00.
          </p>

          <H2 id="balanco">Prós, contras e o que eu faria diferente</H2>
          <H3>O que valeu</H3>
          <p>
            Abro um lugar só e está tudo lá, inclusive sem internet. Os dados juntos mostram o que eu não veria separado, como
            a história dos 95%. E o bloqueio de anúncios vale para a casa toda, sem instalar nada em cada TV.
          </p>
          <H3>O que pesa</H3>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            <li>a manutenção é minha: em um mês de servidor foram mais de 30 atualizações;</li>
            <li>
              o servidor virou peça central. Se ele cai, as automações param e os celulares com a VPN ficam sem DNS até
              desligar o Tailscale;
            </li>
            <li>o ar por infravermelho não responde, então às vezes o portal acha uma coisa e o ar está fazendo outra;</li>
            <li>parte das integrações ainda depende da nuvem dos fabricantes.</li>
          </ul>
          <H3>O que eu faria diferente</H3>
          <p>
            Escolheria melhor o anúncio do servidor, para vir certo de primeira. Teria me poupado uma instalação, uma
            mudança e uma devolução.
          </p>

          <H2 id="caixa-dagua">O próximo: a caixa d'água</H2>
          <p>
            A próxima automação junta as duas pontas do problema da energia: encher a caixa d'água à tarde, com o sol que
            sobra. Ainda não está pronta. O que vem abaixo é o plano.
          </p>
          <p>
            Hoje a caixa já tem boia, um sensor de nível e um sensor mecânico, mas nenhum deles fala com o portal.
          </p>

          <H3>Medir o nível</H3>
          <p>
            Um sensor ultrassônico vai na tampa da caixa. Ele manda um som para baixo e mede quanto tempo o eco leva para
            voltar da água. Isso dá a distância até a superfície, e quanto maior a distância, menos água.
          </p>
          <p>
            Vai ser um sensor pronto, com Wi-Fi, em vez de uma placa montada por mim como nos ares. Esse tipo costuma depender
            da nuvem do fabricante, então sem internet a leitura pode parar. A automação precisa contar com isso.
          </p>

          <H3>Transformar em litros</H3>
          <p>
            Com a medida da caixa cheia e da vazia, a distância vira porcentagem, e a porcentagem vira litros. Num exemplo: em
            uma caixa de {formatLiters(tankExample.capacity)} com {tankExample.fullCm} cm de água quando cheia, se restam{' '}
            {tankExample.nowCm} cm, são uns {formatLiters(tankLiters(tankExample))}.
          </p>
          <p>
            É uma conta média. A caixa costuma ser mais estreita embaixo, e a água balança enquanto entra. Por isso o portal
            vai usar a média de várias leituras, e a tela vai dizer que o valor é aproximado. Com o histórico dá para saber também quanto a
            casa gasta por dia e para quantos dias a água dá.
          </p>
          <WaterTankSketch />

          <H3>Ligar a bomba com o sol que sobra</H3>
          <p>
            A bomba é de 1 cv, em 220 V. A regra é parecida com a dos ares: bateria cheia, sol sobrando e caixa abaixo do
            nível combinado, a bomba liga e para quando a caixa enche. Sem sol sobrando, ela espera. Só não espera se a água
            cair abaixo do mínimo, porque aí enche a qualquer hora e avisa no celular.
          </p>
          <p>
            Motor que liga sozinho pede mais cuidado do que uma lâmpada. As proteções do plano:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            <li>desliga se o nível não subir em alguns minutos, para não rodar a seco;</li>
            <li>desliga se o sensor parar de responder ou se passar do tempo máximo;</li>
            <li>não liga junto com os chuveiros, para não passar dos 5 kW do inversor;</li>
            <li>a boia e os sensores de hoje continuam lá, para a caixa não depender só do Wi-Fi;</li>
            <li>a ligação elétrica do motor fica com um eletricista.</li>
          </ul>
          <p>
            Depois da água vem um HD só para as gravações das câmeras, que ainda vou comprar. O código já está num repositório separado dos dados da
            casa, por enquanto privado.
          </p>

          <footer className="mt-16 border-t border-ink-600/10 pt-6 text-sm text-ink-900/60 dark:border-paper-100/10 dark:text-paper-100/60">
            <p className="mt-0!">
              Alan D'Almeida Lins ·{' '}
              <a href={import.meta.env.BASE_URL} className="text-accent hover:underline">
                voltar ao portfólio
              </a>
            </p>
          </footer>
        </article>
      </main>
    </>
  )
}
