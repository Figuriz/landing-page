import Image from "next/image"
import { FaInstagram } from "react-icons/fa"
import { BotonWhatsapp } from "./boton-whatsapp"
import { Seccion } from "./seccion"

const capturas = [
  {
    src: "/casos/punto-fruta-historia-pagina.jpg",
    alt: "Historia de Punto Fruta sobre su nueva página de pedidos",
    ancho: 720,
    alto: 1150,
    clase: "w-[58%] md:w-auto",
  },
  {
    src: "/casos/punto-fruta-historia-reservas.jpg",
    alt: "Historia de Punto Fruta tomando reservas con su enlace",
    ancho: 720,
    alto: 1150,
    clase: "w-[58%] md:w-auto",
  },
  {
    src: "/casos/punto-fruta-mensaje-clienta.jpg",
    alt: "Mensajes de una clienta de Punto Fruta contando que hizo el pedido desde el enlace",
    ancho: 720,
    alto: 775,
    clase: "order-first w-[78%] md:order-none md:w-auto",
  },
]

function PuntoFruta() {
  return (
    <article className="flex flex-col gap-5 md:gap-[26px] md:rounded-xl md:border md:border-border md:bg-card md:p-8">
      <header className="flex flex-wrap items-center gap-x-[18px] gap-y-4">
        <Image
          src="/casos/punto-fruta-logo.png"
          alt="Logo de Punto Fruta"
          width={72}
          height={72}
          className="h-[60px] w-[60px] flex-none rounded-full border border-border bg-white md:h-[72px] md:w-[72px]"
        />
        <div className="min-w-[160px] flex-1">
          <h3 className="text-[1.375rem] font-bold leading-tight text-foreground md:text-[1.625rem]">Punto Fruta</h3>
          <p className="text-[15px] text-muted-foreground">Verdulería · Necochea, Buenos Aires</p>
        </div>
        <a
          href="https://www.instagram.com/puntofruta.neco/"
          data-medir-cliente="punto-fruta"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 rounded-[10px] border border-border bg-white px-4 text-[15px] font-semibold text-foreground transition-colors hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        >
          <FaInstagram className="h-5 w-5" aria-hidden="true" />
          @puntofruta.neco
        </a>
      </header>

      <div className="grid items-center gap-5 md:grid-cols-2 md:gap-8">
        <dl className="flex flex-col gap-1.5 text-[1.0625rem] leading-normal text-foreground">
          <dt className="text-sm font-bold text-muted-foreground">Antes</dt>
          <dd className="mb-2">
            Tomaban los pedidos por WhatsApp y a cada cliente había que mandarle la lista de precios.
          </dd>
          <dt className="text-sm font-bold text-muted-foreground">Ahora</dt>
          <dd>
            Tienen el catálogo en el enlace del perfil, lo muestran en sus historias y los pedidos les llegan armados.
          </dd>
        </dl>
        <figure className="flex flex-col gap-2.5 rounded-xl bg-background px-5 py-5 md:px-7 md:py-[26px]">
          <span aria-hidden="true" className="h-[22px] text-[54px] font-bold leading-[0.6] text-primary">
            “
          </span>
          <blockquote className="text-[1.375rem] font-bold leading-[1.25] text-foreground md:text-[1.75rem]">
            Está genial, re práctico. Así no te tengo que pedir la lista de precios.
          </blockquote>
          <figcaption className="text-sm text-muted-foreground">Una clienta de Punto Fruta, por WhatsApp.</figcaption>
        </figure>
      </div>

      <div className="-mx-5 flex snap-x snap-mandatory items-start gap-2.5 overflow-x-auto scroll-px-5 px-5 pb-1 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 md:mx-0 md:grid md:max-w-[780px] md:snap-none md:grid-cols-[250fr_250fr_372fr] md:gap-3.5 md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden">
        {capturas.map((c) => (
          <Image
            key={c.src}
            src={c.src}
            alt={c.alt}
            width={c.ancho}
            height={c.alto}
            sizes="(min-width: 768px) 340px, 78vw"
            className={`h-auto flex-none snap-start rounded-[10px] border border-border ${c.clase}`}
          />
        ))}
      </div>
      <p className="text-sm text-muted-foreground">
        Historias de Punto Fruta y mensajes de una clienta, compartidos con su permiso.
      </p>
    </article>
  )
}

export function Clientes() {
  return (
    <Seccion id="clientes" titulo="Clientes" bajada="Comercios que ya reciben sus pedidos con Figuriz." fondo="gris">
      <PuntoFruta />
      <div className="flex flex-col gap-3.5 rounded-xl border-2 border-dashed border-[#C9C3B6] p-5 md:flex-row md:items-center md:justify-between md:gap-6 md:px-8 md:py-7">
        <div>
          <p className="text-xl font-bold text-foreground">¿Tu comercio es el próximo?</p>
          <p className="leading-normal text-muted-foreground">
            Lo armamos con tu lista de precios y lo probás un mes gratis.
          </p>
        </div>
        <BotonWhatsapp origen="clientes" variante="mediano" className="whitespace-nowrap">
          Quiero el mío
        </BotonWhatsapp>
      </div>
    </Seccion>
  )
}
