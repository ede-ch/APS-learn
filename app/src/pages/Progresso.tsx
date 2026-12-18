import { Link } from 'react-router-dom'
import { arte, daColuna, type Leitura } from '../data/leituras'
import { useProgresso } from '../usarProgresso'
import { useTitulo } from '../usarTitulo'
import './Progresso.css'
import { useEntrada } from '../usarEntrada'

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
            <li key={l.slug} className="item">
              <label className="item__marca">
                <input
                  type="checkbox"
                  checked={lida}
                  onChange={() => alternar(l.slug)}
                />
                <span className="visualmente-oculto">
                  Marcar {l.nome} como lida
                </span>
              </label>
              <Link to={`/leitura/${l.slug}`} className="item__nome">
                {l.nome}
              </Link>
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
