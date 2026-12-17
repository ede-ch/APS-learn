import { Link } from 'react-router-dom'
import { arte } from '../data/leituras'
import { useTitulo } from '../usarTitulo'
import './NaoEncontrada.css'

export function NaoEncontrada() {
  useTitulo('Página não encontrada')

  return (
    <div className="perdida coluna-central">
      <img
        className="perdida__arte"
        src={arte('est2-0201')}
        alt=""
        width="160"
        height="160"
      />
      <p className="rotulo">Caminho sem saída</p>
      <h1 className="perdida__titulo">Essa página não existe</h1>
      <p className="perdida__texto">
        O endereço que você abriu não corresponde a nenhuma leitura. Pode ser um
        link antigo ou um erro de digitação.
      </p>
      <Link to="/" className="perdida__volta">
        Voltar para as leituras
      </Link>
    </div>
  )
}
