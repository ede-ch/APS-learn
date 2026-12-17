import { describe, expect, it } from 'vitest'
import { TOTAL_INDEXADO, buscar, normalizar } from '../busca'
import { GLOSSARIO } from '../data/glossario'
import { LEITURAS, POR_SLUG } from '../data/leituras'

describe('a busca', () => {
  it('indexa as leituras, os símbolos e os termos', () => {
    const simbolos = LEITURAS.reduce((n, l) => n + l.notacao.length, 0)
    expect(TOTAL_INDEXADO).toBe(LEITURAS.length + simbolos + GLOSSARIO.length)
  })

  it('não responde a menos de duas letras, para não listar tudo', () => {
    expect(buscar('')).toEqual([])
    expect(buscar('a')).toEqual([])
    expect(buscar('  ')).toEqual([])
  })

  it('ignora acento e caixa', () => {
    expect(normalizar('Sequência')).toBe('sequencia')
    const achou = buscar('sequencia').map((r) => r.titulo)
    expect(achou).toContain('Sequência')
    expect(buscar('SEQUÊNCIA').map((r) => r.titulo)).toContain('Sequência')
  })

  it('põe a leitura antes do símbolo e do termo', () => {
    const tipos = buscar('estado').map((r) => r.tipo)
    expect(tipos[0]).toBe('leitura')
    // nenhum termo pode aparecer antes de um símbolo
    const primeiroTermo = tipos.indexOf('termo')
    const ultimoSimbolo = tipos.lastIndexOf('simbolo')
    if (primeiroTermo >= 0 && ultimoSimbolo >= 0) {
      expect(primeiroTermo).toBeGreaterThan(ultimoSimbolo)
    }
  })

  it('acha a leitura certa pelo nome do diagrama', () => {
    for (const l of LEITURAS) {
      const achou = buscar(l.nome, 20).some(
        (r) => r.tipo === 'leitura' && r.titulo === l.nome,
      )
      expect(achou, `não achou a leitura ${l.nome}`).toBe(true)
    }
  })

  it('acha todo termo do glossário pelo próprio nome', () => {
    for (const t of GLOSSARIO) {
      const achou = buscar(t.termo, 40).some(
        (r) => r.tipo === 'termo' && r.titulo === t.termo,
      )
      expect(achou, `não achou o termo ${t.termo}`).toBe(true)
    }
  })

  it('devolve lista vazia quando nada casa', () => {
    expect(buscar('zzzzqqq')).toEqual([])
  })

  it('respeita o limite pedido', () => {
    expect(buscar('a classe', 3).length).toBeLessThanOrEqual(3)
    expect(buscar('o', 3).length).toBeLessThanOrEqual(3)
  })

  it('aponta para rotas que existem', () => {
    for (const r of buscar('e', 1000).concat(buscar('classe', 1000))) {
      if (r.para.startsWith('/leitura/')) {
        const slug = r.para.replace('/leitura/', '').split('#')[0]
        expect(POR_SLUG.has(slug), `rota morta: ${r.para}`).toBe(true)
      } else {
        expect(r.para.startsWith('/glossario'), r.para).toBe(true)
      }
    }
  })
})
