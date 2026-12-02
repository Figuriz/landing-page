import Link from "next/link"
import Image from "next/image"
import { FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa"

const enlaces = [
  { href: "/mostrador", texto: "Mostrador" },
  { href: "/demos", texto: "Demos por rubro" },
  { href: "/automatizaciones", texto: "Automatizaciones" },
  { href: "/terminos", texto: "Términos" },
  { href: "/privacidad", texto: "Privacidad" },
]

const redes = [
  { href: "https://www.instagram.com/figuriz.web/", texto: "Instagram", Icono: FaInstagram },
  { href: "https://www.facebook.com/profile.php?id=61596603686557", texto: "Facebook", Icono: FaFacebook },
  { href: "https://www.tiktok.com/@figuriz.web", texto: "TikTok", Icono: FaTiktok },
]

export function Pie() {
  return (
    <footer className="border-t border-border bg-background px-5 pb-9 pt-9 sm:px-6 lg:px-20">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-6">
        <div className="flex flex-col gap-[18px] md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-2">
            <Image src="/logo-figuriz.png" alt="Figuriz" width={134} height={40} className="h-[30px] w-auto self-start" />
            <p className="text-sm text-muted-foreground">Catálogo de pedidos por WhatsApp para tu comercio.</p>
          </div>
          <ul className="flex flex-wrap gap-x-[22px] gap-y-1.5">
            {redes.map(({ href, texto, Icono }) => (
              <li key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 font-medium text-foreground hover:text-rojo-fondo"
                >
                  <Icono className="h-5 w-5" aria-hidden="true" />
                  {texto}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-3 border-t border-border pt-5 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-5">
            {enlaces.map((e) => (
              <li key={e.href}>
                <Link href={e.href} className="inline-flex min-h-11 items-center hover:text-foreground">
                  {e.texto}
                </Link>
              </li>
            ))}
            <li>
              <a href="mailto:contacto@figuriz.com" className="inline-flex min-h-11 items-center hover:text-foreground">
                contacto@figuriz.com
              </a>
            </li>
          </ul>
          <p className="whitespace-nowrap">© {new Date().getFullYear()} Figuriz</p>
        </div>
      </div>
    </footer>
  )
}
