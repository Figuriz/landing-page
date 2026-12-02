import { BotonWhatsapp } from "./boton-whatsapp"
import { Etiqueta } from "./etiqueta"

export function Cierre() {
  return (
    <section id="contacto" className="scroll-mt-16 bg-muted px-5 pb-8 pt-12 sm:px-6 md:pb-10 md:pt-[4.5rem] lg:px-20">
      <div className="mx-auto flex max-w-[1120px] flex-col items-stretch gap-[18px] rounded-3xl border border-border bg-card px-[22px] py-8 md:items-center md:px-12 md:py-14 md:text-center">
        <span className="self-start md:self-center">
          <Etiqueta>Primer mes gratis</Etiqueta>
        </span>
        <h2 className="text-[1.75rem] font-bold leading-[1.12] tracking-[-0.02em] text-foreground md:text-[2.75rem]">
          Pedí el catálogo para tu comercio
        </h2>
        <p className="max-w-[560px] text-lg leading-relaxed text-muted-foreground">
          Escribinos, contanos qué vendés y te lo armamos con tu lista de precios.
        </p>
        <BotonWhatsapp origen="cierre">Pedí tu catálogo por WhatsApp</BotonWhatsapp>
      </div>
    </section>
  )
}
