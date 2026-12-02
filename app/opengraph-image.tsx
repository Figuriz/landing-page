import { ImageResponse } from 'next/og'
import { readFileSync } from 'fs'
import { join } from 'path'

export const alt = 'Figuriz: catálogo de pedidos por WhatsApp para tu comercio'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  const logoData = readFileSync(join(process.cwd(), 'public', 'logo-figuriz.png'))
  const logoBase64 = `data:image/png;base64,${logoData.toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          background: '#FBFAF7',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'sans-serif',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Contenido */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '24px',
            zIndex: 1,
            padding: '0 80px',
            textAlign: 'center',
          }}
        >
          {/* Logo imagen */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoBase64}
            alt="Figuriz"
            width={480}
            height={144}
            style={{ objectFit: 'contain' }}
          />

          {/* Línea roja */}
          <div
            style={{
              width: '80px',
              height: '4px',
              background: '#F4202A',
              borderRadius: '2px',
            }}
          />

          {/* Tagline */}
          <div
            style={{
              fontSize: '32px',
              fontWeight: '600',
              color: '#16130F',
              maxWidth: '800px',
              lineHeight: 1.3,
            }}
          >
            Catálogo de pedidos por WhatsApp para tu comercio
          </div>

          {/* Subtitulo */}
          <div
            style={{
              fontSize: '20px',
              color: '#6B655C',
              maxWidth: '700px',
            }}
          >
            Tus clientes eligen. A vos te llega el pedido armado.
          </div>
        </div>

        {/* URL */}
        <div
          style={{
            position: 'absolute',
            bottom: '40px',
            fontSize: '18px',
            color: '#C1121F',
            fontWeight: '600',
            zIndex: 1,
          }}
        >
          figuriz.com
        </div>
      </div>
    ),
    { ...size }
  )
}
