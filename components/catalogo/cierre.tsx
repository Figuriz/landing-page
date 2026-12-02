import { BotonWhatsapp } from "./boton-whatsapp"

export function Cierre() {
  return (
    <section id="contacto" className="scroll-mt-16 bg-muted px-5 py-12 sm:px-6 md:py-[4.5rem] lg:px-20">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-6 border-t-[3px] border-foreground pt-6 md:flex-row md:items-end md:justify-between md:gap-10 md:pt-8">
        <div className="flex flex-col gap-3">
          <h2 className="text-3xl font-bold leading-[1.12] tracking-[-0.015em] text-foreground md:text-[2.5rem]">
            Pedí el catálogo para tu comercio
          </h2>
          <p className="max-w-[560px] text-[1.0625rem] leading-relaxed text-muted-foreground md:text-lg">
            Escribinos, contanos qué vendés y te lo armamos con tu lista de precios.
          </p>
        </div>
        <BotonWhatsapp origen="cierre" className="w-full sm:w-auto sm:self-start md:self-auto">
          Pedí tu catálogo por WhatsApp
        </BotonWhatsapp>
      </div>
    </section>
  )
}
