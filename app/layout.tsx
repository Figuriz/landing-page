import React from "react"
import type { Metadata } from 'next'
import { DM_Sans, Syne } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import { AvisoCookies } from '@/components/aviso-cookies'

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["300", "400", "500", "600", "700"],
})

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-syne",
})

const siteUrl = 'https://figuriz.com'
const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '').replace(/\D/g, '')

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Figuriz | Catálogo de pedidos por WhatsApp para tu comercio',
    template: '%s | Figuriz',
  },
  description: 'Un enlace con tus productos y precios: tus clientes eligen y el pedido te llega armado al WhatsApp del negocio. Lo usa Punto Fruta, verdulería de Necochea. Primer mes gratis.',
  keywords: [
    'catálogo de pedidos por WhatsApp',
    'catálogo online para comercios',
    'pedidos por WhatsApp para verdulería',
    'tomar pedidos por WhatsApp',
    'sistema para comercios',
    'sistema para kiosco',
    'programa para almacén',
    'sistema de ventas y caja para negocio',
    'app para llevar control de ventas',
    'app para fiado',
    'sistema a medida',
    'asistente de WhatsApp para negocios',
    'desarrollo de software a medida',
    'sistema para pymes',
    'páginas web para negocios',
    'sistema de turnos',
    'integración de sistemas',
    'automatización de procesos',
    'Figuriz',
  ],
  authors: [{ name: 'Figuriz', url: siteUrl }],
  creator: 'Figuriz',
  publisher: 'Figuriz',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    url: siteUrl,
    siteName: 'Figuriz',
    title: 'Figuriz | Catálogo de pedidos por WhatsApp para tu comercio',
    description: 'Un enlace con tus productos y precios: tus clientes eligen y el pedido te llega armado al WhatsApp del negocio. Lo usa Punto Fruta, verdulería de Necochea. Primer mes gratis.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Figuriz | Catálogo de pedidos por WhatsApp para tu comercio',
    description: 'Un enlace con tus productos y precios: tus clientes eligen y el pedido te llega armado al WhatsApp del negocio. Lo usa Punto Fruta, verdulería de Necochea. Primer mes gratis.',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', sizes: '32x32', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', sizes: '32x32', media: '(prefers-color-scheme: dark)' },
      { url: '/icon-figuriz.svg', type: 'image/svg+xml' },
    ],
    apple: { url: '/apple-icon.png', sizes: '180x180' },
  },
  alternates: {
    canonical: siteUrl,
    languages: {
      'es-AR': siteUrl,
      'es': siteUrl,
      'x-default': siteUrl,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`${dmSans.variable} ${syne.variable} font-sans antialiased`}>
        {children}
        <AvisoCookies />
        {/* Etiqueta <script> común (no next/script) para que el JSON-LD salga en el HTML del servidor
            y lo lean también los rastreadores que no ejecutan JavaScript. */}
        <script
          id="schema-org"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': ['Organization', 'ProfessionalService'],
                  '@id': 'https://figuriz.com/#organization',
                  name: 'Figuriz',
                  url: 'https://figuriz.com',
                  logo: 'https://figuriz.com/logo-figuriz.png',
                  description: 'Catálogo de pedidos por WhatsApp para comercios de toda Argentina. También Mostrador, sistemas a medida y automatizaciones.',
                  email: 'contacto@figuriz.com',
                  ...(whatsappNumber ? { telephone: `+${whatsappNumber}` } : {}),
                  sameAs: ['https://www.instagram.com/figuriz.web/', 'https://linkedin.com/company/figuriz'],
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Tandil',
                    addressRegion: 'Buenos Aires',
                    addressCountry: 'AR',
                  },
                  areaServed: { '@type': 'Country', name: 'Argentina' },
                },
                {
                  '@type': 'WebSite',
                  '@id': 'https://figuriz.com/#website',
                  url: 'https://figuriz.com',
                  name: 'Figuriz',
                  publisher: { '@id': 'https://figuriz.com/#organization' },
                },
                {
                  '@type': 'Service',
                  name: 'Catálogo de pedidos por WhatsApp',
                  description: 'Catálogo con los productos y precios del comercio en un enlace propio: el cliente elige y el pedido llega armado al WhatsApp del negocio.',
                  url: 'https://figuriz.com',
                  provider: { '@id': 'https://figuriz.com/#organization' },
                },
                {
                  '@type': 'Service',
                  name: 'Mostrador',
                  description: 'App para comercios que se usa desde el celular: fiado con detalle y fecha, cobros que aparecen solos y caja del día.',
                  url: 'https://figuriz.com/mostrador',
                  provider: { '@id': 'https://figuriz.com/#organization' },
                },
                {
                  '@type': 'Service',
                  name: 'Sistemas a medida',
                  description: 'Sistemas de pedidos, stock, cuentas corrientes y turnos pensados para usar desde el celular.',
                  provider: { '@id': 'https://figuriz.com/#organization' },
                },
                {
                  '@type': 'Service',
                  name: 'Asistentes de WhatsApp',
                  description: 'Asistentes en WhatsApp que responden consultas con los datos del negocio y toman pedidos de turnos o reservas.',
                  provider: { '@id': 'https://figuriz.com/#organization' },
                },
                {
                  '@type': 'Service',
                  name: 'Páginas web',
                  description: 'Páginas web con fotos y reseñas reales del negocio y consultas que llegan armadas por WhatsApp.',
                  provider: { '@id': 'https://figuriz.com/#organization' },
                },
              ],
            }),
          }}
        />
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                var cookiesAceptadas = false;
                try { cookiesAceptadas = localStorage.getItem('figuriz-cookies') === 'aceptadas'; } catch (e) {}
                gtag('consent', 'default', {
                  analytics_storage: cookiesAceptadas ? 'granted' : 'denied',
                  ad_storage: 'denied',
                  ad_user_data: 'denied',
                  ad_personalization: 'denied',
                });
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  )
}
