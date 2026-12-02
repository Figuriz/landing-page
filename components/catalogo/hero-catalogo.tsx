import { BotonWhatsapp } from "./boton-whatsapp"
import { EjemploPedido } from "./ejemplo-pedido"
import { Etiqueta } from "./etiqueta"

export function HeroCatalogo() {
  return (
    <section className="bg-background px-5 pb-11 pt-[6.5rem] text-center sm:px-6 md:pb-16 md:pt-[8.5rem] lg:px-20">
      <div className="mx-auto flex max-w-[980px] flex-col items-center gap-5">
        <h1 className="text-[2.125rem] font-bold leading-[1.12] tracking-[-0.02em] text-foreground md:text-5xl lg:text-[3.625rem]">
          Tus clientes eligen del catálogo. A vos te llega el{" "}
          <span className="inline-block whitespace-nowrap rounded-[7px] bg-primary px-3 pb-1 text-primary-foreground">
            pedido armado.
          </span>
        </h1>
        <p className="max-w-[660px] text-[1.0625rem] leading-relaxed text-muted-foreground md:text-xl">
          Dejá de mandar la lista de precios a cada cliente. Un enlace con tus productos: tu cliente elige y el pedido
          te llega completo al WhatsApp del negocio.
        </p>
        <BotonWhatsapp origen="hero" className="w-full sm:w-auto">
          Pedí tu catálogo por WhatsApp
        </BotonWhatsapp>
        <p className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[15px] text-muted-foreground">
          <Etiqueta chica>Primer mes gratis</Etiqueta>
          Sin costo de armado
        </p>
        <div className="mt-4 w-full">
          <EjemploPedido />
        </div>
      </div>
    </section>
  )
}
