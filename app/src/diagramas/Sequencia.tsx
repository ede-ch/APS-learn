import {
  Ator,
  Controle,
  Entidade,
  Fronteira,
  Linha,
  Quadro,
  Rotulo,
} from './base'

/**
 * Figura 1.5 do livro, Emitir Saldo, completa.
 *
 * Os participantes são as classes de análise: o ator, a fronteira que é a
 * tela, o controle que coordena e a entidade que guarda o dado. O tempo
 * corre de cima para baixo.
 */

const CLIENTE = 219
const VISAO = 489
const CONTROLE = 799
const CONTA = 1109

const TOPO_LINHA = 106
const FIM_LINHA = 478

/** A barra fina que mostra quando aquele participante está ativo. */
function Execucao({ x, de, ate }: { x: number; de: number; ate: number }) {
  return (
    <rect
      x={x - 7}
      y={de}
      width={14}
      height={ate - de}
      fill="var(--laranja)"
      stroke="var(--tinta)"
      className="traco"
    />
  )
}

type Msg = {
  de: number
  para: number
  y: number
  texto: string
  retorno?: boolean
}

const MENSAGENS: Msg[] = [
  { de: CLIENTE, para: VISAO, y: 128, texto: 'Inserir cartão da conta' },
  { de: VISAO, para: CONTROLE, y: 162, texto: 'Número da conta informado' },
  { de: CONTROLE, para: CONTA, y: 198, texto: 'consultarConta(long)' },
  {
    de: CONTA,
    para: CONTROLE,
    y: 230,
    texto: 'verdadeiro: int',
    retorno: true,
  },
  { de: CONTROLE, para: VISAO, y: 262, texto: 'Solicitar senha' },
  { de: CLIENTE, para: VISAO, y: 296, texto: 'Informar senha' },
  { de: VISAO, para: CONTROLE, y: 330, texto: 'Senha informada' },
  { de: CONTROLE, para: CONTA, y: 364, texto: 'validarSenha(int)' },
  {
    de: CONTA,
    para: CONTROLE,
    y: 394,
    texto: 'verdadeiro: int',
    retorno: true,
  },
  { de: CONTROLE, para: CONTA, y: 422, texto: 'emitirSaldo()' },
  { de: CONTA, para: CONTROLE, y: 448, texto: 'saldo: double', retorno: true },
  { de: CONTROLE, para: VISAO, y: 472, texto: 'Apresentar saldo' },
]

function Mensagem({ de, para, y, texto, retorno }: Msg) {
  const paraDireita = para > de
  // a seta encosta na barra de execução, não na linha de vida
  const x1 = de + (paraDireita ? 7 : -7)
  const x2 = para + (paraDireita ? -8 : 8)
  const rotuloX = Math.min(x1, x2) + 16

  return (
    <g>
      <Linha
        x1={x1}
        y1={y}
        x2={x2}
        y2={y}
        tracejada={retorno}
        ponta={retorno ? 'aberta' : 'cheia'}
      />
      <Rotulo x={rotuloX} y={y - 11} tamanho={9.5} ancora="start">
        {texto}
      </Rotulo>
    </g>
  )
}

export function Sequencia() {
  return (
    <Quadro
      altura={500}
      titulo="Diagrama de sequência de Emitir Saldo, do cliente até a conta"
    >
      {[CLIENTE, VISAO, CONTROLE, CONTA].map((x) => (
        <Linha key={x} x1={x} y1={TOPO_LINHA} x2={x} y2={FIM_LINHA} tracejada />
      ))}

      <Execucao x={VISAO} de={128} ate={458} />
      <Execucao x={CONTROLE} de={162} ate={440} />
      <Execucao x={CONTA} de={198} ate={236} />
      <Execucao x={CONTA} de={364} ate={394} />
      <Execucao x={CONTA} de={422} ate={448} />

      {MENSAGENS.map((m) => (
        <Mensagem key={`${m.y}-${m.texto}`} {...m} />
      ))}

      <Ator cx={CLIENTE} cy={32} nome=":Cliente" escala={0.8} />

      <Fronteira cx={VISAO - 6} cy={48} />
      <Rotulo x={VISAO} y={92} tamanho={10.5} peso={600}>
        :VisaoEmitirSaldo
      </Rotulo>

      <Controle cx={CONTROLE} cy={48} />
      <Rotulo x={CONTROLE} y={92} tamanho={10.5} peso={600}>
        ControleEmitirSaldo
      </Rotulo>

      <Entidade cx={CONTA} cy={48} />
      <Rotulo x={CONTA} y={92} tamanho={10.5} peso={600}>
        :ContaComum
      </Rotulo>
    </Quadro>
  )
}
