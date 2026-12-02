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
    clase: "md:w-[250px]",
  },
  {
    src: "/casos/punto-fruta-historia-reservas.jpg",
    alt: "Historia de Punto Fruta tomando reservas con su enlace",
    ancho: 720,
    alto: 1150,
    clase: "md:w-[250px]",
  },
  {
    src: "/casos/punto-fruta-mensaje-clienta.jpg",
    alt: "Mensajes de una clienta de Punto Fruta contando que hizo el pedido desde el enlace",
    ancho: 720,
    alto: 775,
    clase: "col-span-2 md:w-[372px]",
  },
]

function PuntoFruta() {
  return (
    <article className="flex flex-col gap-5 rounded-xl border border-border bg-card p-5 md:gap-[26px] md:p-8">
      <header className="flex flex-wrap items-center gap-x-[18px] gap-y-4">
        <Image
          src="/casos/punto-fruta-logo.png"
          alt="Logo de Punto Fruta"
          width={72}
          height={72}
          className="h-[60px] w-[60px] flex-none rounded-full border border-border bg-white md:h-[72px] md:w-[72px]"
        />
        <div className="min-w-0 flex-1">
          <h3 className="text-[1.375rem] font-bold leading-tight text-foreground md:text-[1.625rem]">Punto Fruta</h3>
          <p className="text-[15px] text-muted-foreground">Verdulería · Necochea, Buenos Aires</p>
        </div>
        <a
          href="https://www.instagram.com/puntofruta.neco/"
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
        <figure className="flex flex-col gap-2.5 rounded-xl bg-background px-[18px] py-[18px] md:px-7 md:py-[26px]">
          <span aria-hidden="true" className="h-[22px] text-[54px] font-bold leading-[0.6] text-primary">
            “
          </span>
          <blockquote className="text-xl font-bold leading-[1.28] text-foreground md:text-[1.625rem]">
            Está genial, re práctico. Así no te tengo que pedir la lista de precios.
          </blockquote>
          <figcaption className="text-sm text-muted-foreground">Una clienta de Punto Fruta, por WhatsApp.</figcaption>
        </figure>
      </div>

      <div className="grid grid-cols-2 gap-2.5 md:flex md:flex-wrap md:justify-center md:gap-3.5">
        {capturas.map((c) => (
          <Image
            key={c.src}
            src={c.src}
            alt={c.alt}
            width={c.ancho}
            height={c.alto}
            sizes="(min-width: 768px) 372px, 92vw"
            className={`h-auto w-full rounded-[10px] border border-border ${c.clase}`}
          />
        ))}
      </div>
      <p className="text-[13px] text-muted-foreground">
        Historias de Punto Fruta y mensajes de una clienta, compartidos con su permiso.
      </p>
    </article>
  )
}

export function Clientes() {
  return (
    <Seccion id="clientes" titulo="Clientes" bajada="Comercios que ya reciben sus pedidos con Figuriz." fondo="gris">
      <PuntoFruta />
      <div className="flex flex-col gap-3.5 rounded-xl border-2 border-dashed border-[#C9C3B6] p-[22px] md:flex-row md:items-center md:justify-between md:gap-6 md:px-8 md:py-7">
        <div>
          <p className="text-xl font-bold text-foreground">¿Tu comercio es el próximo?</p>
          <p className="leading-normal text-muted-foreground">
            Lo armamos con tu lista de precios y lo probás un mes gratis.
          </p>
        </div>
        <BotonWhatsapp origen="clientes" variante="negro" className="whitespace-nowrap">
          Quiero el mío
        </BotonWhatsapp>
      </div>
    </Seccion>
  )
}
