import { ImageResponse } from 'next/og'

export const alt = 'DATA247: notes, MCQs and video lectures for data analysts'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/** The picture shown when a link to the site is shared, such as on WhatsApp. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 90,
          background: '#0c2a5c',
          color: '#ffffff',
        }}
      >
        <div style={{ display: 'flex', fontSize: 110 }}>DATA247</div>
        <div style={{ display: 'flex', fontSize: 52, marginTop: 30 }}>
          Learn data analytics in Hindi and English
        </div>
        <div style={{ display: 'flex', fontSize: 36, marginTop: 24, color: '#c3d4f0' }}>
          SQL, Python, Excel and Power BI
        </div>
      </div>
    ),
    size
  )
}
