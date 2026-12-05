import type { Metadata } from "next"
import Link from "next/link"
import { PaginaLegal, Apartado } from "@/components/pagina-legal"

export const metadata: Metadata = {
  title: "Términos de uso del catálogo de pedidos",
  description: "Las condiciones del catálogo de pedidos por WhatsApp de Figuriz: el primer mes gratis, la mensualidad, la baja y qué pasa con tus datos.",
  alternates: { canonical: "https://figuriz.com/terminos" },
  robots: { index: true, follow: true },
}

export default function TerminosPage() {
  return (
    <PaginaLegal titulo="Términos de uso del catálogo de pedidos" vigencia="5 de diciembre de 2026">
      <Apartado titulo="Qué es el catálogo">
        <p>
          Figuriz arma para tu comercio un catálogo de pedidos por WhatsApp: un enlace propio con tus productos y
          precios. Tus clientes eligen desde el celular, sin instalar nada, y el pedido sale por su WhatsApp hacia el
          WhatsApp de tu negocio. Al usarlo aceptás estos términos y la <Link href="/privacidad">política de privacidad</Link>.
        </p>
      </Apartado>

      <Apartado titulo="Tu cuenta">
        <ul>
          <li>Te damos un usuario y una clave para que cambies productos, precios y fotos desde el celular.</li>
          <li>Cuidá tu clave: lo que se cambie con tu cuenta se toma como hecho por vos.</li>
          <li>Tenés que ser mayor de edad y poder actuar en nombre del negocio.</li>
        </ul>
      </Apartado>

      <Apartado titulo="Primer mes gratis y mensualidad">
        <ul>
          <li>El primer mes es gratis y no hay costo de armado.</li>
          <li>Para seguir después se paga una mensualidad fija. El valor te lo pasamos por WhatsApp antes de que empieces.</li>
          <li>La mensualidad se ajusta cada tres meses según la inflación (IPC del INDEC). Te avisamos antes de cada ajuste.</li>
        </ul>
      </Apartado>

      <Apartado titulo="Baja">
        <p>
          Te das de baja cuando quieras, avisándonos por WhatsApp o por mail, sin costo. Lo que ya pagaste te sigue
          valiendo hasta que venza ese mes; no se devuelven meses ya empezados. Cuando termina, el enlace del catálogo
          deja de mostrar tus productos.
        </p>
      </Apartado>

      <Apartado titulo="Tus datos son tuyos">
        <p>
          Tus productos, precios y fotos son tuyos. Te pasamos una copia cuando la pidas y los borramos si lo pedís. El
          detalle está en la <Link href="/privacidad">política de privacidad</Link>.
        </p>
      </Apartado>

      <Apartado titulo="Qué hace y qué no hace">
        <ul>
          <li>El catálogo muestra tus productos y arma el pedido. No cobra, no maneja plata y no emite facturas.</li>
          <li>Los precios que ve tu cliente son los que cargás vos: mantenelos al día.</li>
          <li>El pedido lo recibís y lo confirmás vos por WhatsApp, como cualquier mensaje.</li>
          <li>Necesita conexión a internet.</li>
        </ul>
      </Apartado>

      <Apartado titulo="Disponibilidad">
        <p>
          Hacemos lo posible para que el catálogo esté siempre disponible y hacemos copias de seguridad todos los días,
          pero no podemos garantizar que nunca se caiga. Si hay un corte programado, tratamos de avisar antes.
        </p>
      </Apartado>

      <Apartado titulo="Uso correcto">
        <p>
          No uses el catálogo para vender nada ilegal, no intentes entrar a datos de otros comercios ni perjudicar su
          funcionamiento. Si pasa, podemos suspender la cuenta.
        </p>
      </Apartado>

      <Apartado titulo="Responsabilidad">
        <p>
          El catálogo se ofrece como está. En la medida en que la ley lo permita, Figuriz no responde por ventas que
          dejes de hacer ni por pedidos que no llegues a atender, y su responsabilidad se limita a lo que hayas pagado
          por el servicio en los últimos tres meses. Esto no te quita ningún derecho que la ley de defensa del
          consumidor te dé y que no se pueda renunciar.
        </p>
      </Apartado>

      <Apartado titulo="Cambios y ley aplicable">
        <p>
          Podemos actualizar estos términos: los publicamos en esta página con la fecha nueva y, si el cambio es
          importante, te avisamos antes de que rija. Se aplican las leyes de la República Argentina.
        </p>
      </Apartado>

      <Apartado titulo="Contacto">
        <p>
          <a href="mailto:contacto@figuriz.com">contacto@figuriz.com</a>
        </p>
      </Apartado>
    </PaginaLegal>
  )
}
