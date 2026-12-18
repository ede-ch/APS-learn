import { Link } from 'react-router-dom'
import { arte, daColuna, type Leitura } from '../data/leituras'
import './ListaDiagramas.css'

/**
 * Os catorze diagramas em duas colunas, estruturais de um lado e
 * comportamentais do outro.
 *
 * Mora aqui porque é de mais de uma tela: a home leva para a leitura, o
 * quiz leva para o quiz. A marca de lida só aparece onde faz sentido, que
 * é na home; passando `lidas`, ela entra.
 */

type Props = {
  /** para onde cada cartão leva, a partir do slug */
  destino: (slug: string) => string
  /** quais já foram lidas, quando a tela quiser mostrar isso */
  lidas?: Set<string>
}

function Cartao({
  leitura,
  destino,
  lida,
}: {
  leitura: Leitura
  destino: string
  lida: boolean
}) {
  return (
    <li>
      <Link to={destino} className={lida ? 'cartao cartao--lida' : 'cartao'}>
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

export function ListaDiagramas({ destino, lidas }: Props) {
  const colunas = [
    {
      chave: 'estruturais',
      titulo: 'Estruturais',
      sub: 'Como o sistema é feito por dentro',
    },
    {
      chave: 'comportamentais',
      titulo: 'Comportamentais',
      sub: 'Como o sistema se comporta no tempo',
    },
  ] as const

  return (
    <div className="colunas">
      {colunas.map((c) => (
        <section className="coluna" key={c.chave} data-entra>
          <h2 className="rotulo rotulo--apagado">{c.titulo}</h2>
          <p className="coluna__sub">{c.sub}</p>
          <ul className="coluna__lista">
            {daColuna(c.chave).map((l) => (
              <Cartao
                key={l.slug}
                leitura={l}
                destino={destino(l.slug)}
                lida={lidas?.has(l.slug) ?? false}
              />
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
