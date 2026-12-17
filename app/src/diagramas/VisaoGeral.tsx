import { Caminho, Decisao, Fim, Inicio, Quadro, Rotulo } from './base'

/**
 * Figura 1.9 do livro, Encerramento de Conta Especial.
 *
 * Tem a forma de um diagrama de atividade, mas cada passo é uma interação
 * inteira: o quadro ref aponta para outro diagrama, e o quadro sd traz um
 * diagrama de sequência embutido.
 */

const EIXO = 664

function Quadrinho({
  x,
  y,
  tipo,
  nome,
}: {
  x: number
  y: number
  tipo: 'ref' | 'sd'
  nome: string
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={210}
        height={56}
        fill="var(--papel)"
        stroke="var(--tinta)"
        className="traco"
      />
      {/* a aba do canto diz que tipo de quadro é este */}
      <path
        d={`M ${x} ${y} L ${x + 42} ${y} L ${x + 42} ${y + 10} L ${x + 32} ${y + 16} L ${x} ${y + 16} z`}
        fill={tipo === 'ref' ? 'var(--amarelo)' : 'var(--laranja)'}
        stroke="var(--tinta)"
        className="traco"
      />
      <Rotulo x={x + 16} y={y + 8} tamanho={9} peso={700} ancora="start">
        {tipo}
      </Rotulo>
      <Rotulo x={x + 105} y={y + 36} tamanho={11} peso={600}>
        {nome}
      </Rotulo>
    </g>
  )
}

export function VisaoGeral() {
  return (
    <Quadro
      altura={470}
      titulo="Visão geral de interação do encerramento de conta especial"
    >
      <Inicio cx={EIXO} cy={31} />
      <Caminho
        pontos={[
          [EIXO, 39],
          [EIXO, 57],
        ]}
        ponta="aberta"
      />

      <Quadrinho x={559} y={61} tipo="ref" nome="Emitir Saldo" />
      <Caminho
        pontos={[
          [EIXO, 117],
          [EIXO, 135],
        ]}
        ponta="aberta"
      />

      <Decisao cx={EIXO} cy={161} preenchimento="var(--laranja)" />

      <Caminho
        pontos={[
          [630, 161],
          [528, 161],
        ]}
        ponta="aberta"
      />
      <Rotulo x={582} y={146} tamanho={10}>
        [Saldo positivo]
      </Rotulo>
      <Quadrinho x={314} y={133} tipo="ref" nome="Realizar Saque" />

      <Caminho
        pontos={[
          [698, 161],
          [800, 161],
        ]}
        ponta="aberta"
      />
      <Rotulo x={750} y={146} tamanho={10}>
        [Saldo negativo]
      </Rotulo>
      <Quadrinho x={804} y={133} tipo="ref" nome="Realizar Depósito" />

      {/* os dois caminhos voltam a se juntar antes do registro */}
      <Caminho
        pontos={[
          [419, 189],
          [419, 247],
          [909, 247],
          [909, 189],
        ]}
      />
      <Caminho
        pontos={[
          [EIXO, 247],
          [EIXO, 265],
        ]}
        ponta="aberta"
      />

      <Quadrinho x={559} y={269} tipo="ref" nome="Registrar Movimento" />
      <Caminho
        pontos={[
          [EIXO, 325],
          [EIXO, 343],
        ]}
        ponta="aberta"
      />

      <Quadrinho x={559} y={347} tipo="sd" nome="Encerrar Conta" />
      <Caminho
        pontos={[
          [EIXO, 403],
          [EIXO, 419],
        ]}
        ponta="aberta"
      />
      <Fim cx={EIXO} cy={435} />
    </Quadro>
  )
}
