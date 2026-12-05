import { ImageResponse } from 'next/og'

export const alt = 'Ryters Spot: Build what customers need. Launch it with confidence.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          padding: 72, background: 'linear-gradient(135deg, #0e2a1e 0%, #1b4332 60%, #2d6a4f 100%)', color: '#f6f3ea',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ fontSize: 34, fontWeight: 700 }}>Ryters Spot</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05, maxWidth: 900 }}>Build what customers need. Launch it with confidence.</div>
          <div style={{ marginTop: 28, fontSize: 30, color: '#c9d6cc' }}>Research and product development for founders and small teams</div>
        </div>
        <div style={{ display: 'flex', width: 140, height: 10, borderRadius: 10, background: '#c6f06a' }} />
      </div>
    ),
    size,
  )
}
