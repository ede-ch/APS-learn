import { describe, expect, it } from 'vitest'
import { LEITURAS, POR_SLUG, daColuna, vizinhas } from '../data/leituras'
import { AREAS, GLOSSARIO } from '../data/glossario'
import { DIAGRAMAS } from '../diagramas'

/**
 * O conteúdo das catorze leituras é escrito à mão, campo por campo. Estes
 * testes não julgam o texto: só garantem que nenhum campo ficou vazio e que
 * nada aponta para um lugar que não existe, que foi a origem de quase todo
 * defeito encontrado até aqui.
 */

describe('as leituras', () => {
  it('são catorze, numeradas de 1 a 14 sem buraco', () => {
    expect(LEITURAS).toHaveLength(14)
    expect(LEITURAS.map((l) => l.numero)).toEqual(
      Array.from({ length: 14 }, (_, i) => i + 1),
    )
  })

  it('têm slug único', () => {
    const slugs = LEITURAS.map((l) => l.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('usam slug em minúsculas, sem acento e sem espaço', () => {
    for (const l of LEITURAS) {
      expect(l.slug, l.nome).toMatch(/^[a-z0-9-]+$/)
    }
  })

  it.each(LEITURAS.map((l) => [l.slug, l] as const))(
    '%s traz todos os campos de texto preenchidos',
    (_slug, leitura) => {
      expect(leitura.titulo[0].trim()).not.toBe('')
      expect(leitura.titulo[1].trim()).not.toBe('')
      expect(leitura.nome.trim()).not.toBe('')
      expect(leitura.chamada.trim()).not.toBe('')
      expect(leitura.resumo.trim()).not.toBe('')
      expect(leitura.paraQueServe.trim()).not.toBe('')
      expect(leitura.quandoUsar.trim()).not.toBe('')
      expect(leitura.depoisVem.trim()).not.toBe('')
      expect(leitura.legendaExemplo.trim()).not.toBe('')
    },
  )

  it.each(LEITURAS.map((l) => [l.slug, l] as const))(
    '%s traz os três avisos com texto e ilustração',
    (_slug, leitura) => {
      for (const aviso of [
        leitura.repare,
        leitura.boaPratica,
        leitura.erroComum,
      ]) {
        expect(aviso.texto.trim()).not.toBe('')
        expect(aviso.arte.trim()).not.toBe('')
      }
    },
  )

  it.each(LEITURAS.map((l) => [l.slug, l] as const))(
    '%s tem pelo menos três símbolos na notação, todos descritos',
    (_slug, leitura) => {
      expect(leitura.notacao.length).toBeGreaterThanOrEqual(3)
      for (const s of leitura.notacao) {
        expect(s.nome.trim()).not.toBe('')
        expect(s.descricao.trim()).not.toBe('')
        expect(s.arte.trim()).not.toBe('')
      }
    },
  )

  it('não repete símbolo dentro da mesma leitura', () => {
    for (const l of LEITURAS) {
      const artes = l.notacao.map((s) => s.arte)
      expect(new Set(artes).size, l.nome).toBe(artes.length)
    }
  })

  it('não repete a mesma ilustração nos três avisos de uma leitura', () => {
    for (const l of LEITURAS) {
      const artes = [l.repare.arte, l.boaPratica.arte, l.erroComum.arte]
      expect(new Set(artes).size, l.nome).toBe(3)
    }
  })

  it('cita a figura do livro na legenda de cada exemplo', () => {
    for (const l of LEITURAS) {
      expect(l.legendaExemplo, l.nome).toMatch(/Figura 1\.\d+ do livro/)
    }
  })

  it('aponta cada leitura para a figura correspondente ao seu número', () => {
    for (const l of LEITURAS) {
      expect(l.legendaExemplo, l.nome).toContain(`Figura 1.${l.numero} `)
    }
  })
})

describe('os exemplos em SVG', () => {
  it('existem para as catorze leituras', () => {
    for (const l of LEITURAS) {
      expect(DIAGRAMAS[l.slug], `falta o desenho de ${l.nome}`).toBeTypeOf(
        'function',
      )
    }
  })

  it('não têm desenho sobrando, sem leitura correspondente', () => {
    for (const slug of Object.keys(DIAGRAMAS)) {
      expect(POR_SLUG.has(slug), `${slug} não é uma leitura`).toBe(true)
    }
  })
})

describe('a navegação entre leituras', () => {
  it('encadeia da primeira à última sem furo', () => {
    expect(vizinhas(LEITURAS[0].slug).anterior).toBeNull()
    expect(vizinhas(LEITURAS[13].slug).proxima).toBeNull()

    for (let i = 0; i < LEITURAS.length - 1; i++) {
      expect(vizinhas(LEITURAS[i].slug).proxima?.slug).toBe(
        LEITURAS[i + 1].slug,
      )
      expect(vizinhas(LEITURAS[i + 1].slug).anterior?.slug).toBe(
        LEITURAS[i].slug,
      )
    }
  })

  it('divide as catorze entre as duas colunas da home', () => {
    const estruturais = daColuna('estruturais')
    const comportamentais = daColuna('comportamentais')
    expect(estruturais.length + comportamentais.length).toBe(14)
    expect(estruturais.length).toBeGreaterThan(0)
    expect(comportamentais.length).toBeGreaterThan(0)
  })
})

describe('o glossário', () => {
  it('não repete o mesmo termo na mesma área', () => {
    const chaves = GLOSSARIO.map((t) => `${t.area}/${t.termo.toLowerCase()}`)
    const repetidos = chaves.filter((c, i) => chaves.indexOf(c) !== i)
    expect(repetidos).toEqual([])
  })

  it('usa só áreas declaradas', () => {
    for (const t of GLOSSARIO) {
      expect(AREAS, t.termo).toContain(t.area)
    }
  })

  it('tem pelo menos um termo em cada área', () => {
    for (const area of AREAS) {
      expect(
        GLOSSARIO.some((t) => t.area === area),
        `a área ${area} ficou vazia`,
      ).toBe(true)
    }
  })

  it('traz termo e definição preenchidos', () => {
    for (const t of GLOSSARIO) {
      expect(t.termo.trim()).not.toBe('')
      expect(t.definicao.trim().length).toBeGreaterThan(20)
    }
  })

  it('fecha a definição com ponto', () => {
    for (const t of GLOSSARIO) {
      expect(t.definicao.trim(), t.termo).toMatch(/\.$/)
    }
  })
})
