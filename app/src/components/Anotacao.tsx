import { useEffect, useRef, useState } from 'react'
import type { Anotacao as Dados } from '../data/anotacoes'
import './Anotacao.css'

/**
 * Uma nota de margem, do jeito que alguém escreveria a lápis ao lado da
 * figura na primeira vez que entendeu aquilo.
 *
 * Entra quando a rolagem chega nela e não sai mais: uma nota que pisca
 * toda vez que se sobe e desce a página cansa mais do que ajuda.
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
  const [dentro, setDentro] = useState(
    () =>
      !('IntersectionObserver' in window) ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true,
  )
  const alvo = useRef<HTMLElement>(null)

  useEffect(() => {
    const no = alvo.current
    if (!no || dentro) return

    const olho = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        setDentro(true)
        olho.disconnect()
      },
      { threshold: 0.9, rootMargin: '0px 0px -60px 0px' },
    )
    olho.observe(no)
    return () => olho.disconnect()
  }, [dentro])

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
