import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { normalizar } from '../busca'
import { AREAS, GLOSSARIO, type Area } from '../data/glossario'
import { arte } from '../data/leituras'
import { useTitulo } from '../usarTitulo'
import './Glossario.css'
import { useEntrada } from '../usarEntrada'

const POR_PAGINA = 12
const CORES = ['var(--laranja)', 'var(--amarelo)', 'var(--laranja)']

/**
 * A lista de páginas a mostrar: as pontas, a atual e as vizinhas. O resto
 * vira reticência, senão catorze botões em fila poluem mais do que ajudam.
 */
function janelaDePaginas(atual: number, total: number): (number | '…')[] {
  if (total <= 9) return Array.from({ length: total }, (_, i) => i + 1)
  // mantém a janela com o mesmo tamanho também nas pontas, senão a
  // primeira e a última página ficam com menos opções de salto
  const inicio = Math.min(Math.max(atual - 2, 2), total - 5)
  const perto = new Set([1, total])
  for (let n = inicio; n < inicio + 5; n++) perto.add(n)
  const lista: (number | '…')[] = []
  let cortou = false
  for (let n = 1; n <= total; n++) {
    if (perto.has(n)) {
      lista.push(n)
      cortou = false
    } else if (!cortou) {
      lista.push('…')
      cortou = true
    }
  }
  return lista
}

export function Glossario() {
  useTitulo('Glossário da UML')
  useEntrada('glossario')
  const [parametros, setParametros] = useSearchParams()
  const [busca, setBusca] = useState(() => parametros.get('q') ?? '')
  const [area, setArea] = useState<Area | null>(null)
  const [pagina, setPagina] = useState(1)

  const termos = useMemo(() => {
    const alvo = normalizar(busca.trim())
    return GLOSSARIO.filter(
      (t) =>
        (!area || t.area === area) &&
        (!alvo ||
          normalizar(t.termo).includes(alvo) ||
          normalizar(t.definicao).includes(alvo)),
    )
  }, [busca, area])

  const paginas = Math.max(1, Math.ceil(termos.length / POR_PAGINA))
  const visiveis = termos.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA)

  // Filtrar encurta a lista, então a contagem volta para a primeira página
  // no próprio evento, e não depois, num efeito.
  function filtrarPor(novaArea: Area | null) {
    setArea(novaArea)
    setPagina(1)
  }

  function procurar(texto: string) {
    setBusca(texto)
    setPagina(1)
    // o endereço acompanha a busca, para o link poder ser compartilhado
    if (texto) parametros.set('q', texto)
    else parametros.delete('q')
    setParametros(parametros, { replace: true })
  }

  function irPara(n: number) {
    setPagina(n)
    document.querySelector('.glossario__lista')?.scrollIntoView({
      block: 'start',
      behavior: 'smooth',
    })
  }

  return (
    <div className="glossario">
      <div className="coluna-central">
        <p className="rotulo glossario__rotulo">As palavras</p>
        <h1 className="glossario__titulo">
          <span>GLOSSÁRIO</span>
          <span>DA UML</span>
        </h1>
        <p className="glossario__lead">
          Consulta aos termos empregados nas leituras. Cada verbete traz uma
          definição breve e a área da modelagem a que pertence.
        </p>
      </div>

      <div className="faixa" data-entra>
        <img
          className="faixa__arte"
          src={arte('ban-03')}
          alt="Uma estudante percorrendo um caminho de placas"
        />
      </div>

      <div className="coluna-central">
        <div className="filtros">
          <label className="procura">
            <span className="visualmente-oculto">Procurar um termo</span>
            <input
              type="search"
              value={busca}
              onChange={(e) => procurar(e.target.value)}
              placeholder="Procurar um termo"
            />
          </label>

          <div className="areas" role="group" aria-label="Filtrar por assunto">
            <button
              type="button"
              className={area === null ? 'area area--ativa' : 'area'}
              onClick={() => filtrarPor(null)}
              aria-pressed={area === null}
            >
              Tudo
            </button>
            {AREAS.map((a) => (
              <button
                key={a}
                type="button"
                className={area === a ? 'area area--ativa' : 'area'}
                onClick={() => filtrarPor(a)}
                aria-pressed={area === a}
              >
                {a}
              </button>
            ))}
          </div>
        </div>

        {termos.length === 0 ? (
          <p className="glossario__vazio">
            Nenhum termo com <strong>{busca}</strong>. Tente outra palavra.
          </p>
        ) : (
          <>
            <ul className="glossario__lista">
              {visiveis.map((t, i) => (
                <li key={t.area + t.termo} className="verbete">
                  <div
                    className="verbete__barra"
                    style={{ background: CORES[i % CORES.length] }}
                  />
                  <h2 className="verbete__termo">{t.termo}</h2>
                  <p className="verbete__definicao">{t.definicao}</p>
                  <p className="verbete__area">{t.area}</p>
                </li>
              ))}
            </ul>

            {paginas > 1 && (
              <nav className="paginas" aria-label="Páginas do glossário">
                <button
                  type="button"
                  className="paginas__passo"
                  onClick={() => irPara(pagina - 1)}
                  disabled={pagina === 1}
                >
                  Anterior
                </button>

                <ol className="paginas__numeros">
                  {janelaDePaginas(pagina, paginas).map((n, i) => (
                    <li key={typeof n === 'number' ? n : `corte-${i}`}>
                      {typeof n === 'number' ? (
                        <button
                          type="button"
                          className={
                            n === pagina ? 'pagina pagina--atual' : 'pagina'
                          }
                          onClick={() => irPara(n)}
                          aria-current={n === pagina ? 'page' : undefined}
                        >
                          {n}
                        </button>
                      ) : (
                        <span className="paginas__corte" aria-hidden="true">
                          …
                        </span>
                      )}
                    </li>
                  ))}
                </ol>

                <button
                  type="button"
                  className="paginas__passo"
                  onClick={() => irPara(pagina + 1)}
                  disabled={pagina === paginas}
                >
                  Próxima
                </button>
              </nav>
            )}

            <p className="paginas__conta">
              {termos.length} {termos.length === 1 ? 'termo' : 'termos'}
              {area ? ` em ${area}` : ''}
            </p>
          </>
        )}
      </div>
    </div>
  )
}
