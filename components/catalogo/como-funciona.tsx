import { Seccion } from "./seccion"

const pasos = [
  {
    titulo: "Nos pasás tu lista de precios",
    texto: "Como la tengas: una foto, un Excel o el mensaje que ya les mandás a tus clientes.",
  },
  {
    titulo: "Compartís tu enlace",
    texto: "Una dirección propia para el perfil de Instagram, las historias o WhatsApp.",
  },
  {
    titulo: "Te llega el pedido armado",
    texto: "Con productos, cantidades, total y si retira o va con envío.",
  },
]

export function ComoFunciona() {
  return (
    <Seccion id="como-funciona" titulo="Cómo funciona">
      <ol className="grid gap-7 md:grid-cols-3">
        {pasos.map((paso, i) => (
          <li key={paso.titulo} className="flex flex-col gap-2 border-t-[3px] border-foreground pt-3.5">
            <span className="text-[3.5rem] font-bold leading-none text-primary">{i + 1}</span>
            <h3 className="text-xl font-bold text-foreground">{paso.titulo}</h3>
            <p className="leading-normal text-muted-foreground">{paso.texto}</p>
          </li>
        ))}
      </ol>
    </Seccion>
  )
}
