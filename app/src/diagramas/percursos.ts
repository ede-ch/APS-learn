/**
 * O caminho que o ponto percorre em cada diagrama comportamental.
 *
 * Só os diagramas que têm fluxo ganham percurso. Um diagrama de classes
 * não tem por onde correr: ele mostra estrutura, não ordem. Forçar um
 * ponto a passear por ele ensinaria algo falso.
 *
 * As coordenadas são as mesmas do desenho, no sistema de 1328 de largura,
 * copiadas dos pontos que os próprios componentes já usam. Quando o
 * caminho precisa cortar por dentro de uma caixa, ele corta: o ponto é a
 * execução passando por ali, não um traço do diagrama.
 */
export const PERCURSOS: Record<string, string> = {
  /**
   * Emitir Saldo, o caminho feliz: desce pelo eixo atravessando as duas
   * decisões, vira à direita na senha válida e sobe para apresentar.
   */
  atividade: 'M439,42 L439,414 L909,414 L909,337 L1089,337',

  /**
   * Da conta informada até o saldo apresentado, passando pelos cinco
   * estados, com a volta da primeira linha para a segunda.
   */
  'maquina-de-estados': 'M48,110 L891,110 L891,194 L271,194 L271,290 L796,290',

  /**
   * As doze mensagens na ordem, descendo pelas linhas de vida. O trecho
   * em diagonal é o cliente voltando a agir, já com a conta encontrada.
   */
  sequencia: [
    'M219,128 L489,128',
    'L489,162 L799,162',
    'L799,198 L1109,198',
    'L1109,230 L799,230',
    'L799,262 L489,262',
    'L219,296 L489,296',
    'L489,330 L799,330',
    'L799,364 L1109,364',
    'L1109,394 L799,394',
    'L799,422 L1109,422',
    'L1109,448 L799,448',
    'L799,472 L489,472',
  ].join(' '),
}
