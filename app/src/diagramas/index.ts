import type { ComponentType } from 'react'
import { Atividade } from './Atividade'
import { CasosDeUso } from './CasosDeUso'
import { Componentes } from './Componentes'
import { Classes } from './Classes'
import { Objetos } from './Objetos'
import { Comunicacao } from './Comunicacao'
import { MaquinaDeEstados } from './MaquinaDeEstados'
import { EstruturaComposta } from './EstruturaComposta'
import { Implantacao } from './Implantacao'
import { Pacotes } from './Pacotes'
import { Perfil } from './Perfil'
import { Sequencia } from './Sequencia'
import { Temporizacao } from './Temporizacao'
import { VisaoGeral } from './VisaoGeral'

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
  atividade: Atividade,
  'visao-geral-de-interacao': VisaoGeral,
  componentes: Componentes,
  implantacao: Implantacao,
  'estrutura-composta': EstruturaComposta,
  temporizacao: Temporizacao,
  perfil: Perfil,
}
