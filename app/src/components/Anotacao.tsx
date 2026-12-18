import { useEffect, useRef, useState } from 'react'
import type { Anotacao as Dados } from '../data/anotacoes'
import './Anotacao.css'

/**
 * Uma nota de margem, do jeito que alguém escreveria a lápis ao lado da
 * figura na primeira vez que entendeu aquilo.
 *
 * Entra quando a rolagem chega nela e sai quando a rolagem volta, para
 * poder ser vista de novo na segunda passada.
 *
 * Em tela estreita não há margem, então ela desce para o fluxo do texto,
 * antes da seção de que fala.
 */
export function Anotacao({
  dados,
  lado,
}: {
  dados: Dados
  lado: 'esquerda' | 'direita'
}) {
  // quem não vai animar já nasce no lugar, decidido na primeira render:
  // assim o efeito não precisa alterar estado só para desligar a animação
  const [parado] = useState(
    () =>
      !('IntersectionObserver' in window) ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true,
  )
  const [dentro, setDentro] = useState(parado)
  const alvo = useRef<HTMLElement>(null)

  useEffect(() => {
    const no = alvo.current
    if (!no || parado) return

    const olho = new IntersectionObserver(
      ([e]) => setDentro(e.isIntersecting),
      { threshold: 0.9, rootMargin: '0px 0px -60px 0px' },
    )
    olho.observe(no)
    return () => olho.disconnect()
  }, [parado])

  return (
    <aside
      ref={alvo}
      className={['nota', `nota--${lado}`, dentro ? 'nota--dentro' : ''].join(
        ' ',
      )}
    >
      <span className="nota__alfinete" aria-hidden="true" />
      <p className="nota__texto">{dados.texto}</p>
    </aside>
  )
}
