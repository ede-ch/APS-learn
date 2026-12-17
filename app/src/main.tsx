import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import './index.css'

/**
 * O basename acompanha o mesmo caminho que o Vite usa para os arquivos.
 * Sem ele, publicado em /APS-learn/ o roteador recebe esse pedaço como se
 * fosse parte da rota, não casa com nenhuma e cai na página de erro.
 */
const RAIZ = import.meta.env.BASE_URL.replace(/\/$/, '')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={RAIZ}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
