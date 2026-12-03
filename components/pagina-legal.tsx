import type { ReactNode } from "react"
import { Header } from "@/components/header"
import { Pie } from "@/components/catalogo/pie"
import { Etiqueta } from "@/components/catalogo/etiqueta"

/** El armado común de las páginas de términos y de privacidad: texto corrido, fácil de leer en el celular.
 *  Usa el mismo tema claro, encabezado y pie que el inicio. */
export function PaginaLegal({ titulo, vigencia, children }: { titulo: string; vigencia: string; children: ReactNode }) {
  return (
    <main className="tema-claro min-h-screen bg-background">
      <Header />
      <article className="px-5 pb-16 pt-28 sm:px-6 md:pb-24 md:pt-36 lg:px-20">
        <div className="mx-auto max-w-[720px]">
          <Etiqueta chica>Mostrador · Figuriz</Etiqueta>
          <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-[-0.02em] text-foreground md:text-[3.25rem]">
            {titulo}
          </h1>
          <p className="mt-4 text-[15px] text-muted-foreground">Vigente desde el {vigencia}.</p>
          <div className="mt-10 flex flex-col gap-10 border-t border-border pt-10 md:mt-12 md:gap-12 md:pt-12">
            {children}
          </div>
        </div>
      </article>
      <Pie />
    </main>
  )
}

export function Apartado({ titulo, id, children }: { titulo: string; id?: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="text-2xl font-bold leading-[1.15] tracking-[-0.015em] text-foreground md:text-[1.75rem]">{titulo}</h2>
      <div className="mt-4 flex flex-col gap-3 text-[1.0625rem] leading-relaxed text-muted-foreground [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-5 [&_li]:marker:text-rojo-fondo [&_a]:font-medium [&_a]:text-foreground [&_a]:underline [&_a]:decoration-rojo-fondo [&_a]:decoration-2 [&_a]:underline-offset-4 [&_a:hover]:text-rojo-fondo [&_strong]:font-semibold [&_strong]:text-foreground">
        {children}
      </div>
    </section>
  )
}
