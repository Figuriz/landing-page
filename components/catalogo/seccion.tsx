import type { ReactNode } from "react"

type Props = {
  id?: string
  titulo: string
  bajada?: string
  fondo?: "papel" | "gris"
  children: ReactNode
}

/** Armado común de las secciones del inicio: mismo ancho, mismos márgenes y mismo título. */
export function Seccion({ id, titulo, bajada, fondo = "papel", children }: Props) {
  return (
    <section
      id={id}
      className={`scroll-mt-16 px-5 py-12 sm:px-6 md:py-[4.5rem] lg:px-20 ${fondo === "gris" ? "bg-muted" : "bg-background"}`}
    >
      <div className="mx-auto flex max-w-[1120px] flex-col gap-6">
        <h2 className="text-3xl font-bold leading-[1.12] tracking-[-0.015em] text-foreground md:text-[2.5rem]">
          {titulo}
        </h2>
        {bajada && <p className="max-w-[620px] text-[1.0625rem] leading-relaxed text-muted-foreground">{bajada}</p>}
        {children}
      </div>
    </section>
  )
}
