import { useEffect } from 'react'

/**
 * Faz as seções da página entrarem subindo, à medida que chegam na tela.
 *
 * Quem esconde é este efeito, nunca o CSS sozinho: sem JavaScript, sem
 * IntersectionObserver ou com menos movimento pedido, a página aparece
 * inteira e no lugar. A classe é posta e, uma vez dentro, não sai mais:
 * um elemento que pisca ao rolar para cima e para baixo cansa.
 */
export function useEntrada(chave: unknown) {
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    if (!('IntersectionObserver' in window)) return

    const alvos = [...document.querySelectorAll<HTMLElement>('[data-entra]')]
    if (alvos.length === 0) return

    for (const a of alvos) a.classList.add('entra')

    const olho = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (!e.isIntersecting) continue
          e.target.classList.add('entra--dentro')
          olho.unobserve(e.target)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    for (const a of alvos) olho.observe(a)

    return () => {
      olho.disconnect()
      for (const a of alvos) a.classList.remove('entra', 'entra--dentro')
    }
  }, [chave])
}
