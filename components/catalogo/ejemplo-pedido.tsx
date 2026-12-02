import { Minus, Plus } from "lucide-react"
import { FaWhatsapp } from "react-icons/fa"

/** Ejemplo armado a mano, con productos de varios rubros a propósito: no es de ningún comercio real. */
const productos = [
  { nombre: "Milanesas de pollo", detalle: "$ 8.900 por kg", cantidad: 1, enPedido: "1 kg Milanesas de pollo" },
  { nombre: "Ravioles de verdura", detalle: "$ 4.200 la caja", cantidad: 2, enPedido: "2 Ravioles de verdura" },
  { nombre: "Queso cremoso", detalle: "$ 9.800 por kg", cantidad: 0 },
  { nombre: "Empanadas de carne", detalle: "$ 14.000 la docena", cantidad: 1, enPedido: "1 docena Empanadas de carne" },
]

export function EjemploPedido() {
  return (
    <div className="mx-auto mt-12 w-full max-w-[440px] md:mt-16">
      <div className="relative pb-40 text-left" aria-hidden="true">
        {/* Lo que ve el cliente */}
        <div className="w-[84%] rounded-[1.75rem] border border-border bg-card p-2 shadow-2xl shadow-black/60">
          <div className="overflow-hidden rounded-[1.3rem] bg-[#F6F3EC] text-[#1B1B1F]">
            <div className="border-b border-black/10 px-4 pb-3 pt-4">
              <p className="text-base font-bold leading-tight">Tu comercio</p>
              <p className="text-xs text-black/55">Elegí y mandá tu pedido</p>
            </div>
            <ul>
              {productos.map((p) => (
                <li key={p.nombre} className="flex items-center gap-3 border-b border-black/[0.07] px-4 py-2.5">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold leading-tight">{p.nombre}</p>
                    <p className="truncate text-[11px] text-black/55">{p.detalle}</p>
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
        <div className="absolute bottom-0 right-0 w-[70%] rounded-xl rounded-tr-sm bg-[#D9FDD3] p-3.5 text-[13px] leading-snug text-[#111B21] shadow-xl shadow-black/50">
          <p className="font-bold">Pedido de Carla</p>
          <ul className="mt-1">
            {productos
              .filter((p) => p.enPedido)
              .map((p) => (
                <li key={p.nombre}>{p.enPedido}</li>
              ))}
          </ul>
          <p className="mt-1">Envío a domicilio</p>
          <p className="mt-1 font-bold">Total: $ 31.300</p>
          <p className="mt-0.5 text-right text-[10px] text-black/45">10:42</p>
        </div>
      </div>
      <p className="mt-4 text-center text-sm text-muted-foreground">
        Es un ejemplo. El tuyo lo armamos con tus productos: sirve para cualquier comercio que tome pedidos.
      </p>
    </div>
  )
}
