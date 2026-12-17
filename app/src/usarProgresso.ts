import { useCallback, useEffect, useState } from 'react'

const CHAVE = 'aps-learn:lidas'

function ler(): Set<string> {
  try {
    const bruto = localStorage.getItem(CHAVE)
    if (!bruto) return new Set()
    const lista: unknown = JSON.parse(bruto)
    return Array.isArray(lista)
      ? new Set(lista.filter((x): x is string => typeof x === 'string'))
      : new Set()
  } catch {
    // Navegador em modo privado ou storage cheio: segue sem progresso
    // salvo, que é melhor do que a tela quebrar.
    return new Set()
  }
}

/**
 * O sistema não tem login, então o que foi lido fica só no navegador de
 * quem está lendo. Nada é enviado para lugar nenhum.
 */
export function useProgresso() {
  const [lidas, setLidas] = useState<Set<string>>(ler)

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify([...lidas]))
    } catch {
      /* sem onde salvar: a sessão continua funcionando mesmo assim */
    }
  }, [lidas])

  const alternar = useCallback((slug: string) => {
    setLidas((atual) => {
      const proximo = new Set(atual)
      if (!proximo.delete(slug)) proximo.add(slug)
      return proximo
    })
  }, [])

  const limpar = useCallback(() => setLidas(new Set()), [])

  return { lidas, alternar, limpar }
}
