import { MetadataRoute } from 'next'

const BASE = 'https://figuriz.com'

// Figuriz se presenta solo con el catálogo de pedidos por WhatsApp. Las demos de sistemas
// y las páginas por rubro siguen publicadas para quien tenga el enlace, pero con noindex y fuera de acá.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    { url: BASE, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE}/terminos`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE}/privacidad`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
  ]
}
