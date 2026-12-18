/**
 * Realce de sintaxe mínimo, escrito à mão.
 *
 * O projeto não traz biblioteca para isto: são oito trechos curtos, e uma
 * dependência inteira para pintar palavra-chave não se paga. O que importa
 * é a regra de precedência, que está em `pintar`.
 */

const PALAVRAS =
  /\b(abstract|assert|boolean|char|class|double|else|enum|extends|final|if|implements|import|int|interface|long|new|package|private|protected|public|return|services|static|String|true|false|void|while)\b/g

export type Pedaco = { t: string; c?: string }

/**
 * Pinta uma linha sem trazer biblioteca nenhuma.
 *
 * Comentário e texto entre aspas vencem o resto: o que está dentro deles
 * não é palavra-chave, é conteúdo. Por isso eles são separados primeiro, e
 * só o que sobra passa pela lista de palavras.
 */
export function pintar(linha: string): Pedaco[] {
  const corte = linha.search(/\/\/|#(?!\w*\{)/)
  const codigo = corte >= 0 ? linha.slice(0, corte) : linha
  const comentario = corte >= 0 ? linha.slice(corte) : ''

  const pedacos: Pedaco[] = []
  let resto = codigo
  let m: RegExpExecArray | null

  const aspas = /"[^"]*"/g
  let ultimo = 0
  while ((m = aspas.exec(codigo)) !== null) {
    pedacos.push(...semAspas(resto.slice(ultimo, m.index)))
    pedacos.push({ t: m[0], c: 'texto' })
    ultimo = m.index + m[0].length
  }
  pedacos.push(...semAspas(codigo.slice(ultimo)))

  if (comentario) pedacos.push({ t: comentario, c: 'nota' })
  return pedacos
}

function semAspas(trecho: string): Pedaco[] {
  const saida: Pedaco[] = []
  let ultimo = 0
  let m: RegExpExecArray | null
  PALAVRAS.lastIndex = 0
  while ((m = PALAVRAS.exec(trecho)) !== null) {
    if (m.index > ultimo) saida.push({ t: trecho.slice(ultimo, m.index) })
    saida.push({ t: m[0], c: 'chave' })
    ultimo = m.index + m[0].length
  }
  if (ultimo < trecho.length) saida.push({ t: trecho.slice(ultimo) })
  return saida
}
