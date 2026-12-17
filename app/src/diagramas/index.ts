import type { ComponentType } from 'react'
import { CasosDeUso } from './CasosDeUso'

/**
 * Os exemplos do livro, um por leitura, desenhados em SVG.
 * A chave é o slug da leitura. O que ainda não foi desenhado simplesmente
 * não aparece aqui, e a página mostra o aviso no lugar do quadro.
 */
export const DIAGRAMAS: Record<string, ComponentType> = {
  'casos-de-uso': CasosDeUso,
}
