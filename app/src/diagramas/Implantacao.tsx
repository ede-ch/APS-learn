import { Linha, Quadro, Rotulo } from './base'

/**
 * Figura 1.11 do livro, Sistema de Controle Bancário.
 *
 * Seis nós de hardware, cada um com o artefato que roda dentro dele, e
 * as ligações com o protocolo escrito em cima.
 */

const PROFUNDIDADE = 14

function No({
  x,
  y,
  largura,
  nome,
  artefato,
}: {
  x: number
  y: number
  largura: number
  nome: string
  artefato: string
}) {
  const altura = 96
  const d = PROFUNDIDADE
  const meio = x + largura / 2

  return (
    <g>
      {/* o cubo: face, tampa e lateral */}
      <path
        d={`M ${x} ${y} L ${x + d} ${y - d} L ${x + largura + d} ${y - d} L ${x + largura} ${y} z`}
        fill="var(--papel)"
        stroke="var(--tinta)"
        className="traco"
      />
      <path
        d={`M ${x + largura} ${y} L ${x + largura + d} ${y - d} L ${x + largura + d} ${y + altura - d} L ${x + largura} ${y + altura} z`}
        fill="var(--papel)"
        stroke="var(--tinta)"
        className="traco"
      />
      <rect
        x={x}
        y={y}
        width={largura}
        height={altura}
        fill="var(--papel)"
        stroke="var(--tinta)"
        className="traco"
      />

      <Rotulo x={meio} y={y + 11} tamanho={8.5} cor="var(--laranja)">
        «device»
      </Rotulo>
      <Rotulo x={meio} y={y + 24} tamanho={9.5} peso={700}>
        {nome}
      </Rotulo>

      {/* o artefato instalado no nó */}
      <rect
        x={x + 10}
        y={y + 44}
        width={largura - 20}
        height={24}
        fill="var(--amarelo)"
        stroke="var(--tinta)"
        className="traco"
      />
      <Rotulo x={x + 14} y={y + 56} tamanho={8} ancora="start">
        {artefato}
      </Rotulo>
      <g>
        <rect
          x={x + largura - 28}
          y={y + 48}
          width={16}
          height={12}
          fill="var(--papel)"
          stroke="var(--tinta)"
          className="traco"
        />
        <rect
          x={x + largura - 33}
          y={y + 50}
          width={8}
          height={3}
          fill="var(--papel)"
          stroke="var(--tinta)"
          className="traco"
        />
        <rect
          x={x + largura - 33}
          y={y + 55}
          width={8}
          height={3}
          fill="var(--papel)"
          stroke="var(--tinta)"
          className="traco"
        />
      </g>
    </g>
  )
}

/**
 * Na ligação vertical o rótulo sai para o lado, senão a própria linha
 * passa por dentro das letras.
 */
function Protocolo({
  x,
  y,
  aoLado,
}: {
  x: number
  y: number
  aoLado?: boolean
}) {
  return (
    <Rotulo
      x={aoLado ? x + 10 : x}
      y={y}
      tamanho={9}
      cor="var(--laranja)"
      ancora={aoLado ? 'start' : 'middle'}
    >
      «TCP/IP»
    </Rotulo>
  )
}

export function Implantacao() {
  return (
    <Quadro
      altura={340}
      titulo="Diagrama de implantação com seis nós ligados por TCP/IP"
    >
      <No
        x={112}
        y={44}
        largura={200}
        nome="Caixa Eletrônico"
        artefato="InterfaceCaixaEletrônico"
      />
      <No
        x={392}
        y={44}
        largura={210}
        nome="Kerberos : Firewall"
        artefato="Firewall"
      />
      <No
        x={682}
        y={44}
        largura={220}
        nome="Pegasus : Comunicação"
        artefato="ServidorComunicacao"
      />
      <No
        x={982}
        y={44}
        largura={220}
        nome="Poseidon : Aplicação"
        artefato="GerenciadorAutoatendimento"
      />
      <No
        x={682}
        y={214}
        largura={220}
        nome="Hera : Banco de Dados"
        artefato="SGBD"
      />
      <No
        x={982}
        y={214}
        largura={220}
        nome="Zeus : Aplicação"
        artefato="GerenciadorContas"
      />

      <Linha x1={326} y1={92} x2={392} y2={92} />
      <Protocolo x={359} y={79} />
      <Linha x1={616} y1={92} x2={682} y2={92} />
      <Protocolo x={649} y={79} />
      <Linha x1={916} y1={92} x2={982} y2={92} />
      <Protocolo x={949} y={79} />
      <Linha x1={792} y1={140} x2={792} y2={200} />
      <Protocolo x={792} y={172} aoLado />
      <Linha x1={1092} y1={140} x2={1092} y2={200} />
      <Protocolo x={1092} y={172} aoLado />
      <Linha x1={916} y1={262} x2={982} y2={262} />
      <Protocolo x={949} y={249} />
    </Quadro>
  )
}
