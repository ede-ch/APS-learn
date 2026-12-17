import type { ReactNode } from 'react'
import './base.css'

/**
 * Peças comuns aos catorze exemplos.
 *
 * Os desenhos usam o mesmo sistema de coordenadas do protótipo no Figma,
 * 1328 de largura, então as posições das figuras do livro passam direto
 * para cá. O viewBox cuida de encaixar isso na largura real da tela.
 */

export const LARGURA = 1328

export type Ponta = 'cheia' | 'aberta' | 'heranca' | 'extensao'

type QuadroProps = {
  altura: number
  titulo: string
  children: ReactNode
}

export function Quadro({ altura, titulo, children }: QuadroProps) {
  return (
    <svg
      className="diagrama"
      viewBox={`0 0 ${LARGURA} ${altura}`}
      role="img"
      aria-label={titulo}
    >
      <Pontas />
      {children}
    </svg>
  )
}

/**
 * As pontas de seta ficam em marcadores: assim elas acompanham a direção
 * da linha sozinhas, sem precisar calcular ângulo em cada uso.
 */
function Pontas() {
  return (
    <defs>
      {/* chamada síncrona: triângulo cheio */}
      <marker
        id="cheia"
        viewBox="0 0 10 10"
        refX="9"
        refY="5"
        markerWidth="7"
        markerHeight="7"
        orient="auto-start-reverse"
      >
        <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--tinta)" />
      </marker>

      {/* fluxo e retorno: ponta aberta em V */}
      <marker
        id="aberta"
        viewBox="0 0 10 10"
        refX="9"
        refY="5"
        markerWidth="8"
        markerHeight="8"
        orient="auto-start-reverse"
      >
        <path
          d="M 0 0 L 10 5 L 0 10"
          fill="none"
          stroke="var(--tinta)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </marker>

      {/* generalização: triângulo vazado apontando para a classe mais geral */}
      <marker
        id="heranca"
        viewBox="0 0 12 12"
        refX="11"
        refY="6"
        markerWidth="11"
        markerHeight="11"
        orient="auto-start-reverse"
      >
        <path
          d="M 0 0 L 11 6 L 0 12 z"
          fill="var(--papel)"
          stroke="var(--tinta)"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </marker>

      {/* extensão de perfil: triângulo cheio apontando para a metaclasse */}
      <marker
        id="extensao"
        viewBox="0 0 12 12"
        refX="11"
        refY="6"
        markerWidth="11"
        markerHeight="11"
        orient="auto-start-reverse"
      >
        <path d="M 0 0 L 11 6 L 0 12 z" fill="var(--tinta)" />
      </marker>

      {/* agregação: losango vazado, no lado do todo */}
      <marker
        id="agregacao"
        viewBox="0 0 16 10"
        refX="1"
        refY="5"
        markerWidth="14"
        markerHeight="10"
        orient="auto"
      >
        <path
          d="M 0 5 L 8 0 L 16 5 L 8 10 z"
          fill="var(--papel)"
          stroke="var(--tinta)"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </marker>
    </defs>
  )
}

/* ---------- primitivas ---------- */

export function Linha({
  x1,
  y1,
  x2,
  y2,
  tracejada,
  ponta,
  cor = 'var(--tinta)',
  espessura,
}: {
  x1: number
  y1: number
  x2: number
  y2: number
  tracejada?: boolean
  ponta?: Ponta
  cor?: string
  espessura?: number
}) {
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke={cor}
      strokeWidth={espessura}
      className={tracejada ? 'traco traco--pontilhado' : 'traco'}
      markerEnd={ponta ? `url(#${ponta})` : undefined}
    />
  )
}

export function Caminho({
  pontos,
  tracejado,
  ponta,
  cor = 'var(--tinta)',
  espessura,
}: {
  pontos: [number, number][]
  tracejado?: boolean
  ponta?: Ponta
  cor?: string
  espessura?: number
}) {
  const d = pontos
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0]} ${p[1]}`)
    .join(' ')
  return (
    <path
      d={d}
      fill="none"
      stroke={cor}
      strokeWidth={espessura}
      className={tracejado ? 'traco traco--pontilhado' : 'traco'}
      markerEnd={ponta ? `url(#${ponta})` : undefined}
    />
  )
}

export function Rotulo({
  x,
  y,
  children,
  tamanho = 10.5,
  peso,
  cor,
  ancora = 'middle',
  italico,
}: {
  x: number
  y: number
  children: ReactNode
  tamanho?: number
  peso?: number
  cor?: string
  ancora?: 'start' | 'middle' | 'end'
  italico?: boolean
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={tamanho}
      fontWeight={peso}
      fill={cor ?? 'var(--tinta)'}
      textAnchor={ancora}
      fontStyle={italico ? 'italic' : undefined}
      dominantBaseline="middle"
    >
      {children}
    </text>
  )
}

/** Caixa branca de contorno fino, a base de quase todo símbolo da UML. */
export function Caixa({
  x,
  y,
  largura,
  altura,
  preenchimento,
  raio,
}: {
  x: number
  y: number
  largura: number
  altura: number
  preenchimento?: string
  raio?: number
}) {
  return (
    <rect
      x={x}
      y={y}
      width={largura}
      height={altura}
      rx={raio}
      fill={preenchimento ?? 'var(--papel)'}
      stroke="var(--tinta)"
      className="traco"
    />
  )
}

/**
 * Boneco palito: cabeça vazada, tronco e membros em risco fino.
 * `cy` é o centro da cabeça; o resto do corpo desce a partir dele.
 */
export function Ator({
  cx,
  cy,
  nome,
  escala = 1,
}: {
  cx: number
  cy: number
  nome?: string
  escala?: number
}) {
  const r = 10 * escala
  const tronco = 32 * escala
  const ombro = 19 * escala
  const braco = 16 * escala
  const perna = 24 * escala
  const pe = 13 * escala
  const base = cy + r + tronco

  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="var(--papel)"
        stroke="var(--tinta)"
        className="traco"
      />
      <path
        d={[
          `M ${cx} ${cy + r} L ${cx} ${base}`,
          `M ${cx - braco} ${cy + ombro} L ${cx + braco} ${cy + ombro}`,
          `M ${cx} ${base} L ${cx - pe} ${base + perna}`,
          `M ${cx} ${base} L ${cx + pe} ${base + perna}`,
        ].join(' ')}
        fill="none"
        stroke="var(--tinta)"
        className="traco"
      />
      {nome && (
        <Rotulo x={cx} y={base + perna + 12} tamanho={11} peso={600}>
          {nome}
        </Rotulo>
      )}
    </g>
  )
}

/**
 * A caixa de classe ou de objeto: faixa do nome em cima e os atributos
 * embaixo. É a forma mais repetida do livro, então vale um componente.
 *
 * `marcador` é a segunda linha da faixa, como {abstract}.
 * `sublinhado` marca instância, que é o que distingue objeto de classe.
 */
export function Classificador({
  x,
  y,
  largura,
  nome,
  marcador,
  linhas,
  sublinhado,
  italico,
  corFaixa = 'var(--amarelo)',
}: {
  x: number
  y: number
  largura: number
  nome: string
  marcador?: string
  linhas: string[]
  sublinhado?: boolean
  italico?: boolean
  corFaixa?: string
}) {
  const alturaFaixa = marcador ? 30 : 26
  const alturaCorpo = linhas.length * 14 + 10
  const cx = x + largura / 2

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={largura}
        height={alturaFaixa + alturaCorpo}
        fill="var(--papel)"
        stroke="var(--tinta)"
        className="traco"
      />
      <rect x={x} y={y} width={largura} height={alturaFaixa} fill={corFaixa} />
      <rect
        x={x}
        y={y}
        width={largura}
        height={alturaFaixa + alturaCorpo}
        fill="none"
        stroke="var(--tinta)"
        className="traco"
      />
      <Rotulo
        x={cx}
        y={y + (marcador ? 11 : 13)}
        tamanho={11.5}
        peso={700}
        italico={italico}
      >
        {sublinhado ? <tspan textDecoration="underline">{nome}</tspan> : nome}
      </Rotulo>
      {marcador && (
        <Rotulo x={cx} y={y + 22} tamanho={8} cor="var(--apagado)">
          {marcador}
        </Rotulo>
      )}
      <Linha
        x1={x}
        y1={y + alturaFaixa}
        x2={x + largura}
        y2={y + alturaFaixa}
      />
      {linhas.map((linha, i) => (
        <Rotulo
          key={linha}
          x={x + 7}
          y={y + alturaFaixa + 10.5 + i * 14}
          tamanho={9.5}
          ancora="start"
          cor="var(--apagado)"
        >
          {linha}
        </Rotulo>
      ))}
    </g>
  )
}

/** Losango vazado da agregação, desenhado no lado do todo. */
export function Losango({
  cx,
  cy,
  cheio,
}: {
  cx: number
  cy: number
  cheio?: boolean
}) {
  return (
    <path
      d={`M ${cx - 9} ${cy} L ${cx} ${cy - 7} L ${cx + 9} ${cy} L ${cx} ${cy + 7} z`}
      fill={cheio ? 'var(--tinta)' : 'var(--papel)'}
      stroke="var(--tinta)"
      className="traco"
    />
  )
}

/* ---------- as classes de análise, que o livro desenha como círculos ---------- */

export function Fronteira({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <circle
        cx={cx + 6}
        cy={cy}
        r="16"
        fill="none"
        stroke="var(--tinta)"
        className="traco"
      />
      <path
        d={`M ${cx - 14} ${cy - 18} L ${cx - 14} ${cy + 18} M ${cx - 14} ${cy} L ${cx - 10} ${cy}`}
        fill="none"
        stroke="var(--tinta)"
        className="traco"
      />
    </g>
  )
}

export function Controle({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r="16"
        fill="none"
        stroke="var(--tinta)"
        className="traco"
      />
      <path
        d={`M ${cx - 2} ${cy - 22} L ${cx + 5} ${cy - 16} L ${cx - 3} ${cy - 11}`}
        fill="none"
        stroke="var(--tinta)"
        className="traco"
      />
    </g>
  )
}

export function Entidade({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <circle
        cx={cx}
        cy={cy - 3}
        r="16"
        fill="none"
        stroke="var(--tinta)"
        className="traco"
      />
      <path
        d={`M ${cx - 18} ${cy + 16} L ${cx + 18} ${cy + 16}`}
        fill="none"
        stroke="var(--tinta)"
        className="traco"
      />
    </g>
  )
}

/** Interface fornecida: círculo fechado e vazado. */
export function Bola({
  cx,
  cy,
  r = 5,
}: {
  cx: number
  cy: number
  r?: number
}) {
  return (
    <circle
      cx={cx}
      cy={cy}
      r={r}
      fill="none"
      stroke="var(--tinta)"
      className="traco"
    />
  )
}

/**
 * Interface requerida: semicírculo com a concavidade virada para fora do
 * elemento que a requer. `abertura` diz para onde a taça aponta.
 */
export function Soquete({
  cx,
  cy,
  r = 10,
  abertura,
}: {
  cx: number
  cy: number
  r?: number
  abertura: 'direita' | 'esquerda' | 'cima' | 'baixo'
}) {
  const k = 0.5523 * r
  const d = {
    direita: `M ${cx} ${cy - r} C ${cx - k} ${cy - r} ${cx - r} ${cy - k} ${cx - r} ${cy} C ${cx - r} ${cy + k} ${cx - k} ${cy + r} ${cx} ${cy + r}`,
    esquerda: `M ${cx} ${cy - r} C ${cx + k} ${cy - r} ${cx + r} ${cy - k} ${cx + r} ${cy} C ${cx + r} ${cy + k} ${cx + k} ${cy + r} ${cx} ${cy + r}`,
    cima: `M ${cx - r} ${cy} C ${cx - r} ${cy + k} ${cx - k} ${cy + r} ${cx} ${cy + r} C ${cx + k} ${cy + r} ${cx + r} ${cy + k} ${cx + r} ${cy}`,
    baixo: `M ${cx - r} ${cy} C ${cx - r} ${cy - k} ${cx - k} ${cy - r} ${cx} ${cy - r} C ${cx + k} ${cy - r} ${cx + r} ${cy - k} ${cx + r} ${cy}`,
  }[abertura]
  return <path d={d} fill="none" stroke="var(--tinta)" className="traco" />
}

/** Marcador de início: círculo cheio. */
export function Inicio({ cx, cy }: { cx: number; cy: number }) {
  return <circle cx={cx} cy={cy} r="8" fill="var(--tinta)" />
}

/** Marcador de fim: alvo. */
export function Fim({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r="12"
        fill="none"
        stroke="var(--tinta)"
        className="traco"
      />
      <circle cx={cx} cy={cy} r="6" fill="var(--tinta)" />
    </g>
  )
}

/** Losango de decisão. */
export function Decisao({
  cx,
  cy,
  rx = 34,
  ry = 22,
  preenchimento,
}: {
  cx: number
  cy: number
  rx?: number
  ry?: number
  preenchimento?: string
}) {
  return (
    <path
      d={`M ${cx - rx} ${cy} L ${cx} ${cy - ry} L ${cx + rx} ${cy} L ${cx} ${cy + ry} z`}
      fill={preenchimento ?? 'var(--amarelo)'}
      stroke="var(--tinta)"
      className="traco"
    />
  )
}
