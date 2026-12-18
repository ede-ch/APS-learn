import { useEffect } from 'react'

/**
 * Faz as seções da página entrarem subindo, à medida que chegam na tela,
 * e saírem de novo quando a rolagem volta.
 *
 * A entrada é reversível de propósito: descendo, cada seção aparece; e se
 * a pessoa sobe, ela some e se arma outra vez, pronta para entrar de novo.
 *
 * Quem esconde é este efeito, nunca o CSS sozinho: sem JavaScript, sem
 * IntersectionObserver ou com menos movimento pedido, a página aparece
 * inteira e no lugar.
 */
export function useEntrada(chave: unknown) {
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    if (!('IntersectionObserver' in window)) return

    const alvos = [...document.querySelectorAll<HTMLElement>('[data-entra]')]
    if (alvos.length === 0) return

    // o que já está na tela ao abrir nasce revelado: armá-lo e esperar o
    // observador responder faria o alto da página piscar
    const janela = window.innerHeight
    for (const a of alvos) {
      a.classList.add('entra')
      const caixa = a.getBoundingClientRect()
      if (caixa.top < janela && caixa.bottom > 0) {
        a.classList.add('entra--dentro')
      }
    }

    const olho = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          e.target.classList.toggle('entra--dentro', e.isIntersecting)
        }
      },
      // a faixa de baixo é recuada para a seção só contar como dentro
      // quando sobe um pouco na tela, e não assim que encosta na borda
      { threshold: 0.08, rootMargin: '0px 0px -70px 0px' },
    )
    for (const a of alvos) olho.observe(a)

    return () => {
      olho.disconnect()
      for (const a of alvos) a.classList.remove('entra', 'entra--dentro')
    }
  }, [chave])
}
