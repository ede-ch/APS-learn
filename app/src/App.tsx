import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Leitura } from './pages/Leitura'
import { Progresso } from './pages/Progresso'
import { Glossario } from './pages/Glossario'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="leitura/:slug" element={<Leitura />} />
        <Route path="progresso" element={<Progresso />} />
        <Route path="glossario" element={<Glossario />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
