import { Link } from 'react-router-dom'
import { LEITURAS } from '../data/leituras'
import { useProgresso } from '../usarProgresso'
import { Apresentacao } from '../components/Apresentacao'
import { useTitulo } from '../usarTitulo'
import './Home.css'
import { useEntrada } from '../usarEntrada'
import { ListaDiagramas } from '../components/ListaDiagramas'

export function Home() {
  const { lidas } = useProgresso()
  useEntrada('home')
  useTitulo()

  // O cartão de destaque anda junto com a leitura: aponta sempre para a
  // primeira que ainda não foi marcada como lida.
  const proxima = LEITURAS.find((l) => !lidas.has(l.slug))
  const comecou = lidas.size > 0

  return (
    <div className="home conteudo">
      <section className="abertura" data-entra>
        <h1 className="abertura__titulo">
          <span>UML</span>
          <span>NA PRÁTICA</span>
        </h1>
        <p className="abertura__lead">
          Cada diagrama da UML tem aqui uma leitura própria: o que ele
          representa, como se lê a sua notação e em que momento do projeto é
          utilizado. A ordem de estudo fica a critério do leitor.
        </p>
      </section>

      {proxima ? (
        <Link to={`/leitura/${proxima.slug}`} className="destaque">
          {comecou && (
            <span className="rotulo destaque__rotulo">Continue por aqui</span>
          )}
          <strong className="destaque__nome">{proxima.nome}</strong>
          <span className="destaque__acao">Ler agora</span>
        </Link>
      ) : (
        <Link to="/progresso" className="destaque">
          <span className="rotulo destaque__rotulo">Percurso completo</span>
          <strong className="destaque__nome">
            Você leu as catorze leituras
          </strong>
          <span className="destaque__acao">Ver meu progresso</span>
        </Link>
      )}

      <div data-entra>
        <Apresentacao />
      </div>

      <ListaDiagramas destino={(s) => `/leitura/${s}`} lidas={lidas} />
    </div>
  )
}
