import Link from "next/link"
import Image from "next/image"
import { BotonWhatsapp } from "@/components/catalogo/boton-whatsapp"

const enlaces = [
  { href: "/#como-funciona", texto: "Cómo funciona" },
  { href: "/#clientes", texto: "Clientes" },
  { href: "/#faq", texto: "Preguntas" },
]

export function Header() {
  return (
    <header className="fixed left-0 right-0 top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-6 lg:px-20">
        <Link href="/" className="flex items-center">
          <Image
            src="/logo-figuriz.png"
            alt="Figuriz"
            width={134}
            height={40}
            className="h-[34px] w-auto object-contain"
            priority
          />
        </Link>
        <nav aria-label="Secciones" className="hidden items-center gap-8 md:flex">
          {enlaces.map((e) => (
            <Link
              key={e.href}
              href={e.href}
              className="font-medium text-foreground transition-colors hover:text-primary"
            >
              {e.texto}
            </Link>
          ))}
        </nav>
        <BotonWhatsapp origen="encabezado" variante="compacto">
          Pedir
        </BotonWhatsapp>
      </div>
    </header>
  )
}
