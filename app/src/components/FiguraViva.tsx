import { useEffect, useRef, useState } from 'react'
import './FiguraViva.css'

/** Quanto dura o desenho da figura, do primeiro traço ao último. */
const PASSADA = 5200
/** O descanso com a figura completa, antes de recomeçar. */
const DESCANSO = 3000
/** Limites do intervalo entre partes, para não ficar nem lento nem frenético. */
const MIN = 90
const MAX = 420
/** A folga entre o último traço e a largada do ponto. */
const RESPIRO = 450
/** Quanto o ponto leva para percorrer o fluxo inteiro. */
const CORRIDA = 4200

type Props = {
  children: React.ReactNode
  /** o caminho que o ponto percorre, quando o diagrama tem fluxo */
  percurso?: string
}

/**
 * Faz o exemplo se montar sozinho e, com ele pronto, faz um ponto
 * percorrer o fluxo. Depois recomeça, em laço.
 *
 * Nada é marcado figura por figura: o player abre o SVG, pega as partes de
 * primeiro nível e vai acendendo uma a uma. Como cada exemplo é escrito na
 * ordem em que se lê, essa ordem já serve de roteiro. O percurso do ponto,
 * esse sim, é declarado por diagrama, porque só quem tem ordem de execução
 * tem por onde correr.
 *
 * As duas são encadeadas, não paralelas: o ponto só larga depois do último
 * traço. Correndo sobre uma figura pela metade, ele traçaria caminho no
 * vazio.
 *
 * O desenho nunca some por acidente. Quem esconde é o próprio efeito, ao
 * acrescentar uma classe; se o efeito não rodar, se o JavaScript falhar ou
 * se a pessoa pedir menos movimento, a figura fica inteira na tela.
 */
export function FiguraViva({ children, percurso }: Props) {
  const caixa = useRef<HTMLDivElement>(null)
  const rastro = useRef<SVGPathElement>(null)
  const ponto = useRef<SVGCircleElement>(null)
  const [parada, setParada] = useState(false)
  // a moldura do desenho, para o fluxo usar o mesmo sistema de coordenadas
  const [moldura, setMoldura] = useState<string | null>(null)

  useEffect(() => {
    const alvo = caixa.current
    const raiz = alvo?.querySelector('svg')
    if (!alvo || !raiz) return
    setMoldura(raiz.getAttribute('viewBox'))
    if (parada) return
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
    const desenho = partes.length * intervalo
    const corrida = percurso ? RESPIRO + CORRIDA : 0
    const ciclo = desenho + corrida + DESCANSO

    for (const p of partes) p.classList.add('viva__parte')

    let relogios: ReturnType<typeof setTimeout>[] = []
    let corridas: Animation[] = []
    let visivel = false

    const limpar = () => {
      for (const r of relogios) clearTimeout(r)
      relogios = []
      for (const c of corridas) c.cancel()
      corridas = []
    }
    const acender = (p: Element) => p.classList.add('viva__parte--acesa')

    const correr = () => {
      const tempo = { duration: CORRIDA, easing: 'linear' }
      if (ponto.current) {
        corridas.push(
          ponto.current.animate(
            [
              { offsetDistance: '0%', opacity: 0 },
              { offsetDistance: '4%', opacity: 1, offset: 0.04 },
              { offsetDistance: '100%', opacity: 1, offset: 0.9 },
              { offsetDistance: '100%', opacity: 0 },
            ],
            tempo,
          ),
        )
      }
      if (rastro.current) {
        corridas.push(
          rastro.current.animate(
            [
              { strokeDashoffset: 100, opacity: 0.45 },
              { strokeDashoffset: 0, opacity: 0.45, offset: 0.9 },
              { strokeDashoffset: 0, opacity: 0 },
            ],
            tempo,
          ),
        )
      }
    }

    const passada = () => {
      for (const p of partes) p.classList.remove('viva__parte--acesa')
      partes.forEach((p, i) => {
        relogios.push(setTimeout(() => acender(p), (i + 1) * intervalo))
      })
      if (percurso) {
        relogios.push(setTimeout(correr, desenho + RESPIRO))
      }
      relogios.push(
        setTimeout(() => {
          limpar()
          passada()
        }, ciclo),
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
  }, [parada, percurso])

  return (
    <div className="viva" ref={caixa}>
      {children}

      {percurso && moldura && !parada && (
        <svg className="fluxo" viewBox={moldura} aria-hidden="true">
          <path
            className="fluxo__rastro"
            ref={rastro}
            d={percurso}
            pathLength={100}
          />
          <circle
            className="fluxo__ponto"
            ref={ponto}
            r={7}
            style={{ offsetPath: `path('${percurso}')` }}
          />
        </svg>
      )}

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
