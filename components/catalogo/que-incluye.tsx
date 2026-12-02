import { Check } from "lucide-react"
import { BotonWhatsapp } from "./boton-whatsapp"
import { Etiqueta } from "./etiqueta"
import { Seccion } from "./seccion"

const incluye = [
  "Tu catálogo en un enlace propio, armado por nosotros",
  "Una pantalla con clave para cambiar productos y precios",
  "Pedidos que llegan completos al WhatsApp del negocio",
  "Retiro en el local o envío a domicilio",
  "Adaptado a cómo vendés: por kilo, por unidad o por docena",
]

export function QueIncluye() {
  return (
    <Seccion id="precio" titulo="Qué incluye" fondo="gris">
      <div className="grid items-center gap-[26px] md:grid-cols-2 md:gap-12">
        <ul className="flex flex-col gap-3.5">
          {incluye.map((item) => (
            <li key={item} className="flex gap-3 text-[1.0625rem] leading-snug text-foreground">
              <Check className="mt-0.5 h-[22px] w-[22px] flex-none text-primary" strokeWidth={3} aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
        <div className="flex flex-col items-start gap-3.5 rounded-xl border border-border bg-card p-5 md:p-7">
          <Etiqueta>Primer mes gratis</Etiqueta>
          <p className="text-[1.625rem] font-bold leading-[1.18] text-foreground">
            Lo usás un mes con tus clientes y ves si te sirve
          </p>
          <p className="leading-relaxed text-muted-foreground">
            Después es una mensualidad fija, sin costo de armado. El valor te lo pasamos por WhatsApp.
          </p>
          <BotonWhatsapp origen="precio" variante="enlace" mensaje="precio">
            Preguntar el precio por WhatsApp
          </BotonWhatsapp>
        </div>
      </div>
    </Seccion>
  )
}
