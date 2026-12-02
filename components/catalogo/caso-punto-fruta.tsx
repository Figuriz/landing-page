import Image from "next/image"
import { Instagram } from "lucide-react"

const INSTAGRAM = "https://www.instagram.com/puntofruta.neco/"

export function CasoPuntoFruta() {
  return (
    <section id="punto-fruta" className="scroll-mt-16 bg-background py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-foreground text-balance md:text-4xl lg:text-5xl">
              <span className="text-primary">Punto Fruta</span> ya recibe sus pedidos así
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Es una verdulería de Necochea. Tomaban los pedidos por WhatsApp y a cada cliente había que mandarle la lista de precios. Desde fines de
              noviembre de 2026 tienen su catálogo en el enlace del perfil y lo muestran en sus historias.
            </p>

            <figure className="mt-8 rounded-xl border border-border bg-card p-6 md:p-7">
              <blockquote className="font-[family-name:var(--font-heading)] text-xl font-bold leading-snug text-foreground md:text-2xl">
                “Está genial, re práctico. Así no te tengo que pedir la lista de precios.”
              </blockquote>
              <figcaption className="mt-3 text-sm text-muted-foreground">
                Una clienta de Punto Fruta, por WhatsApp, después de hacer su primer pedido.
              </figcaption>
            </figure>

            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2.5 rounded-xl border border-border/60 bg-card/40 px-5 py-3 font-semibold text-foreground transition-colors hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Instagram className="h-5 w-5 text-primary" aria-hidden="true" />
              Mirá a @puntofruta.neco en Instagram
            </a>
          </div>

          <div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <Image
                src="/casos/punto-fruta-historia-pagina.jpg"
                alt="Historia de Instagram de Punto Fruta contando lo fácil que es hacer pedidos con su nueva página"
                width={720}
                height={1150}
                sizes="(min-width: 1024px) 280px, 45vw"
                className="h-auto w-full rounded-xl border border-border"
              />
              <Image
                src="/casos/punto-fruta-historia-reservas.jpg"
                alt="Historia de Instagram de Punto Fruta tomando reservas con el enlace de su catálogo"
                width={720}
                height={1150}
                sizes="(min-width: 1024px) 280px, 45vw"
                className="h-auto w-full rounded-xl border border-border"
              />
            </div>
            <Image
              src="/casos/punto-fruta-mensaje-clienta.jpg"
              alt="Mensajes de una clienta de Punto Fruta contando que hizo el pedido desde el enlace y que se lo pasó a una amiga"
              width={720}
              height={775}
              sizes="(min-width: 1024px) 575px, 92vw"
              className="mt-3 h-auto w-full rounded-xl border border-border sm:mt-4"
            />
            <p className="mt-3 text-sm text-muted-foreground">
              Publicaciones de Punto Fruta en su Instagram, compartidas con su permiso.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
