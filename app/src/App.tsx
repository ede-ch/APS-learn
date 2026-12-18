import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Leitura } from './pages/Leitura'
import { Progresso } from './pages/Progresso'
import { Glossario } from './pages/Glossario'
import { Quizzes } from './pages/Quizzes'
import { QuizDiagrama } from './pages/QuizDiagrama'
import { NaoEncontrada } from './pages/NaoEncontrada'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="leitura/:slug" element={<Leitura />} />
        <Route path="progresso" element={<Progresso />} />
        <Route path="quiz" element={<Quizzes />} />
        <Route path="quiz/:slug" element={<QuizDiagrama />} />
        <Route path="glossario" element={<Glossario />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Route>
    </Routes>
  )
}
