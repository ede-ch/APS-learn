import { Caminho, Fim, Inicio, Linha, Quadro, Rotulo } from './base'

/**
 * Figura 1.7 do livro, Emitir Saldo.
 *
 * Cinco estados em duas linhas. Em cada transição vem escrito o evento
 * que a dispara, que é o que faz a máquina andar.
 */

type Estado = {
  x: number
  y: number
  nome: string
  acoes: string[]
}

const ESTADOS: Estado[] = [
  { x: 176, y: 84, nome: 'ConsultandoConta', acoes: ['do / consultarConta()'] },
  {
    x: 486,
    y: 84,
    nome: 'RecebendoSenha',
    acoes: ['entry / setEcho(off)', 'exit / setEcho(on)'],
  },
  { x: 796, y: 84, nome: 'ValidandoSenha', acoes: ['do / validarSenha()'] },
  { x: 176, y: 264, nome: 'ConsultandoSaldo', acoes: ['do / emitirSaldo()'] },
  {
    x: 486,
    y: 264,
    nome: 'ApresentandoSaldo',
    acoes: ['entry / apresentarSaldo()'],
  },
]

const LARGURA = 190

function Caixa({ x, y, nome, acoes }: Estado) {
  const altura = 26 + acoes.length * 13 + 14
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={LARGURA}
        height={altura}
        rx={10}
        fill="var(--papel)"
        stroke="var(--tinta)"
        className="traco"
      />
      <Rotulo x={x + LARGURA / 2} y={y + 14} tamanho={11} peso={700}>
        {nome}
      </Rotulo>
      <Linha x1={x} y1={y + 26} x2={x + LARGURA} y2={y + 26} />
      {acoes.map((a, i) => (
        <Rotulo
          key={a}
          x={x + 8}
          y={y + 38 + i * 13}
          tamanho={9}
          ancora="start"
          cor="var(--apagado)"
        >
          {a}
        </Rotulo>
      ))}
    </g>
  )
}

function Transicao({
  pontos,
  evento,
  rotulo,
}: {
  pontos: [number, number][]
  evento: string
  rotulo: [number, number]
}) {
  return (
    <g>
      <Caminho pontos={pontos} ponta="aberta" />
      <Rotulo x={rotulo[0]} y={rotulo[1]} tamanho={9}>
        {evento}
      </Rotulo>
    </g>
  )
}

export function MaquinaDeEstados() {
  return (
    <Quadro
      altura={400}
      titulo="Máquina de estados de Emitir Saldo, do número da conta informado até o saldo apresentado"
    >
      <Inicio cx={48} cy={110} />

      {ESTADOS.map((e) => (
        <Caixa key={e.nome} {...e} />
      ))}

      <Transicao
        pontos={[
          [56, 110],
          [172, 110],
        ]}
        evento="númeroContaInformado"
        rotulo={[116, 92]}
      />
      <Transicao
        pontos={[
          [366, 110],
          [482, 110],
        ]}
        evento="contaEncontrada"
        rotulo={[426, 92]}
      />
      <Transicao
        pontos={[
          [676, 110],
          [792, 110],
        ]}
        evento="senhaInformada"
        rotulo={[736, 92]}
      />

      {/* a volta da primeira linha para a segunda */}
      <Transicao
        pontos={[
          [891, 137],
          [891, 194],
          [271, 194],
          [271, 260],
        ]}
        evento="senhaCorreta"
        rotulo={[581, 184]}
      />

      <Transicao
        pontos={[
          [366, 290],
          [482, 290],
        ]}
        evento="saldo"
        rotulo={[426, 272]}
      />

      <Caminho
        pontos={[
          [676, 290],
          [772, 290],
        ]}
        ponta="aberta"
      />
      <Fim cx={796} cy={290} />
    </Quadro>
  )
}
