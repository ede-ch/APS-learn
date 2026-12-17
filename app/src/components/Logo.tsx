/**
 * A marca é uma peça de diagrama: dois elementos ligados por um vínculo curto,
 * no laranja e no amarelo da capa do livro.
 */
export function Logo() {
  return (
    <svg
      className="logo"
      width="25"
      height="11"
      viewBox="0 0 25 11"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="0" y="0" width="11" height="11" fill="var(--laranja)" />
      <rect x="11" y="4" width="3" height="1" fill="var(--grafite)" />
      <rect x="14" y="0" width="11" height="11" fill="var(--amarelo)" />
    </svg>
  )
}
