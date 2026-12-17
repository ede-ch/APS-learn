/**
 * O conteúdo das catorze leituras.
 *
 * Fica tudo aqui, num lugar só, porque as catorze telas são a mesma página
 * com dados diferentes. Para mudar o texto de uma leitura, mude aqui.
 *
 * Os exemplos são as figuras 1.1 a 1.14 do livro e estão em `src/diagramas`,
 * desenhados em SVG para não perderem nitidez.
 */

export type Grupo = 'Estruturais' | 'Comportamentais' | 'Interação'
export type Coluna = 'estruturais' | 'comportamentais'

export type Simbolo = {
  /** nome do arquivo em /arte, sem a extensão */
  arte: string
  nome: string
  descricao: string
}

export type Aviso = {
  arte: string
  texto: string
}

export type Leitura = {
  numero: number
  slug: string
  /** o título quebra em duas linhas: a segunda sai em laranja */
  titulo: [string, string]
  /** como aparece no cartão da home */
  nome: string
  grupo: Grupo
  coluna: Coluna
  /** ilustração do diagrama, em /arte */
  icone: string
  /** uma linha, para o cartão da home */
  chamada: string
  /** o parágrafo de abertura da leitura */
  resumo: string
  paraQueServe: string
  quandoUsar: string
  depoisVem: string
  notacao: Simbolo[]
  legendaExemplo: string
  repare: Aviso
  boaPratica: Aviso
  erroComum: Aviso
}

export const LEITURAS: Leitura[] = [
  {
    numero: 1,
    slug: 'casos-de-uso',
    titulo: ['CASOS', 'DE USO'],
    nome: 'Casos de Uso',
    grupo: 'Comportamentais',
    coluna: 'comportamentais',
    icone: 'dc-0101',
    chamada: 'As funcionalidades vistas de fora, pelos atores que as usam.',
    resumo:
      'Mostra o que o sistema oferece, visto de fora, sem entrar em como aquilo vai ser implementado.',
    paraQueServe:
      'Apresentar uma visão externa geral das funcionalidades que o sistema oferece aos usuários, numa linguagem simples o bastante para o próprio usuário entender.',
    quandoUsar:
      'Na elicitação e na análise de requisitos, mas consultado durante todo o processo de modelagem.',
    depoisVem:
      'Serve de base para o diagrama de sequência e para o de atividade de cada funcionalidade.',
    notacao: [
      {
        arte: 'r01-0101',
        nome: 'Ator',
        descricao:
          'Quem usa o sistema: uma pessoa, outro sistema ou um dispositivo.',
      },
      {
        arte: 'r01-0103',
        nome: 'Caso de uso',
        descricao:
          'Um serviço completo que o sistema oferece a quem o procura.',
      },
      {
        arte: 'r01-0201',
        nome: 'Associação',
        descricao: 'Liga o ator ao caso de uso que ele utiliza.',
      },
      {
        arte: 'r01-0202',
        nome: 'Generalização',
        descricao:
          'Um caso de uso é um tipo especial de outro e herda o que ele faz.',
      },
      {
        arte: 'r01-0203',
        nome: 'Inclusão',
        descricao:
          'O caso de uso incluído sempre acontece, como parte obrigatória.',
      },
      {
        arte: 'r01-0301',
        nome: 'Extensão',
        descricao: 'O caso de uso estendido só acontece sob uma condição.',
      },
      {
        arte: 'r01-0303',
        nome: 'Fronteira',
        descricao: 'Delimita o que está dentro e o que está fora do sistema.',
      },
    ],
    legendaExemplo:
      'Figura 1.1 do livro, recorte, Sistema de Controle Bancário',
    repare: {
      arte: 'pro2-0101',
      texto:
        'Include é obrigatório e sempre acontece. Extend é opcional e só acontece sob uma condição.',
    },
    boaPratica: {
      arte: 'dup11-0302',
      texto:
        'Nomeie o caso de uso com verbo no infinitivo mais objeto, como Realizar Saque.',
    },
    erroComum: {
      arte: 'st10-0202',
      texto:
        'Escrever caso de uso como passo de tela. Caso de uso é um serviço completo, não um clique.',
    },
  },
  {
    numero: 2,
    slug: 'classes',
    titulo: ['DIAGRAMA', 'DE CLASSES'],
    nome: 'Classes',
    grupo: 'Estruturais',
    coluna: 'estruturais',
    icone: 'de-0101',
    chamada:
      'As classes do sistema, seus atributos, métodos e como se relacionam.',
    resumo:
      'A visão estática da estrutura lógica: que classes existem, o que cada uma guarda e como elas se ligam.',
    paraQueServe:
      'Visualizar as classes com seus atributos e métodos, e demonstrar como elas se relacionam, se complementam e transmitem informações entre si.',
    quandoUsar:
      'Logo depois dos casos de uso, e revisitado durante o projeto inteiro.',
    depoisVem:
      'Apoia a construção da maioria dos outros diagramas da linguagem.',
    notacao: [
      {
        arte: 'r02-0101',
        nome: 'Classe',
        descricao: 'As três faixas: o nome, os atributos e as operações.',
      },
      {
        arte: 'r02-0102',
        nome: 'Classe abstrata',
        descricao:
          'O nome em itálico marca a classe que não gera objeto direto.',
      },
      {
        arte: 'r02-0103',
        nome: 'Visibilidade',
        descricao: 'Mais é público, menos é privado, cerquilha é protegido.',
      },
      {
        arte: 'r02-0201',
        nome: 'Atributo derivado',
        descricao:
          'A barra na frente diz que o valor é calculado, não guardado.',
      },
      {
        arte: 'r03-0203',
        nome: 'Generalização',
        descricao: 'O triângulo vazado aponta para a classe mais geral.',
      },
      {
        arte: 'r03-0201',
        nome: 'Agregação',
        descricao:
          'O losango vazado fica no lado do todo que agrupa as partes.',
      },
      {
        arte: 'r04-0101',
        nome: 'Multiplicidade',
        descricao: 'Quantos objetos de um lado se ligam a quantos do outro.',
      },
    ],
    legendaExemplo:
      'Figura 1.2 do livro, recorte, Sistema de Controle Bancário',
    repare: {
      arte: 'dup11-0101',
      texto:
        'Atributo derivado leva uma barra na frente, como /saldoConta, porque é calculado e não armazenado.',
    },
    boaPratica: {
      arte: 'est1-0302',
      texto:
        'Marque a visibilidade de cada atributo, com mais, menos ou cerquilha, já no modelo.',
    },
    erroComum: {
      arte: 'st10-0103',
      texto:
        'Confundir agregação com composição. Na composição a parte deixa de existir junto com o todo.',
    },
  },
  {
    numero: 3,
    slug: 'objetos',
    titulo: ['DIAGRAMA', 'DE OBJETOS'],
    nome: 'Objetos',
    grupo: 'Estruturais',
    coluna: 'estruturais',
    icone: 'de-0102',
    chamada: 'Os valores que os objetos guardam em um instante da execução.',
    resumo:
      'Uma fotografia do sistema rodando: os mesmos vínculos do diagrama de classes, mas com valores reais dentro.',
    paraQueServe:
      'Fornecer uma visão dos valores armazenados pelos objetos de um diagrama de classes em um determinado momento da execução.',
    quandoUsar:
      'Quando o diagrama de classes sozinho não deixa claro como a coisa fica na prática.',
    depoisVem: 'Acompanha o diagrama de classes, e nunca substitui ele.',
    notacao: [
      {
        arte: 'r05-0101',
        nome: 'Objeto',
        descricao: 'O nome vem sublinhado, e embaixo o valor de cada atributo.',
      },
      {
        arte: 'r05-0102',
        nome: 'Objeto anônimo',
        descricao: 'Sem nome próprio: só os dois pontos e o nome da classe.',
      },
      {
        arte: 'r05-0103',
        nome: 'Ligação',
        descricao: 'A linha que une dois objetos que se conhecem.',
      },
      {
        arte: 'r05-0203',
        nome: 'Teia de objetos',
        descricao: 'Vários objetos ligados, que é o retrato de um instante.',
      },
    ],
    legendaExemplo:
      'Figura 1.3 do livro, recorte, Sistema de Controle Bancário',
    repare: {
      arte: 'est2-0102',
      texto:
        'O nome do objeto vem sublinhado. É isso que distingue um objeto de uma classe no papel.',
    },
    boaPratica: {
      arte: 'dup11-0301',
      texto:
        'Monte o diagrama de objetos com dados reais do caso que está discutindo.',
    },
    erroComum: {
      arte: 'dup11-0103',
      texto:
        'Desenhar objeto com método. O objeto mostra valor de atributo, não operação.',
    },
  },
  {
    numero: 4,
    slug: 'pacotes',
    titulo: ['DIAGRAMA', 'DE PACOTES'],
    nome: 'Pacotes',
    grupo: 'Estruturais',
    coluna: 'estruturais',
    icone: 'de-0103',
    chamada: 'A divisão lógica do modelo em pacotes, subsistemas e camadas.',
    resumo:
      'Como o modelo está dividido logicamente: subsistemas, componentes e as camadas que compõem o sistema.',
    paraQueServe:
      'Representar como os elementos do modelo estão divididos logicamente, em divisões chamadas pacotes.',
    quandoUsar:
      'Quando o modelo cresce e precisa ser organizado, ou para desenhar as camadas da arquitetura.',
    depoisVem:
      'Pode ser usado de maneira independente ou associado a qualquer outro diagrama.',
    notacao: [
      {
        arte: 'r06-0101',
        nome: 'Pacote',
        descricao: 'Um agrupamento de elementos, desenhado como uma pasta.',
      },
      {
        arte: 'r06-0102',
        nome: 'Conteúdo',
        descricao: 'As classes que o pacote guarda, mostradas dentro dele.',
      },
      {
        arte: 'r06-0201',
        nome: 'Dependência',
        descricao:
          'A seta tracejada aponta de quem depende para quem é dependido.',
      },
      {
        arte: 'r06-0204',
        nome: 'Camadas',
        descricao: 'Pacotes empilhados, cada um dependendo da camada acima.',
      },
    ],
    legendaExemplo:
      'Figura 1.4 do livro, recorte, Sistema de Controle Bancário',
    repare: {
      arte: 'pro2-0301',
      texto:
        'A seta tracejada aponta de quem depende para quem é dependido, nunca o contrário.',
    },
    boaPratica: {
      arte: 'dup11-0201',
      texto:
        'Deixe a dependência fluir em um sentido só, das camadas de cima para as de baixo.',
    },
    erroComum: {
      arte: 'est1-0303',
      texto:
        'Dependência nos dois sentidos. Ciclo entre pacotes é sinal de camada mal separada.',
    },
  },
  {
    numero: 5,
    slug: 'sequencia',
    titulo: ['DIAGRAMA', 'DE SEQUÊNCIA'],
    nome: 'Sequência',
    grupo: 'Interação',
    coluna: 'comportamentais',
    icone: 'dc-0102',
    chamada: 'A ordem no tempo das mensagens trocadas entre os objetos.',
    resumo:
      'A ordem no tempo. Quem chama quem, em que ordem, do começo ao fim de um processo.',
    paraQueServe:
      'Mostrar a ordem temporal em que as mensagens são trocadas entre os objetos envolvidos em um determinado processo.',
    quandoUsar:
      'Depois de ter o caso de uso e as classes, para detalhar como uma funcionalidade acontece.',
    depoisVem:
      'O diagrama de comunicação mostra essa mesma troca com outro enfoque.',
    notacao: [
      {
        arte: 'r07-0101',
        nome: 'Ator',
        descricao: 'Quem começa a interação, fora do sistema.',
      },
      {
        arte: 'r07-0102',
        nome: 'Fronteira',
        descricao: 'A tela por onde o ator fala com o sistema.',
      },
      {
        arte: 'r07-0103',
        nome: 'Controle',
        descricao: 'Quem coordena o passo a passo da interação.',
      },
      {
        arte: 'r07-0201',
        nome: 'Entidade',
        descricao: 'O dado que fica guardado e é consultado.',
      },
      {
        arte: 'r07-0203',
        nome: 'Foco de execução',
        descricao: 'A barra na linha de vida mostra quando aquilo está ativo.',
      },
      {
        arte: 'r07-0301',
        nome: 'Mensagem',
        descricao: 'A seta cheia é a chamada de uma linha de vida para outra.',
      },
      {
        arte: 'r07-0302',
        nome: 'Mensagem de retorno',
        descricao: 'A seta tracejada é o que a chamada devolveu.',
      },
    ],
    legendaExemplo:
      'Figura 1.5 do livro, completa, Sistema de Controle Bancário',
    repare: {
      arte: 'dup4-0102',
      texto:
        'O tempo corre de cima para baixo. A ordem vertical das setas é a ordem real dos acontecimentos.',
    },
    boaPratica: {
      arte: 'st10-0201',
      texto:
        'Desenhe o foco de execução, a barra fina na lifeline, para mostrar quem está ativo.',
    },
    erroComum: {
      arte: 'st10-0203',
      texto:
        'Esquecer a mensagem de retorno. Sem ela não se sabe o que a chamada devolveu.',
    },
  },
  {
    numero: 6,
    slug: 'comunicacao',
    titulo: ['DIAGRAMA', 'DE COMUNICAÇÃO'],
    nome: 'Comunicação',
    grupo: 'Interação',
    coluna: 'comportamentais',
    icone: 'dc-0103',
    chamada: 'As mesmas mensagens, olhando para os vínculos entre objetos.',
    resumo:
      'As mesmas mensagens do diagrama de sequência, mas olhando para quem está ligado a quem.',
    paraQueServe:
      'Concentrar-se em como os elementos estão vinculados e quais mensagens trocam entre si, sem se preocupar com a temporalidade do processo.',
    quandoUsar:
      'Quando o que importa é a topologia das ligações, e não a linha do tempo.',
    depoisVem: 'Complementa o diagrama de sequência: um não substitui o outro.',
    notacao: [
      {
        arte: 'r07-0101',
        nome: 'Ator',
        descricao: 'Quem começa a interação, fora do sistema.',
      },
      {
        arte: 'r09-0101',
        nome: 'Fronteira',
        descricao: 'A tela por onde o ator fala com o sistema.',
      },
      {
        arte: 'r09-0102',
        nome: 'Controle',
        descricao: 'Quem coordena o passo a passo da interação.',
      },
      {
        arte: 'r09-0103',
        nome: 'Entidade',
        descricao: 'O dado que fica guardado e é consultado.',
      },
      {
        arte: 'r09-0202',
        nome: 'Vínculo',
        descricao: 'A ligação por onde as mensagens passam.',
      },
      {
        arte: 'r09-0203',
        nome: 'Mensagem numerada',
        descricao:
          'O número indica a ordem, porque aqui não existe eixo de tempo.',
      },
      {
        arte: 'r09-0301',
        nome: 'Mensagem aninhada',
        descricao: '1.1 depois de 1 mostra que uma chamada veio de outra.',
      },
    ],
    legendaExemplo: 'Figura 1.6 do livro, Emitir Saldo',
    repare: {
      arte: 'est2-0303',
      texto:
        'Esse diagrama era chamado de colaboração até a UML 1.5, e mudou de nome na versão 2.0.',
    },
    boaPratica: {
      arte: 'dup4-0201',
      texto:
        'Numere em níveis, como 1, 1.1 e 1.2, para mostrar que uma chamada veio de outra.',
    },
    erroComum: {
      arte: 'est1-0301',
      texto:
        'Deixar as mensagens sem número. Aqui a numeração é a única coisa que indica a ordem.',
    },
  },
  {
    numero: 7,
    slug: 'maquina-de-estados',
    titulo: ['MÁQUINA', 'DE ESTADOS'],
    nome: 'Máquina de Estados',
    grupo: 'Comportamentais',
    coluna: 'comportamentais',
    icone: 'dc-0104',
    chamada: 'Os estados de um elemento e as transições entre eles.',
    resumo:
      'Os estados pelos quais um elemento passa, e o que faz ele mudar de um para o outro.',
    paraQueServe:
      'Demonstrar o comportamento de um elemento por meio de um conjunto finito de transições de estado.',
    quandoUsar:
      'Quando um objeto tem ciclo de vida, como uma conta que abre, movimenta e encerra.',
    depoisVem:
      'Pode modelar uma classe, mas também o comportamento de um caso de uso inteiro.',
    notacao: [
      {
        arte: 'r10-0102',
        nome: 'Estado inicial',
        descricao: 'O círculo cheio marca por onde a máquina começa.',
      },
      {
        arte: 'r10-0101',
        nome: 'Estado',
        descricao: 'Uma situação em que o objeto permanece por um tempo.',
      },
      {
        arte: 'r10-0202',
        nome: 'Estado com ações',
        descricao: 'entry ao entrar, do enquanto está nele, exit ao sair.',
      },
      {
        arte: 'r10-0201',
        nome: 'Transição',
        descricao: 'A seta com o evento que dispara a mudança de estado.',
      },
      {
        arte: 'r10-0103',
        nome: 'Estado final',
        descricao: 'O alvo marca onde a máquina se encerra.',
      },
    ],
    legendaExemplo: 'Figura 1.7 do livro, Emitir Saldo',
    repare: {
      arte: 'pro2-0202',
      texto:
        'Estado é substantivo, como Conta Ativa. Se virou verbo, provavelmente é atividade, e não estado.',
    },
    boaPratica: {
      arte: 'dup11-0102',
      texto:
        'Escreva na transição o evento, a condição de guarda e a ação, nessa ordem.',
    },
    erroComum: {
      arte: 'est2-0203',
      texto:
        'Transição sem evento. Toda seta precisa dizer o que dispara aquela mudança.',
    },
  },
  {
    numero: 8,
    slug: 'atividade',
    titulo: ['DIAGRAMA', 'DE ATIVIDADE'],
    nome: 'Atividade',
    grupo: 'Comportamentais',
    coluna: 'comportamentais',
    icone: 'dc-0201',
    chamada: 'Os passos percorridos para concluir uma atividade ou processo.',
    resumo:
      'O passo a passo de uma atividade, com os desvios, os caminhos paralelos e o fim.',
    paraQueServe:
      'Descrever os passos percorridos para a conclusão de uma atividade, concentrando-se no fluxo de controle e de objetos.',
    quandoUsar:
      'Para detalhar um método complexo, um algoritmo, ou um processo de negócio inteiro.',
    depoisVem: 'Costuma detalhar por dentro um caso de uso específico.',
    notacao: [
      {
        arte: 'r12-0103',
        nome: 'Nó inicial',
        descricao: 'O círculo cheio marca por onde o fluxo começa.',
      },
      {
        arte: 'r12-0101',
        nome: 'Ação',
        descricao: 'Um passo do processo, escrito com verbo.',
      },
      {
        arte: 'r12-0102',
        nome: 'Fluxo de controle',
        descricao: 'A seta que leva de um passo ao seguinte.',
      },
      {
        arte: 'r12-0203',
        nome: 'Decisão',
        descricao: 'O losango escolhe um caminho entre os possíveis.',
      },
      {
        arte: 'r12-0201',
        nome: 'Nó final',
        descricao: 'O alvo marca onde a atividade termina.',
      },
    ],
    legendaExemplo: 'Figura 1.8 do livro, Emitir Saldo',
    repare: {
      arte: 'dup11-0203',
      texto:
        'Decisão escolhe um caminho entre vários. Bifurcação segue por todos ao mesmo tempo.',
    },
    boaPratica: {
      arte: 'dup4-0301',
      texto:
        'Use raias quando houver mais de um responsável, para ver de quem é cada passo.',
    },
    erroComum: {
      arte: 'est1-0201',
      texto:
        'Usar losango para abrir caminhos paralelos. Losango é escolha, a barra é que é paralelismo.',
    },
  },
  {
    numero: 9,
    slug: 'visao-geral-de-interacao',
    titulo: ['VISÃO GERAL', 'DE INTERAÇÃO'],
    nome: 'Visão Geral de Interação',
    grupo: 'Interação',
    coluna: 'comportamentais',
    icone: 'dc-0202',
    chamada: 'Vários subprocessos reunidos em uma visão só.',
    resumo:
      'Um diagrama de atividade onde cada passo é, na verdade, outra interação inteira.',
    paraQueServe:
      'Fornecer uma visão geral dentro de um sistema ou processo de negócio, podendo englobar vários subprocessos.',
    quandoUsar:
      'Quando o processo é grande demais para caber em um diagrama de sequência só.',
    depoisVem:
      'Cada quadro dele costuma virar um diagrama de sequência próprio.',
    notacao: [
      {
        arte: 'r15-0201',
        nome: 'Início e fim',
        descricao: 'Por onde a visão geral começa e por onde ela termina.',
      },
      {
        arte: 'r15-0102',
        nome: 'Quadro ref',
        descricao:
          'Referencia uma interação inteira descrita em outro diagrama.',
      },
      {
        arte: 'r15-0101',
        nome: 'Quadro sd',
        descricao: 'Um diagrama de sequência completo embutido como um passo.',
      },
      {
        arte: 'r15-0202',
        nome: 'Decisão',
        descricao: 'O desvio entre dois subprocessos possíveis.',
      },
    ],
    legendaExemplo: 'Figura 1.9 do livro, Encerramento de Conta Especial',
    repare: {
      arte: 'est2-0201',
      texto:
        'Esse diagrama só passou a existir a partir da UML 2. Antes dela não havia como dar essa visão de cima.',
    },
    boaPratica: {
      arte: 'est2-0202',
      texto:
        'Dê a cada quadro o nome da interação que ele referencia, para poder navegar.',
    },
    erroComum: {
      arte: 'pro2-0201',
      texto:
        'Detalhar mensagens aqui dentro. Esse diagrama é mapa, o detalhe fica no de sequência.',
    },
  },
  {
    numero: 10,
    slug: 'componentes',
    titulo: ['DIAGRAMA', 'DE COMPONENTES'],
    nome: 'Componentes',
    grupo: 'Estruturais',
    coluna: 'estruturais',
    icone: 'de-0104',
    chamada: 'Os componentes lógicos e físicos e as interfaces entre eles.',
    resumo: 'As peças que compõem o sistema e os encaixes entre elas.',
    paraQueServe:
      'Identificar os componentes de um sistema, sejam eles lógicos, como um componente de negócio, ou físicos, como arquivos, bibliotecas e executáveis.',
    quandoUsar:
      'No projeto, quando já se sabe como o sistema será dividido em peças.',
    depoisVem:
      'Os componentes aparecem depois alocados nos nós do diagrama de implantação.',
    notacao: [
      {
        arte: 'r16-0101',
        nome: 'Componente',
        descricao:
          'Uma parte substituível do sistema, com o seu próprio contrato.',
      },
      {
        arte: 'r16-0102',
        nome: 'Interface fornecida',
        descricao: 'O círculo vazado é o serviço que o componente oferece.',
      },
      {
        arte: 'r16-0103',
        nome: 'Interface requerida',
        descricao:
          'O semicírculo é o serviço que o componente precisa receber.',
      },
      {
        arte: 'r16-0201',
        nome: 'Encaixe',
        descricao:
          'Quem requer abraça quem fornece. É assim que dois se ligam.',
      },
      {
        arte: 'r16-0202',
        nome: 'Porta',
        descricao: 'O quadradinho na borda é o ponto por onde o serviço passa.',
      },
    ],
    legendaExemplo: 'Figura 1.10 do livro, Sistema de Controle Bancário',
    repare: {
      arte: 'pro2-0302',
      texto:
        'A bolinha é a interface fornecida e o meio círculo é a requerida. Juntos formam o encaixe.',
    },
    boaPratica: {
      arte: 'dup11-0202',
      texto:
        'Declare as interfaces antes dos componentes: é o contrato que permite a troca.',
    },
    erroComum: {
      arte: 'est1-0202',
      texto:
        'Tratar componente como classe. Componente é unidade substituível, com interface própria.',
    },
  },
  {
    numero: 11,
    slug: 'implantacao',
    titulo: ['DIAGRAMA', 'DE IMPLANTAÇÃO'],
    nome: 'Implantação',
    grupo: 'Estruturais',
    coluna: 'estruturais',
    icone: 'de-0201',
    chamada: 'O hardware, os nós e a distribuição dos módulos do sistema.',
    resumo:
      'O aparato físico sobre o qual o sistema roda: servidores, estações, protocolos e a distribuição dos módulos.',
    paraQueServe:
      'Determinar as necessidades de hardware do sistema, e demonstrar como se dará a distribuição dos módulos quando houver mais de um servidor.',
    quandoUsar:
      'No fim do projeto, quando a arquitetura de execução precisa ser decidida.',
    depoisVem: 'Recebe os artefatos gerados a partir dos componentes.',
    notacao: [
      {
        arte: 'r17-0101',
        nome: 'Nó',
        descricao: 'Um recurso computacional, desenhado como um cubo.',
      },
      {
        arte: 'r17-0102',
        nome: 'Dispositivo',
        descricao: 'O estereótipo «device» marca o nó que é hardware físico.',
      },
      {
        arte: 'r17-0104',
        nome: 'Associação',
        descricao: 'A ligação entre dois nós, com o protocolo escrito em cima.',
      },
      {
        arte: 'r17-0201',
        nome: 'Artefato',
        descricao: 'O arquivo produzido e instalado, como um executável.',
      },
      {
        arte: 'r17-0203',
        nome: 'Artefato no nó',
        descricao: 'O artefato desenhado dentro do nó em que ele roda.',
      },
    ],
    legendaExemplo: 'Figura 1.11 do livro, Sistema de Controle Bancário',
    repare: {
      arte: 'dup4-0202',
      texto:
        'Nó é o hardware ou o ambiente de execução. Artefato é o arquivo que roda dentro dele.',
    },
    boaPratica: {
      arte: 'pro2-0103',
      texto:
        'Escreva o protocolo em cima da linha que liga dois nós, como HTTP ou TCP/IP.',
    },
    erroComum: {
      arte: 'est2-0301',
      texto:
        'Desenhar nó sem dizer o protocolo da ligação. A associação entre nós precisa do protocolo.',
    },
  },
  {
    numero: 12,
    slug: 'estrutura-composta',
    titulo: ['ESTRUTURA', 'COMPOSTA'],
    nome: 'Estrutura Composta',
    grupo: 'Estruturais',
    coluna: 'estruturais',
    icone: 'de-0202',
    chamada: 'As partes internas de um classificador e como colaboram.',
    resumo:
      'O que existe dentro de um classificador e como essas partes conversam entre si.',
    paraQueServe:
      'Descrever a estrutura interna de um classificador, detalhando as partes que o compõem e como elas se comunicam e colaboram entre si.',
    quandoUsar:
      'Quando uma classe ou componente é grande o bastante para ter vida interna.',
    depoisVem:
      'Detalha por dentro o que o diagrama de classes ou o de componentes mostra por fora.',
    notacao: [
      {
        arte: 'r18-0201',
        nome: 'Portas',
        descricao: 'Os quadradinhos na borda, com a interface de cada lado.',
      },
      {
        arte: 'r18-0202',
        nome: 'Partes',
        descricao: 'A estrutura interna, cada parte nomeada e os conectores.',
      },
      {
        arte: 'r18-0203',
        nome: 'Multiplicidade',
        descricao: 'Quantas instâncias daquela parte existem dentro do todo.',
      },
      {
        arte: 'r18-0101',
        nome: 'Colaboração',
        descricao:
          'A elipse tracejada que nomeia uma tarefa feita em conjunto.',
      },
      {
        arte: 'r18-0103',
        nome: 'Papéis',
        descricao: 'Dentro da elipse, quem faz o quê, ligado por um conector.',
      },
    ],
    legendaExemplo: 'Figura 1.12 do livro, estrutura interna de uma placa-mãe',
    repare: {
      arte: 'est2-0302',
      texto:
        'Porta é o ponto por onde a parte interna fala com o mundo fora do classificador.',
    },
    boaPratica: {
      arte: 'dup4-0302',
      texto:
        'Dê nome de papel às partes internas, porque aqui interessa a função, não a classe.',
    },
    erroComum: {
      arte: 'est1-0203',
      texto:
        'Repetir aqui o diagrama de classes. Aqui o foco são papéis e colaborações, não a hierarquia.',
    },
  },
  {
    numero: 13,
    slug: 'temporizacao',
    titulo: ['DIAGRAMA', 'DE TEMPORIZAÇÃO'],
    nome: 'Temporização',
    grupo: 'Interação',
    coluna: 'comportamentais',
    icone: 'dc-0203',
    chamada: 'A mudança de estado de um objeto ao longo do tempo exato.',
    resumo: 'O estado de um objeto desenhado contra uma régua de tempo.',
    paraQueServe:
      'Descrever a mudança no estado ou condição de uma instância em um período específico de tempo, em resposta a eventos externos.',
    quandoUsar:
      'Em sistemas de tempo real, de multimídia e de rede, onde o sincronismo é essencial.',
    depoisVem:
      'Costuma detalhar um trecho crítico de um diagrama de sequência.',
    notacao: [
      {
        arte: 'r19-0101',
        nome: 'Linha de vida',
        descricao: 'A faixa que acompanha o objeto ao longo do tempo.',
      },
      {
        arte: 'r19-0102',
        nome: 'Estado',
        descricao: 'Cada patamar que o objeto ocupa na régua.',
      },
      {
        arte: 'r19-0103',
        nome: 'Evento',
        descricao: 'O que dispara a mudança de um estado para outro.',
      },
      {
        arte: 'r19-0104',
        nome: 'Duração',
        descricao: 'O prazo máximo ou mínimo entre dois instantes.',
      },
    ],
    legendaExemplo: 'Figura 1.13 do livro, etapas de um concurso',
    repare: {
      arte: 'pro2-0203',
      texto:
        'O degrau marca o instante exato da mudança, por isso o eixo horizontal é sempre o tempo.',
    },
    boaPratica: {
      arte: 'est2-0101',
      texto:
        'Marque a restrição de duração entre dois eventos quando o prazo for requisito.',
    },
    erroComum: {
      arte: 'st10-0102',
      texto:
        'Desenhar sem a escala de tempo. Sem a régua embaixo o diagrama perde o sentido.',
    },
  },
  {
    numero: 14,
    slug: 'perfil',
    titulo: ['DIAGRAMA', 'DE PERFIL'],
    nome: 'Perfil',
    grupo: 'Estruturais',
    coluna: 'estruturais',
    icone: 'de-0203',
    chamada: 'A extensão da própria UML com estereótipos e metaclasses.',
    resumo:
      'O diagrama que estende a própria UML para um domínio que ela não tinha previsto.',
    paraQueServe:
      'Adaptar a UML a uma plataforma ou domínio para o qual ela não foi projetada, criando novas metaclasses e estereótipos.',
    quandoUsar:
      'Quando a notação padrão não dá conta do domínio que você precisa modelar.',
    depoisVem:
      'Os estereótipos criados aqui passam a valer dentro dos outros diagramas.',
    notacao: [
      {
        arte: 'r19-0201',
        nome: 'Metaclasse',
        descricao: 'O elemento da própria UML que vai ser estendido.',
      },
      {
        arte: 'r19-0202',
        nome: 'Estereótipo',
        descricao: 'A extensão que você cria, escrita entre guilhemets.',
      },
      {
        arte: 'r19-0203',
        nome: 'Extensão',
        descricao:
          'A seta que liga o estereótipo à metaclasse que ele estende.',
      },
    ],
    legendaExemplo: 'Figura 1.14 do livro, extensão da metaclasse Actor',
    repare: {
      arte: 'dup4-0101',
      texto:
        'Estereótipo vai entre guilhemets, como «device». É isso que marca uma extensão da linguagem.',
    },
    boaPratica: {
      arte: 'dup11-0303',
      texto:
        'Agrupe os estereótipos em um perfil e aplique o perfil no pacote que vai usá-los.',
    },
    erroComum: {
      arte: 'st10-0101',
      texto:
        'Inventar estereótipo sem declarar o perfil. Fora de um perfil ele não tem significado formal.',
    },
  },
]

export const POR_SLUG = new Map(LEITURAS.map((l) => [l.slug, l]))

export function vizinhas(slug: string) {
  const i = LEITURAS.findIndex((l) => l.slug === slug)
  return {
    anterior: i > 0 ? LEITURAS[i - 1] : null,
    proxima: i >= 0 && i < LEITURAS.length - 1 ? LEITURAS[i + 1] : null,
  }
}

export function daColuna(coluna: Coluna) {
  return LEITURAS.filter((l) => l.coluna === coluna)
}

export function arte(nome: string) {
  return `${import.meta.env.BASE_URL}arte/${nome}.png`
}
