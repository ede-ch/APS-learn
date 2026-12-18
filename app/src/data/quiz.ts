import { LEITURAS, POR_SLUG, type Simbolo } from './leituras'

/**
 * O quiz de cada diagrama: cinco perguntas, montadas a partir do que a
 * própria leitura já ensina.
 *
 * Nada aqui é escrito à mão. As perguntas saem da faixa de notação, do
 * erro comum e do quando usar, e os enganos vêm das outras leituras, que
 * é justamente o que se troca na hora da prova: a fronteira de um
 * diagrama pelo nó de outro.
 *
 * Isso tem uma consequência boa: nenhuma pergunta pode discordar do
 * conteúdo, porque é o mesmo conteúdo. Corrigida a leitura, o quiz se
 * corrige junto.
 *
 * São sempre cinco, nesta ordem: dois encaixes, um intruso, o erro comum
 * e o momento de usar. A conta fecha até para o diagrama de perfil, que é
 * o mais magro, com três símbolos só.
 */

export type PecaArte = {
  arte: string
  nome: string
  /** de que leitura este símbolo veio, para explicar o engano */
  origem: string
  certa: boolean
}

export type PecaTexto = {
  texto: string
  origem: string
  certa: boolean
}

export type Pergunta =
  | {
      tipo: 'encaixe'
      enunciado: string
      pista: string
      resposta: string
      pecas: PecaArte[]
    }
  | {
      tipo: 'intruso'
      enunciado: string
      pista: string
      resposta: string
      pecas: PecaArte[]
    }
  | {
      tipo: 'texto'
      enunciado: string
      pista: string
      resposta: string
      pecas: PecaTexto[]
    }

/** Quantas alternativas aparecem em cada pergunta. */
const ALTERNATIVAS = 4

/**
 * Embaralhamento com semente.
 *
 * Precisa ser estável: um quiz que muda de ordem a cada render faria a
 * peça saltar de lugar no meio do clique, e nenhum teste conseguiria
 * afirmar nada sobre ele.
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

/** Tira repetidos pelo nome, que é o que a pessoa lê na alternativa. */
function semRepetir(lista: ComOrigem[]) {
  return lista.filter((s, i) => lista.findIndex((o) => o.nome === s.nome) === i)
}

export function perguntasDe(slug: string): Pergunta[] {
  const leitura = POR_SLUG.get(slug)
  if (!leitura) return []

  const daCasa: ComOrigem[] = leitura.notacao.map((s) => ({
    ...s,
    origem: leitura.nome,
  }))
  const deFora = semRepetir(
    TODOS.filter((s) => !daCasa.some((d) => d.nome === s.nome)),
  )
  const outrasLeituras = LEITURAS.filter((l) => l.slug !== slug)

  const sorteados = embaralhar(daCasa, semente(slug))
  const perguntas: Pergunta[] = []

  // 1 e 2: a descrição é a pista, a peça certa é o símbolo
  for (const certo of sorteados.slice(0, 2)) {
    const enganos = embaralhar(deFora, semente(slug + certo.arte)).slice(
      0,
      ALTERNATIVAS - 1,
    )
    perguntas.push({
      tipo: 'encaixe',
      enunciado: 'Qual peça encaixa aqui?',
      pista: certo.descricao,
      resposta: certo.nome,
      pecas: embaralhar(
        [
          { ...certo, certa: true },
          ...enganos.map((o) => ({ ...o, certa: false })),
        ],
        semente(certo.arte + slug),
      ).map(({ arte, nome, origem, certa }) => ({ arte, nome, origem, certa })),
    })
  }

  // 3: três símbolos da casa e um de fora, que é o que sobra
  const intruso = embaralhar(deFora, semente(slug + 'intruso'))[0]
  if (intruso) {
    const companhia = sorteados.slice(0, ALTERNATIVAS - 1)
    perguntas.push({
      tipo: 'intruso',
      enunciado: 'Qual destes não aparece neste diagrama?',
      pista: `Três são da notação de ${leitura.nome.toLowerCase()}.`,
      resposta: intruso.nome,
      pecas: embaralhar(
        [
          { ...intruso, certa: true },
          ...companhia.map((o) => ({ ...o, certa: false })),
        ],
        semente('intruso' + slug),
      ).map(({ arte, nome, origem, certa }) => ({ arte, nome, origem, certa })),
    })
  }

  // 4: o erro comum deste diagrama, no meio dos erros dos outros
  const errosDeFora = embaralhar(outrasLeituras, semente(slug + 'erro')).slice(
    0,
    ALTERNATIVAS - 1,
  )
  perguntas.push({
    tipo: 'texto',
    enunciado: 'Qual é o erro comum neste diagrama?',
    pista: 'Os outros três são erros de outros diagramas.',
    resposta: leitura.erroComum.texto,
    pecas: embaralhar(
      [
        { texto: leitura.erroComum.texto, origem: leitura.nome, certa: true },
        ...errosDeFora.map((l) => ({
          texto: l.erroComum.texto,
          origem: l.nome,
          certa: false,
        })),
      ],
      semente('erro' + slug),
    ),
  })

  // 5: em que ponto do projeto ele entra
  const quandoDeFora = embaralhar(
    outrasLeituras,
    semente(slug + 'quando'),
  ).slice(0, ALTERNATIVAS - 1)
  perguntas.push({
    tipo: 'texto',
    enunciado: 'Quando este diagrama entra no projeto?',
    pista: 'Cada alternativa é o momento de um diagrama diferente.',
    resposta: leitura.quandoUsar,
    pecas: embaralhar(
      [
        { texto: leitura.quandoUsar, origem: leitura.nome, certa: true },
        ...quandoDeFora.map((l) => ({
          texto: l.quandoUsar,
          origem: l.nome,
          certa: false,
        })),
      ],
      semente('quando' + slug),
    ),
  })

  return perguntas
}
