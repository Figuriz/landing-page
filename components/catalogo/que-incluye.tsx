import { Check } from "lucide-react"
import { BotonWhatsapp } from "./boton-whatsapp"

const incluye = [
  "Tu catálogo en un enlace propio, armado por nosotros con tu lista de precios",
  "Una pantalla con clave para que cambies productos y precios cuando quieras",
  "Pedidos que llegan completos al WhatsApp del negocio",
  "Retiro en el local o envío a domicilio, según cómo trabajes",
  "Ajustes a tu forma de vender: no es un enlatado igual para todos",
]

export function QueIncluye() {
  return (
    <section id="precio" className="scroll-mt-16 bg-muted/50 py-20 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-8">
        <div>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            Qué <span className="text-primary">incluye</span>
          </h2>
          <ul className="mt-8 space-y-4">
            {incluye.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed text-foreground/85">
                <Check className="mt-1 h-5 w-5 flex-none text-primary" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-xl leading-relaxed text-muted-foreground">
            Si ya tenés un sistema de ventas, lo seguís usando. El catálogo se ocupa solo de los pedidos.
          </p>
        </div>

        <div className="rounded-xl bg-primary p-7 text-primary-foreground shadow-lg shadow-primary/20 md:p-9">
          <p className="font-[family-name:var(--font-heading)] text-3xl font-extrabold leading-tight md:text-4xl">
            El primer mes es gratis
          </p>
          <p className="mt-4 leading-relaxed text-white/85">
            Lo usás un mes con tus clientes y ves si te sirve. Después es una mensualidad fija, sin costo de armado. El valor te lo pasamos por WhatsApp.
          </p>
          <BotonWhatsapp origen="precio" variante="blanco" className="mt-7 w-full sm:w-auto">
            Pedí tu catálogo
          </BotonWhatsapp>
        </div>
      </div>
    </section>
  )
}
