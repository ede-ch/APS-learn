import { Caminho, Linha, Quadro, Rotulo } from './base'

/**
 * Figura 1.13 do livro, as etapas de um concurso.
 *
 * Este é o único exemplo que não é do sistema bancário. O eixo horizontal
 * é sempre o tempo, e o degrau marca o instante exato em que o objeto
 * muda de um estado para o outro.
 */

const ESTADOS = [
  'ElaborandoEdital',
  'AbrindoInscricoes',
  'AplicandoProvasSelecao',
  'AvaliandoProvas',
  'PublicandoResultados',
]

const INICIO = 264
const FIM = 1244
const PASSO = 196
const BASE = 62
const ALTURA_FAIXA = 36

const PRAZOS = [
  '{0901..3101}',
  '{0102..3103}',
  '{1004 - 14.00..1004 - 15.00}',
  '{1204..3004}',
  '{0205}',
]

/** O degrau sobe de uma faixa para a seguinte no instante da mudança. */
function degraus(): [number, number][] {
  const pontos: [number, number][] = [[INICIO, BASE]]
  for (let i = 0; i < ESTADOS.length - 1; i++) {
    const x = INICIO + (i + 1) * PASSO
    const y = BASE + i * ALTURA_FAIXA
    pontos.push([x, y], [x, y + ALTURA_FAIXA])
  }
  pontos.push([FIM, BASE + (ESTADOS.length - 1) * ALTURA_FAIXA])
  return pontos
}

export function Temporizacao() {
  return (
    <Quadro
      altura={280}
      titulo="Diagrama de temporização das etapas de um concurso, contra a régua de tempo"
    >
      <Rotulo
        x={84}
        y={27}
        tamanho={11.5}
        peso={700}
        ancora="start"
        cor="var(--laranja)"
      >
        Concurso
      </Rotulo>

      {ESTADOS.map((nome, i) => (
        <g key={nome}>
          <Rotulo
            x={84}
            y={BASE - 8 + i * ALTURA_FAIXA}
            tamanho={10}
            ancora="start"
          >
            {nome}
          </Rotulo>
          <Linha
            x1={INICIO}
            y1={BASE + i * ALTURA_FAIXA}
            x2={FIM}
            y2={BASE + i * ALTURA_FAIXA}
            tracejada
          />
        </g>
      ))}

      <Caminho pontos={degraus()} cor="var(--laranja)" espessura={2.5} />

      {/* a régua de tempo: sem ela o diagrama perde o sentido */}
      <Linha x1={INICIO} y1={242} x2={FIM} y2={242} />
      {PRAZOS.map((prazo, i) => {
        const x = INICIO + i * PASSO
        return (
          <g key={prazo}>
            <Linha x1={x} y1={238} x2={x} y2={246} />
            <Rotulo
              x={x + PASSO / 2}
              y={255}
              tamanho={8.5}
              cor="var(--apagado)"
            >
              {prazo}
            </Rotulo>
          </g>
        )
      })}
      <Linha x1={FIM} y1={238} x2={FIM} y2={246} />
    </Quadro>
  )
}
