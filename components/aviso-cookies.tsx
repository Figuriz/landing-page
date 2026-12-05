"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

/** La misma clave la lee el script de Analytics en app/layout.tsx antes de arrancar. */
const CLAVE = "figuriz-cookies"

function leerEleccion(): string | null {
  try {
    return window.localStorage.getItem(CLAVE)
  } catch {
    return null
  }
}

export function AvisoCookies() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!leerEleccion()) setVisible(true)
  }, [])

  function elegir(eleccion: "aceptadas" | "rechazadas") {
    try {
      window.localStorage.setItem(CLAVE, eleccion)
    } catch {
      // Sin almacenamiento (modo privado estricto): vale para esta visita y se vuelve a preguntar la próxima.
    }
    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", {
        analytics_storage: eleccion === "aceptadas" ? "granted" : "denied",
      })
      window.gtag("event", "respuesta_cookies", { respuesta: eleccion })
    }
    setVisible(false)
  }

  if (!visible) return null

  return (
    <section
      aria-label="Aviso de cookies"
      className="fixed inset-x-3 bottom-3 z-50 flex flex-col gap-2.5 rounded-xl border border-border bg-card px-4 py-3 shadow-lg md:gap-3 md:px-[18px] md:py-4 shadow-black/10 md:inset-x-auto md:bottom-6 md:left-6 md:w-[380px]"
    >
      <p className="text-sm leading-snug text-foreground md:text-[15px]">
        Usamos cookies para medir las visitas.{" "}
        <span className="hidden md:inline">Si no las aceptás, no se guarda ninguna. </span>
        <Link
          href="/privacidad#cookies"
          className="whitespace-nowrap font-semibold underline decoration-primary decoration-2 underline-offset-4"
        >
          Más información
        </Link>
      </p>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => elegir("aceptadas")}
          className="min-h-11 rounded-[10px] border border-foreground bg-foreground px-[18px] text-[15px] font-bold text-background transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Aceptar
        </button>
        <button
          type="button"
          onClick={() => elegir("rechazadas")}
          className="min-h-11 rounded-[10px] border border-border bg-card px-[18px] text-[15px] font-bold text-foreground transition-colors hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Rechazar
        </button>
      </div>
    </section>
  )
}
