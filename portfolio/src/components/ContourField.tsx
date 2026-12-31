import styles from './ContourField.module.css'

const sections = 216
const pitch = 0.65

// A ruled Möbius strip. Three half-turns reverse the transverse axis
// at the seam. The second harmonic lifts the centreline out of its plane.
function project(angle: number, side: number) {
  const twist = 1.5 * angle + 0.1
  const radius = 153 + side * 74 * Math.cos(twist)
  const x = radius * Math.cos(angle)
  const y = 0.8 * radius * Math.sin(angle)
  const z = side * 74 * Math.sin(twist) + 32 * Math.sin(2 * angle)

  return {
    x: 237 + x,
    y: 194 + y * Math.cos(pitch) - z * Math.sin(pitch) - 0.23 * x,
    depth: y * Math.sin(pitch) + z * Math.cos(pitch),
  }
}

function engrave(index: number) {
  const start = index * 2 * Math.PI / sections
  const end = (index + 1) * 2 * Math.PI / sections
  const a = project(start, -1)
  const b = project(end, -1)
  const c = project(end, 1)
  const d = project(start, 1)
  const corners = [a, b, c, d]
  const path = corners.map(({ x, y }) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' ')

  // Foreshortening darkens the folds, as do the converging engraved lines.
  const area = Math.abs((b.x - a.x) * (d.y - a.y) - (b.y - a.y) * (d.x - a.x))
  const light = Math.round(64 + 184 * Math.min(1, area / 435))
  const accent = index >= 28 && index < 47

  return {
    index,
    depth: (a.depth + b.depth + c.depth + d.depth) / 4,
    path: `M${path}Z`,
    fill: accent ? '#c4401c' : `rgb(${light},${light - 2},${light - 9})`,
    stroke: accent ? '#ee9265' : '#1e201e',
  }
}

// Paint the far side first so the near surface hides the lines behind it.
const ribbon = Array.from({ length: sections }, (_, i) => engrave(i))
  .sort((a, b) => a.depth - b.depth)

export default function ContourField() {
  return (
    <svg
      className={styles.sculpture}
      viewBox="0 0 500 400"
      width="500"
      height="400"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="ribbon-shadow">
          <stop stopColor="#1e201e" stopOpacity=".14" />
          <stop offset="1" stopColor="#1e201e" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="224" cy="379" rx="151" ry="15" fill="url(#ribbon-shadow)" />
      <g strokeWidth=".93" strokeLinejoin="round">
        {ribbon.map(({ index, path, fill, stroke }) => (
          <path key={index} d={path} fill={fill} stroke={stroke} />
        ))}
      </g>
    </svg>
  )
}
