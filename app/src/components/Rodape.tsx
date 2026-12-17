import './Rodape.css'

const VIDEO =
  'https://github.com/ede-ch/APS-learn/blob/main/video/APS-Learn%20-%20retrospectiva.mp4'

/**
 * O crédito ao livro aparece uma vez por tela, discreto, no rodapé.
 * É a fonte do conteúdo, não o assunto do sistema.
 *
 * Ao lado dele, no mesmo tom apagado, o vídeo que apresenta o sistema:
 * quem procurar acha, quem está lendo não tropeça nele.
 */
export function Rodape() {
  return (
    <footer className="rodape">
      <div className="conteudo rodape__interior">
        <hr className="regua" />
        <div className="rodape__linha">
          <p className="rodape__credito">
            Conteúdo baseado em UML 2, Uma Abordagem Prática, de Gilleanes T. A.
            Guedes, Novatec.
          </p>
          <a
            className="rodape__video"
            href={VIDEO}
            target="_blank"
            rel="noreferrer"
          >
            Ver o vídeo
          </a>
        </div>
      </div>
    </footer>
  )
}
