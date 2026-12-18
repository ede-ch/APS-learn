import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { CODIGO } from '../data/codigo'
import { LEITURAS } from '../data/leituras'
import { BlocoCodigo } from '../components/BlocoCodigo'
import { pintar } from '../components/realce'

describe('o trecho de código de cada leitura', () => {
  it('existe para as catorze leituras', () => {
    for (const l of LEITURAS) {
      expect(CODIGO[l.slug], `falta o código de ${l.slug}`).toBeDefined()
    }
    expect(Object.keys(CODIGO)).toHaveLength(LEITURAS.length)
  })

  it('não sobra trecho para slug que não existe', () => {
    const slugs = new Set(LEITURAS.map((l) => l.slug))
    for (const slug of Object.keys(CODIGO)) {
      expect(slugs.has(slug), `${slug} não é uma leitura`).toBe(true)
    }
  })

  for (const [slug, t] of Object.entries(CODIGO)) {
    describe(slug, () => {
      it('tem introdução, linguagem e código de verdade', () => {
        expect(t.intro.length).toBeGreaterThan(40)
        expect(t.intro.endsWith('.')).toBe(true)
        expect(t.linguagem.length).toBeGreaterThan(0)
        expect(t.linhas.length).toBeGreaterThanOrEqual(8)
      })

      it('não tem linha larga demais para o bloco', () => {
        for (const linha of t.linhas) {
          expect(linha.length, `linha longa em ${slug}: ${linha}`).toBeLessThan(
            82,
          )
        }
      })

      it('não começa nem termina em linha vazia', () => {
        expect(t.linhas[0].trim()).not.toBe('')
        expect(t.linhas[t.linhas.length - 1].trim()).not.toBe('')
      })

      it('traduz pelo menos quatro símbolos do desenho', () => {
        expect(t.dePara.length).toBeGreaterThanOrEqual(4)
        for (const [desenho, codigo] of t.dePara) {
          expect(desenho.trim().length).toBeGreaterThan(2)
          expect(codigo.trim().length).toBeGreaterThan(2)
        }
      })

      it('não repete o mesmo símbolo na tradução', () => {
        const vistos = t.dePara.map(([d]) => d)
        expect(new Set(vistos).size).toBe(vistos.length)
      })

      it('não usa travessão', () => {
        const tudo = [t.intro, ...t.linhas, ...t.dePara.flat()].join(' ')
        expect(tudo).not.toMatch(/[—–]/)
      })
    })
  }
})

describe('o realce do código', () => {
  it('devolve a linha inteira, sem perder nem inventar caractere', () => {
    for (const [slug, t] of Object.entries(CODIGO)) {
      for (const linha of t.linhas) {
        const remontada = pintar(linha)
          .map((p) => p.t)
          .join('')
        expect(remontada, `${slug}: "${linha}"`).toBe(linha)
      }
    }
  })

  it('trata o comentário como comentário, e não como código', () => {
    const pedacos = pintar('    private int x; // o int aqui é só texto')
    const nota = pedacos.find((p) => p.c === 'nota')
    expect(nota?.t).toBe('// o int aqui é só texto')
    // a palavra dentro do comentário não vira palavra-chave
    const chaves = pedacos.filter((p) => p.c === 'chave').map((p) => p.t)
    expect(chaves).toEqual(['private', 'int'])
  })

  it('não acha palavra-chave dentro de texto entre aspas', () => {
    const pedacos = pintar('nome = "classe public int";')
    expect(pedacos.filter((p) => p.c === 'chave')).toHaveLength(0)
    expect(pedacos.find((p) => p.c === 'texto')?.t).toBe('"classe public int"')
  })
})

describe('o bloco na tela', () => {
  it('mostra todas as linhas e numera a partir de um', () => {
    const t = CODIGO.classes
    const { container } = render(<BlocoCodigo trecho={t} />)
    const linhas = container.querySelectorAll('.codigo__linha')
    expect(linhas).toHaveLength(t.linhas.length)

    const numeros = [...container.querySelectorAll('.codigo__numero')].map(
      (n) => n.textContent,
    )
    expect(numeros[0]).toBe('1')
    expect(numeros[numeros.length - 1]).toBe(String(t.linhas.length))
  })

  it('nasce com o código todo visível, antes de qualquer animação', () => {
    const { container } = render(<BlocoCodigo trecho={CODIGO.sequencia} />)
    const escondidas = container.querySelectorAll(
      '.codigo__linha:not(.codigo__linha--escrita)',
    )
    expect(escondidas).toHaveLength(0)
  })

  it('anuncia a linguagem', () => {
    render(<BlocoCodigo trecho={CODIGO.implantacao} />)
    expect(screen.getByText('YAML')).toBeTruthy()
  })
})
