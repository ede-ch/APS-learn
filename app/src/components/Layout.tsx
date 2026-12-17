import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Rodape } from './Rodape'

export function Layout() {
  const { pathname } = useLocation()

  // Ao trocar de leitura o navegador mantém a rolagem antiga, o que faz a
  // próxima tela abrir no meio. Volta para o topo a cada rota.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <Navbar />
      <main id="conteudo">
        <Outlet />
      </main>
      <Rodape />
    </>
  )
}
