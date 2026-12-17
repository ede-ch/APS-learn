import { useEffect } from 'react'

const SUFIXO = 'APS-Learn'

/**
 * Sem isto, todas as telas aparecem como "APS-Learn" na aba e no histórico,
 * e quem tem várias abas abertas não distingue uma leitura da outra.
 */
export function useTitulo(titulo?: string) {
  useEffect(() => {
    document.title = titulo ? `${titulo} · ${SUFIXO}` : SUFIXO
  }, [titulo])
}
