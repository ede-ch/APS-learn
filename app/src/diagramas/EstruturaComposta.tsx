import { Bola, Caminho, Linha, Quadro, Rotulo, Soquete } from './base'

/**
 * Figura 1.12 do livro, a estrutura interna de uma placa-mãe.
 *
 * `PlacaMae` é uma classe, não um componente: a seção 14.4 fala em "a
 * classe PlacaMae tem duas portas". `iTeclado` é a interface fornecida e
 * leva a bola; `iMonitor` é a requerida e leva o soquete. Os conectores
 * internos são linhas simples, e o que vai até a memória ROM tem seta de
 * um lado só, porque a memória é somente leitura.
 */

function Parte({
  x,
  y,
  largura,
  nome,
}: {
  x: number
  y: number
  largura: number
  nome: string
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={largura}
        height={46}
        fill="var(--papel)"
        stroke="var(--tinta)"
        className="traco"
      />
      <Rotulo x={x + largura / 2} y={y + 23} tamanho={10.5} peso={600}>
        {nome}
      </Rotulo>
    </g>
  )
}

/** Quadradinho montado em cima da borda, metade dentro e metade fora. */
function Porta({ x, y }: { x: number; y: number }) {
  return (
    <rect
      x={x - 8}
      y={y - 8}
      width={16}
      height={16}
      fill="var(--papel)"
      stroke="var(--tinta)"
      className="traco"
    />
  )
}

export function EstruturaComposta() {
  return (
    <Quadro
      altura={300}
      titulo="Estrutura interna da classe PlacaMae, com processador, memória RAM e memória ROM"
    >
      <rect
        x={344}
        y={35}
        width={620}
        height={230}
        fill="var(--papel)"
        stroke="var(--tinta)"
        className="traco"
      />
      <Rotulo x={654} y={55} tamanho={13} peso={700}>
        PlacaMae
      </Rotulo>

      <Parte x={394} y={115} largura={190} nome="p1 : Processador" />
      <Parte x={704} y={101} largura={190} nome="ram1 : MemoriaRam" />
      <Parte x={704} y={183} largura={190} nome="rom1 : MemoriaRom" />

      {/* conector bidirecional com a RAM */}
      <Linha x1={584} y1={124} x2={704} y2={124} ponta="aberta" />
      <Linha x1={704} y1={124} x2={584} y2={124} ponta="aberta" />
      {/* a ROM é somente leitura, então a informação corre num sentido só */}
      <Caminho
        pontos={[
          [489, 161],
          [489, 206],
          [700, 206],
        ]}
        ponta="aberta"
      />

      {/* iTeclado: interface fornecida, do lado esquerdo */}
      <Porta x={344} y={137} />
      <Linha x1={352} y1={137} x2={394} y2={137} />
      <Linha x1={336} y1={137} x2={305} y2={137} />
      <Bola cx={300} cy={137} />
      <Rotulo x={286} y={115} tamanho={10} ancora="end">
        iTeclado
      </Rotulo>

      {/* iMonitor: interface requerida, do lado direito */}
      <Porta x={964} y={137} />
      <Caminho
        pontos={[
          [545, 161],
          [545, 170],
          [930, 170],
          [930, 137],
          [956, 137],
        ]}
      />
      <Linha x1={972} y1={137} x2={1010} y2={137} />
      <Soquete cx={1020} cy={137} abertura="direita" />
      <Rotulo x={1034} y={115} tamanho={10} ancora="start">
        iMonitor
      </Rotulo>
    </Quadro>
  )
}
