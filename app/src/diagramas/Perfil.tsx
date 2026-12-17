import { Linha, Quadro, Rotulo } from './base'

/**
 * Figura 1.14 do livro, a extensão da metaclasse Actor.
 *
 * O estereótipo InternetActor estende a metaclasse Actor da própria UML.
 * A seta de extensão leva triângulo cheio e aponta para a metaclasse.
 */

function Bloco({
  y,
  estereotipo,
  nome,
  preenchimento,
  corEstereotipo,
}: {
  y: number
  estereotipo: string
  nome: string
  preenchimento: string
  corEstereotipo: string
}) {
  return (
    <g>
      <rect
        x={544}
        y={y}
        width={240}
        height={56}
        fill={preenchimento}
        stroke="var(--tinta)"
        className="traco"
      />
      <Rotulo x={664} y={y + 16} tamanho={9.5} cor={corEstereotipo}>
        {estereotipo}
      </Rotulo>
      <Rotulo x={664} y={y + 34} tamanho={14} peso={700}>
        {nome}
      </Rotulo>
    </g>
  )
}

export function Perfil() {
  return (
    <Quadro
      altura={300}
      titulo="Diagrama de perfil: o estereótipo InternetActor estendendo a metaclasse Actor"
    >
      <Bloco
        y={42}
        estereotipo="«metaclass»"
        nome="Actor"
        preenchimento="var(--papel)"
        corEstereotipo="var(--laranja)"
      />
      <Bloco
        y={202}
        estereotipo="«stereotype»"
        nome="InternetActor"
        preenchimento="var(--amarelo)"
        corEstereotipo="var(--grafite)"
      />

      <Linha x1={664} y1={202} x2={664} y2={110} ponta="extensao" />
      <Rotulo x={676} y={148} tamanho={9.5} ancora="start" cor="var(--apagado)">
        extensão
      </Rotulo>
    </Quadro>
  )
}
