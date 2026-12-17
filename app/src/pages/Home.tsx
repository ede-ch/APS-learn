import { Link } from 'react-router-dom'
import { LEITURAS, arte, daColuna, type Leitura } from '../data/leituras'
import './Home.css'

const DESTAQUE = LEITURAS[0]

function Cartao({ leitura }: { leitura: Leitura }) {
  return (
    <li>
      <Link to={`/leitura/${leitura.slug}`} className="cartao">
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
        {leitura.grupo === 'Interação' && (
          <span className="cartao__marca">Interação</span>
        )}
      </Link>
    </li>
  )
}

export function Home() {
  return (
    <div className="home conteudo">
      <section className="abertura">
        <h1 className="abertura__titulo">
          <span>UML</span>
          <span>NA PRÁTICA</span>
        </h1>
        <img
          className="abertura__banner"
          src={arte('ban-01')}
          alt="Uma estudante e o professor em volta de um quadro de diagramas"
          width="448"
          height="118"
        />
        <p className="abertura__lead">
          Cada leitura explica para que serve o diagrama, como se lê a notação
          dele e em que ponto do projeto ele entra. Comece por onde quiser.
        </p>
      </section>

      <Link to={`/leitura/${DESTAQUE.slug}`} className="destaque">
        <span className="rotulo destaque__rotulo">Comece por aqui</span>
        <strong className="destaque__nome">Diagrama de {DESTAQUE.nome}</strong>
        <span className="destaque__acao">Ler agora</span>
      </Link>

      <div className="colunas">
        <section className="coluna">
          <h2 className="rotulo rotulo--apagado">Estruturais</h2>
          <p className="coluna__sub">Como o sistema é feito por dentro</p>
          <ul className="coluna__lista">
            {daColuna('estruturais').map((l) => (
              <Cartao key={l.slug} leitura={l} />
            ))}
          </ul>
        </section>

        <section className="coluna">
          <h2 className="rotulo rotulo--apagado">Comportamentais</h2>
          <p className="coluna__sub">Como o sistema se comporta no tempo</p>
          <ul className="coluna__lista">
            {daColuna('comportamentais').map((l) => (
              <Cartao key={l.slug} leitura={l} />
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
