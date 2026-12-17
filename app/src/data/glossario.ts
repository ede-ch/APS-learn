/** Os termos que aparecem nas leituras, com a definição curta de cada um. */

export type Termo = { termo: string; definicao: string }

export const GLOSSARIO: Termo[] = [
  {
    termo: 'Agregação',
    definicao:
      'Associação em que um todo agrupa partes que continuam existindo sem ele.',
  },
  {
    termo: 'Associação',
    definicao: 'O vínculo entre duas classes cujos objetos se conhecem.',
  },
  {
    termo: 'Ator',
    definicao:
      'Quem interage com o sistema de fora: pessoa, outro sistema ou dispositivo.',
  },
  {
    termo: 'Caso de uso',
    definicao: 'Um serviço completo que o sistema oferece a um ator.',
  },
  {
    termo: 'Classe',
    definicao:
      'O molde que define os atributos e as operações de um conjunto de objetos.',
  },
  {
    termo: 'Colaboração',
    definicao: 'Um conjunto de papéis que cooperam para realizar uma tarefa.',
  },
  {
    termo: 'Componente',
    definicao:
      'Uma parte substituível do sistema, com as suas próprias interfaces.',
  },
  {
    termo: 'Conector',
    definicao: 'A linha que liga duas partes dentro de um classificador.',
  },
  {
    termo: 'Dependência',
    definicao: 'Um elemento usa o outro, e muda quando o outro muda.',
  },
  {
    termo: 'Estado',
    definicao:
      'A situação em que um objeto permanece enquanto espera um evento.',
  },
  {
    termo: 'Estereótipo',
    definicao: 'Uma extensão da linguagem, escrita entre guilhemets.',
  },
  {
    termo: 'Generalização',
    definicao: 'Uma classe herda o que a outra, mais geral, já define.',
  },
  {
    termo: 'Interface fornecida',
    definicao:
      'O serviço que um elemento oferece, desenhado como círculo vazado.',
  },
  {
    termo: 'Interface requerida',
    definicao:
      'O serviço que um elemento precisa receber, desenhado como semicírculo.',
  },
  {
    termo: 'Linha de vida',
    definicao:
      'A coluna tracejada que representa um participante ao longo do tempo.',
  },
  {
    termo: 'Multiplicidade',
    definicao: 'Quantos objetos de um lado se ligam a quantos do outro.',
  },
  {
    termo: 'Nó',
    definicao: 'Um recurso computacional onde os artefatos ficam instalados.',
  },
  {
    termo: 'Objeto',
    definicao: 'Uma instância concreta de uma classe, com o nome sublinhado.',
  },
  {
    termo: 'Pacote',
    definicao: 'Um agrupamento de elementos, desenhado como uma pasta.',
  },
  {
    termo: 'Porta',
    definicao:
      'O ponto na borda por onde um classificador fala com o ambiente.',
  },
  {
    termo: 'Transição',
    definicao: 'A passagem de um estado para outro, disparada por um evento.',
  },
]
