import { useEffect, useRef, useState } from 'react'
import { arte, type Simbolo } from '../data/leituras'

/** Quanto se rola, em pixels, para o próximo símbolo aparecer. */
const PASSO = 72
/**
 * Onde fica a linha que dispara o primeiro: uma fração da altura da tela,
 * contada do alto. 0.78 quer dizer que a faixa começa a se revelar quando
 * o topo dela sobe até os 78% da janela.
 */
const GATILHO = 0.78

/**
 * A faixa de notação, revelada um símbolo por vez conforme a pessoa rola.
 *
 * O que manda aqui é a distância rolada, não a entrada na tela. Numa grade
 * de quatro colunas a linha inteira cruza a borda no mesmo instante, então
 * um observador revelaria quatro de uma vez, por mais que se escalonasse o
 * atraso. Amarrando à rolagem, cada empurrão da roda traz mais um, e subir
 * de volta esconde na ordem inversa.
 *
 * Quem esconde é este componente. Sem JavaScript, ou com menos movimento
 * pedido, todos nascem visíveis.
 */
export function Notacao({ simbolos }: { simbolos: Simbolo[] }) {
  const grade = useRef<HTMLUListElement>(null)
  const [parado] = useState(
    () =>
      typeof window === 'undefined' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true,
  )
  const [quantos, setQuantos] = useState(parado ? simbolos.length : 0)

  useEffect(() => {
    if (parado) return
    const alvo = grade.current
    if (!alvo) return

    let pedido = 0

    const medir = () => {
      pedido = 0
      const caixa = alvo.getBoundingClientRect()
      const linha = window.innerHeight * GATILHO
      // quanto a faixa já subiu além da linha de disparo
      const andado = linha - caixa.top
      const vivos = Math.floor(andado / PASSO) + 1
      setQuantos(Math.max(0, Math.min(simbolos.length, vivos)))
    }

    const aoRolar = () => {
      if (pedido) return
      pedido = requestAnimationFrame(medir)
    }

    medir()
    window.addEventListener('scroll', aoRolar, { passive: true })
    window.addEventListener('resize', aoRolar)
    return () => {
      if (pedido) cancelAnimationFrame(pedido)
      window.removeEventListener('scroll', aoRolar)
      window.removeEventListener('resize', aoRolar)
    }
  }, [parado, simbolos.length])

  return (
    <ul
      className={
        parado ? 'notacao__grade' : 'notacao__grade notacao__grade--viva'
      }
      ref={grade}
      style={
        { '--colunas': Math.min(simbolos.length, 4) } as React.CSSProperties
      }
    >
      {simbolos.map((s, i) => (
        <li
          key={s.arte + s.nome}
          className={i < quantos ? 'simbolo simbolo--posto' : 'simbolo'}
        >
          <img
            className="simbolo__arte"
            src={arte(s.arte)}
            alt=""
            loading="lazy"
          />
          <h3 className="simbolo__nome">{s.nome}</h3>
          <p className="simbolo__descricao">{s.descricao}</p>
        </li>
      ))}
    </ul>
  )
}
