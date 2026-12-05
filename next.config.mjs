/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lo que ya no se ofrece lleva al catálogo, para que un enlace viejo o de Google no termine en un 404.
  async redirects() {
    const alCatalogo = [
      '/mostrador',
      '/mostrador/:ruta*',
      '/automatizaciones',
      '/demos/mostrador',
      '/demos/punto-fruta',
      '/demos/acero-eventos',
      '/demos/barrika',
      '/demos/bello-abril',
      '/demos/los-troncos',
      '/demos/roquedal',
    ]
    return alCatalogo.map((source) => ({ source, destination: '/', permanent: true }))
  },
  // Demos y bocetos estáticos en public/demos/<slug>/index.html
  async rewrites() {
    return [
      { source: '/demos/:slug', destination: '/demos/:slug/index.html' },
    ]
  },
}

export default nextConfig
