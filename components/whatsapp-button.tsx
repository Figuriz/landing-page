"use client"

import { FaWhatsapp } from "react-icons/fa"
import { trackEvent } from "@/lib/analytics"

export function WhatsAppButton() {
  const phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || ""

  const message = encodeURIComponent("Hola, vi figuriz.com y quiero el catálogo de pedidos para mi comercio.")
  const href = phoneNumber ? `https://wa.me/${phoneNumber}?text=${message}` : "#contacto"

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      onClick={() => trackEvent({ action: "whatsapp_click", category: "conversion", label: "flotante" })}
      className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 flex items-center justify-center h-14 w-14 rounded-full bg-[#25D366] text-white shadow-lg hover:scale-110 transition-all duration-300"
    >
      <FaWhatsapp className="h-7 w-7" />
    </a>
  )
}
