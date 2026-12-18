import { useEffect, useRef, useState } from 'react'
import type { Trecho } from '../data/codigo'
import { pintar } from './realce'
import './BlocoCodigo.css'

/** Entre uma linha e a seguinte. */
const RITMO = 160
/** O descanso com o trecho inteiro na tela, antes de recomeçar. */
const DESCANSO = 4000

/**
 * O trecho de código se escrevendo, linha a linha, em laço.
 *
 * Mesma regra da figura: quem esconde é o efeito. Sem JavaScript, ou com
 * menos movimento pedido, o código aparece inteiro de uma vez.
 */
export function BlocoCodigo({ trecho }: { trecho: Trecho }) {
  const [ate, setAte] = useState<number | null>(null)
  const caixa = useRef<HTMLDivElement>(null)
  const total = trecho.linhas.length

  useEffect(() => {
    const alvo = caixa.current
    if (!alvo) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    // sem observador, nada é escondido: o conteúdo fica inteiro
    if (!('IntersectionObserver' in window)) return

    let relogio: ReturnType<typeof setTimeout> | undefined
    let n = 0

    const passo = () => {
      n = n >= total + Math.round(DESCANSO / RITMO) ? 0 : n + 1
      setAte(Math.min(n, total))
      relogio = setTimeout(passo, RITMO)
    }

    const olho = new IntersectionObserver(
      ([e]) => {
        clearTimeout(relogio)
        if (e.isIntersecting) {
          n = 0
          passo()
        } else {
          setAte(null)
        }
      },
      { threshold: 0.2 },
    )
    olho.observe(alvo)

    return () => {
      olho.disconnect()
      clearTimeout(relogio)
    }
  }, [total])

  return (
    <div className="codigo" ref={caixa}>
      <div className="codigo__barra">
        <span className="codigo__pastilha" />
        <span className="codigo__pastilha" />
        <span className="codigo__pastilha" />
        <span className="codigo__lingua">{trecho.linguagem}</span>
      </div>

      <pre className="codigo__corpo">
        <code>
          {trecho.linhas.map((linha, i) => (
            <span
              key={`${i}-${linha}`}
              className={
                ate !== null && i >= ate
                  ? 'codigo__linha'
                  : 'codigo__linha codigo__linha--escrita'
              }
            >
              <span className="codigo__numero">{i + 1}</span>
              {linha === '' ? (
                ' '
              ) : (
                <span>
                  {pintar(linha).map((p, j) => (
                    <span
                      key={`${j}-${p.t}`}
                      className={p.c ? `codigo__${p.c}` : undefined}
                    >
                      {p.t}
                    </span>
                  ))}
                </span>
              )}
            </span>
          ))}
        </code>
      </pre>
    </div>
  )
}
