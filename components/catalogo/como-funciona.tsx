"use client"

import { ClipboardList, Link2, MessageCircle } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const pasos = [
  {
    icon: ClipboardList,
    number: "01",
    title: "Nos pasás tu lista de precios",
    description:
      "Como la tengas: una foto, un Excel o el mensaje que ya les mandás a tus clientes. Nosotros armamos el catálogo.",
  },
  {
    icon: Link2,
    number: "02",
    title: "Compartís tu enlace",
    description:
      "Te queda una dirección propia, tipo tunegocio.figuriz.com, para el perfil de Instagram, las historias o WhatsApp.",
  },
  {
    icon: MessageCircle,
    number: "03",
    title: "Te llega el pedido armado",
    description:
      "Con productos, cantidades, total y si retira o va con envío. Lo recibís en el WhatsApp de siempre.",
  },
]

function Paso({ paso, index }: { paso: (typeof pasos)[0]; index: number }) {
  const animation = useScrollAnimation({ delay: index * 150, animation: "fade-in-up" })
  const Icon = paso.icon

  return (
    <div ref={animation.ref} className={`relative ${animation.className}`}>
      {index < pasos.length - 1 && (
        <div className="hidden md:block absolute top-10 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-0.5 bg-gradient-to-r from-primary/40 to-primary/10" />
      )}
      <div className="flex flex-col items-center text-center">
        <div className="relative mb-6">
          <div className="h-20 w-20 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20">
            <Icon className="h-8 w-8 text-primary" />
          </div>
          <span className="absolute -top-2 -right-2 h-7 w-7 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
            {paso.number}
          </span>
        </div>
        <h3 className="text-xl font-bold text-foreground mb-2 font-[family-name:var(--font-heading)]">{paso.title}</h3>
        <p className="text-muted-foreground leading-relaxed max-w-xs">{paso.description}</p>
      </div>
    </div>
  )
}

export function ComoFunciona() {
  const headerAnimation = useScrollAnimation({ animation: "fade-in-up" })

  return (
    <section id="como-funciona" className="scroll-mt-16 py-20 md:py-32 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headerAnimation.ref} className={`text-center max-w-3xl mx-auto mb-16 ${headerAnimation.className}`}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-heading)] text-foreground text-balance">
            Cómo <span className="text-primary">funciona</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Cuando cambia un precio o se termina un producto, lo modificás vos desde el celular con tu clave.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6">
          {pasos.map((paso, index) => (
            <Paso key={paso.number} paso={paso} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
