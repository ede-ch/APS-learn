import { useMemo, useState } from 'react'
import { GLOSSARIO } from '../data/glossario'
import { arte } from '../data/leituras'
import './Glossario.css'

const CORES = ['var(--laranja)', 'var(--amarelo)', 'var(--laranja)']

export function Glossario() {
  const [busca, setBusca] = useState('')

  const termos = useMemo(() => {
    const alvo = busca.trim().toLowerCase()
    if (!alvo) return GLOSSARIO
    return GLOSSARIO.filter(
      (t) =>
        t.termo.toLowerCase().includes(alvo) ||
        t.definicao.toLowerCase().includes(alvo),
    )
  }, [busca])

  return (
    <div className="glossario">
      <div className="coluna-central">
        <p className="rotulo glossario__rotulo">As palavras</p>
        <h1 className="glossario__titulo">
          <span>GLOSSÁRIO</span>
          <span>DA UML</span>
        </h1>
        <p className="glossario__lead">
          Os termos que aparecem nas leituras, em ordem alfabética, com a
          definição curta de cada um.
        </p>
      </div>

      <div className="faixa">
        <img
          className="faixa__arte"
          src={arte('ban-03')}
          alt="Uma estudante percorrendo um caminho de placas"
        />
      </div>

      <div className="coluna-central">
        <label className="procura">
          <span className="visualmente-oculto">Procurar um termo</span>
          <input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Procurar um termo"
          />
        </label>

        {termos.length === 0 ? (
          <p className="glossario__vazio">
            Nenhum termo com <strong>{busca}</strong>. Tente outra palavra.
          </p>
        ) : (
          <ul className="glossario__grade">
            {termos.map((t, i) => (
              <li key={t.termo} className="verbete">
                <div
                  className="verbete__barra"
                  style={{ background: CORES[i % CORES.length] }}
                />
                <h2 className="verbete__termo">{t.termo}</h2>
                <p className="verbete__definicao">{t.definicao}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
