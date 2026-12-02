"use client"

import type { ReactNode } from "react"
import { FaWhatsapp } from "react-icons/fa"
import { trackEvent } from "@/lib/analytics"

const MENSAJES = {
  pedir: "Hola, vi el catálogo de pedidos en figuriz.com. Tengo un comercio y quiero saber cómo sería para el mío.",
  precio: "Hola, vi el catálogo de pedidos en figuriz.com. ¿Cuánto sale por mes?",
}

const ESTILOS = {
  rojo: "min-h-14 gap-2.5 whitespace-nowrap rounded-xl bg-rojo-fondo px-4 text-base font-bold text-primary-foreground hover:bg-rojo-fondo-hover min-[400px]:px-6 min-[400px]:text-lg md:px-7",
  negro: "min-h-12 gap-2 rounded-[10px] bg-foreground px-5 text-base font-bold text-background hover:opacity-85",
  compacto: "min-h-11 gap-2 rounded-[10px] bg-rojo-fondo px-4 text-base font-bold text-primary-foreground hover:bg-rojo-fondo-hover",
  enlace:
    "min-h-11 gap-2 text-base font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4 hover:text-rojo-fondo",
}

type Props = {
  /** Desde qué parte de la página se hizo clic; llega a Analytics como etiqueta. */
  origen: string
  children: ReactNode
  variante?: keyof typeof ESTILOS
  mensaje?: keyof typeof MENSAJES
  className?: string
}

export function BotonWhatsapp({ origen, children, variante = "rojo", mensaje = "pedir", className = "" }: Props) {
  const numero = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "")
  const href = numero
    ? `https://wa.me/${numero}?text=${encodeURIComponent(MENSAJES[mensaje])}`
    : "mailto:contacto@figuriz.com"

  return (
    <a
      href={href}
      {...(numero ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onClick={() => trackEvent({ action: "whatsapp_click", category: "conversion", label: origen })}
      className={`inline-flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground ${ESTILOS[variante]} ${className}`}
    >
      {variante !== "enlace" && <FaWhatsapp className="h-[22px] w-[22px] flex-none" aria-hidden="true" />}
      {children}
    </a>
  )
}
