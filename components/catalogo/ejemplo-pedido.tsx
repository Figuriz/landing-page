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
    <div className="mx-auto w-full max-w-[340px] md:max-w-[400px] lg:mr-0">
      <p className="sr-only">
        Ejemplo: el cliente elige productos en el catálogo, toca Enviar pedido y al comercio le llega un mensaje de
        WhatsApp con el pedido completo y el total.
      </p>
      <div className="relative pb-[132px] text-left" aria-hidden="true">
        {/* Lo que ve el cliente */}
        <div className="w-[84%] rounded-[28px] bg-[#16130F] p-2">
          <div className="overflow-hidden rounded-[21px] bg-white text-[#16130F]">
            <div className="border-b border-[#E6E1D6] px-4 pb-3 pt-4">
              <p className="text-base font-bold leading-tight">Tu comercio</p>
              <p className="text-[13px] text-[#6B655C]">Elegí y mandá tu pedido</p>
            </div>
            <ul>
              {productos.map((p) => (
                <li key={p.nombre} className="flex items-center gap-2.5 border-b border-[#E6E1D6] px-4 py-2.5">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold leading-tight">{p.nombre}</p>
                    <p className="text-[13px] leading-snug text-[#6B655C]">{p.detalle}</p>
                  </div>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#CFC9BC]">
                    <Minus className="h-3 w-3" />
                  </span>
                  <span className={`w-3 text-center text-sm font-semibold ${p.cantidad ? "" : "text-[#6B655C]"}`}>
                    {p.cantidad}
                  </span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#16130F] text-white">
                    <Plus className="h-3 w-3" />
                  </span>
                </li>
              ))}
            </ul>
            <div className="p-3">
              <div className="flex items-center justify-center gap-2 rounded-[9px] bg-[#15803D] py-2.5 text-sm font-bold text-white">
                <FaWhatsapp className="h-[18px] w-[18px]" />
                Enviar pedido
              </div>
            </div>
          </div>
        </div>

        {/* Lo que le llega al comercio */}
        <div className="absolute bottom-0 right-0 w-[68%] rounded-xl rounded-tl-[4px] border border-[#B9E6B1] bg-[#D9FDD3] p-3.5 text-[13px] leading-snug text-[#111B21]">
          <p className="font-bold">Pedido de Carla</p>
          <ul>
            {productos
              .filter((p) => p.enPedido)
              .map((p) => (
                <li key={p.nombre}>{p.enPedido}</li>
              ))}
          </ul>
          <p className="mt-1">Envío a domicilio</p>
          <p className="mt-1 font-bold">Total: $ 31.300</p>
        </div>
      </div>
    </div>
  )
}
