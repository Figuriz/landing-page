import type { ReactNode } from "react"

type Props = {
  id?: string
  titulo: string
  bajada?: string
  fondo?: "papel" | "gris"
  /** En pantallas anchas, el título queda fijo a la izquierda y el contenido a la derecha. */
  tituloAlCostado?: boolean
  children: ReactNode
}

/** Armado común de las secciones del inicio: mismo ancho, mismos márgenes y mismo título. */
export function Seccion({ id, titulo, bajada, fondo = "papel", tituloAlCostado = false, children }: Props) {
  return (
    <section
      id={id}
      className={`scroll-mt-16 px-5 py-12 sm:px-6 md:py-[4.5rem] lg:px-20 ${fondo === "gris" ? "bg-muted" : "bg-background"}`}
    >
      <div
        className={`mx-auto flex max-w-[1120px] flex-col gap-6 ${
          tituloAlCostado ? "lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:items-start lg:gap-14" : ""
        }`}
      >
        <h2
          className={`text-3xl font-bold leading-[1.12] tracking-[-0.015em] text-foreground md:text-[2.5rem] ${
            tituloAlCostado ? "lg:sticky lg:top-24" : ""
          }`}
        >
          {titulo}
        </h2>
        {bajada && <p className="max-w-[620px] text-[1.0625rem] leading-relaxed text-muted-foreground">{bajada}</p>}
        {children}
      </div>
    </section>
  )
}
