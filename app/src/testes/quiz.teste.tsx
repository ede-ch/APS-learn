import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { LEITURAS } from '../data/leituras'
import { perguntasDe } from '../data/quiz'
import { Quiz } from '../components/Quiz'

describe('as perguntas de cada quiz', () => {
  for (const l of LEITURAS) {
    describe(l.slug, () => {
      const perguntas = perguntasDe(l.slug)

      it('são exatamente cinco', () => {
        expect(perguntas).toHaveLength(5)
      })

      it('cada uma tem quatro alternativas e só uma certa', () => {
        for (const p of perguntas) {
          expect(p.pecas).toHaveLength(4)
          expect(p.pecas.filter((x) => x.certa)).toHaveLength(1)
        }
      })

      it('não repete alternativa dentro da mesma pergunta', () => {
        for (const p of perguntas) {
          const rotulos = p.pecas.map((x) => ('arte' in x ? x.nome : x.texto))
          expect(new Set(rotulos).size).toBe(4)
        }
      })

      it('traz os quatro tipos, na ordem combinada', () => {
        expect(perguntas.map((p) => p.tipo)).toEqual([
          'encaixe',
          'encaixe',
          'intruso',
          'texto',
          'texto',
        ])
      })

      it('no encaixe, a peça certa é mesmo da notação desta leitura', () => {
        const nomes = new Set(l.notacao.map((s) => s.nome))
        for (const p of perguntas.filter((x) => x.tipo === 'encaixe')) {
          const certa = p.pecas.find((x) => x.certa)!
          expect('arte' in certa && nomes.has(certa.nome)).toBe(true)
        }
      })

      it('no encaixe, nenhum engano pertence a esta leitura', () => {
        const nomes = new Set(l.notacao.map((s) => s.nome))
        for (const p of perguntas.filter((x) => x.tipo === 'encaixe')) {
          for (const peca of p.pecas.filter((x) => !x.certa)) {
            expect(
              'arte' in peca && nomes.has(peca.nome),
              `${peca.nome} não devia estar aqui`,
            ).toBe(false)
          }
        }
      })

      it('no intruso, a certa é de fora e as outras três são da casa', () => {
        const nomes = new Set(l.notacao.map((s) => s.nome))
        const p = perguntas.find((x) => x.tipo === 'intruso')!
        for (const peca of p.pecas) {
          if (!('arte' in peca)) continue
          // a resposta certa é justamente a que NÃO é deste diagrama
          expect(nomes.has(peca.nome)).toBe(!peca.certa)
        }
      })

      it('o erro comum certo é o desta leitura', () => {
        const p = perguntas[3]
        expect(p.pecas.find((x) => x.certa)).toMatchObject({
          texto: l.erroComum.texto,
        })
      })

      it('o momento de usar certo é o desta leitura', () => {
        const p = perguntas[4]
        expect(p.pecas.find((x) => x.certa)).toMatchObject({
          texto: l.quandoUsar,
        })
      })
    })
  }

  it('não muda de uma chamada para a outra', () => {
    const a = perguntasDe('sequencia')
    const b = perguntasDe('sequencia')
    expect(JSON.stringify(a)).toBe(JSON.stringify(b))
  })

  it('cada diagrama recebe um sorteio diferente', () => {
    const a = JSON.stringify(perguntasDe('classes'))
    const b = JSON.stringify(perguntasDe('objetos'))
    expect(a).not.toBe(b)
  })

  it('um slug que não existe não devolve pergunta nenhuma', () => {
    expect(perguntasDe('nao-existe')).toEqual([])
  })
})

describe('o quiz na tela', () => {
  const montar = (slug: string, nome: string) =>
    render(
      <MemoryRouter>
        <Quiz slug={slug} nome={nome} />
      </MemoryRouter>,
    )

  it('abre na primeira pergunta, com as quatro peças', () => {
    const { container } = montar('sequencia', 'Sequência')
    expect(screen.getByText('Pergunta 1 de 5')).toBeTruthy()
    expect(container.querySelectorAll('.quiz__peca')).toHaveLength(4)
  })

  it('não mostra o botão de seguir antes de acertar', () => {
    const { container } = montar('classes', 'Classes')
    expect(container.querySelector('.quiz__botao')).toBeNull()
  })

  it('o diagrama de perfil, o mais magro, também tem cinco', () => {
    montar('perfil', 'Perfil')
    expect(screen.getByText('Pergunta 1 de 5')).toBeTruthy()
  })
})
