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
 * Figura 1.6 do livro, Emitir Saldo.
 *
 * As mesmas mensagens do diagrama de sequência, mas sem eixo de tempo:
 * aqui o que organiza a ordem é a numeração, e o desenho mostra quem
 * está ligado a quem.
 */

const CLIENTE = 184
const VISAO = 500
const CONTROLE = 824
const CONTA = 1144

/** A seta de mensagem flutua acima do vínculo, sem tocá-lo. */
function Mensagem({
  x,
  y,
  paraEsquerda,
  linhas,
  rotuloY,
}: {
  x: number
  y: number
  paraEsquerda?: boolean
  linhas: string[]
  rotuloY: number
}) {
  return (
    <g>
      <Linha
        x1={paraEsquerda ? x + 40 : x}
        y1={y}
        x2={paraEsquerda ? x : x + 40}
        y2={y}
        ponta="cheia"
      />
      {linhas.map((linha, i) => (
        <Rotulo
          key={linha}
          x={x - 4}
          y={rotuloY + i * 13}
          tamanho={9}
          ancora="start"
        >
          {linha}
        </Rotulo>
      ))}
    </g>
  )
}

export function Comunicacao() {
  return (
    <Quadro
      altura={330}
      titulo="Diagrama de comunicação de Emitir Saldo, com as mensagens numeradas"
    >
      {/* vínculos: a ligação por onde as mensagens passam */}
      <Linha x1={224} y1={91} x2={464} y2={91} />
      <Linha x1={544} y1={91} x2={784} y2={91} />
      <Linha x1={864} y1={91} x2={1104} y2={91} />

      <Ator cx={CLIENTE} cy={75} escala={0.8} />
      <Rotulo x={CLIENTE} y={133} tamanho={10} peso={600}>
        :Cliente
      </Rotulo>

      <Fronteira cx={VISAO - 6} cy={91} />
      <Rotulo x={VISAO} y={133} tamanho={10} peso={600}>
        :VisaoEmitirSaldo
      </Rotulo>

      <Controle cx={CONTROLE} cy={91} />
      <Rotulo x={CONTROLE} y={133} tamanho={10} peso={600}>
        :ControleEmitirSaldo
      </Rotulo>

      <Entidade cx={CONTA} cy={91} />
      <Rotulo x={CONTA} y={133} tamanho={10} peso={600}>
        comum1 : ContaComum
      </Rotulo>

      <Mensagem
        x={324}
        y={182}
        rotuloY={156}
        linhas={['1: Inserir cartão da conta', '2: Informar senha']}
      />
      <Mensagem
        x={624}
        y={182}
        rotuloY={156}
        linhas={['1.1: Número da conta informado', '2.1: Senha informada']}
      />
      <Mensagem
        x={624}
        y={242}
        paraEsquerda
        rotuloY={216}
        linhas={['1.4: Solicitar senha', '2.6: Apresentar saldo']}
      />
      <Mensagem
        x={944}
        y={194}
        rotuloY={155}
        linhas={[
          '1.2: consultarConta(long)',
          '2.2: validarSenha(int)',
          '2.4: emitirSaldo()',
        ]}
      />
      <Mensagem
        x={944}
        y={259}
        paraEsquerda
        rotuloY={220}
        linhas={[
          '1.3: verdadeiro: int',
          '2.3: verdadeiro: int',
          '2.5: saldo: double',
        ]}
      />
    </Quadro>
  )
}
