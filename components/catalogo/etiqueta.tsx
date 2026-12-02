import type { ReactNode } from "react"

/** La etiqueta roja sólida de la marca, la misma que se usa en las publicaciones. */
export function Etiqueta({ children, chica = false }: { children: ReactNode; chica?: boolean }) {
  return (
    <span
      className={`inline-block rounded-md bg-rojo-fondo font-bold text-primary-foreground ${
        chica ? "px-2.5 pb-1 pt-[3px] text-sm" : "px-3 pb-[5px] pt-1 text-[15px]"
      }`}
    >
      {children}
    </span>
  )
}
