import { Minus, Plus } from "lucide-react"
import { FaWhatsapp } from "react-icons/fa"
import { BotonWhatsapp } from "./boton-whatsapp"

const productos = [
  { nombre: "Banana", unidad: "por kg", precio: "$ 1.900", cantidad: 2 },
  { nombre: "Tomate perita", unidad: "por kg", precio: "$ 2.400", cantidad: 1 },
  { nombre: "Lechuga mantecosa", unidad: "por unidad", precio: "$ 1.500", cantidad: 1 },
  { nombre: "Frutilla", unidad: "bandeja", precio: "$ 3.200", cantidad: 0 },
]

/** Ejemplo armado a mano: no son datos de ningún comercio real. */
function EjemploDePedido() {
  return (
    <div className="relative mx-auto w-full max-w-[420px] pb-36" aria-hidden="true">
      {/* Lo que ve el cliente */}
      <div className="w-[82%] rounded-[1.75rem] border border-white/10 bg-[#17171F] p-2 shadow-2xl shadow-black/60">
        <div className="overflow-hidden rounded-[1.3rem] bg-[#F6F3EC] text-[#1B1B1F]">
          <div className="border-b border-black/10 px-4 pb-3 pt-4">
            <p className="font-[family-name:var(--font-heading)] text-base font-bold leading-tight">Tu verdulería</p>
            <p className="text-xs text-black/55">Elegí y mandá tu pedido</p>
          </div>
          <ul>
            {productos.map((p) => (
              <li key={p.nombre} className="flex items-center gap-3 border-b border-black/[0.07] px-4 py-2.5">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold leading-tight">{p.nombre}</p>
                  <p className="text-[11px] text-black/55">
                    {p.precio} {p.unidad}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-black/15">
                    <Minus className="h-3 w-3" />
                  </span>
                  <span className={`w-3 text-center ${p.cantidad ? "" : "text-black/35"}`}>{p.cantidad}</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1B1B1F] text-white">
                    <Plus className="h-3 w-3" />
                  </span>
                </div>
              </li>
            ))}
          </ul>
          <div className="p-3">
            <div className="flex items-center justify-center gap-2 rounded-lg bg-[#1FA855] py-2.5 text-sm font-bold text-white">
              <FaWhatsapp className="h-4 w-4" />
              Enviar pedido
            </div>
          </div>
        </div>
      </div>

      {/* Lo que le llega al comercio */}
      <div className="absolute bottom-0 right-0 w-[68%] rounded-xl rounded-tr-sm bg-[#D9FDD3] p-3.5 text-[13px] leading-snug text-[#111B21] shadow-xl shadow-black/50">
        <p className="font-bold">Pedido de Carla</p>
        <p className="mt-1">
          2 kg Banana
          <br />
          1 kg Tomate perita
          <br />
          1 Lechuga mantecosa
        </p>
        <p className="mt-1">Retira en el local, 18 h</p>
        <p className="mt-1 font-bold">Total: $ 7.700</p>
        <p className="mt-0.5 text-right text-[10px] text-black/45">10:42</p>
      </div>
    </div>
  )
}

export function HeroCatalogo() {
  return (
    <section className="bg-background pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-8">
        <div>
          <h1 className="font-[family-name:var(--font-heading)] text-[2.1rem] font-extrabold leading-[1.08] text-foreground sm:text-5xl lg:text-[3.1rem]">
            <span className="block">Tus clientes eligen del catálogo.</span>
            <span className="block">A vos te llega el pedido armado.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-foreground/70">
            Un enlace con tus productos y tus precios, para poner en Instagram o pasar por WhatsApp. Tu cliente elige,
            toca enviar y el pedido te llega completo al WhatsApp del negocio. Se terminó mandar la lista de precios a
            cada uno.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <BotonWhatsapp origen="hero">Pedí tu catálogo por WhatsApp</BotonWhatsapp>
            <p className="text-sm leading-snug text-foreground/60">
              Primer mes gratis.
              <br className="hidden sm:block" /> Sin costo de armado.
            </p>
          </div>
        </div>
        <EjemploDePedido />
      </div>
    </section>
  )
}
