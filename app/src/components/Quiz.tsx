import { useMemo, useState } from 'react'
import { arte } from '../data/leituras'
import { perguntasDe } from '../data/quiz'
import './Quiz.css'

type Tentativa = { escolhida: number; certa: boolean }

/** A, B, C, D: a pessoa fala da alternativa pela letra, não pela posição. */
const LETRAS = ['A', 'B', 'C', 'D', 'E']

/**
 * O quiz de um diagrama: cinco perguntas, uma de cada vez.
 *
 * Errar não encerra a pergunta. A alternativa errada treme, diz de que
 * diagrama ela veio, e a pessoa tenta de novo. O ponto só não é contado.
 * Num sistema que existe para ensinar, bloquear depois do primeiro erro
 * ensinaria menos.
 */
export function Quiz({ slug, nome }: { slug: string; nome: string }) {
  const perguntas = useMemo(() => perguntasDe(slug), [slug])
  const [atual, setAtual] = useState(0)
  const [tentativa, setTentativa] = useState<Tentativa | null>(null)
  const [acertos, setAcertos] = useState(0)
  const [tropecos, setTropecos] = useState<number[]>([])
  const [fim, setFim] = useState(false)

  if (perguntas.length === 0) return null

  const pergunta = perguntas[atual]
  const acertada = tentativa?.certa === true ? tentativa : null
  const resolvida = acertada !== null
  const ultima = atual + 1 >= perguntas.length

  function escolher(i: number, certa: boolean) {
    if (resolvida) return
    if (certa) {
      setTentativa({ escolhida: i, certa: true })
      if (!tropecos.includes(atual)) setAcertos((n) => n + 1)
    } else {
      setTentativa({ escolhida: i, certa: false })
      setTropecos((l) => (l.includes(atual) ? l : [...l, atual]))
    }
  }

  function seguir() {
    if (ultima) return setFim(true)
    setAtual(atual + 1)
    setTentativa(null)
  }

  function recomecar() {
    setAtual(0)
    setTentativa(null)
    setAcertos(0)
    setTropecos([])
    setFim(false)
  }

  if (fim) {
    const tudo = acertos === perguntas.length
    return (
      <div className="quiz quiz--fim">
        <p className="quiz__placar">
          {acertos}
          <span className="quiz__de">/{perguntas.length}</span>
        </p>
        <p className="quiz__veredito">
          {tudo
            ? `Todas de primeira. Você sabe ler o diagrama de ${nome.toLowerCase()}.`
            : 'Vale reler a notação da leitura e voltar aqui.'}
        </p>
        <button type="button" className="quiz__botao" onClick={recomecar}>
          Jogar de novo
        </button>
      </div>
    )
  }

  const errou = tentativa && !tentativa.certa ? tentativa : null
  const errada = errou ? pergunta.pecas[errou.escolhida] : null

  return (
    <div className="quiz">
      <div className="quiz__topo">
        <span className="quiz__contador">
          Pergunta {atual + 1} de {perguntas.length}
        </span>
        <div className="quiz__trilho" aria-hidden="true">
          <span
            className="quiz__avanco"
            style={{
              width: `${((atual + (resolvida ? 1 : 0)) / perguntas.length) * 100}%`,
            }}
          />
        </div>
      </div>

      <h2 className="quiz__pergunta">{pergunta.enunciado}</h2>
      <p className="quiz__pista">{pergunta.pista}</p>

      {pergunta.tipo === 'texto' ? (
        <ul className="quiz__frases">
          {pergunta.pecas.map((p, i) => (
            <li key={p.texto}>
              <button
                type="button"
                className={[
                  'quiz__frase',
                  tentativa?.escolhida === i && resolvida
                    ? 'quiz__frase--certa'
                    : '',
                  tentativa?.escolhida === i && !resolvida
                    ? 'quiz__frase--errada'
                    : '',
                  resolvida && !p.certa ? 'quiz__frase--apagada' : '',
                ].join(' ')}
                onClick={() => escolher(i, p.certa)}
                disabled={resolvida}
              >
                <span className="quiz__letra" aria-hidden="true">
                  {LETRAS[i]}
                </span>
                <span>{p.texto}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="quiz__pecas">
          {pergunta.pecas.map((p, i) => (
            <li key={p.arte + p.nome}>
              <button
                type="button"
                className={[
                  'quiz__peca',
                  tentativa?.escolhida === i && resolvida
                    ? 'quiz__peca--certa'
                    : '',
                  tentativa?.escolhida === i && !resolvida
                    ? 'quiz__peca--errada'
                    : '',
                  resolvida && !p.certa ? 'quiz__peca--apagada' : '',
                ].join(' ')}
                onClick={() => escolher(i, p.certa)}
                disabled={resolvida}
              >
                <span className="quiz__letra" aria-hidden="true">
                  {LETRAS[i]}
                </span>
                <img src={arte(p.arte)} alt="" loading="lazy" />
                <span>{p.nome}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="quiz__recado" aria-live="polite">
        {acertada && (
          <span className="quiz__certo">
            Isso. A alternativa {LETRAS[acertada.escolhida]} está certa
            {pergunta.tipo === 'texto' ? '' : `: ${pergunta.resposta}`}.
          </span>
        )}
        {errada && (
          <span className="quiz__erro">
            A {LETRAS[errou!.escolhida]} não é.{' '}
            {'arte' in errada
              ? `Essa é do diagrama de ${errada.origem.toLowerCase()}.`
              : `Esse é o caso do diagrama de ${errada.origem.toLowerCase()}.`}{' '}
            Tente outra.
          </span>
        )}
      </p>

      {resolvida && (
        <button type="button" className="quiz__botao" onClick={seguir}>
          {ultima ? 'Ver o resultado' : 'Próxima'}
        </button>
      )}
    </div>
  )
}
