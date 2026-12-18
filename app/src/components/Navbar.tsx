import { Link, useLocation } from 'react-router-dom'
import { Busca } from './Busca'
import { Logo } from './Logo'
import './Navbar.css'

const SECOES = [
  { para: '/', rotulo: 'Leituras', prefixos: ['/', '/leitura'] },
  { para: '/quiz', rotulo: 'Quiz', prefixos: ['/quiz'] },
  { para: '/progresso', rotulo: 'Progresso', prefixos: ['/progresso'] },
  { para: '/glossario', rotulo: 'Glossário', prefixos: ['/glossario'] },
]

function estaAtiva(caminho: string, prefixos: string[]) {
  return prefixos.some((p) =>
    p === '/' ? caminho === '/' : caminho.startsWith(p),
  )
}

export function Navbar() {
  const { pathname } = useLocation()

  return (
    <header className="navbar">
      <div className="navbar__interior conteudo">
        <Link to="/" className="navbar__marca">
          <Logo />
          <span>APS-Learn</span>
        </Link>

        <nav className="navbar__secoes" aria-label="Seções do sistema">
          {SECOES.map((s) => {
            const ativa = estaAtiva(pathname, s.prefixos)
            return (
              <Link
                key={s.para}
                to={s.para}
                aria-current={ativa ? 'page' : undefined}
                className={
                  ativa ? 'navbar__item navbar__item--ativo' : 'navbar__item'
                }
              >
                {s.rotulo}
              </Link>
            )
          })}
        </nav>

        <Busca />
      </div>
    </header>
  )
}
