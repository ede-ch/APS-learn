import { Ator, Caminho, Caixa, Linha, Quadro, Rotulo } from './base'

/**
 * Figura 1.1 do livro, recorte do Sistema de Controle Bancário.
 *
 * Dois atores fora da fronteira, cinco casos de uso dentro dela, três
 * inclusões e uma extensão.
 */

const CASOS = [
  { nome: 'Realizar Depósito', cx: 495, cy: 69, cor: 'var(--laranja)' },
  { nome: 'Realizar Saque', cx: 495, cy: 157, cor: 'var(--laranja)' },
  { nome: 'Encerrar Conta', cx: 495, cy: 259, cor: 'var(--amarelo)' },
  { nome: 'Registrar Movimento', cx: 955, cy: 99, cor: 'var(--amarelo)' },
  { nome: 'Emitir Saldo', cx: 955, cy: 249, cor: 'var(--amarelo)' },
]

/** Cada associação sai da ponta do braço do ator e encosta na elipse. */
const ASSOCIACOES: [number, number, number, number][] = [
  [251, 75, 405, 67],
  [251, 87, 405, 155],
  [251, 97, 405, 251],
  [251, 229, 405, 79],
  [251, 241, 405, 167],
]

const INCLUSOES: {
  de: [number, number]
  para: [number, number]
  ry: number
}[] = [
  { de: [585, 69], para: [862, 97], ry: 66 },
  { de: [585, 157], para: [862, 107], ry: 152 },
  { de: [585, 259], para: [862, 249], ry: 242 },
]

export function CasosDeUso() {
  return (
    <Quadro
      altura={330}
      titulo="Diagrama de casos de uso do Sistema de Controle Bancário, com os atores Cliente e Funcionário"
    >
      {/* fronteira do sistema */}
      <Caixa x={365} y={15} largura={760} altura={300} preenchimento="none" />
      <Rotulo x={375} y={27} tamanho={11} ancora="start" cor="var(--apagado)">
        Sistema de Controle Bancário
      </Rotulo>

      <Ator cx={235} cy={67} nome="Cliente" />
      <Ator cx={235} cy={221} nome="Funcionário" />

      {ASSOCIACOES.map(([x1, y1, x2, y2]) => (
        <Linha key={`${x1}-${y1}-${y2}`} x1={x1} y1={y1} x2={x2} y2={y2} />
      ))}

      {CASOS.map((c) => (
        <g key={c.nome}>
          <ellipse
            cx={c.cx}
            cy={c.cy}
            rx={90}
            ry={24}
            fill={c.cor}
            stroke="var(--tinta)"
            className="traco"
          />
          <Rotulo x={c.cx} y={c.cy} tamanho={11} peso={600}>
            {c.nome}
          </Rotulo>
        </g>
      ))}

      {INCLUSOES.map((i) => (
        <g key={i.ry}>
          <Caminho pontos={[i.de, i.para]} tracejado ponta="aberta" />
          <Rotulo x={687} y={i.ry} tamanho={11} cor="var(--laranja)">
            «include»
          </Rotulo>
        </g>
      ))}

      <Caminho
        pontos={[
          [495, 181],
          [495, 233],
        ]}
        tracejado
        ponta="aberta"
      />
      <Rotulo x={522} y={200} tamanho={11} cor="var(--laranja)" ancora="start">
        «extend»
      </Rotulo>
    </Quadro>
  )
}
