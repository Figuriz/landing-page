import { BotonWhatsapp } from "./boton-whatsapp"
import { EjemploPedido } from "./ejemplo-pedido"

export function HeroCatalogo() {
  return (
    <section className="relative pt-32 pb-16 md:pt-44 md:pb-24 bg-background overflow-hidden">
      {/* Technical grid overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "linear-gradient(#EEEAE3 1px, transparent 1px), linear-gradient(90deg, #EEEAE3 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-5xl mx-auto">
          <h1 className="text-[1.75rem] sm:text-4xl md:text-[2.6rem] lg:text-[3.4rem] font-extrabold font-[family-name:var(--font-heading)] text-foreground leading-tight text-balance animate-fade-in-up">
            <span className="block">Tus clientes eligen del catálogo.</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent animate-gradient">
              A vos te llega el pedido armado.
            </span>
          </h1>

          <p className="mt-4 md:mt-6 text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty animate-fade-in-up animation-delay-200">
            Un enlace con tus productos y tus precios, para poner en Instagram o pasar por WhatsApp. Tu cliente elige,
            toca enviar y el pedido te llega completo al WhatsApp del negocio.
          </p>

          <div className="mt-8 md:mt-10 flex flex-col items-center gap-3 animate-fade-in-up animation-delay-400">
            <BotonWhatsapp origen="hero" className="rounded-xl shadow-lg shadow-primary/20">
              Pedí tu catálogo por WhatsApp
            </BotonWhatsapp>
            <p className="text-sm text-muted-foreground">Primer mes gratis. Sin costo de armado.</p>
          </div>
        </div>

        <EjemploPedido />
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
    </section>
  )
}
