import type { ComponentType } from 'react'
import { CasosDeUso } from './CasosDeUso'
import { Classes } from './Classes'
import { Objetos } from './Objetos'
import { Comunicacao } from './Comunicacao'
import { MaquinaDeEstados } from './MaquinaDeEstados'
import { Pacotes } from './Pacotes'
import { Sequencia } from './Sequencia'

/**
 * Os exemplos do livro, um por leitura, desenhados em SVG.
 * A chave é o slug da leitura. O que ainda não foi desenhado simplesmente
 * não aparece aqui, e a página mostra o aviso no lugar do quadro.
 */
export const DIAGRAMAS: Record<string, ComponentType> = {
  'casos-de-uso': CasosDeUso,
  classes: Classes,
  objetos: Objetos,
  pacotes: Pacotes,
  sequencia: Sequencia,
  comunicacao: Comunicacao,
  'maquina-de-estados': MaquinaDeEstados,
}
