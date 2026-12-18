import { arte } from '../data/leituras'
import { useTitulo } from '../usarTitulo'
import { useEntrada } from '../usarEntrada'
import { ListaDiagramas } from '../components/ListaDiagramas'
import './Quizzes.css'

/**
 * A escolha do quiz: um por diagrama, catorze ao todo.
 *
 * Mesma divisão da home, estruturais de um lado e comportamentais do
 * outro, para quem já conhece o sistema não ter de reaprender onde as
 * coisas ficam.
 */
export function Quizzes() {
  useTitulo('Quiz dos diagramas')
  useEntrada('quizzes')

  return (
    <div className="quizzes">
      <div className="coluna-central" data-entra>
        <h1 className="quizzes__titulo">
          <span>TESTE</span>
          <span>O QUE APRENDEU</span>
        </h1>
        <p className="quizzes__lead">
          Cada quiz é montado a partir da leitura correspondente: a notação, o
          erro comum e o momento de usar. Errar não encerra a pergunta, pode
          tentar de novo.
        </p>
      </div>

      <div className="faixa" data-entra>
        <img
          className="faixa__arte"
          src={arte('ban-04')}
          alt="Duas pessoas diante de uma pilha de caixas"
        />
      </div>

      <div className="conteudo">
        <ListaDiagramas destino={(s) => `/quiz/${s}`} />
      </div>
    </div>
  )
}
