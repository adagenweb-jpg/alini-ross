import * as horizontal from '../logo-h.js'
import * as vertical from '../logo-v.js'

// Logo vetorizada a partir do arquivo original da marca; herda a cor do texto.
export function Logo({ variant = 'horizontal', className = '', title = 'Alini Ross — Desenvolvimento Pessoal' }) {
  const src = variant === 'vertical' ? vertical : horizontal
  return (
    <svg viewBox={src.viewBox} fill="currentColor" role="img" aria-label={title} className={className}>
      <path fillRule="evenodd" d={src.d} />
    </svg>
  )
}

// Apenas o ramo de folhas do símbolo, usado como ornamento.
export function Branch({ className = '' }) {
  return (
    <svg viewBox="0 0 330 382" fill="currentColor" aria-hidden="true" className={className}>
      <path fillRule="evenodd" d={horizontal.d} />
    </svg>
  )
}

// Ramo de folhas em traço fino (ilustração de linha), usado como ornamento.
const LEAVES = [
  { x: 52, y: 150, r: -150 },
  { x: 60, y: 128, r: -20 },
  { x: 74, y: 104, r: -165 },
  { x: 84, y: 84, r: -35 },
  { x: 100, y: 62, r: -170 },
  { x: 110, y: 46, r: -50 },
  { x: 126, y: 26, r: -105 },
]

export function BranchLine({ className = '', strokeWidth = 1.3 }) {
  return (
    <svg viewBox="0 0 170 220" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M8 214C30 180 46 150 62 120S96 52 128 22" />
      {LEAVES.map((l, i) => (
        <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.r})`}>
          <path d="M0 0C9-11 31-12 44 0 31 12 9 11 0 0Z" />
          <path d="M3 0h34" opacity="0.7" />
        </g>
      ))}
    </svg>
  )
}
