const pasos = [
  {
    titulo: "Nos pasás tu lista de precios",
    texto:
      "Como la tengas: una foto, un Excel o el mensaje que ya les mandás a tus clientes. Nosotros armamos el catálogo.",
  },
  {
    titulo: "Compartís tu enlace",
    texto:
      "Te queda una dirección propia, tipo tunegocio.figuriz.com, para poner en el perfil de Instagram, en las historias o pasar por WhatsApp.",
  },
  {
    titulo: "Te llega el pedido armado",
    texto:
      "Con productos, cantidades, total y si retira o va con envío. Lo recibís en el WhatsApp de siempre y seguís la charla desde ahí.",
  },
]

export function ComoFunciona() {
  return (
    <section id="como-funciona" className="scroll-mt-20 border-t border-border bg-card py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-foreground md:text-4xl">
          Cómo funciona
        </h2>
        <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {pasos.map((paso, i) => (
            <li key={paso.titulo} className="border-t-2 border-primary pt-5">
              <span className="font-[family-name:var(--font-heading)] text-5xl font-extrabold leading-none text-primary">
                {i + 1}
              </span>
              <h3 className="mt-4 font-[family-name:var(--font-heading)] text-xl font-bold text-foreground">
                {paso.titulo}
              </h3>
              <p className="mt-2 leading-relaxed text-foreground/65">{paso.texto}</p>
            </li>
          ))}
        </ol>
        <p className="mt-12 max-w-2xl leading-relaxed text-foreground/65">
          Cuando cambia un precio o se termina un producto, lo modificás vos desde el celular con tu clave. No
          dependés de nadie para tenerlo al día.
        </p>
      </div>
    </section>
  )
}
