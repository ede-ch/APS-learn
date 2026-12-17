import { Caminho, Quadro, Rotulo } from './base'

/**
 * Figura 1.4 do livro, as camadas do Sistema de Controle Bancário.
 *
 * As dependências apontam sempre para a camada de cima: controle depende
 * de visão, domínio de controle e persistência de domínio.
 */

function Pacote({
  x,
  y,
  nome,
  linhas,
  corAba = 'var(--amarelo)',
}: {
  x: number
  y: number
  nome: string
  linhas: string[]
  corAba?: string
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={88}
        height={16}
        fill={corAba}
        stroke="var(--tinta)"
        className="traco"
      />
      <rect
        x={x}
        y={y + 16}
        width={250}
        height={96}
        fill="var(--papel)"
        stroke="var(--tinta)"
        className="traco"
      />
      <Rotulo x={x + 8} y={y + 29} tamanho={11} peso={700} ancora="start">
        {nome}
      </Rotulo>
      {linhas.map((linha, i) => (
        <Rotulo
          key={linha}
          x={x + 8}
          y={y + 46 + i * 13}
          tamanho={9}
          ancora="start"
          cor="var(--apagado)"
        >
          {linha}
        </Rotulo>
      ))}
    </g>
  )
}

function Depende({
  pontos,
  rotuloX,
  rotuloY,
}: {
  pontos: [number, number][]
  rotuloX: number
  rotuloY: number
}) {
  return (
    <g>
      <Caminho pontos={pontos} tracejado ponta="aberta" />
      <Rotulo
        x={rotuloX}
        y={rotuloY}
        tamanho={9}
        ancora="start"
        cor="var(--laranja)"
      >
        «depende»
      </Rotulo>
    </g>
  )
}

export function Pacotes() {
  return (
    <Quadro
      altura={300}
      titulo="Diagrama de pacotes com as quatro camadas do Sistema de Controle Bancário"
    >
      <Pacote
        x={199}
        y={13}
        corAba="var(--laranja)"
        nome="Camada de Visão"
        linhas={[
          'VisaoAberturaConta',
          'VisaoEmitirSaldo',
          'VisaoRealizarSaque',
          '...',
        ]}
      />
      <Pacote
        x={539}
        y={13}
        nome="Camada de Controle"
        linhas={[
          'ControleAberturaConta',
          'ControleEmitirSaldo',
          'ControleRealizarSaque',
          '...',
        ]}
      />
      <Pacote
        x={879}
        y={13}
        nome="Camada de Domínio"
        linhas={[
          'Pessoa, PessoaFisica',
          'ContaComum, Movimento',
          'interface Repositorio',
          '...',
        ]}
      />
      <Pacote
        x={539}
        y={175}
        nome="Camada de Persistência"
        linhas={['Conta, PessoaConta', 'Pessoa, Movimento', '...']}
      />

      <Depende
        pontos={[
          [539, 69],
          [453, 69],
        ]}
        rotuloX={471}
        rotuloY={54}
      />
      <Depende
        pontos={[
          [879, 69],
          [793, 69],
        ]}
        rotuloX={811}
        rotuloY={54}
      />
      {/* persistência depende de domínio, e não da camada logo acima dela,
          então a seta contorna por fora até o pacote da direita */}
      <Depende
        pontos={[
          [789, 239],
          [1004, 239],
          [1004, 129],
        ]}
        rotuloX={1014}
        rotuloY={186}
      />
    </Quadro>
  )
}
