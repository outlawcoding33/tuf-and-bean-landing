import { useId } from 'react'

const WIDTH = 1200
const ROW = 72
const ROWS = 10

// A small seeded generator, so the wall looks random but never changes.
function buildWall() {
  let seed = 11
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const blocks = []
  const pores = []
  for (let row = 0; row < ROWS; row++) {
    const cuts = [0]
    while (WIDTH - cuts.at(-1) > 260) cuts.push(cuts.at(-1) + 90 + Math.round(random() * 130))
    cuts.push(WIDTH)
    for (let i = 1; i < cuts.length; i++) {
      blocks.push({ x: cuts[i - 1], y: row * ROW, width: cuts[i] - cuts[i - 1], tone: 1 + Math.floor(random() * 4) })
    }
    for (let i = 0; i < 26; i++) pores.push({ x: random() * WIDTH, y: (row + 0.1 + random() * 0.8) * ROW, r: 0.8 + random() * 2 })
  }
  return { blocks, pores }
}

const { blocks, pores } = buildWall()

/** Decorative tuff masonry that tiles to fill its parent. */
export function StoneWall() {
  const id = useId()
  return (
    <svg className="absolute inset-0 size-full" aria-hidden="true">
      <pattern id={id} width={WIDTH} height={ROW * ROWS} patternUnits="userSpaceOnUse">
        {blocks.map((b) => (
          <rect key={`${b.x}-${b.y}`} x={b.x} y={b.y} width={b.width} height={ROW} fill={`var(--stone-${b.tone})`} stroke="var(--joint)" strokeWidth="2" />
        ))}
        {pores.map((p) => (
          <ellipse key={`${p.x}`} cx={p.x} cy={p.y} rx={p.r * 1.5} ry={p.r} fill="var(--pore)" opacity="0.28" />
        ))}
      </pattern>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}
