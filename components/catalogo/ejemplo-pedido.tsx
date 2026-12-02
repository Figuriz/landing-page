"use client"

import { useState } from "react"
import { Minus, Plus } from "lucide-react"
import { FaWhatsapp } from "react-icons/fa"

type Producto = { nombre: string; detalle: string; cantidad: number; enPedido?: string }

/** Ejemplos armados a mano: no son datos de ningún comercio real. */
const rubros: { nombre: string; productos: Producto[]; entrega: string; total: string }[] = [
  {
    nombre: "Verdulería",
    productos: [
      { nombre: "Banana", detalle: "$ 1.900 por kg", cantidad: 2, enPedido: "2 kg Banana" },
      { nombre: "Tomate perita", detalle: "$ 2.400 por kg", cantidad: 1, enPedido: "1 kg Tomate perita" },
      { nombre: "Lechuga mantecosa", detalle: "$ 1.500 por unidad", cantidad: 1, enPedido: "1 Lechuga mantecosa" },
      { nombre: "Frutilla", detalle: "$ 3.200 la bandeja", cantidad: 0 },
    ],
    entrega: "Retira en el local, 18 h",
    total: "$ 7.700",
  },
  {
    nombre: "Dietética",
    productos: [
      { nombre: "Almendras", detalle: "$ 4.800 los 250 g", cantidad: 1, enPedido: "1 Almendras 250 g" },
      { nombre: "Granola sin azúcar", detalle: "$ 3.900 los 500 g", cantidad: 2, enPedido: "2 Granola sin azúcar 500 g" },
      { nombre: "Harina de avena", detalle: "$ 2.600 el kg", cantidad: 1, enPedido: "1 Harina de avena 1 kg" },
      { nombre: "Pasta de maní", detalle: "$ 5.200 el frasco", cantidad: 0 },
    ],
    entrega: "Envío a domicilio",
    total: "$ 15.200",
  },
  {
    nombre: "Rotisería",
    productos: [
      { nombre: "Milanesa napolitana", detalle: "$ 9.500 con guarnición", cantidad: 2, enPedido: "2 Milanesa napolitana" },
      { nombre: "Tarta de verdura", detalle: "$ 7.800 entera", cantidad: 1, enPedido: "1 Tarta de verdura" },
      { nombre: "Empanadas de carne", detalle: "$ 14.000 la docena", cantidad: 0 },
      { nombre: "Papas fritas", detalle: "$ 4.500 la porción", cantidad: 1, enPedido: "1 Papas fritas" },
    ],
    entrega: "Envío a domicilio, 21 h",
    total: "$ 31.300",
  },
  {
    nombre: "Kiosco",
    productos: [
      { nombre: "Gaseosa cola 2,25 L", detalle: "$ 3.400 por unidad", cantidad: 2, enPedido: "2 Gaseosa cola 2,25 L" },
      { nombre: "Papas fritas", detalle: "$ 2.900 el paquete grande", cantidad: 1, enPedido: "1 Papas fritas paquete grande" },
      { nombre: "Alfajor triple", detalle: "$ 1.300 por unidad", cantidad: 3, enPedido: "3 Alfajor triple" },
      { nombre: "Hielo", detalle: "$ 2.000 la bolsa", cantidad: 0 },
    ],
    entrega: "Envío a domicilio",
    total: "$ 13.600",
  },
]

export function EjemploPedido() {
  const [activo, setActivo] = useState(0)
  const rubro = rubros[activo]

  return (
    <div className="mx-auto mt-12 w-full max-w-[440px] md:mt-16">
      <div role="group" aria-label="Elegí un rubro para ver el ejemplo" className="flex flex-wrap justify-center gap-2">
        {rubros.map((r, i) => (
          <button
            key={r.nombre}
            type="button"
            aria-pressed={i === activo}
            onClick={() => setActivo(i)}
            className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
              i === activo
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border/60 bg-card/40 text-muted-foreground hover:border-primary/40 hover:text-foreground"
            }`}
          >
            {r.nombre}
          </button>
        ))}
      </div>

      <div className="relative mt-6 pb-40 text-left" aria-hidden="true">
        {/* Lo que ve el cliente */}
        <div className="w-[84%] rounded-[1.75rem] border border-border bg-card p-2 shadow-2xl shadow-black/60">
          <div className="overflow-hidden rounded-[1.3rem] bg-[#F6F3EC] text-[#1B1B1F]">
            <div className="border-b border-black/10 px-4 pb-3 pt-4">
              <p className="font-[family-name:var(--font-heading)] text-base font-bold leading-tight">Tu comercio</p>
              <p className="text-xs text-black/55">Elegí y mandá tu pedido</p>
            </div>
            <ul>
              {rubro.productos.map((p) => (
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
            {rubro.productos
              .filter((p) => p.enPedido)
              .map((p) => (
                <li key={p.nombre}>{p.enPedido}</li>
              ))}
          </ul>
          <p className="mt-1">{rubro.entrega}</p>
          <p className="mt-1 font-bold">Total: {rubro.total}</p>
          <p className="mt-0.5 text-right text-[10px] text-black/45">10:42</p>
        </div>
      </div>
      <p className="mt-4 text-center text-sm text-muted-foreground">
        Así lo ve tu cliente y así te llega a vos. Lo armamos con tus productos, sea cual sea tu rubro.
      </p>
    </div>
  )
}
