import { GLOSSARIO } from './data/glossario'
import { LEITURAS } from './data/leituras'

/**
 * A busca cobre as três coisas que alguém procura no meio de um estudo:
 * a leitura de um diagrama, um símbolo da notação e uma palavra do
 * glossário. O índice é montado uma vez, na carga do módulo, porque o
 * conteúdo é fixo.
 */

export type Tipo = 'leitura' | 'simbolo' | 'termo'

export type Resultado = {
  tipo: Tipo
  titulo: string
  detalhe: string
  /** o grupo da leitura ou a área do termo, mostrado ao lado */
  contexto: string
  para: string
  /** texto onde a busca procura, já normalizado */
  alvo: string
}

/** Ignora acento e caixa, para "sequencia" achar "Sequência". */
const ACENTOS = /[\u0300-\u036f]/g

export function normalizar(texto: string) {
  return texto.toLowerCase().normalize('NFD').replace(ACENTOS, '')
}

const INDICE: Resultado[] = [
  ...LEITURAS.map((l) => ({
    tipo: 'leitura' as const,
    titulo: l.nome,
    detalhe: l.chamada,
    contexto: l.grupo,
    para: `/leitura/${l.slug}`,
    alvo: normalizar(`${l.nome} ${l.chamada} ${l.resumo} ${l.paraQueServe}`),
  })),

  ...LEITURAS.flatMap((l) =>
    l.notacao.map((s) => ({
      tipo: 'simbolo' as const,
      titulo: s.nome,
      detalhe: s.descricao,
      contexto: l.nome,
      para: `/leitura/${l.slug}#notacao`,
      alvo: normalizar(`${s.nome} ${s.descricao}`),
    })),
  ),

  ...GLOSSARIO.map((t) => ({
    tipo: 'termo' as const,
    titulo: t.termo,
    detalhe: t.definicao,
    contexto: t.area,
    para: `/glossario?q=${encodeURIComponent(t.termo)}`,
    alvo: normalizar(`${t.termo} ${t.definicao}`),
  })),
]

export const TOTAL_INDEXADO = INDICE.length

/** Leitura primeiro, depois símbolo, depois termo. */
const PESO: Record<Tipo, number> = { leitura: 0, simbolo: 1, termo: 2 }

export function buscar(consulta: string, limite = 8): Resultado[] {
  const alvo = normalizar(consulta.trim())
  if (alvo.length < 2) return []

  return INDICE.map((r) => {
    const onde = r.alvo.indexOf(alvo)
    if (onde < 0) return null
    // O tipo manda: quem procura "estado" quer antes a leitura de máquina
    // de estados do que o verbete. Dentro de cada tipo, quem começa com o
    // termo procurado vem antes de quem só o contém.
    const comeca = normalizar(r.titulo).startsWith(alvo) ? 0 : 1
    return { r, ordem: PESO[r.tipo] * 100 + comeca * 10 + Math.min(onde, 9) }
  })
    .filter((x): x is { r: Resultado; ordem: number } => x !== null)
    .sort((a, b) => a.ordem - b.ordem)
    .slice(0, limite)
    .map((x) => x.r)
}

export const NOME_DO_TIPO: Record<Tipo, string> = {
  leitura: 'Leitura',
  simbolo: 'Notação',
  termo: 'Glossário',
}
