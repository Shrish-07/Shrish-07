import { ImageResponse } from 'next/og'
import { siteName } from './metadata'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Shrish Mudumby Venugopal, Computer Science and Mathematics at Rutgers University'

// Project the two edges of a twisted ribbon, then interpolate the intermediate lines.
function ribbonPath(offset: number) {
  return Array.from({ length: 81 }, (_, index) => {
    const t = index / 80
    const angle = Math.PI * t
    const x = 55 + 370 * t + 35 * offset * Math.sin(angle)
    const y = 225 + 65 * Math.sin(angle * 2) + 110 * offset * Math.cos(angle)
    return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`
  }).join(' ')
}

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#f8f6ef',
        color: '#1e201e',
        padding: '60px 72px',
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', width: 590 }}>
          <div style={{ fontSize: 24, color: '#c4401c', marginBottom: 38 }}>Rutgers University</div>
          <div style={{ fontSize: 70, letterSpacing: -3, lineHeight: 1.12 }}>{siteName}</div>
          <div style={{ fontSize: 30, color: '#5e615c', marginTop: 32 }}>Computer Science and Mathematics</div>
        </div>
        <svg width="460" height="450" viewBox="0 0 460 450" fill="none">
          {Array.from({ length: 65 }, (_, index) => (
            <path
              key={index}
              d={ribbonPath(index / 32 - 1)}
              stroke={index === 32 ? '#c4401c' : '#1e201e'}
              strokeWidth={index === 32 ? 3 : 1.4}
            />
          ))}
        </svg>
      </div>
    ),
    size,
  )
}
