import { Classificador, Linha, Quadro } from './base'

/**
 * Figura 1.3 do livro, recorte do Sistema de Controle Bancário.
 *
 * Os mesmos vínculos do diagrama de classes, agora com valores reais.
 * O nome de cada objeto vem sublinhado: é isso que o distingue de uma
 * classe no papel.
 */
export function Objetos() {
  return (
    <Quadro
      altura={360}
      titulo="Diagrama de objetos com pesfis1, comum1, especial1 e dois movimentos"
    >
      <Classificador
        x={189}
        y={37}
        largura={250}
        nome="pesfis1 : PessoaFisica"
        sublinhado
        linhas={[
          'nomePessoa = "José da Silva"',
          'enderecoPessoa = "Av. Brasil, 2017"',
          'cepPessoa = 90860-510',
          'telefonePessoa = "(55) 3527-7263"',
          'rendaPessoa = 5000,00',
          'situacaoPessoa = 1',
          'cpfPessoa = 71689347095',
          'rgPessoa = 1096453125',
          'idadePessoa = 27',
        ]}
      />

      <Classificador
        x={559}
        y={37}
        largura={236}
        nome="comum1 : ContaComum"
        sublinhado
        linhas={[
          'numeroConta = 175589',
          'aberturaConta = 15/05/2014',
          'fechamentoConta = 20/03/2018',
          'situacaoConta = 2',
          'senhaConta = 165243',
          'saldoConta = 0',
        ]}
      />

      <Classificador
        x={559}
        y={217}
        largura={236}
        nome="especial1 : ContaEspecial"
        sublinhado
        linhas={[
          'numeroConta = 186732',
          'aberturaConta = 20/03/2017',
          'situacaoConta = 1',
          'saldoConta = 1500,00',
          'limiteConta = 500,00',
        ]}
      />

      <Classificador
        x={909}
        y={37}
        largura={230}
        nome="mov1 : Movimento"
        sublinhado
        linhas={[
          'tipoMovimento = 1',
          'dataMovimento = 20/03/2017',
          'horaMovimento = 10:35',
          'valorMovimento = 50,00',
        ]}
      />

      <Classificador
        x={909}
        y={217}
        largura={230}
        nome="mov2 : Movimento"
        sublinhado
        linhas={[
          'tipoMovimento = 1',
          'dataMovimento = 05/04/2017',
          'horaMovimento = 11:30',
          'valorMovimento = 3000,00',
        ]}
      />

      {/* as ligações, que aqui não levam multiplicidade: já são instâncias */}
      <Linha x1={439} y1={91} x2={559} y2={91} />
      <Linha x1={439} y1={147} x2={559} y2={271} />
      <Linha x1={795} y1={91} x2={909} y2={91} />
      <Linha x1={795} y1={271} x2={909} y2={271} />
    </Quadro>
  )
}
