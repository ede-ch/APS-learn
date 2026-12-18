import { useEffect, useRef, useState } from 'react'
import './FiguraViva.css'

/** Quanto dura uma passada inteira, do primeiro traço ao último. */
const PASSADA = 5200
/** O descanso com a figura completa, antes de recomeçar. */
const DESCANSO = 3200
/** Limites do intervalo entre partes, para não ficar nem lento nem frenético. */
const MIN = 90
const MAX = 420

/**
 * Faz o exemplo se montar sozinho, na ordem em que foi desenhado, e
 * recomeçar em laço.
 *
 * Nada é marcado figura por figura: o player abre o SVG, pega as partes de
 * primeiro nível e vai acendendo uma a uma. Como cada exemplo é escrito na
 * ordem em que se lê, essa ordem já serve de roteiro.
 *
 * O desenho nunca some por acidente. Quem esconde é o próprio efeito, ao
 * acrescentar uma classe; se o efeito não rodar, se o JavaScript falhar ou
 * se a pessoa pedir menos movimento, a figura fica inteira na tela.
 */
export function FiguraViva({ children }: { children: React.ReactNode }) {
  const caixa = useRef<HTMLDivElement>(null)
  const [parada, setParada] = useState(false)

  useEffect(() => {
    const alvo = caixa.current
    const raiz = alvo?.querySelector('svg')
    if (!alvo || !raiz || parada) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    // sem observador, nada é escondido: o conteúdo fica inteiro
    if (!('IntersectionObserver' in window)) return

    // o que é desenho: defs e marcadores não entram
    const partes = [...raiz.children].filter(
      (e): e is SVGGraphicsElement =>
        e.tagName !== 'defs' && e.tagName !== 'title' && e.tagName !== 'desc',
    )
    if (partes.length < 2) return

    const intervalo = Math.min(
      MAX,
      Math.max(MIN, Math.round(PASSADA / partes.length)),
    )
    for (const p of partes) p.classList.add('viva__parte')

    let relogios: ReturnType<typeof setTimeout>[] = []
    let visivel = false

    const limpar = () => {
      for (const r of relogios) clearTimeout(r)
      relogios = []
    }
    const acender = (p: Element) => p.classList.add('viva__parte--acesa')
    const apagarTudo = () => {
      for (const p of partes) p.classList.remove('viva__parte--acesa')
    }

    const passada = () => {
      apagarTudo()
      partes.forEach((p, i) => {
        relogios.push(setTimeout(() => acender(p), (i + 1) * intervalo))
      })
      relogios.push(
        setTimeout(
          () => {
            limpar()
            passada()
          },
          partes.length * intervalo + DESCANSO,
        ),
      )
    }

    // fora da tela a figura descansa inteira, para não gastar quadro à toa
    const olho = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting === visivel) return
        visivel = entrada.isIntersecting
        limpar()
        if (visivel) passada()
        else partes.forEach(acender)
      },
      { threshold: 0.25 },
    )
    olho.observe(alvo)

    return () => {
      olho.disconnect()
      limpar()
      for (const p of partes) {
        p.classList.remove('viva__parte', 'viva__parte--acesa')
      }
    }
  }, [parada])

  return (
    <div className="viva" ref={caixa}>
      {children}
      <button
        type="button"
        className="viva__pausa"
        onClick={() => setParada(!parada)}
      >
        {parada ? 'Animar a figura' : 'Parar a animação'}
      </button>
    </div>
  )
}
