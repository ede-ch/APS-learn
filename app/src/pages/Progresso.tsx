import { Link } from 'react-router-dom'
import { LEITURAS, arte, daColuna, type Leitura } from '../data/leituras'
import { useProgresso } from '../usarProgresso'
import { useTitulo } from '../usarTitulo'
import './Progresso.css'
import { useEntrada } from '../usarEntrada'
import { AnelProgresso } from '../components/AnelProgresso'

function Grupo({
  titulo,
  cor,
  leituras,
  lidas,
  alternar,
}: {
  titulo: string
  cor: string
  leituras: Leitura[]
  lidas: Set<string>
  alternar: (slug: string) => void
}) {
  return (
    <section className="grupo" data-entra>
      <div className="grupo__barra" style={{ background: cor }} />
      <h2 className="rotulo rotulo--apagado grupo__titulo">{titulo}</h2>
      <ul>
        {leituras.map((l) => {
          const lida = lidas.has(l.slug)
          return (
            <li key={l.slug} className={lida ? 'item item--lida' : 'item'}>
              <button
                type="button"
                className="item__marca"
                onClick={() => alternar(l.slug)}
                aria-pressed={lida}
              >
                <span className="visualmente-oculto">
                  {lida ? 'Desmarcar' : 'Marcar'} {l.nome} como lida
                </span>
                <svg
                  className="item__visto"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <circle className="item__aro" cx="12" cy="12" r="10.5" />
                  <path
                    className="item__risco"
                    d="M6.8 12.4 L10.4 16 L17.2 8.6"
                  />
                </svg>
              </button>

              <img
                className="item__arte"
                src={arte(l.icone)}
                alt=""
                width="44"
                height="44"
                loading="lazy"
              />

              <Link to={`/leitura/${l.slug}`} className="item__nome">
                {l.nome}
              </Link>

              <span className="item__numero">
                {String(l.numero).padStart(2, '0')}
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export function Progresso() {
  const { lidas, alternar, limpar } = useProgresso()
  useTitulo('Progresso de leitura')
  useEntrada('progresso')

  return (
    <div className="progresso">
      <div className="coluna-central">
        <p className="rotulo progresso__rotulo">Seu percurso</p>
        <h1 className="progresso__titulo">
          <span>PROGRESSO</span>
          <span>DE LEITURA</span>
        </h1>
        <p className="progresso__lead">
          Registre as leituras concluídas para acompanhar o que já foi estudado
          e o que ainda resta percorrer.
        </p>
      </div>

      <div className="progresso__medida coluna-central" data-entra>
        <AnelProgresso feitas={lidas.size} total={LEITURAS.length} />
        <p className="progresso__recado">
          {lidas.size === 0
            ? 'Nenhuma marcada ainda. Comece por onde quiser.'
            : lidas.size === LEITURAS.length
              ? 'As catorze leituras, concluídas.'
              : `Faltam ${LEITURAS.length - lidas.size} para fechar as catorze.`}
        </p>
      </div>

      <div className="faixa">
        <img
          className="faixa__arte"
          src={arte('ban-02')}
          alt="O professor apontando para um quadro cheio de diagramas"
        />
      </div>

      <div className="coluna-central">
        <div className="progresso__grupos">
          <Grupo
            titulo="Estruturais"
            cor="var(--laranja)"
            leituras={daColuna('estruturais')}
            lidas={lidas}
            alternar={alternar}
          />
          <Grupo
            titulo="Comportamentais"
            cor="var(--amarelo)"
            leituras={daColuna('comportamentais')}
            lidas={lidas}
            alternar={alternar}
          />
        </div>

        {lidas.size > 0 && (
          <button type="button" className="progresso__limpar" onClick={limpar}>
            Desmarcar todas
          </button>
        )}
      </div>
    </div>
  )
}
