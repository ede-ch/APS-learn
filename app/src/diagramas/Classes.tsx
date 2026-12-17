import { Classificador, Linha, Losango, Quadro, Rotulo } from './base'

/**
 * Figura 1.2 do livro, recorte do Sistema de Controle Bancário.
 *
 * Pessoa é abstrata e PessoaFisica herda dela. Entre Pessoa e ContaComum
 * existe uma agregação, com o losango vazado no lado do todo, e entre
 * ContaComum e Movimento uma associação simples.
 */
export function Classes() {
  return (
    <Quadro
      altura={330}
      titulo="Diagrama de classes com Pessoa, PessoaFisica, ContaComum, ContaEspecial e Movimento"
    >
      <Classificador
        x={209}
        y={33}
        largura={206}
        nome="Pessoa"
        marcador="{abstract}"
        italico
        linhas={[
          '# nomePessoa : String',
          '# enderecoPessoa : String',
          '# cepPessoa : long',
          '# telefonePessoa : String',
          '# rendaPessoa : double',
          '# situacaoPessoa : int = 1',
        ]}
      />

      <Classificador
        x={209}
        y={219}
        largura={206}
        nome="PessoaFisica"
        linhas={[
          '- cpfPessoa : long',
          '- rgPessoa : long',
          '- idadePessoa : int',
        ]}
      />
      {/* generalização: o triângulo vazado aponta para a classe mais geral */}
      <Linha x1={312} y1={219} x2={312} y2={159} ponta="heranca" />

      <Classificador
        x={549}
        y={33}
        largura={228}
        nome="ContaComum"
        linhas={[
          '# numeroConta : long {readOnly}',
          '# /aberturaConta : Date {readOnly}',
          '# /fechamentoConta : Date [0..1]',
          '# situacaoConta : int = 1',
          '# senhaConta : int',
          '# /saldoConta : double = 0',
        ]}
      />

      <Classificador
        x={549}
        y={219}
        largura={228}
        nome="ContaEspecial"
        linhas={['- limiteConta : double']}
      />
      <Linha x1={663} y1={219} x2={663} y2={155} ponta="heranca" />

      {/* agregação: Pessoa é o todo, então o losango fica do lado dela */}
      <Linha x1={433} y1={83} x2={549} y2={83} />
      <Losango cx={424} cy={83} />
      <Rotulo x={476} y={68} tamanho={9.5} cor="var(--apagado)">
        possui
      </Rotulo>
      <Rotulo x={437} y={93} tamanho={9} ancora="start" cor="var(--apagado)">
        1..*
      </Rotulo>
      <Rotulo x={534} y={93} tamanho={9} ancora="end" cor="var(--apagado)">
        1..*
      </Rotulo>

      {/* associação simples entre ContaComum e Movimento */}
      <Linha x1={777} y1={83} x2={909} y2={83} />
      <Rotulo x={843} y={68} tamanho={9.5} cor="var(--apagado)">
        registra
      </Rotulo>
      <Rotulo x={785} y={93} tamanho={9} ancora="start" cor="var(--apagado)">
        1..*
      </Rotulo>
      <Rotulo x={890} y={93} tamanho={9} ancora="end" cor="var(--apagado)">
        1..*
      </Rotulo>

      <Classificador
        x={909}
        y={33}
        largura={210}
        nome="Movimento"
        linhas={[
          '- tipoMovimento : int',
          '- /dataMovimento : Date',
          '- /horaMovimento : Time',
          '- valorMovimento : double',
        ]}
      />
    </Quadro>
  )
}
