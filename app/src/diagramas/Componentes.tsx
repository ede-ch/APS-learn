import { Bola, Caminho, Linha, Quadro, Rotulo, Soquete } from './base'

/**
 * Figura 1.10 do livro, Sistema de Controle Bancário.
 *
 * O conector de montagem segue o sentido do livro: quem está à esquerda
 * requer, então dele sai o soquete; quem está à direita fornece, então
 * dele sai a bola, que é um círculo fechado e vazado. O soquete abraça a
 * bola sem encostar nela.
 */

const RAIO_SOQUETE = 10
const RAIO_BOLA = 5

function Componente({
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
  const altura = 52
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={largura}
        height={altura}
        fill="var(--papel)"
        stroke="var(--tinta)"
        className="traco"
      />
      <Rotulo x={x + largura / 2} y={y + 13} tamanho={8.5} cor="var(--laranja)">
        «component»
      </Rotulo>
      <Rotulo x={x + largura / 2} y={y + 30} tamanho={10} peso={700}>
        {nome}
      </Rotulo>
      {/* o ícone de componente no canto */}
      <rect
        x={x + largura - 26}
        y={y + 8}
        width={16}
        height={12}
        fill="var(--papel)"
        stroke="var(--tinta)"
        className="traco"
      />
      <rect
        x={x + largura - 31}
        y={y + 10}
        width={8}
        height={3}
        fill="var(--papel)"
        stroke="var(--tinta)"
        className="traco"
      />
      <rect
        x={x + largura - 31}
        y={y + 15}
        width={8}
        height={3}
        fill="var(--papel)"
        stroke="var(--tinta)"
        className="traco"
      />
    </g>
  )
}

/**
 * O encaixe horizontal entre dois componentes. `centro` é onde a bola e o
 * soquete ficam, concêntricos.
 */
function Encaixe({ deX, paraX, y }: { deX: number; paraX: number; y: number }) {
  const centro = (deX + paraX) / 2
  return (
    <g>
      <Linha x1={deX} y1={y} x2={centro - RAIO_SOQUETE} y2={y} />
      <Soquete cx={centro} cy={y} r={RAIO_SOQUETE} abertura="direita" />
      <Bola cx={centro} cy={y} r={RAIO_BOLA} />
      <Linha x1={centro + RAIO_BOLA} y1={y} x2={paraX} y2={y} />
    </g>
  )
}

export function Componentes() {
  return (
    <Quadro
      altura={260}
      titulo="Diagrama de componentes do Sistema de Controle Bancário, com os encaixes de interface"
    >
      <Componente x={66} y={39} largura={206} nome="InterfaceCaixaEletrônico" />
      <Componente x={396} y={39} largura={206} nome="Firewall" />
      <Componente
        x={726}
        y={39}
        largura={206}
        nome="GerenciadorAutoatendimento"
      />
      <Componente x={1056} y={39} largura={206} nome="SGBD" />
      <Componente x={726} y={169} largura={206} nome="GerenciadorContas" />

      <Encaixe deX={272} paraX={396} y={65} />
      <Encaixe deX={602} paraX={726} y={65} />
      <Encaixe deX={932} paraX={1056} y={65} />

      {/* GerenciadorContas requer o SGBD, que está acima e à direita */}
      <Caminho
        pontos={[
          [932, 195],
          [1159, 195],
          [1159, 122],
        ]}
      />
      <Soquete cx={1159} cy={112} r={RAIO_SOQUETE} abertura="cima" />
      <Bola cx={1159} cy={112} r={RAIO_BOLA} />
      <Linha x1={1159} y1={107} x2={1159} y2={91} />
    </Quadro>
  )
}
