import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { LEITURAS } from '../data/leituras'
import { DIAGRAMAS } from '../diagramas'

/**
 * As catorze figuras do livro são desenhadas com coordenadas escritas à
 * mão. Estes testes desenham cada uma e procuram os defeitos que já
 * apareceram no caminho: número inválido numa coordenada, seta apontando
 * para um marcador que não existe e texto vazio.
 */

afterEach(cleanup)

const NUMERICOS = [
  'x',
  'y',
  'x1',
  'y1',
  'x2',
  'y2',
  'cx',
  'cy',
  'r',
  'rx',
  'ry',
  'width',
  'height',
]

const casos = LEITURAS.map((l) => [l.nome, l.slug] as const)

describe.each(casos)('a figura de %s', (nome, slug) => {
  const Diagrama = DIAGRAMAS[slug]

  it('desenha um svg com viewBox e descrição', () => {
    const { container } = render(<Diagrama />)
    const svg = container.querySelector('svg')

    expect(svg, nome).not.toBeNull()
    expect(svg?.getAttribute('viewBox')).toMatch(/^0 0 1328 \d+$/)
    expect(svg?.getAttribute('aria-label')?.trim()).toBeTruthy()
  })

  it('não tem coordenada inválida', () => {
    const { container } = render(<Diagrama />)
    const ruins: string[] = []

    for (const el of container.querySelectorAll('*')) {
      for (const atributo of NUMERICOS) {
        const valor = el.getAttribute(atributo)
        if (valor !== null && !Number.isFinite(Number(valor))) {
          ruins.push(`${el.tagName}.${atributo}="${valor}"`)
        }
      }
      const d = el.getAttribute('d')
      if (d && /NaN|undefined|Infinity/.test(d)) ruins.push(`path d="${d}"`)
    }

    expect(ruins, `${nome} tem coordenada inválida`).toEqual([])
  })

  it('só aponta para marcadores de seta que existem', () => {
    const { container } = render(<Diagrama />)
    const existentes = new Set(
      [...container.querySelectorAll('marker')].map((m) => m.id),
    )
    const faltando: string[] = []

    for (const el of container.querySelectorAll(
      '[marker-end], [marker-start]',
    )) {
      for (const atributo of ['marker-end', 'marker-start']) {
        const ref = el.getAttribute(atributo)
        const id = ref?.match(/^url\(#(.+)\)$/)?.[1]
        if (id && !existentes.has(id)) faltando.push(id)
      }
    }

    expect(faltando, `${nome} usa marcador inexistente`).toEqual([])
  })

  it('não tem texto vazio', () => {
    const { container } = render(<Diagrama />)
    const vazios = [...container.querySelectorAll('text')].filter(
      (t) => !t.textContent?.trim(),
    )
    expect(vazios.length, `${nome} tem rótulo vazio`).toBe(0)
  })

  it('mantém o desenho dentro do quadro', () => {
    const { container } = render(<Diagrama />)
    const svg = container.querySelector('svg')!
    const [, , largura, altura] = svg
      .getAttribute('viewBox')!
      .split(' ')
      .map(Number)

    const fora: string[] = []
    for (const el of container.querySelectorAll(
      'rect, circle, ellipse, line',
    )) {
      const n = (a: string) => Number(el.getAttribute(a) ?? 0)
      const pontos: [number, number][] =
        el.tagName === 'line'
          ? [
              [n('x1'), n('y1')],
              [n('x2'), n('y2')],
            ]
          : el.tagName === 'rect'
            ? [
                [n('x'), n('y')],
                [n('x') + n('width'), n('y') + n('height')],
              ]
            : [
                [n('cx') - (n('r') || n('rx')), n('cy') - (n('r') || n('ry'))],
                [n('cx') + (n('r') || n('rx')), n('cy') + (n('r') || n('ry'))],
              ]

      for (const [x, y] of pontos) {
        if (x < -2 || x > largura + 2 || y < -2 || y > altura + 2) {
          fora.push(`${el.tagName} em ${Math.round(x)},${Math.round(y)}`)
        }
      }
    }

    expect(fora, `${nome} desenha fora do quadro`).toEqual([])
  })
})
