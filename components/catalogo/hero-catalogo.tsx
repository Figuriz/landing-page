import { BotonWhatsapp } from "./boton-whatsapp"
import { EjemploPedido } from "./ejemplo-pedido"
import { Etiqueta } from "./etiqueta"

export function HeroCatalogo() {
  return (
    <section id="inicio" className="bg-background px-5 pb-11 pt-[5.75rem] sm:px-6 md:pb-16 md:pt-28 lg:px-20 lg:pb-14 lg:pt-[6.5rem]">
      <div className="mx-auto grid max-w-[1120px] items-center gap-9 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14">
        <div className="flex flex-col items-start gap-5">
          <h1 className="text-[2.125rem] font-bold leading-[1.12] tracking-[-0.02em] text-foreground md:text-5xl xl:text-[3.375rem]">
            <span className="block">Tus clientes eligen del catálogo.</span>
            <span className="block [text-wrap:wrap]">
              A vos te llega el{" "}
              <span className="inline-block whitespace-nowrap rounded-[7px] bg-primary px-3 pb-1 text-primary-foreground">
                pedido armado.
              </span>
            </span>
          </h1>
          <p className="max-w-[540px] text-[1.0625rem] leading-relaxed text-muted-foreground md:text-xl">
            Dejá de mandar la lista de precios a cada cliente. Un enlace con tus productos: tu cliente elige y el
            pedido te llega completo al WhatsApp del negocio.
          </p>
          <BotonWhatsapp origen="hero" className="w-full sm:w-auto">
            Pedí tu catálogo por WhatsApp
          </BotonWhatsapp>
          <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[15px] text-muted-foreground">
            <Etiqueta chica>Primer mes gratis</Etiqueta>
            Sin costo de armado
          </p>
        </div>
        <EjemploPedido />
      </div>
    </section>
  )
}
