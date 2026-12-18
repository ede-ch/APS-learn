/**
 * As anotações que aparecem na margem conforme a pessoa rola a leitura.
 *
 * São o que alguém escreveria a lápis ao lado da figura, na primeira vez
 * que entendeu aquilo. Por isso são curtas, diretas, e falam da seção que
 * está do lado, não do diagrama em geral: isso o texto principal já faz.
 *
 * Três por leitura, uma para cada âncora: a faixa da notação, o exemplo
 * do livro e o trecho de código.
 */

export type Ancora = 'notacao' | 'exemplo' | 'codigo'

export type Anotacao = {
  ancora: Ancora
  texto: string
}

export const ANOTACOES: Record<string, Anotacao[]> = {
  'casos-de-uso': [
    {
      ancora: 'notacao',
      texto:
        'O ator não é só gente. Outro sistema que consome o seu também é um ator.',
    },
    {
      ancora: 'exemplo',
      texto:
        'Repare que nenhuma elipse diz como. Caso de uso é o que o sistema faz, visto de fora.',
    },
    {
      ancora: 'codigo',
      texto:
        'Se um caso de uso não cabe em um método com nome de verbo, provavelmente são dois.',
    },
  ],

  classes: [
    {
      ancora: 'notacao',
      texto:
        'A barra sobre o atributo quer dizer derivado: o valor é calculado, não guardado.',
    },
    {
      ancora: 'exemplo',
      texto:
        'O losango fica sempre do lado do todo. Trocar de lado inverte quem contém quem.',
    },
    {
      ancora: 'codigo',
      texto:
        'Este é o único diagrama que um gerador de código consegue traduzir quase sozinho.',
    },
  ],

  objetos: [
    {
      ancora: 'notacao',
      texto:
        'O sublinhado é o que separa objeto de classe. Sem ele, é a classe de novo.',
    },
    {
      ancora: 'exemplo',
      texto:
        'Um diagrama de objetos é uma fotografia. Um segundo depois, os valores já são outros.',
    },
    {
      ancora: 'codigo',
      texto:
        'Serve para conferir se o diagrama de classes aguenta um caso real, com dados de verdade.',
    },
  ],

  pacotes: [
    {
      ancora: 'notacao',
      texto:
        'O desenho é uma pasta mesmo: a abinha em cima veio do arquivo de papel.',
    },
    {
      ancora: 'exemplo',
      texto:
        'Se duas setas apontam uma para a outra, há dependência circular. É o cheiro de um projeto difícil de mexer.',
    },
    {
      ancora: 'codigo',
      texto:
        'Abra o seu projeto e compare as pastas com este desenho. Deviam ser a mesma coisa.',
    },
  ],

  sequencia: [
    {
      ancora: 'notacao',
      texto:
        'Fronteira, controle e entidade são as classes de análise. Tela, regra e dado.',
    },
    {
      ancora: 'exemplo',
      texto:
        'Leia de cima para baixo, uma seta por vez. A altura é o tempo passando.',
    },
    {
      ancora: 'codigo',
      texto:
        'Cada barra laranja é um método que ainda não retornou. É a pilha de chamadas desenhada.',
    },
  ],

  comunicacao: [
    {
      ancora: 'notacao',
      texto:
        'Aqui a posição não quer dizer nada. Quem guarda a ordem é o número.',
    },
    {
      ancora: 'exemplo',
      texto:
        'Sem linha entre dois objetos, não há conversa possível entre eles.',
    },
    {
      ancora: 'codigo',
      texto:
        'Mesma interação do diagrama de sequência. Escolha um dos dois, não desenhe os dois.',
    },
  ],

  'maquina-de-estados': [
    {
      ancora: 'notacao',
      texto:
        'entry roda ao entrar, exit ao sair, do enquanto está dentro. Três momentos diferentes.',
    },
    {
      ancora: 'exemplo',
      texto:
        'O que está escrito sobre a seta é o evento que dispara a mudança, não a ação.',
    },
    {
      ancora: 'codigo',
      texto:
        'Vale para um objeto só, ao longo da vida dele. Não é o fluxo do sistema inteiro.',
    },
  ],

  atividade: [
    {
      ancora: 'notacao',
      texto:
        'Losango é escolha, barra grossa é paralelo. Um decide, o outro divide.',
    },
    {
      ancora: 'exemplo',
      texto:
        'Toda saída de um losango precisa de condição escrita, senão não se sabe por onde ir.',
    },
    {
      ancora: 'codigo',
      texto:
        'É o diagrama mais parecido com o corpo de um método. Quase um fluxograma com regras.',
    },
  ],

  'visao-geral-de-interacao': [
    {
      ancora: 'notacao',
      texto:
        'ref aponta para um diagrama que existe em outro lugar. É uma chamada, não uma cópia.',
    },
    {
      ancora: 'exemplo',
      texto:
        'Serve quando um processo tem tantas interações que o diagrama de sequência não cabe.',
    },
    {
      ancora: 'codigo',
      texto:
        'Pense nele como o método principal, que chama os outros e decide a ordem.',
    },
  ],

  componentes: [
    {
      ancora: 'notacao',
      texto:
        'Bola é o que a peça oferece, meia-lua é o que ela precisa. Encaixadas, formam a ligação.',
    },
    {
      ancora: 'exemplo',
      texto:
        'Componente não é classe. É uma peça que se troca por outra sem mexer em volta.',
    },
    {
      ancora: 'codigo',
      texto:
        'A interface é o contrato. Enquanto ele for respeitado, o que há dentro é problema da peça.',
    },
  ],

  implantacao: [
    {
      ancora: 'notacao',
      texto:
        'A caixa em três dimensões é um nó: máquina, container ou ambiente de execução.',
    },
    {
      ancora: 'exemplo',
      texto:
        'Escreva o protocolo sobre a linha que liga dois nós. Sem ele, não se sabe como conversam.',
    },
    {
      ancora: 'codigo',
      texto:
        'É o diagrama que o pessoal de infraestrutura lê. Os outros treze são para quem programa.',
    },
  ],

  'estrutura-composta': [
    {
      ancora: 'notacao',
      texto:
        'O quadradinho na borda é a porta: o ponto por onde o todo fala com o mundo.',
    },
    {
      ancora: 'exemplo',
      texto:
        'As partes estão dentro da caixa do todo. É isso que separa composição de associação.',
    },
    {
      ancora: 'codigo',
      texto:
        'Se o todo deixar de existir, as partes vão junto. Por isso elas nascem dentro dele.',
    },
  ],

  temporizacao: [
    {
      ancora: 'notacao',
      texto:
        'O degrau na linha é o instante da mudança. A altura diz em que estado está.',
    },
    {
      ancora: 'exemplo',
      texto:
        'Use quando o prazo importa de verdade: sistema embarcado, protocolo, tempo real.',
    },
    {
      ancora: 'codigo',
      texto:
        'Os outros diagramas mostram a ordem. Só este mostra quanto tempo cada coisa levou.',
    },
  ],

  perfil: [
    {
      ancora: 'notacao',
      texto:
        'As aspas anguladas «» chamam-se guillemets. Dentro delas vai o nome do estereótipo.',
    },
    {
      ancora: 'exemplo',
      texto: 'Perfil é a UML esticada para um domínio, sem deixar de ser UML.',
    },
    {
      ancora: 'codigo',
      texto:
        'Se você já escreveu @Entity ou @Component, já usou um perfil sem saber o nome.',
    },
  ],
}
