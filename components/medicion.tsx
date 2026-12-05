"use client"

import { useEffect } from "react"

/**
 * Lo que se mide en figuriz.com, además de lo que Google Analytics ya mide solo (visitas, de dónde llegan,
 * dispositivo, ciudad, tiempo en la página). Todo se manda con nombres en castellano para leerlo fácil en Analytics.
 *
 * - contacto_whatsapp: tocó un botón que abre el WhatsApp de Figuriz. Es el evento clave (la conversión).
 *     ubicacion: en qué parte de la página estaba el botón (hero, encabezado, clientes, precio, cierre, flotante…).
 *     mensaje: qué mensaje ya escrito lleva (pedir o precio).
 * - clic_red_social: Instagram, Facebook o TikTok de Figuriz (red, ubicacion).
 * - clic_cliente: tocó el enlace a un cliente (cliente).
 * - clic_mail: tocó el mail de contacto.
 * - clic_menu: tocó una sección del menú de arriba (destino).
 * - abrir_pregunta: abrió una pregunta frecuente (pregunta).
 * - ver_seccion: llegó a ver una sección de la página (seccion). Sirve para ver hasta dónde leen.
 * - profundidad: bajó hasta el 25, 50, 75 o 100 % de la página (porcentaje).
 * - tiempo_en_pagina: siguió en la página 30 s, 60 s y 3 min (segundos).
 *
 * Además, si el enlace trae ?rubro=verduleria (o utm_content), queda guardado como propiedad del usuario
 * "rubro_origen", para comparar qué rubros entran y cuáles escriben.
 */

type Parametros = Record<string, string | number | undefined>

function medir(evento: string, parametros: Parametros = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return
  window.gtag("event", evento, { ...parametros, pagina: window.location.pathname })
}

function ubicacionDe(elemento: Element): string {
  const marcado = elemento.closest("[data-medir-ubicacion]")?.getAttribute("data-medir-ubicacion")
  if (marcado) return marcado
  const seccion = elemento.closest("section[id]")?.id
  if (seccion) return seccion
  if (elemento.closest("footer")) return "pie"
  if (elemento.closest("header")) return "encabezado"
  return "otra"
}

function redDe(url: URL): string | null {
  if (url.hostname.includes("instagram.com")) return "instagram"
  if (url.hostname.includes("facebook.com")) return "facebook"
  if (url.hostname.includes("tiktok.com")) return "tiktok"
  return null
}

export function Medicion() {
  useEffect(() => {
    // El rubro del comercio, si el enlace que le mandamos lo trae.
    try {
      const params = new URLSearchParams(window.location.search)
      const rubro = params.get("rubro") || params.get("utm_content")
      if (rubro) {
        sessionStorage.setItem("figuriz-rubro", rubro)
        // Analytics se carga después de la página: se espera a que esté para guardar el rubro.
        let intentos = 0
        const guardar = () => {
          if (typeof window.gtag === "function") window.gtag("set", "user_properties", { rubro_origen: rubro.slice(0, 36) })
          else if (++intentos < 20) window.setTimeout(guardar, 500)
        }
        guardar()
      }
    } catch {}

    // Clics: un solo escuchador para toda la página.
    function alHacerClic(evento: MouseEvent) {
      const objetivo = evento.target as Element | null
      if (!objetivo) return

      const pregunta = objetivo.closest("[data-medir-pregunta]")
      if (pregunta && pregunta.getAttribute("data-state") !== "open") {
        medir("abrir_pregunta", { pregunta: pregunta.getAttribute("data-medir-pregunta") || "" })
        return
      }

      const enlace = objetivo.closest("a[href]") as HTMLAnchorElement | null
      if (!enlace) return
      const href = enlace.getAttribute("href") || ""
      let url: URL
      try {
        url = new URL(href, window.location.href)
      } catch {
        return
      }
      const ubicacion = ubicacionDe(enlace)

      if (url.hostname === "wa.me" || url.hostname.endsWith("whatsapp.com")) {
        medir("contacto_whatsapp", {
          ubicacion,
          mensaje: enlace.getAttribute("data-medir-mensaje") || "pedir",
          rubro: (() => {
            try {
              return sessionStorage.getItem("figuriz-rubro") || undefined
            } catch {
              return undefined
            }
          })(),
        })
        return
      }
      if (url.protocol === "mailto:") {
        medir("clic_mail", { ubicacion })
        return
      }
      const cliente = enlace.getAttribute("data-medir-cliente")
      if (cliente) {
        medir("clic_cliente", { cliente, ubicacion })
        return
      }
      const red = redDe(url)
      if (red) {
        medir("clic_red_social", { red, ubicacion })
        return
      }
      if (url.origin === window.location.origin && url.hash && enlace.closest("header, nav")) {
        medir("clic_menu", { destino: url.hash.slice(1) })
      }
    }
    document.addEventListener("click", alHacerClic, { capture: true })

    // Secciones vistas: una vez por sección y por visita.
    const vistas = new Set<string>()
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          const id = (entrada.target as HTMLElement).id
          if (entrada.isIntersecting && id && !vistas.has(id)) {
            vistas.add(id)
            medir("ver_seccion", { seccion: id })
          }
        }
      },
      { threshold: 0.35 },
    )
    document.querySelectorAll("section[id]").forEach((s) => observador.observe(s))

    // Hasta dónde baja.
    const marcas = [25, 50, 75, 100]
    const alcanzadas = new Set<number>()
    function alBajar() {
      const alto = document.documentElement.scrollHeight - window.innerHeight
      if (alto <= 0) return
      const porcentaje = (window.scrollY / alto) * 100
      for (const marca of marcas) {
        if (porcentaje >= marca - 2 && !alcanzadas.has(marca)) {
          alcanzadas.add(marca)
          medir("profundidad", { porcentaje: marca })
        }
      }
    }
    window.addEventListener("scroll", alBajar, { passive: true })

    // Cuánto se queda (solo cuenta con la pestaña a la vista).
    const tiempos = [30, 60, 180]
    let segundos = 0
    const reloj = window.setInterval(() => {
      if (document.visibilityState !== "visible") return
      segundos += 5
      if (tiempos.includes(segundos)) medir("tiempo_en_pagina", { segundos })
      if (segundos >= tiempos[tiempos.length - 1]) window.clearInterval(reloj)
    }, 5000)

    return () => {
      document.removeEventListener("click", alHacerClic, { capture: true })
      observador.disconnect()
      window.removeEventListener("scroll", alBajar)
      window.clearInterval(reloj)
    }
  }, [])

  return null
}
