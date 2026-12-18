import { useEffect, useState } from 'react'
import './AnelProgresso.css'

const RAIO = 54
const VOLTA = 2 * Math.PI * RAIO

/**
 * O anel que mostra quantas leituras já foram feitas.
 *
 * O número conta de onde estava até o novo valor, em vez de saltar: ver o
 * contador subir é o que dá a sensação de ter avançado. O anel acompanha
 * pelo stroke-dashoffset, que é a forma de desenhar uma fração de círculo
 * sem recortar nada.
 */
export function AnelProgresso({
  feitas,
  total,
}: {
  feitas: number
  total: number
}) {
  // quem pede menos movimento não tem contagem: o número já nasce certo e
  // o efeito nem chega a ser agendado
  const [semContagem] = useState(
    () =>
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true,
  )
  const [contado, setContado] = useState(feitas)
  const mostrado = semContagem ? feitas : contado

  useEffect(() => {
    if (semContagem || contado === feitas) return
    const passo = feitas > contado ? 1 : -1
    const relogio = setTimeout(() => setContado((n) => n + passo), 90)
    return () => clearTimeout(relogio)
  }, [feitas, contado, semContagem])

  const fracao = total === 0 ? 0 : feitas / total
  const completo = feitas === total && total > 0

  return (
    <div className={completo ? 'anel anel--cheio' : 'anel'}>
      <svg viewBox="0 0 128 128" aria-hidden="true">
        <circle className="anel__pista" cx="64" cy="64" r={RAIO} />
        <circle
          className="anel__feito"
          cx="64"
          cy="64"
          r={RAIO}
          strokeDasharray={VOLTA}
          strokeDashoffset={VOLTA * (1 - fracao)}
        />
      </svg>

      <div className="anel__centro">
        <span className="anel__numero">{mostrado}</span>
        <span className="anel__total">de {total}</span>
      </div>
    </div>
  )
}
