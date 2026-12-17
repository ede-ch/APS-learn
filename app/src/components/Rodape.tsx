import './Rodape.css'

/**
 * O crédito ao livro aparece uma vez por tela, discreto, no rodapé.
 * É a fonte do conteúdo, não o assunto do sistema.
 */
export function Rodape() {
  return (
    <footer className="rodape">
      <div className="conteudo">
        <hr className="regua" />
        <p className="rodape__credito">
          Conteúdo baseado em UML 2, Uma Abordagem Prática, de Gilleanes T. A.
          Guedes, Novatec.
        </p>
      </div>
    </footer>
  )
}
