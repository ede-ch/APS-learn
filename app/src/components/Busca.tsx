import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { NOME_DO_TIPO, buscar } from '../busca'
import './Busca.css'

export function Busca() {
  const [consulta, setConsulta] = useState('')
  const [aberta, setAberta] = useState(false)
  const [marcado, setMarcado] = useState(0)
  const caixa = useRef<HTMLDivElement>(null)
  const campo = useRef<HTMLInputElement>(null)
  const navegar = useNavigate()
  const id = useId()

  const resultados = useMemo(() => buscar(consulta), [consulta])
  const mostrando = aberta && consulta.trim().length >= 2

  // Clicar fora fecha, senão a lista fica aberta atrás do conteúdo.
  useEffect(() => {
    function aoClicar(e: MouseEvent) {
      if (!caixa.current?.contains(e.target as Node)) setAberta(false)
    }
    document.addEventListener('mousedown', aoClicar)
    return () => document.removeEventListener('mousedown', aoClicar)
  }, [])

  // A barra de busca é a mesma em toda tela, então a tecla de atalho
  // funciona de qualquer lugar.
  useEffect(() => {
    function aoTeclar(e: KeyboardEvent) {
      const alvo = e.target as HTMLElement | null
      const digitando =
        alvo?.tagName === 'INPUT' || alvo?.tagName === 'TEXTAREA'
      if (e.key === '/' && !digitando) {
        e.preventDefault()
        campo.current?.focus()
      }
    }
    document.addEventListener('keydown', aoTeclar)
    return () => document.removeEventListener('keydown', aoTeclar)
  }, [])

  function ir(indice: number) {
    const escolhido = resultados[indice]
    if (!escolhido) return
    setAberta(false)
    setConsulta('')
    campo.current?.blur()
    navegar(escolhido.para)
  }

  function aoNavegar(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Escape') {
      setAberta(false)
      campo.current?.blur()
      return
    }
    if (!mostrando || resultados.length === 0) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setMarcado((m) => (m + 1) % resultados.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setMarcado((m) => (m - 1 + resultados.length) % resultados.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      ir(marcado)
    }
  }

  return (
    <div className="busca" ref={caixa}>
      <input
        ref={campo}
        type="search"
        className="busca__campo"
        value={consulta}
        placeholder="Buscar"
        aria-label="Buscar leitura, notação ou termo"
        aria-expanded={mostrando}
        aria-controls={mostrando ? id : undefined}
        autoComplete="off"
        onChange={(e) => {
          setConsulta(e.target.value)
          setMarcado(0)
          setAberta(true)
        }}
        onFocus={() => setAberta(true)}
        onKeyDown={aoNavegar}
      />

      {mostrando && (
        <div className="busca__painel" id={id} role="listbox">
          {resultados.length === 0 ? (
            <p className="busca__vazio">
              Nada com <strong>{consulta.trim()}</strong>.
            </p>
          ) : (
            <ul>
              {resultados.map((r, i) => (
                <li key={`${r.tipo}-${r.contexto}-${r.titulo}`}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={i === marcado}
                    className={
                      i === marcado
                        ? 'resultado resultado--marcado'
                        : 'resultado'
                    }
                    onMouseEnter={() => setMarcado(i)}
                    onClick={() => ir(i)}
                  >
                    <span className={`resultado__tipo tipo--${r.tipo}`}>
                      {NOME_DO_TIPO[r.tipo]}
                    </span>
                    <span className="resultado__titulo">{r.titulo}</span>
                    <span className="resultado__contexto">{r.contexto}</span>
                    <span className="resultado__detalhe">{r.detalhe}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
