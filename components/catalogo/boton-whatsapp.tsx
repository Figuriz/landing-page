"use client"

import type { ReactNode } from "react"
import { FaWhatsapp } from "react-icons/fa"
import { trackEvent } from "@/lib/analytics"

const MENSAJE = "Hola, vi figuriz.com y quiero el catálogo de pedidos para mi comercio."

type Props = {
  /** Desde qué parte de la página se hizo clic; llega a Analytics como etiqueta. */
  origen: string
  children: ReactNode
  variante?: "rojo" | "blanco"
  className?: string
}

export function BotonWhatsapp({ origen, children, variante = "rojo", className = "" }: Props) {
  const numero = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "")
  const href = numero ? `https://wa.me/${numero}?text=${encodeURIComponent(MENSAJE)}` : "/#contacto"
  const colores =
    variante === "rojo"
      ? "bg-primary text-primary-foreground hover:bg-accent focus-visible:outline-foreground"
      : "bg-white text-primary hover:bg-white/90 focus-visible:outline-white"

  return (
    <a
      href={href}
      {...(numero ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onClick={() => trackEvent({ action: "whatsapp_click", category: "conversion", label: origen })}
      className={`inline-flex items-center justify-center gap-2.5 rounded-lg px-6 py-4 text-base font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${colores} ${className}`}
    >
      <FaWhatsapp className="h-5 w-5 flex-none" aria-hidden="true" />
      {children}
    </a>
  )
}
