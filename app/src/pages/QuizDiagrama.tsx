import { Link, useParams } from 'react-router-dom'
import { POR_SLUG, arte } from '../data/leituras'
import { Quiz } from '../components/Quiz'
import { NaoEncontrada } from './NaoEncontrada'
import { useTitulo } from '../usarTitulo'
import './Quizzes.css'

export function QuizDiagrama() {
  const { slug = '' } = useParams()
  const leitura = POR_SLUG.get(slug)
  useTitulo(leitura ? `Quiz: ${leitura.nome}` : undefined)

  if (!leitura) return <NaoEncontrada />

  return (
    <div className="quizpag coluna-central">
      <nav className="quizpag__caminho">
        <Link to="/quiz">Quiz</Link>
        <span aria-hidden="true">/</span>
        <span>{leitura.nome}</span>
      </nav>

      <div className="quizpag__cabecalho">
        <div>
          <h1 className="quizpag__titulo">
            <span>{leitura.titulo[0]}</span>
            <span>{leitura.titulo[1]}</span>
          </h1>
          <p className="quizpag__lead">
            Cinco perguntas sobre a notação, o erro comum e o momento de usar.
            Errar não encerra a pergunta.
          </p>
        </div>
        <img
          className="quizpag__arte"
          src={arte(leitura.icone)}
          alt=""
          loading="lazy"
        />
      </div>

      <Quiz slug={slug} nome={leitura.nome} />

      <p className="quizpag__saida">
        <Link to={`/leitura/${slug}`}>Voltar para a leitura</Link>
      </p>
    </div>
  )
}
