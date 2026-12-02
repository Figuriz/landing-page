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
    }
    setVisible(false)
  }

  if (!visible) return null

  return (
    <section
      aria-label="Aviso de cookies"
      className="fixed bottom-4 left-4 right-[5.25rem] z-50 rounded-xl border border-border bg-card p-4 shadow-2xl shadow-black/60 md:bottom-6 md:left-6 md:right-auto md:max-w-sm md:p-5"
    >
      <p className="text-sm leading-relaxed text-foreground/80">
        Usamos cookies de medición para saber cuánta gente entra al sitio y qué mira. Si no las aceptás, no se guarda
        ninguna.{" "}
        <Link href="/privacidad#cookies" className="font-semibold text-foreground underline underline-offset-4">
          Más información
        </Link>
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => elegir("aceptadas")}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-bold text-primary-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        >
          Aceptar
        </button>
        <button
          type="button"
          onClick={() => elegir("rechazadas")}
          className="rounded-lg border border-border px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-foreground/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        >
          Rechazar
        </button>
      </div>
    </section>
  )
}
