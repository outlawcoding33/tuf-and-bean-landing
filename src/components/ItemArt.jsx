import { useId } from 'react'

const fills = {
  espresso: 'var(--coffee)',
  crema: '#c98a4e',
  milk: '#f2d3b4',
  foam: '#fffdf9',
  apricot: '#f0913a',
  tonic: '#fbe3bd',
}

const vessels = {
  cup: { path: 'M10 20h38v16a16 16 0 0 1-16 16h-6a16 16 0 0 1-16-16z', top: 20, bottom: 52, extra: 'M48 25h4a7 7 0 0 1 0 14h-5' },
  glass: { path: 'M17 8h30l-4 48H21z', top: 8, bottom: 56 },
  jazzve: { path: 'M20 18h26l-4 10c6 6 7 24-1 26H25c-8-2-7-20-1-26z', top: 18, bottom: 54, extra: 'M20 22L3 14' },
}

function Drink({ vessel, layers }) {
  const id = useId()
  const { path, top, bottom, extra } = vessels[vessel]
  const height = bottom - top
  return (
    <>
      <clipPath id={id}><path d={path} /></clipPath>
      <path d={path} fill={vessel === 'jazzve' ? '#d98a5c' : 'var(--surface)'} />
      <g clipPath={`url(#${id})`}>
        {layers.map(([type, share], i) => {
          const filled = layers.slice(0, i + 1).reduce((sum, layer) => sum + layer[1], 0)
          return <rect key={type} x="0" y={bottom - filled * height} width="64" height={share * height + 0.5} fill={fills[type]} />
        })}
        {vessel === 'glass' && <path d="M24 17l8-3 3 8-8 3zM34 25l8 2-2 8-8-2z" fill="#fff" opacity="0.6" />}
      </g>
      <path d={path} fill="none" stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round" />
      {extra && <path d={extra} fill="none" stroke="var(--ink)" strokeWidth={vessel === 'jazzve' ? 5 : 2.5} strokeLinecap="round" />}
    </>
  )
}

const bakery = {
  gata: (
    <>
      <circle cx="32" cy="32" r="25" fill="#dc9444" />
      <circle cx="32" cy="32" r="18" fill="#f0b566" stroke="none" />
      <path d="M32 14v36M14 32h36M19 19l26 26M45 19L19 45" strokeWidth="2" />
      <circle cx="32" cy="32" r="5" fill="#dc9444" />
    </>
  ),
  croissant: (
    <>
      <path d="M5 45c0-20 12-32 27-32s27 12 27 32c-6 3-12 0-14-7-3-6-7-8-13-8s-10 2-13 8c-2 7-8 10-14 7z" fill="#e0953f" />
      <path d="M22 16l3 15M42 16l-3 15M10 28l9 9M54 28l-9 9" strokeWidth="2" />
    </>
  ),
  tart: (
    <>
      <circle cx="32" cy="32" r="25" fill="#c97f3d" strokeDasharray="5 2.5" />
      <circle cx="32" cy="32" r="19" fill="#f8dca6" stroke="none" />
      {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="32" cy="21" rx="6.5" ry="5.5" fill="#f0913a" strokeWidth="1.5" transform={`rotate(${a} 32 32)`} />)}
    </>
  ),
}

/** Small picture for a menu row. Drinks are drawn from their real layers. */
export function ItemArt({ vessel, layers }) {
  return (
    <svg viewBox="0 0 64 64" className="size-14 shrink-0 sm:size-16" aria-hidden="true">
      {layers ? <Drink vessel={vessel} layers={layers} /> : <g stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">{bakery[vessel]}</g>}
    </svg>
  )
}
