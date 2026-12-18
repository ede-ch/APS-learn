import { Link } from 'react-router-dom'
import { LEITURAS, arte, daColuna, type Leitura } from '../data/leituras'
import { useProgresso } from '../usarProgresso'
import { Apresentacao } from '../components/Apresentacao'
import { useTitulo } from '../usarTitulo'
import './Home.css'
import { useEntrada } from '../usarEntrada'

function Cartao({ leitura, lida }: { leitura: Leitura; lida: boolean }) {
  return (
    <li>
      <Link
        to={`/leitura/${leitura.slug}`}
        className={lida ? 'cartao cartao--lida' : 'cartao'}
      >
        <img
          className="cartao__icone"
          src={arte(leitura.icone)}
          alt=""
          width="96"
          height="96"
          loading="lazy"
        />
        <span className="cartao__numero">
          {String(leitura.numero).padStart(2, '0')}
        </span>
        <div className="cartao__texto">
          <h3 className="cartao__nome">{leitura.nome}</h3>
          <p className="cartao__chamada">{leitura.chamada}</p>
        </div>
        {lida && (
          <span className="cartao__lida" aria-label="Leitura concluída">
            Lida
          </span>
        )}
        {!lida && leitura.grupo === 'Interação' && (
          <span className="cartao__marca">Interação</span>
        )}
      </Link>
    </li>
  )
}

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

      <div className="colunas">
        <section className="coluna" data-entra>
          <h2 className="rotulo rotulo--apagado">Estruturais</h2>
          <p className="coluna__sub">Como o sistema é feito por dentro</p>
          <ul className="coluna__lista">
            {daColuna('estruturais').map((l) => (
              <Cartao key={l.slug} leitura={l} lida={lidas.has(l.slug)} />
            ))}
          </ul>
        </section>

        <section className="coluna" data-entra>
          <h2 className="rotulo rotulo--apagado">Comportamentais</h2>
          <p className="coluna__sub">Como o sistema se comporta no tempo</p>
          <ul className="coluna__lista">
            {daColuna('comportamentais').map((l) => (
              <Cartao key={l.slug} leitura={l} lida={lidas.has(l.slug)} />
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
