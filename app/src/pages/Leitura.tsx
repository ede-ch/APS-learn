import { Link, useParams } from 'react-router-dom'
import { POR_SLUG, arte, vizinhas, type Aviso } from '../data/leituras'
import { DIAGRAMAS } from '../diagramas'
import { FiguraViva } from '../components/FiguraViva'
import { BlocoCodigo } from '../components/BlocoCodigo'
import { CODIGO } from '../data/codigo'
import { PERCURSOS } from '../diagramas/percursos'
import { ANOTACOES, type Ancora } from '../data/anotacoes'
import { Anotacao } from '../components/Anotacao'
import { NaoEncontrada } from './NaoEncontrada'
import { useProgresso } from '../usarProgresso'
import { useTitulo } from '../usarTitulo'
import './Leitura.css'
import { useEntrada } from '../usarEntrada'

function Bloco({ rotulo, texto }: { rotulo: string; texto: string }) {
  return (
    <div className="bloco">
      <h2 className="rotulo">{rotulo}</h2>
      <p className="bloco__texto">{texto}</p>
    </div>
  )
}

function CartaoAviso({
  tipo,
  rotulo,
  aviso,
}: {
  tipo: 'repare' | 'boa' | 'erro'
  rotulo: string
  aviso: Aviso
}) {
  return (
    <div className={`aviso aviso--${tipo}`}>
      <img
        className="aviso__arte"
        src={arte(aviso.arte)}
        alt=""
        width="92"
        height="92"
        loading="lazy"
      />
      <div>
        <h3 className="rotulo aviso__rotulo">{rotulo}</h3>
        <p className="aviso__texto">{aviso.texto}</p>
      </div>
    </div>
  )
}

export function Leitura() {
  const { slug = '' } = useParams()
  const { lidas, alternar } = useProgresso()
  const leitura = POR_SLUG.get(slug)
  useTitulo(leitura?.nome)
  useEntrada(slug)

  if (!leitura) return <NaoEncontrada />

  const lida = lidas.has(slug)

  const { anterior, proxima } = vizinhas(slug)
  const Exemplo = DIAGRAMAS[slug]
  const trecho = CODIGO[slug]
  const percurso = PERCURSOS[slug]
  const notas = ANOTACOES[slug] ?? []
  const nota = (ancora: Ancora) => notas.find((n) => n.ancora === ancora)

  return (
    <article className="leitura conteudo">
      <p className="leitura__trilha">
        <Link to="/">Leituras</Link>
        <span aria-hidden="true">/</span>
        <span>{leitura.grupo}</span>
      </p>

      <header className="leitura__cabecalho">
        <div>
          <p className="rotulo">
            Leitura {String(leitura.numero).padStart(2, '0')}
          </p>
          <h1 className="leitura__titulo">
            <span>{leitura.titulo[0]}</span>
            <span>{leitura.titulo[1]}</span>
          </h1>
          <p className="leitura__resumo">{leitura.resumo}</p>
        </div>
        <img
          className="leitura__icone"
          src={arte(leitura.icone)}
          alt=""
          width="170"
          height="170"
        />
      </header>

      <hr className="regua" />

      <section className="blocos">
        <Bloco rotulo="Para que serve" texto={leitura.paraQueServe} />
        <Bloco rotulo="Quando usar" texto={leitura.quandoUsar} />
        <Bloco rotulo="Depois vem" texto={leitura.depoisVem} />
      </section>

      <hr className="regua" />

      <section className="notacao ancora">
        {nota('notacao') && (
          <Anotacao dados={nota('notacao')!} lado="esquerda" />
        )}
        <div className="notacao__cabecalho">
          <h2 className="rotulo">A notação</h2>
          <p className="notacao__sub">
            Os símbolos que aparecem neste diagrama
          </p>
        </div>
        <ul
          className="notacao__grade"
          style={
            {
              '--colunas': Math.min(leitura.notacao.length, 4),
            } as React.CSSProperties
          }
        >
          {leitura.notacao.map((s, i) => (
            <li
              key={s.arte + s.nome}
              className="simbolo"
              data-entra
              style={{ '--ordem': i } as React.CSSProperties}
            >
              <img
                className="simbolo__arte"
                src={arte(s.arte)}
                alt=""
                loading="lazy"
              />
              <h3 className="simbolo__nome">{s.nome}</h3>
              <p className="simbolo__descricao">{s.descricao}</p>
            </li>
          ))}
        </ul>
      </section>

      <hr className="regua" />

      <section className="exemplo ancora" data-entra>
        {nota('exemplo') && (
          <Anotacao dados={nota('exemplo')!} lado="direita" />
        )}
        <div className="exemplo__cabecalho">
          <h2 className="rotulo">No exemplo do livro</h2>
        </div>
        <figure className="exemplo__quadro">
          {Exemplo ? (
            <FiguraViva percurso={percurso}>
              <Exemplo />
            </FiguraViva>
          ) : (
            <p className="exemplo__pendente">
              O desenho desta figura ainda não foi passado para o sistema.
            </p>
          )}
        </figure>
        <figcaption className="exemplo__legenda">
          {leitura.legendaExemplo}
        </figcaption>
      </section>

      {trecho && (
        <>
          <hr className="regua" />

          <section className="vira ancora" data-entra>
            {nota('codigo') && (
              <Anotacao dados={nota('codigo')!} lado="esquerda" />
            )}
            <div className="vira__cabecalho">
              <h2 className="rotulo">Como isso vira código</h2>
              <p className="vira__intro">{trecho.intro}</p>
            </div>

            <div className="vira__corpo">
              <BlocoCodigo trecho={trecho} />

              <dl className="vira__tabela">
                {trecho.dePara.map(([desenho, codigo]) => (
                  <div className="vira__par" key={desenho}>
                    <dt className="vira__desenho">{desenho}</dt>
                    <dd className="vira__codigo">{codigo}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        </>
      )}

      <section className="avisos" data-entra>
        <CartaoAviso
          tipo="repare"
          rotulo="Repare aqui"
          aviso={leitura.repare}
        />
        <CartaoAviso
          tipo="boa"
          rotulo="Boa prática"
          aviso={leitura.boaPratica}
        />
        <CartaoAviso
          tipo="erro"
          rotulo="Erro comum"
          aviso={leitura.erroComum}
        />
      </section>

      <div className="concluir">
        <button
          type="button"
          className={
            lida ? 'concluir__botao concluir__botao--lida' : 'concluir__botao'
          }
          onClick={() => alternar(slug)}
          aria-pressed={lida}
        >
          {lida ? 'Leitura concluída' : 'Marcar como lida'}
        </button>
      </div>

      <hr className="regua" />

      <nav className="passo" aria-label="Navegação entre leituras">
        {anterior ? (
          <Link to={`/leitura/${anterior.slug}`} className="passo__anterior">
            Anterior: {anterior.nome}
          </Link>
        ) : (
          <Link to="/" className="passo__anterior">
            Início
          </Link>
        )}
        {proxima ? (
          <Link to={`/leitura/${proxima.slug}`} className="passo__proxima">
            Próxima leitura: {proxima.nome}
          </Link>
        ) : (
          <Link to="/progresso" className="passo__proxima">
            Ver meu progresso
          </Link>
        )}
      </nav>
    </article>
  )
}
