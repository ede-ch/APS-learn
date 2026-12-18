import { LEITURAS, POR_SLUG, type Simbolo } from './leituras'

/**
 * O quiz de cada leitura, montado a partir do que a própria leitura já
 * ensina.
 *
 * Nada aqui é escrito à mão. As perguntas saem da faixa de notação: para
 * cada símbolo daquele diagrama, a descrição vira o enunciado e o desenho
 * vira a resposta. Os distratores vêm dos símbolos das outras leituras,
 * que é justamente o que confunde na prova, trocar a fronteira de um
 * diagrama pelo nó de outro.
 *
 * Consequência boa: nenhuma pergunta pode discordar do conteúdo, porque é
 * o mesmo conteúdo. Quando a leitura muda, o quiz muda junto.
 */

export type Opcao = {
  arte: string
  nome: string
  /** de que leitura este símbolo veio, para explicar o engano */
  origem: string
  certa: boolean
}

export type Pergunta = {
  /** a descrição do símbolo, que é a pista */
  enunciado: string
  /** o nome do símbolo certo, revelado depois da resposta */
  resposta: string
  opcoes: Opcao[]
}

/** Quantas peças aparecem para escolher. */
const OPCOES = 4
/** No máximo isto de perguntas, para o quiz não cansar. */
const MAXIMO = 5

/**
 * Embaralhamento com semente.
 *
 * Precisa ser estável: um quiz que muda de ordem a cada render faria a
 * peça escolhida saltar de lugar no meio do clique, e nenhum teste
 * conseguiria afirmar nada sobre ele.
 */
function semente(texto: string) {
  let n = 2166136261
  for (let i = 0; i < texto.length; i++) {
    n ^= texto.charCodeAt(i)
    n = Math.imul(n, 16777619)
  }
  return () => {
    n ^= n << 13
    n ^= n >>> 17
    n ^= n << 5
    return Math.abs(n) / 2147483647
  }
}

function embaralhar<T>(lista: T[], sorteio: () => number): T[] {
  const copia = [...lista]
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(sorteio() * (i + 1))
    ;[copia[i], copia[j]] = [copia[j], copia[i]]
  }
  return copia
}

type ComOrigem = Simbolo & { origem: string }

/** Todos os símbolos do sistema, sabendo de que leitura cada um veio. */
const TODOS: ComOrigem[] = LEITURAS.flatMap((l) =>
  l.notacao.map((s) => ({ ...s, origem: l.nome })),
)

export function perguntasDe(slug: string): Pergunta[] {
  const leitura = POR_SLUG.get(slug)
  if (!leitura) return []

  const sorteio = semente(slug)
  const daCasa = leitura.notacao.map((s) => ({ ...s, origem: leitura.nome }))
  const deFora = TODOS.filter(
    (s) => !daCasa.some((d) => d.arte === s.arte || d.nome === s.nome),
  )

  return embaralhar(daCasa, sorteio)
    .slice(0, MAXIMO)
    .map((certo) => {
      // distratores: símbolos de outras leituras, nunca repetindo desenho
      const outros = embaralhar(deFora, semente(slug + certo.arte))
        .filter(
          (s, i, lista) => lista.findIndex((o) => o.nome === s.nome) === i,
        )
        .slice(0, OPCOES - 1)

      const opcoes: Opcao[] = embaralhar(
        [
          { ...certo, certa: true },
          ...outros.map((o) => ({ ...o, certa: false })),
        ],
        semente(certo.arte + slug),
      ).map(({ arte, nome, origem, certa }) => ({ arte, nome, origem, certa }))

      return { enunciado: certo.descricao, resposta: certo.nome, opcoes }
    })
}
