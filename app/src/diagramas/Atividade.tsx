import { Caminho, Decisao, Fim, Inicio, Quadro, Rotulo } from './base'

/**
 * Figura 1.8 do livro, Emitir Saldo.
 *
 * O fluxo desce, encontra duas decisões e termina em três pontos
 * diferentes: dois de recusa e um de sucesso.
 */

const EIXO = 439

function Acao({
  x,
  y,
  nome,
  largura = 200,
}: {
  x: number
  y: number
  nome: string
  largura?: number
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={largura}
        height={38}
        rx={8}
        fill="var(--papel)"
        stroke="var(--tinta)"
        className="traco"
      />
      <Rotulo x={x + largura / 2} y={y + 19} tamanho={11} peso={600}>
        {nome}
      </Rotulo>
    </g>
  )
}

export function Atividade() {
  return (
    <Quadro
      altura={470}
      titulo="Diagrama de atividade de Emitir Saldo, com as decisões de conta e de senha"
    >
      <Inicio cx={EIXO} cy={42} />
      <Caminho
        pontos={[
          [EIXO, 50],
          [EIXO, 66],
        ]}
        ponta="aberta"
      />

      <Acao x={339} y={70} nome="Receber número da conta" />
      <Caminho
        pontos={[
          [EIXO, 108],
          [EIXO, 126],
        ]}
        ponta="aberta"
      />

      <Acao x={339} y={130} nome="Consultar conta" />
      <Caminho
        pontos={[
          [EIXO, 168],
          [EIXO, 184],
        ]}
        ponta="aberta"
      />

      {/* primeira decisão: a conta existe? */}
      <Decisao cx={EIXO} cy={210} preenchimento="var(--laranja)" />
      <Caminho
        pontos={[
          [405, 210],
          [293, 210],
        ]}
        ponta="aberta"
      />
      <Rotulo x={350} y={196} tamanho={10}>
        [Conta inválida]
      </Rotulo>
      <Fim cx={269} cy={210} />
      <Rotulo x={504} y={246} tamanho={10}>
        [Conta válida]
      </Rotulo>
      <Caminho
        pontos={[
          [EIXO, 232],
          [EIXO, 272],
        ]}
        ponta="aberta"
      />

      <Acao x={339} y={276} nome="Receber senha" />
      <Caminho
        pontos={[
          [EIXO, 314],
          [EIXO, 330],
        ]}
        ponta="aberta"
      />

      <Acao x={339} y={334} nome="Validar senha" />
      <Caminho
        pontos={[
          [EIXO, 372],
          [EIXO, 388],
        ]}
        ponta="aberta"
      />

      {/* segunda decisão: a senha confere? */}
      <Decisao cx={EIXO} cy={414} preenchimento="var(--laranja)" />
      <Caminho
        pontos={[
          [405, 414],
          [293, 414],
        ]}
        ponta="aberta"
      />
      <Rotulo x={350} y={400} tamanho={10}>
        [Senha inválida]
      </Rotulo>
      <Fim cx={269} cy={414} />

      <Caminho
        pontos={[
          [473, 414],
          [805, 414],
        ]}
        ponta="aberta"
      />
      <Rotulo x={655} y={400} tamanho={10}>
        [Senha válida]
      </Rotulo>

      <Acao x={809} y={395} nome="Consultar saldo" />
      <Caminho
        pontos={[
          [909, 395],
          [909, 360],
        ]}
        ponta="aberta"
      />

      <Acao x={809} y={318} nome="Apresentar saldo" />
      <Caminho
        pontos={[
          [1009, 337],
          [1073, 337],
        ]}
        ponta="aberta"
      />
      <Fim cx={1089} cy={337} />
    </Quadro>
  )
}
