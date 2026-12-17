/**
 * Os termos da disciplina, com a definição curta de cada um.
 *
 * A fonte é o livro do professor e o material das aulas. A área serve para
 * filtrar na tela: quem está lendo sobre sequência consegue ver só o
 * vocabulário daquele diagrama.
 */

export const AREAS = [
  'Fundamentos',
  'Orientação a objetos',
  'Casos de uso',
  'Classes',
  'Objetos',
  'Pacotes',
  'Sequência',
  'Comunicação',
  'Estados',
  'Atividade',
  'Visão geral',
  'Componentes',
  'Implantação',
  'Estrutura composta',
  'Perfil',
  'Arquitetura',
] as const

export type Area = (typeof AREAS)[number]

export type Termo = { termo: string; definicao: string; area: Area }

export const GLOSSARIO: Termo[] = [
  // ---------- fundamentos ----------
  {
    termo: 'UML',
    definicao:
      'A linguagem de modelagem nascida da união de três métodos orientados a objeto: o de Booch, o OMT e o OOSE.',
    area: 'Fundamentos',
  },
  {
    termo: 'Modelo de software',
    definicao:
      'Uma visão do sistema sob um aspecto. Nenhum modelo sozinho dá conta do sistema inteiro, por isso existem vários diagramas.',
    area: 'Fundamentos',
  },
  {
    termo: 'Elicitação de requisitos',
    definicao:
      'A fase em que se levanta o que o software precisa fazer, antes de modelar qualquer coisa.',
    area: 'Fundamentos',
  },
  {
    termo: 'Requisito funcional',
    definicao: 'O que o sistema deve fazer. É daqui que saem os casos de uso.',
    area: 'Fundamentos',
  },
  {
    termo: 'Requisito não funcional',
    definicao:
      'As qualidades exigidas do sistema, como desempenho, segurança ou tempo de resposta.',
    area: 'Fundamentos',
  },
  {
    termo: 'Ferramenta CASE',
    definicao:
      'O software que ajuda a desenhar e manter os modelos, e às vezes gera código a partir deles.',
    area: 'Fundamentos',
  },
  {
    termo: 'Metamodelo',
    definicao: 'O modelo que define como a própria UML é construída.',
    area: 'Fundamentos',
  },
  {
    termo: 'Metaclasse',
    definicao:
      'Um elemento do metamodelo da UML, como Actor ou Class, que um perfil pode estender.',
    area: 'Fundamentos',
  },
  {
    termo: 'Classificador',
    definicao:
      'Qualquer elemento que descreve um conjunto de instâncias: uma classe, um componente, um ator.',
    area: 'Fundamentos',
  },
  {
    termo: 'Diagrama estrutural',
    definicao:
      'Mostra como o sistema é feito por dentro, numa visão parada: classes, objetos, pacotes, componentes.',
    area: 'Fundamentos',
  },
  {
    termo: 'Diagrama comportamental',
    definicao:
      'Mostra como o sistema se comporta ao longo do tempo: casos de uso, atividade, estados, interações.',
    area: 'Fundamentos',
  },

  // ---------- orientação a objetos ----------
  {
    termo: 'Classe',
    definicao:
      'O molde que define os atributos e as operações de um conjunto de objetos. Representa uma categoria.',
    area: 'Orientação a objetos',
  },
  {
    termo: 'Objeto',
    definicao:
      'Um membro concreto da categoria que a classe descreve, com valores próprios nos atributos.',
    area: 'Orientação a objetos',
  },
  {
    termo: 'Instância',
    definicao:
      'Outro nome para o objeto quando se quer frisar que ele veio de uma classe.',
    area: 'Orientação a objetos',
  },
  {
    termo: 'Atributo',
    definicao:
      'Uma característica da classe, onde os objetos guardam os seus dados.',
    area: 'Orientação a objetos',
  },
  {
    termo: 'Operação',
    definicao:
      'A atividade que um objeto pode executar. Também chamada de método ou comportamento.',
    area: 'Orientação a objetos',
  },
  {
    termo: 'Visibilidade',
    definicao:
      'O nível de acesso a um atributo ou método: mais é público, menos é privado, cerquilha é protegido e til é pacote.',
    area: 'Orientação a objetos',
  },
  {
    termo: 'Encapsulamento',
    definicao:
      'Guardar o estado interno do objeto e expor só as operações, para que ninguém de fora mexa nos dados direto.',
    area: 'Orientação a objetos',
  },
  {
    termo: 'Herança',
    definicao:
      'A subclasse reaproveita os atributos e métodos da superclasse, e acrescenta o que é só dela.',
    area: 'Orientação a objetos',
  },
  {
    termo: 'Herança múltipla',
    definicao:
      'Quando uma subclasse herda características de duas ou mais superclasses ao mesmo tempo.',
    area: 'Orientação a objetos',
  },
  {
    termo: 'Polimorfismo',
    definicao:
      'A subclasse redeclara um método herdado: mesmo nome, comportamento diferente.',
    area: 'Orientação a objetos',
  },
  {
    termo: 'Classe abstrata',
    definicao:
      'A classe que não gera objeto direto, só serve de molde para as subclasses. O nome vem em itálico.',
    area: 'Orientação a objetos',
  },
  {
    termo: 'Persistência',
    definicao:
      'Guardar os objetos de forma permanente, em disco ou banco, para que sobrevivam ao fim da execução.',
    area: 'Orientação a objetos',
  },

  // ---------- casos de uso ----------
  {
    termo: 'Ator',
    definicao:
      'O papel de quem interage com o sistema de fora: uma pessoa, outro sistema ou um dispositivo.',
    area: 'Casos de uso',
  },
  {
    termo: 'Caso de uso',
    definicao:
      'Um serviço completo que o sistema oferece, do ponto de vista de quem o procura.',
    area: 'Casos de uso',
  },
  {
    termo: 'Associação de caso de uso',
    definicao: 'A linha que liga o ator ao caso de uso que ele utiliza.',
    area: 'Casos de uso',
  },
  {
    termo: 'Inclusão',
    definicao:
      'Uma rotina comum a mais de um caso de uso é posta à parte e incluída por eles. Acontece sempre.',
    area: 'Casos de uso',
  },
  {
    termo: 'Extensão',
    definicao:
      'Um cenário opcional, que só acontece sob uma condição, estende o comportamento de outro caso de uso.',
    area: 'Casos de uso',
  },
  {
    termo: 'Ponto de extensão',
    definicao:
      'O ponto exato no caso de uso a partir do qual o comportamento pode ser estendido.',
    area: 'Casos de uso',
  },
  {
    termo: 'Generalização de caso de uso',
    definicao:
      'Um caso de uso é um tipo especial de outro e herda os passos dele.',
    area: 'Casos de uso',
  },
  {
    termo: 'Fronteira de sistema',
    definicao:
      'O retângulo que separa o que está dentro do sistema do que está fora dele.',
    area: 'Casos de uso',
  },
  {
    termo: 'Documentação de caso de uso',
    definicao:
      'O texto que descreve o caso de uso passo a passo, com o fluxo principal e os alternativos.',
    area: 'Casos de uso',
  },

  // ---------- classes ----------
  {
    termo: 'Associação',
    definicao:
      'O vínculo entre duas classes cujos objetos se conhecem e trocam informação.',
    area: 'Classes',
  },
  {
    termo: 'Associação unária',
    definicao:
      'Também chamada reflexiva: liga objetos de uma classe a outros objetos da mesma classe.',
    area: 'Classes',
  },
  {
    termo: 'Associação binária',
    definicao: 'Liga objetos de duas classes distintas. É o tipo mais comum.',
    area: 'Classes',
  },
  {
    termo: 'Associação ternária',
    definicao:
      'Conecta objetos de mais de duas classes, com um losango para onde convergem as ligações.',
    area: 'Classes',
  },
  {
    termo: 'Associação qualificada',
    definicao:
      'Usa um atributo único para identificar um objeto dentro de uma coleção.',
    area: 'Classes',
  },
  {
    termo: 'Classe associativa',
    definicao:
      'Existe quando há atributos que pertencem à associação, e não a nenhuma das classes ligadas.',
    area: 'Classes',
  },
  {
    termo: 'Agregação',
    definicao:
      'Associação em que um todo é complementado por partes que continuam existindo sem ele. Losango vazado.',
    area: 'Classes',
  },
  {
    termo: 'Composição',
    definicao:
      'Agregação com vínculo mais forte: a parte pertence só àquele todo e deixa de existir junto com ele.',
    area: 'Classes',
  },
  {
    termo: 'Multiplicidade',
    definicao:
      'Quantos objetos de um lado da associação se ligam a quantos do outro.',
    area: 'Classes',
  },
  {
    termo: 'Navegabilidade',
    definicao:
      'A seta na ponta da associação diz de qual lado se consegue alcançar o outro.',
    area: 'Classes',
  },
  {
    termo: 'Dependência',
    definicao:
      'Um elemento usa o outro e muda quando o outro muda. Seta tracejada.',
    area: 'Classes',
  },
  {
    termo: 'Realização',
    definicao:
      'Dependência especializada que mistura generalização e dependência: a classe se compromete a implementar uma interface.',
    area: 'Classes',
  },
  {
    termo: 'Generalização',
    definicao:
      'A relação de herança no diagrama: o triângulo vazado aponta para a classe mais geral.',
    area: 'Classes',
  },
  {
    termo: 'Atributo derivado',
    definicao:
      'Leva uma barra na frente porque é calculado a partir de outros, e não armazenado.',
    area: 'Classes',
  },
  {
    termo: 'Atributo estático',
    definicao: 'Pertence à classe e não a cada objeto. Vem sublinhado.',
    area: 'Classes',
  },
  {
    termo: 'Restrição',
    definicao:
      'Condição entre chaves que precisa valer para a classe, o atributo ou a associação.',
    area: 'Classes',
  },
  {
    termo: 'OCL',
    definicao:
      'Object Constraint Language, a linguagem formal para escrever restrições que a UML sozinha não expressa.',
    area: 'Classes',
  },
  {
    termo: 'Enumeração',
    definicao:
      'Tipo de dado cujos valores válidos são listados no próprio modelo, com o estereótipo «enumeration».',
    area: 'Classes',
  },
  {
    termo: 'Interface',
    definicao:
      'O contrato de serviços, sem implementação. Pode vir como classe com «interface» ou como círculo e semicírculo.',
    area: 'Classes',
  },
  {
    termo: 'Interface fornecida',
    definicao:
      'O serviço que o elemento oferece. Círculo fechado e vazado, ligado por linha sólida através de uma porta.',
    area: 'Classes',
  },
  {
    termo: 'Interface requerida',
    definicao:
      'O serviço que o elemento precisa receber de outro. Semicírculo com a concavidade virada para fora.',
    area: 'Classes',
  },
  {
    termo: 'Estereótipo',
    definicao:
      'Extensão da linguagem escrita entre guilhemets, como «entity», que marca um uso particular de um elemento.',
    area: 'Classes',
  },
  {
    termo: 'Estereótipo «boundary»',
    definicao:
      'A classe de fronteira: a tela ou o canal por onde o ator fala com o sistema.',
    area: 'Classes',
  },
  {
    termo: 'Estereótipo «control»',
    definicao:
      'A classe de controle: quem coordena o passo a passo de um caso de uso.',
    area: 'Classes',
  },
  {
    termo: 'Estereótipo «entity»',
    definicao:
      'A classe de entidade: o dado do negócio que precisa ficar guardado.',
    area: 'Classes',
  },
  {
    termo: 'Modelo de domínio',
    definicao:
      'O diagrama de classes numa visão conceitual, só com o vocabulário do negócio, sem detalhe de implementação.',
    area: 'Classes',
  },
  {
    termo: 'Mapeamento para tabelas',
    definicao:
      'A tradução das classes e associações do modelo para tabelas, colunas e chaves de um banco relacional.',
    area: 'Classes',
  },
  {
    termo: 'Chave estrangeira',
    definicao:
      'A coluna que, na tabela, materializa uma associação apontando para a chave de outra tabela.',
    area: 'Classes',
  },

  // ---------- objetos ----------
  {
    termo: 'Objeto nomeado',
    definicao:
      'Traz o nome da instância antes dos dois pontos, como pedido1 : Pedido, e vem sublinhado.',
    area: 'Objetos',
  },
  {
    termo: 'Objeto anônimo',
    definicao:
      'Sem nome próprio: só os dois pontos e o nome da classe, quando a identidade não importa.',
    area: 'Objetos',
  },
  {
    termo: 'Vínculo',
    definicao:
      'A instância de uma associação: a ligação concreta entre dois objetos que se conhecem.',
    area: 'Objetos',
  },
  {
    termo: 'Dependência «instanceOf»',
    definicao:
      'Liga o objeto à classe de que ele é instância, quando convém deixar isso explícito.',
    area: 'Objetos',
  },

  // ---------- pacotes ----------
  {
    termo: 'Pacote',
    definicao:
      'Um agrupamento lógico de elementos do modelo, desenhado como uma pasta.',
    area: 'Pacotes',
  },
  {
    termo: 'Pacote dentro de pacote',
    definicao:
      'Pacotes podem conter outros pacotes, formando a hierarquia do modelo.',
    area: 'Pacotes',
  },
  {
    termo: 'Subsistema',
    definicao:
      'Pacote com o estereótipo «subsystem», que representa uma parte do sistema com vida relativamente própria.',
    area: 'Pacotes',
  },
  {
    termo: 'Camada',
    definicao:
      'Pacote que agrupa elementos de uma mesma responsabilidade: visão, controle, domínio, persistência.',
    area: 'Pacotes',
  },

  // ---------- sequência ----------
  {
    termo: 'Linha de vida',
    definicao:
      'O participante da interação, em geral uma instância, desenhado como uma coluna tracejada que desce.',
    area: 'Sequência',
  },
  {
    termo: 'Foco de execução',
    definicao:
      'A barra fina sobre a linha de vida que mostra o período em que aquele participante está ativo.',
    area: 'Sequência',
  },
  {
    termo: 'Mensagem síncrona',
    definicao:
      'A chamada em que quem envia espera o retorno para continuar. Ponta de seta cheia.',
    area: 'Sequência',
  },
  {
    termo: 'Mensagem assíncrona',
    definicao:
      'Quem envia segue o seu caminho sem esperar resposta. Ponta de seta aberta.',
    area: 'Sequência',
  },
  {
    termo: 'Mensagem de retorno',
    definicao: 'O que a chamada devolveu, em seta tracejada de ponta aberta.',
    area: 'Sequência',
  },
  {
    termo: 'Mensagem construtora',
    definicao:
      'Cria uma linha de vida no meio da interação, atingindo a caixa do novo objeto pela lateral.',
    area: 'Sequência',
  },
  {
    termo: 'Mensagem destrutora',
    definicao: 'Elimina uma linha de vida, encerrando-a com um X na ponta.',
    area: 'Sequência',
  },
  {
    termo: 'Autochamada',
    definicao:
      'A linha de vida chama um método dela mesma; a seta sai e volta para a própria barra de execução.',
    area: 'Sequência',
  },
  {
    termo: 'Mensagem encontrada',
    definicao:
      'Chega de um remetente desconhecido: começa num círculo cheio e termina numa linha de vida.',
    area: 'Sequência',
  },
  {
    termo: 'Mensagem perdida',
    definicao:
      'Vai para um destinatário desconhecido: sai de uma linha de vida e termina num círculo cheio.',
    area: 'Sequência',
  },
  {
    termo: 'Fragmento combinado',
    definicao:
      'O quadro que envolve um trecho da interação e diz, pelo operador, como aquele trecho se comporta.',
    area: 'Sequência',
  },
  {
    termo: 'Operador alt',
    definicao:
      'Caminhos alternativos: só o que satisfaz a condição de guarda é executado.',
    area: 'Sequência',
  },
  {
    termo: 'Operador opt',
    definicao: 'Trecho opcional: executa se a condição valer, e é só isso.',
    area: 'Sequência',
  },
  {
    termo: 'Operador loop',
    definicao:
      'Repete o trecho enquanto a condição valer ou pelo número de vezes indicado.',
    area: 'Sequência',
  },
  {
    termo: 'Operador par',
    definicao:
      'Os trechos separados pela linha tracejada acontecem em paralelo.',
    area: 'Sequência',
  },
  {
    termo: 'Operador ref',
    definicao:
      'Referencia uma interação descrita em outro diagrama, em vez de repeti-la aqui.',
    area: 'Sequência',
  },
  {
    termo: 'Portão',
    definicao:
      'O ponto de conexão que liga uma mensagem de fora do fragmento a uma mensagem de dentro dele.',
    area: 'Sequência',
  },
  {
    termo: 'Invariante de estado',
    definicao:
      'Restrição que precisa valer para o participante naquele ponto da interação.',
    area: 'Sequência',
  },
  {
    termo: 'Restrição de duração',
    definicao: 'O prazo máximo ou mínimo entre dois instantes da interação.',
    area: 'Sequência',
  },
  {
    termo: 'Condição de guarda',
    definicao:
      'A condição entre colchetes que precisa ser verdadeira para aquele caminho acontecer.',
    area: 'Sequência',
  },

  // ---------- comunicação ----------
  {
    termo: 'Mensagem numerada',
    definicao:
      'Aqui não existe eixo de tempo, então é o número que diz a ordem em que as mensagens acontecem.',
    area: 'Comunicação',
  },
  {
    termo: 'Numeração aninhada',
    definicao:
      'O 1.1 depois do 1 mostra que aquela chamada foi disparada por dentro da anterior.',
    area: 'Comunicação',
  },

  // ---------- estados ----------
  {
    termo: 'Estado',
    definicao:
      'A situação em que um objeto permanece por um tempo, enquanto espera um evento.',
    area: 'Estados',
  },
  {
    termo: 'Transição',
    definicao:
      'O evento que causa a mudança de um estado para outro, desenhado como seta entre os dois.',
    area: 'Estados',
  },
  {
    termo: 'Estado inicial',
    definicao: 'O círculo cheio que marca por onde a máquina começa.',
    area: 'Estados',
  },
  {
    termo: 'Estado final',
    definicao:
      'O alvo, círculo cheio dentro de outro vazado, que marca onde a máquina se encerra.',
    area: 'Estados',
  },
  {
    termo: 'Atividades internas',
    definicao:
      'O que o objeto faz no estado: entry ao entrar, do enquanto permanece e exit ao sair.',
    area: 'Estados',
  },
  {
    termo: 'Transição interna',
    definicao: 'Acontece dentro do estado sem tirar o objeto dele.',
    area: 'Estados',
  },
  {
    termo: 'Autotransição',
    definicao:
      'Sai do estado e volta para ele, disparando as ações de saída e de entrada no caminho.',
    area: 'Estados',
  },
  {
    termo: 'Pseudoestado de escolha',
    definicao:
      'O ponto em que se decide, por uma condição de guarda, qual estado vem a seguir.',
    area: 'Estados',
  },
  {
    termo: 'Bifurcação e união',
    definicao:
      'A barra grossa que abre o fluxo em caminhos paralelos e depois os junta de novo.',
    area: 'Estados',
  },
  {
    termo: 'Estado composto',
    definicao: 'Estado que contém subestados dentro de si.',
    area: 'Estados',
  },
  {
    termo: 'Pseudoestado de história',
    definicao:
      'Guarda o último subestado em que o objeto estava, para retomar dali depois de uma interrupção.',
    area: 'Estados',
  },
  {
    termo: 'Estado ortogonal',
    definicao:
      'Estado composto com mais de uma região, cujos estados são assumidos em paralelo.',
    area: 'Estados',
  },
  {
    termo: 'Estado de sincronismo',
    definicao: 'Faz um estado de uma região esperar por um estado de outra.',
    area: 'Estados',
  },
  {
    termo: 'Estado de submáquina',
    definicao:
      'Equivale a um estado composto, mas os subestados ficam descritos em outro diagrama, para poder reusar.',
    area: 'Estados',
  },
  {
    termo: 'Pseudoestado de junção',
    definicao:
      'Une vários fluxos num só ou divide um fluxo em vários, podendo usar condições de guarda.',
    area: 'Estados',
  },
  {
    termo: 'Ponto de entrada e de saída',
    definicao:
      'Caminhos alternativos para entrar ou sair de um estado composto, usados em casos excepcionais.',
    area: 'Estados',
  },
  {
    termo: 'Pseudoestado de término',
    definicao:
      'Força o fim da máquina de estados, por exemplo diante de uma exceção. Desenhado como um X.',
    area: 'Estados',
  },

  // ---------- atividade ----------
  {
    termo: 'Atividade',
    definicao:
      'O processo inteiro que o diagrama descreve, composto de nós e fluxos.',
    area: 'Atividade',
  },
  {
    termo: 'Nó de ação',
    definicao:
      'Um passo da atividade. É atômico, não se decompõe. Retângulo de cantos arredondados.',
    area: 'Atividade',
  },
  {
    termo: 'Fluxo de controle',
    definicao: 'A seta que leva de um passo ao seguinte.',
    area: 'Atividade',
  },
  {
    termo: 'Nó inicial',
    definicao: 'O círculo cheio por onde o fluxo começa.',
    area: 'Atividade',
  },
  {
    termo: 'Nó final de atividade',
    definicao:
      'Encerra a atividade inteira. Alvo, como no diagrama de estados.',
    area: 'Atividade',
  },
  {
    termo: 'Final de fluxo',
    definicao:
      'Encerra só aquele fluxo, não a atividade toda. Círculo com um X dentro.',
    area: 'Atividade',
  },
  {
    termo: 'Nó de decisão',
    definicao:
      'O losango que escolhe um caminho entre vários, conforme a condição de guarda.',
    area: 'Atividade',
  },
  {
    termo: 'Nó de bifurcação e união',
    definicao:
      'A barra grossa que abre caminhos paralelos e depois os sincroniza. Não confundir com decisão.',
    area: 'Atividade',
  },
  {
    termo: 'Fluxo de objetos',
    definicao:
      'O conector por onde passam objetos ou dados, e não apenas o controle.',
    area: 'Atividade',
  },
  {
    termo: 'Nó de objeto',
    definicao:
      'Representa uma instância disponível em determinado ponto da atividade.',
    area: 'Atividade',
  },
  {
    termo: 'Alfinete',
    definicao:
      'Nó de objeto pequeno, montado na borda da ação, que representa uma entrada ou uma saída dela.',
    area: 'Atividade',
  },
  {
    termo: 'Nó de buffer central',
    definicao:
      'Gerencia fluxos de várias origens e destinos, como uma memória intermediária. Não se liga direto a ações.',
    area: 'Atividade',
  },
  {
    termo: 'Depósito de dados',
    definicao:
      'Nó de objeto com «datastore», que guarda os valores de forma persistente.',
    area: 'Atividade',
  },
  {
    termo: 'Exceção',
    definicao:
      'Desvio do fluxo normal diante de um erro, representado pelo fluxo de interrupção.',
    area: 'Atividade',
  },
  {
    termo: 'Partição',
    definicao:
      'As raias que dividem o diagrama por responsável, mostrando de quem é cada passo.',
    area: 'Atividade',
  },
  {
    termo: 'Região interrompível',
    definicao:
      'Agrupa elementos que podem ser interrompidos por um evento externo.',
    area: 'Atividade',
  },
  {
    termo: 'Nó de atividade estruturada',
    definicao:
      'Uma ação que por dentro é um grupo de nós e fluxos, que não podem ser compartilhados com fora.',
    area: 'Atividade',
  },
  {
    termo: 'Nó condicional',
    definicao:
      'Nó estruturado com cláusulas: cada uma tem um teste e o corpo que roda se o teste passar.',
    area: 'Atividade',
  },
  {
    termo: 'Nó de laço',
    definicao:
      'Nó estruturado dividido em iniciação, teste e corpo, que repete enquanto o teste valer.',
    area: 'Atividade',
  },
  {
    termo: 'Região de expansão',
    definicao:
      'Recebe uma coleção e executa os nós de dentro uma vez para cada valor dela.',
    area: 'Atividade',
  },
  {
    termo: 'Conector de fluxo',
    definicao:
      'Atalho em forma de círculo com uma letra, usado quando os nós a ligar ficam distantes. Vem sempre em par.',
    area: 'Atividade',
  },

  // ---------- visão geral de interação ----------
  {
    termo: 'Quadro ref',
    definicao: 'Referencia uma interação inteira descrita em outro diagrama.',
    area: 'Visão geral',
  },
  {
    termo: 'Quadro sd',
    definicao:
      'Traz um diagrama de sequência completo embutido como um passo da visão geral.',
    area: 'Visão geral',
  },

  // ---------- componentes ----------
  {
    termo: 'Componente',
    definicao:
      'Uma parte substituível do sistema, lógica ou física, com interfaces próprias.',
    area: 'Componentes',
  },
  {
    termo: 'Conector de montagem',
    definicao:
      'O encaixe entre dois componentes: quem requer leva o soquete e abraça a bola de quem fornece.',
    area: 'Componentes',
  },
  {
    termo: 'Visão de caixa preta',
    definicao:
      'Mostra o componente só por fora, pelas suas interfaces, sem revelar o que tem dentro.',
    area: 'Componentes',
  },
  {
    termo: 'Visão de caixa branca',
    definicao:
      'Mostra as classes e os componentes internos que o componente implementa.',
    area: 'Componentes',
  },
  {
    termo: 'Delegação',
    definicao:
      'Liga a porta do componente externo à parte interna que de fato atende aquele serviço.',
    area: 'Componentes',
  },

  // ---------- implantação ----------
  {
    termo: 'Nó',
    definicao:
      'Recurso computacional onde o software roda ou onde ficam os arquivos. Desenhado como um cubo.',
    area: 'Implantação',
  },
  {
    termo: 'Dispositivo',
    definicao:
      'Nó com o estereótipo «device», o hardware físico propriamente dito.',
    area: 'Implantação',
  },
  {
    termo: 'Ambiente de execução',
    definicao:
      'Nó que roda sobre o hardware e hospeda os artefatos, como um servidor de aplicação.',
    area: 'Implantação',
  },
  {
    termo: 'Artefato',
    definicao:
      'Entidade física concreta: um executável, uma biblioteca, um arquivo de configuração.',
    area: 'Implantação',
  },
  {
    termo: 'Manifestação',
    definicao:
      'A dependência «manifest» que diz qual artefato materializa qual componente.',
    area: 'Implantação',
  },
  {
    termo: 'Especificação de implantação',
    definicao:
      'Conjunto de propriedades que define os parâmetros de execução de um artefato dentro de um nó.',
    area: 'Implantação',
  },

  // ---------- estrutura composta ----------
  {
    termo: 'Colaboração',
    definicao:
      'Conjunto de entidades que cooperam para executar uma tarefa. Elipse tracejada com a descrição dentro.',
    area: 'Estrutura composta',
  },
  {
    termo: 'Papel',
    definicao:
      'A função que uma instância cumpre dentro da colaboração. Aqui interessa a função, não a classe.',
    area: 'Estrutura composta',
  },
  {
    termo: 'Ocorrência de colaboração',
    definicao:
      'A aplicação do padrão de uma colaboração a uma situação concreta, com classes ou instâncias reais.',
    area: 'Estrutura composta',
  },
  {
    termo: 'Parte',
    definicao:
      'Instância interna que pertence por composição ao classificador e é destruída junto com ele.',
    area: 'Estrutura composta',
  },
  {
    termo: 'Conector',
    definicao:
      'A linha que liga duas partes entre si ou uma parte a uma porta. Pode ser unidirecional ou bidirecional.',
    area: 'Estrutura composta',
  },
  {
    termo: 'Porta',
    definicao:
      'Quadradinho montado na borda do classificador: o ponto por onde ele fala com o ambiente.',
    area: 'Estrutura composta',
  },

  // ---------- perfil ----------
  {
    termo: 'Perfil',
    definicao:
      'Um pacote que estende o metamodelo da UML para adaptá-la a um domínio que ela não previa.',
    area: 'Perfil',
  },
  {
    termo: 'Extensão de perfil',
    definicao:
      'A seta de triângulo cheio que liga o estereótipo criado à metaclasse que ele estende.',
    area: 'Perfil',
  },

  // ---------- arquitetura e padrões, do material das aulas ----------
  {
    termo: 'Arquitetura de software',
    definicao:
      'A organização do sistema em componentes e nas relações entre eles, decidida antes de escrever o código.',
    area: 'Arquitetura',
  },
  {
    termo: 'Padrão arquitetural',
    definicao:
      'Uma solução de organização que se repete em sistemas diferentes, como camadas ou cliente-servidor.',
    area: 'Arquitetura',
  },
  {
    termo: 'Padrão de projeto',
    definicao:
      'Solução recorrente para um problema de desenho em pequena escala, dentro de um módulo.',
    area: 'Arquitetura',
  },
  {
    termo: 'Arquitetura em camadas',
    definicao:
      'Divide o sistema em faixas de responsabilidade, cada uma dependendo apenas da camada vizinha.',
    area: 'Arquitetura',
  },
  {
    termo: 'Cliente-servidor',
    definicao:
      'Os serviços ficam em servidores e os clientes os consomem pela rede.',
    area: 'Arquitetura',
  },
  {
    termo: 'Pipes e filtros',
    definicao:
      'Os filtros transformam os dados e os pipes os conduzem de um filtro ao próximo.',
    area: 'Arquitetura',
  },
  {
    termo: 'MVC',
    definicao:
      'Separa o modelo, que guarda os dados e as regras, da visão que apresenta e do controle que coordena.',
    area: 'Arquitetura',
  },
  {
    termo: 'Repository',
    definicao:
      'Padrão que gerencia a coleção de objetos de uma entidade, tirando a persistência de dentro do domínio.',
    area: 'Arquitetura',
  },
  {
    termo: 'DAO',
    definicao:
      'Data Access Object: isola o acesso ao banco, para que o repositório não precise saber de SQL.',
    area: 'Arquitetura',
  },
  {
    termo: 'Singleton',
    definicao:
      'Garante que a classe tenha uma única instância e dá um ponto global de acesso a ela.',
    area: 'Arquitetura',
  },
  {
    termo: 'Factory',
    definicao:
      'Concentra num lugar a decisão de qual objeto criar, em vez de espalhar isso pelo código.',
    area: 'Arquitetura',
  },
  {
    termo: 'Observer',
    definicao:
      'Quando um objeto muda, todos os que dependem dele são avisados automaticamente.',
    area: 'Arquitetura',
  },
  {
    termo: 'Strategy',
    definicao: 'Permite que o algoritmo varie independentemente de quem o usa.',
    area: 'Arquitetura',
  },
  {
    termo: 'Fachada',
    definicao:
      'Oferece uma porta de entrada simples para um subsistema complicado.',
    area: 'Arquitetura',
  },
  {
    termo: 'Decorator',
    definicao:
      'Acrescenta comportamento a um objeto envolvendo-o em outro, sem mexer na classe original.',
    area: 'Arquitetura',
  },
  {
    termo: 'Clean Architecture',
    definicao:
      'Organiza o sistema em círculos, com as regras de negócio no centro e a infraestrutura na borda.',
    area: 'Arquitetura',
  },
  {
    termo: 'Microsserviços',
    definicao:
      'O sistema é dividido em serviços pequenos e independentes, cada um com o seu próprio ciclo de vida.',
    area: 'Arquitetura',
  },
]
