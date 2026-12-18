/**
 * O que cada diagrama vira, na hora de escrever o sistema.
 *
 * A UML não é desenho por desenho: cada símbolo tem um correspondente no
 * código. Esta é a ponte, e é o que costuma faltar quando se estuda só a
 * notação. Os trechos seguem os mesmos exemplos do livro, para que a pessoa
 * reconheça no código as classes que acabou de ver na figura.
 *
 * Java aparece na maioria porque é a linguagem em que o livro escreve os
 * atributos e as operações. Onde o diagrama não fala de classes, como na
 * implantação e nos pacotes, o trecho usa o que de fato o representa.
 */

export type Trecho = {
  /** uma frase: o que este trecho mostra */
  intro: string
  linguagem: string
  /** uma linha por item, para a animação acender uma de cada vez */
  linhas: string[]
  /** o que, no desenho, virou o quê, no código */
  dePara: [string, string][]
}

export const CODIGO: Record<string, Trecho> = {
  'casos-de-uso': {
    intro:
      'Cada elipse do diagrama é uma coisa que o sistema sabe fazer, e no código vira uma operação pública com nome de verbo.',
    linguagem: 'Java',
    linhas: [
      'public class ControleEmitirSaldo {',
      '',
      '    private final ControleValidarSenha validarSenha;',
      '    private final ContaComum conta;',
      '',
      '    public double emitirSaldo(long numeroConta, int senha) {',
      '        // «include»: o caso incluído sempre acontece',
      '        validarSenha.validar(numeroConta, senha);',
      '',
      '        // «extend»: só acontece sob condição',
      '        if (conta.isEspecial()) {',
      '            emitirLimite();',
      '        }',
      '        return conta.getSaldoConta();',
      '    }',
      '}',
    ],
    dePara: [
      ['Caso de uso', 'um método público, nomeado com um verbo'],
      ['Ator', 'quem chama esse método, de fora do sistema'],
      ['«include»', 'uma chamada que acontece sempre'],
      ['«extend»', 'uma chamada dentro de um if'],
      ['Fronteira do sistema', 'o que é público e o que fica de dentro'],
    ],
  },

  classes: {
    intro:
      'Este é o diagrama que mais se parece com o código. Cada caixa vira uma classe, e cada linha entre caixas vira um campo ou uma herança.',
    linguagem: 'Java',
    linhas: [
      'public abstract class Pessoa {',
      '    protected String nomePessoa;',
      '    protected long cepPessoa;',
      '    protected double rendaPessoa;',
      '    protected int situacaoPessoa = 1;',
      '',
      '    // a agregação: o losango fica do lado do todo',
      '    protected List<ContaComum> contas = new ArrayList<>();',
      '}',
      '',
      'public class PessoaFisica extends Pessoa {',
      '    private long cpfPessoa;',
      '    private int idadePessoa;',
      '}',
    ],
    dePara: [
      ['Nome em itálico e {abstract}', 'abstract class'],
      ['Triângulo vazado', 'extends'],
      ['# protegido, - privado, + público', 'protected, private, public'],
      ['Losango na ponta do todo', 'uma lista dentro da classe do todo'],
      ['= 1 no atributo', 'o valor com que o campo nasce'],
      ['Multiplicidade 1..*', 'a lista nunca fica vazia'],
    ],
  },

  objetos: {
    intro:
      'Se o diagrama de classes é a declaração, o de objetos é a execução: um retrato dos valores em um instante.',
    linguagem: 'Java',
    linhas: [
      'PessoaFisica pesfis1 = new PessoaFisica();',
      'pesfis1.setNomePessoa("José da Silva");',
      'pesfis1.setCpfPessoa(71689347095L);',
      'pesfis1.setIdadePessoa(27);',
      '',
      'ContaComum comum1 = new ContaComum();',
      'comum1.setNumeroConta(175589);',
      'comum1.setSaldoConta(0);',
      '',
      '// a ligação entre os dois objetos',
      'pesfis1.getContas().add(comum1);',
    ],
    dePara: [
      ['Nome sublinhado', 'uma variável, não um tipo'],
      ['pesfis1 : PessoaFisica', 'o nome da variável e a classe dela'],
      ['atributo = valor', 'o estado naquele instante'],
      ['Ligação entre objetos', 'a referência que um guarda do outro'],
      ['Sem multiplicidade', 'aqui já são instâncias, uma a uma'],
    ],
  },

  pacotes: {
    intro:
      'O diagrama de pacotes é a árvore de pastas do projeto, e as setas tracejadas são os imports.',
    linguagem: 'Java',
    linhas: [
      'br.com.banco',
      '├── visao       // as telas',
      '├── controle    // as regras de cada caso de uso',
      '└── modelo      // Pessoa, ContaComum, Movimento',
      '',
      'package br.com.banco.controle;',
      '',
      '// a seta tracejada do diagrama, escrita',
      'import br.com.banco.modelo.ContaComum;',
      '',
      '// o modelo não importa o controle: a seta tem um sentido só',
    ],
    dePara: [
      ['Pacote', 'uma pasta, e a cláusula package'],
      ['Seta tracejada', 'um import'],
      ['O sentido da seta', 'quem depende de quem, e nunca o contrário'],
      ['Pacote dentro de pacote', 'subpasta, com o nome composto por pontos'],
    ],
  },

  sequencia: {
    intro:
      'A ordem vertical das setas é a ordem em que os métodos são chamados. Ler o diagrama de cima para baixo é ler a pilha de chamadas.',
    linguagem: 'Java',
    linhas: [
      '// :VisaoEmitirSaldo',
      'void inserirCartao(long numeroConta) {',
      '    controle.numeroContaInformado(numeroConta);',
      '}',
      '',
      '// ControleEmitirSaldo',
      'void numeroContaInformado(long numeroConta) {',
      '    if (conta.consultarConta(numeroConta)) {  // seta cheia, e o retorno',
      '        visao.solicitarSenha();',
      '    }',
      '}',
      '',
      'void senhaInformada(int senha) {',
      '    if (conta.validarSenha(senha)) {',
      '        double saldo = conta.emitirSaldo();',
      '        visao.apresentarSaldo(saldo);',
      '    }',
      '}',
    ],
    dePara: [
      ['Linha de vida', 'um objeto vivo durante a interação'],
      ['Seta cheia', 'uma chamada de método'],
      ['Seta tracejada', 'o return da chamada'],
      ['Foco de execução', 'o tempo em que o método está na pilha'],
      ['A ordem de cima para baixo', 'a ordem das linhas no código'],
    ],
  },

  comunicacao: {
    intro:
      'O código é o mesmo do diagrama de sequência. O que muda é o que o desenho destaca: aqui, quem fala com quem, e a numeração guarda a ordem.',
    linguagem: 'Java',
    linhas: [
      '// 1: o cliente aciona a tela',
      'visao.inserirCartao(numeroConta);',
      '',
      '//   1.1: a tela aciona o controle',
      'controle.numeroContaInformado(numeroConta);',
      '',
      '//     1.1.1: o controle consulta a entidade',
      'conta.consultarConta(numeroConta);',
      '',
      '//   1.2: e só então a tela pede a senha',
      'visao.solicitarSenha();',
      '',
      '// mesma troca do diagrama de sequência, outro enfoque',
    ],
    dePara: [
      ['Número da mensagem', 'a ordem, que aqui não vem da posição'],
      ['Número com ponto, 1.1', 'uma chamada dentro de outra'],
      ['Linha entre dois objetos', 'um conhece o outro, e pode chamá-lo'],
      ['Ausência de linha', 'esses dois não se falam'],
    ],
  },

  'maquina-de-estados': {
    intro:
      'Um estado é um valor que o objeto guarda; uma transição é o método que troca esse valor, e a guarda entre colchetes é a condição do if.',
    linguagem: 'Java',
    linhas: [
      'public enum Situacao { ATIVA, ESPECIAL, ENCERRADA }',
      '',
      'public class ContaComum {',
      '',
      '    // o estado inicial: a bolinha cheia do diagrama',
      '    private Situacao situacao = Situacao.ATIVA;',
      '',
      '    public void encerrar() {',
      '        // a guarda [saldo = 0], escrita',
      '        if (situacao == Situacao.ATIVA && saldoConta == 0) {',
      '            situacao = Situacao.ENCERRADA;',
      '        }',
      '    }',
      '}',
    ],
    dePara: [
      ['Estado', 'um valor possível de um campo'],
      ['Estado inicial', 'o valor com que o objeto nasce'],
      ['Transição', 'o método que troca esse valor'],
      ['Guarda entre colchetes', 'a condição do if'],
      ['Estado final', 'o valor a partir do qual nada mais muda'],
    ],
  },

  atividade: {
    intro:
      'As ações viram instruções e os losangos viram if. É o diagrama que mais se parece com o corpo de um método.',
    linguagem: 'Java',
    linhas: [
      'inserirCartao();                 // ação',
      '',
      'int tentativas = 0;',
      'boolean senhaValida = false;',
      '',
      'while (!senhaValida && tentativas < 3) {',
      '    senhaValida = validarSenha(lerSenha());',
      '    tentativas++;',
      '}',
      '',
      'if (senhaValida) {               // o losango',
      '    emitirSaldo();',
      '} else {',
      '    encerrarSessao();',
      '}',
    ],
    dePara: [
      ['Ação, o retângulo arredondado', 'uma instrução ou uma chamada'],
      ['Losango', 'um if, ou o fim dele quando a seta volta'],
      ['Barra grossa de bifurcação', 'o que roda em paralelo'],
      ['Círculo cheio e círculo com anel', 'o começo e o fim do método'],
      ['Raia', 'quem é responsável por aquele trecho'],
    ],
  },

  'visao-geral-de-interacao': {
    intro:
      'Cada quadro é um diagrama inteiro tratado como um bloco. No código, é a função que orquestra as outras.',
    linguagem: 'Java',
    linhas: [
      'public void atender() {',
      '',
      '    // ref: o diagrama de sequência Validar Senha, inteiro',
      '    boolean autenticado = validarSenha();',
      '',
      '    if (autenticado) {',
      '        // ref: o diagrama de sequência Emitir Saldo',
      '        emitirSaldo();',
      '    } else {',
      '        registrarFalha();',
      '    }',
      '}',
    ],
    dePara: [
      ['Quadro com ref', 'uma chamada a um fluxo descrito em outro lugar'],
      ['Losango', 'o if que escolhe entre os fluxos'],
      ['A moldura de fora', 'o método que coordena tudo'],
      ['Um quadro de interação', 'um trecho detalhado ali mesmo'],
    ],
  },

  componentes: {
    intro:
      'A bola é o que a peça oferece e o soquete é o que ela precisa receber. No código, uma é implements e a outra é um campo.',
    linguagem: 'Java',
    linhas: [
      'public interface ITeclado { void teclar(char c); }',
      'public interface IMonitor { void exibir(String texto); }',
      '',
      'public class PlacaMae implements ITeclado {',
      '',
      '    // o soquete, a meia-lua: o que a peça precisa de fora',
      '    private IMonitor monitor;',
      '',
      '    // a bola: o que a peça oferece a quem a usar',
      '    public void teclar(char c) {',
      '        monitor.exibir(String.valueOf(c));',
      '    }',
      '}',
    ],
    dePara: [
      ['Bola, a interface fornecida', 'implements'],
      ['Soquete, a interface requerida', 'um campo do tipo da interface'],
      ['Bola encaixada no soquete', 'quem entrega para quem precisa'],
      ['Componente', 'uma peça que se troca sem mexer nas outras'],
      ['Porta, o quadradinho na borda', 'o ponto por onde a peça se conecta'],
    ],
  },

  implantacao: {
    intro:
      'Aqui não há classes: há máquinas. O que no desenho é um nó, no projeto é um serviço, com o artefato que roda dentro dele.',
    linguagem: 'YAML',
    linhas: [
      'services:',
      '',
      '  navegador:              # nó: a máquina do cliente',
      '    image: banco-cliente',
      '',
      '  servidor-app:           # nó: o servidor de aplicação',
      '    image: banco-app      # artefato: o que roda nele',
      '    depends_on:',
      '      - banco-dados       # caminho de comunicação',
      '',
      '  banco-dados:            # nó: o servidor de banco',
      '    image: postgres:16',
    ],
    dePara: [
      ['Nó, a caixa em três dimensões', 'uma máquina, uma VM ou um container'],
      ['Artefato', 'o arquivo que de fato roda naquele nó'],
      ['Caminho de comunicação', 'a rede entre dois nós'],
      ['O estereótipo no nó', 'o papel daquela máquina'],
    ],
  },

  'estrutura-composta': {
    intro:
      'As partes vivem dentro do todo e morrem junto com ele. No código, são campos que o próprio todo cria.',
    linguagem: 'Java',
    linhas: [
      'public class PlacaMae implements ITeclado {',
      '',
      '    // as partes: nascem com o todo e não existem sem ele',
      '    private final Processador processador = new Processador();',
      '    private final Memoria memoria = new Memoria();',
      '    private final Rom rom = new Rom();',
      '',
      '    // a porta: por onde o todo fala com o mundo de fora',
      '    public void teclar(char c) {',
      '        // o conector: quem, lá dentro, atende o pedido',
      '        processador.processar(c);',
      '    }',
      '}',
    ],
    dePara: [
      ['Parte, a caixa de dentro', 'um campo criado pelo próprio todo'],
      ['Porta, o quadradinho na borda', 'o método público do todo'],
      ['Conector', 'a chamada de uma parte para outra'],
      ['O todo deixar de existir', 'as partes vão junto, por isso final'],
    ],
  },

  temporizacao: {
    intro:
      'Os outros diagramas mostram a ordem; este mostra a hora. O eixo é tempo medido, então o código que lhe corresponde é o que registra instantes.',
    linguagem: 'Java',
    linhas: [
      '// cada mudança de estado, com o instante em que ocorreu',
      'registrar(  0, Situacao.ATIVA);',
      'registrar( 15, Situacao.ESPECIAL);   // entrou no limite',
      'registrar( 42, Situacao.ATIVA);      // cobriu o saldo',
      '',
      '// a restrição de duração do diagrama, verificada',
      'long dentroDoLimite = fim - inicio;',
      'assert dentroDoLimite <= 30 : "passou do tempo previsto";',
    ],
    dePara: [
      ['Linha de estado', 'o valor do campo em cada instante'],
      ['O eixo horizontal', 'tempo medido, não apenas a ordem'],
      ['O degrau na linha', 'o instante exato em que o valor mudou'],
      ['Restrição de duração', 'um limite que dá para verificar'],
    ],
  },

  perfil: {
    intro:
      'Um estereótipo é uma marca nova colada em algo que já existe. Em código, é exatamente o que uma anotação faz.',
    linguagem: 'Java',
    linhas: [
      '// a definição do estereótipo: o perfil',
      '@Target(ElementType.TYPE)',
      '@Retention(RetentionPolicy.RUNTIME)',
      'public @interface Entity { }',
      '',
      '// o uso: «Entity» colado em uma classe comum',
      '@Entity',
      'public class ContaComum {',
      '    private long numeroConta;',
      '}',
    ],
    dePara: [
      ['Estereótipo «Entity»', 'uma anotação escrita antes da classe'],
      ['Perfil', 'o conjunto dessas anotações, definido uma vez'],
      ['Metaclasse estendida', 'onde a anotação pode ser usada, o @Target'],
      ['Aplicar o perfil ao modelo', 'importar e usar as anotações no projeto'],
    ],
  },
}
