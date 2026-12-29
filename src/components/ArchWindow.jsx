const CX = 260
const CY = 260
const INNER = 160
const OUTER = 232
const STONES = 9

const point = (radius, angle) => `${(CX + radius * Math.cos(angle)).toFixed(1)} ${(CY - radius * Math.sin(angle)).toFixed(1)}`

const archStones = Array.from({ length: STONES }, (_, i) => {
  const from = (Math.PI * i) / STONES
  const to = (Math.PI * (i + 1)) / STONES
  const outer = i === (STONES - 1) / 2 ? OUTER + 22 : OUTER // the keystone stands proud
  return `M${point(INNER, from)}L${point(outer, from)}A${outer} ${outer} 0 0 0 ${point(outer, to)}L${point(INNER, to)}A${INNER} ${INNER} 0 0 1 ${point(INNER, from)}z`
})

const opening = `M100 560V${CY}a${INNER} ${INNER} 0 0 1 320 0V560z`
const jambs = [0, 1, 2, 3]

/** The hero picture: a tuff arch looking into the shop. The lamp brightens in dark mode. */
export function ArchWindow({ label }) {
  return (
    <svg viewBox="0 0 520 620" role="img" aria-label={label} className="mx-auto block w-full max-w-[34rem]">
      <defs>
        <clipPath id="opening"><path d={opening} /></clipPath>
        <radialGradient id="lamp-glow">
          <stop offset="0" stopColor="#ffe2a8" />
          <stop offset="0.45" stopColor="#ffc06a" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffb050" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g stroke="var(--joint)" strokeWidth="3">
        {jambs.map((i) => (
          <g key={i} fill={`var(--arch-${1 + (i % 2)})`}>
            <rect x={i % 2 ? 28 : 12} y={CY + i * 75} width={i % 2 ? 72 : 88} height="75" />
            <rect x="420" y={CY + i * 75} width={i % 2 ? 72 : 88} height="75" />
          </g>
        ))}
        {archStones.map((d, i) => <path key={d} d={d} fill={`var(--arch-${1 + (i % 2)})`} />)}
      </g>

      <g clipPath="url(#opening)">
        <rect x="100" y="90" width="320" height="480" fill="var(--room)" />
        {/* shelves */}
        <g fill="var(--room-deep)">
          <rect x="100" y="282" width="112" height="7" /><rect x="308" y="282" width="112" height="7" />
        </g>
        <g fill="#f3cdbc">
          <path d="M116 244h26v38h-26zM150 252h22v30h-22z" /><path d="M322 250h20v32h-20zM384 240h26v42h-26z" />
        </g>
        <g fill="#e79a5a"><path d="M180 256h20v26h-20zM350 246h26v36h-26z" /><path d="M116 256h26v12h-26z" /></g>
        <path d="M384 254h26v12h-26z" fill="#8c1c34" />
        {/* lamp */}
        <circle className="glow" cx="260" cy="226" r="190" fill="url(#lamp-glow)" />
        <path d="M260 90v92" stroke="#2a1d1b" strokeWidth="4" />
        <path d="M212 222a48 42 0 0 1 96 0z" fill="#2a1d1b" />
        <ellipse cx="260" cy="223" rx="34" ry="8" fill="#ffe9bd" />
        {/* counter */}
        <rect x="100" y="446" width="320" height="120" fill="var(--room-deep)" />
        <rect x="100" y="436" width="320" height="15" fill="#f3cdbc" />
        {/* espresso machine */}
        <g transform="translate(118 336)">
          <rect y="0" width="128" height="40" rx="7" fill="#8c1c34" />
          <rect x="8" y="40" width="112" height="44" fill="#5f1022" />
          <rect x="-2" y="84" width="132" height="16" rx="3" fill="#2a1d1b" />
          <circle cx="24" cy="20" r="9" fill="#fbe9e0" /><path d="M24 20l5-5" stroke="#2a1d1b" strokeWidth="2.5" />
          <path d="M44 20h68" stroke="#e79a5a" strokeWidth="5" strokeLinecap="round" />
          <path d="M34 40h24v9H34zM76 40h24v9H76z" fill="#d9c2b8" /><path d="M30 53h-16M104 53h14" stroke="#2a1d1b" strokeWidth="6" strokeLinecap="round" />
          <path d="M37 66h18v10a7 7 0 0 1-7 7h-4a7 7 0 0 1-7-7zM79 66h18v10a7 7 0 0 1-7 7h-4a7 7 0 0 1-7-7z" fill="#fbe9e0" />
        </g>
        {/* cup */}
        <g className="steam" fill="none" stroke="#fff3ea" strokeWidth="5" strokeLinecap="round">
          <path d="M302 366c-9-12 9-20 0-34" /><path d="M324 362c-9-12 9-22 0-36" /><path d="M346 366c-9-12 9-20 0-34" />
        </g>
        <path d="M366 392h11a13 13 0 0 1 0 26h-15" fill="none" stroke="#fffaf7" strokeWidth="8" />
        <path d="M280 380h88v22a30 30 0 0 1-30 30h-28a30 30 0 0 1-30-30z" fill="#fffaf7" />
        <ellipse cx="324" cy="381" rx="44" ry="6" fill="#5a2f22" />
        <rect x="272" y="430" width="104" height="7" rx="3.5" fill="#f3cdbc" />
      </g>
      <path d={opening} fill="none" stroke="#2a1d1b" strokeWidth="7" />

      {/* sill */}
      <rect x="4" y="560" width="512" height="42" fill="var(--arch-1)" stroke="var(--joint)" strokeWidth="3" />
      {/* cat */}
      <g fill="#2a1d1b">
        <path d="M352 561c-8-46 6-78 32-84 30 4 42 40 36 84z" />
        <path d="M358 474l1-32 15 13h16l15-13 1 32a24 22 0 0 1-48 0z" />
        <path d="M414 552c30 4 34 22 24 40" fill="none" stroke="#2a1d1b" strokeWidth="11" strokeLinecap="round" />
      </g>
      <path d="M371 469h4M389 469h4" stroke="#f4b06a" strokeWidth="6" strokeLinecap="round" />
    </svg>
  )
}
