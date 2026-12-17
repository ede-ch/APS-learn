import { arte } from '../data/leituras'
import './Apresentacao.css'

const RAIZ = import.meta.env.BASE_URL

/**
 * O vídeo que apresenta o sistema, tocado aqui mesmo.
 *
 * `preload="none"` é essencial: são catorze megabytes, e quem chegou para
 * ler um diagrama não deve pagar esse download. O navegador só busca o
 * arquivo quando alguém aperta o play, e até lá mostra só a capa.
 */
export function Apresentacao() {
  return (
    <section className="apresentacao" aria-labelledby="apresentacao-titulo">
      <div className="apresentacao__texto">
        <p className="rotulo">Em um minuto e meio</p>
        <h2 id="apresentacao-titulo" className="apresentacao__titulo">
          Veja o sistema funcionando
        </h2>
        <p className="apresentacao__resumo">
          Um passeio pelas leituras, pela notação, pelo exemplo do livro e pela
          busca, sem precisar abrir tela por tela.
        </p>
        <img
          className="apresentacao__arte"
          src={arte('dup4-0102')}
          alt=""
          width="96"
          height="96"
          loading="lazy"
        />
      </div>

      <video
        className="apresentacao__video"
        controls
        preload="none"
        poster={`${RAIZ}video/capa.jpg`}
        playsInline
      >
        <source src={`${RAIZ}video/apresentacao.mp4`} type="video/mp4" />O seu
        navegador não toca vídeo aqui.{' '}
        <a href={`${RAIZ}video/apresentacao.mp4`}>Baixe o arquivo</a> para
        assistir.
      </video>
    </section>
  )
}
