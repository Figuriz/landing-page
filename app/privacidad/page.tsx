import type { Metadata } from "next"
import Link from "next/link"
import { PaginaLegal, Apartado } from "@/components/pagina-legal"

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Qué datos guarda el catálogo de pedidos de Figuriz, para qué los usa, dónde están y cómo pedir que se borren.",
  alternates: { canonical: "https://figuriz.com/privacidad" },
  robots: { index: true, follow: true },
}

export default function PrivacidadPage() {
  return (
    <PaginaLegal titulo="Política de privacidad" vigencia="5 de diciembre de 2026">
      <Apartado titulo="En pocas palabras">
        <ul>
          <li>Guardamos lo que hace falta para que tu catálogo funcione: tus productos, precios y fotos. Nada más.</li>
          <li>Los pedidos que entran por tu catálogo quedan guardados para que los veas en tu panel. Solo los ves vos.</li>
          <li>No vendemos ni compartimos tus datos con nadie.</li>
          <li>Cada comercio ve y cambia solo lo suyo.</li>
        </ul>
      </Apartado>

      <Apartado titulo="Quién es responsable">
        <p>
          Figuriz (figuriz.com), de Argentina. Para cualquier consulta sobre tus datos escribí a{" "}
          <a href="mailto:contacto@figuriz.com">contacto@figuriz.com</a>.
        </p>
      </Apartado>

      <Apartado titulo="Qué datos guardamos">
        <p><strong>De tu cuenta:</strong> el nombre de tu negocio, tu celular o tu mail (es tu usuario) y tu clave, que se guarda cifrada: no la podemos leer.</p>
        <p><strong>Lo que muestra tu catálogo:</strong> tus productos, precios, categorías, fotos y logo; el WhatsApp del negocio, la dirección, los horarios y cómo hacés los envíos o retiros.</p>
        <p><strong>Los pedidos de tu catálogo:</strong> qué productos y cuántos, el total, el nombre que pone tu cliente, si retira o pide envío (y la dirección, si la pone), para cuándo lo quiere, cómo paga y la nota. Los guardamos para que los veas en tu panel, con los números de tu semana.</p>
        <p><strong>Datos de uso:</strong> cuántas veces por día se abre tu catálogo y cuántos pedidos salen. Nos sirve para mostrarte cómo te va y darte soporte.</p>
      </Apartado>

      <Apartado titulo="Los datos de tus clientes">
        <p>
          Tus clientes no se registran ni crean una cuenta. Cuando tocan enviar, el pedido se abre en su WhatsApp y te lo
          mandan a vos, y además queda anotado en tu panel con el nombre, la entrega, para cuándo lo quiere, el pago y la nota que ellos escriben.
          El catálogo se lo avisa al lado del botón de enviar. No guardamos su número de teléfono, solo lo que escriben en el
          pedido. Esos pedidos los ves solo vos; no los usamos para nada más ni se los pasamos a nadie. Si un cliente quiere
          que se borre su pedido, puede pedírtelo a vos o escribirnos.
        </p>
      </Apartado>

      <Apartado titulo="Para qué los usamos">
        <ul>
          <li>Para que el catálogo funcione y muestre tus productos al día.</li>
          <li>Para avisarte cosas de tu cuenta, como que se termina el mes gratis o que pediste una clave nueva.</li>
          <li>Para darte soporte cuando nos escribís.</li>
          <li>Para mejorar el catálogo, mirando el uso en general.</li>
        </ul>
      </Apartado>

      <Apartado titulo="Dónde están y con quién se comparten">
        <p>Los datos están en un servidor contratado por Figuriz, con una copia de seguridad diaria. Viajan siempre cifrados (https).</p>
        <p>Usamos estos servicios de otras empresas, solo para lo que se indica:</p>
        <ul>
          <li><strong>Un servicio de envío de mails:</strong> para mandarte el enlace cuando te olvidás la clave.</li>
          <li><strong>Google Analytics:</strong> en este sitio y en la pantalla de ingreso, para saber cuánta gente entra.</li>
        </ul>
        <p>Fuera de eso, solo entregaríamos datos si una autoridad lo exige por ley.</p>
      </Apartado>

      <Apartado titulo="Cookies en figuriz.com" id="cookies">
        <p>
          En figuriz.com usamos Google Analytics para saber cuánta gente entra y qué páginas mira. Sus cookies de
          medición se guardan en tu dispositivo solo si tocás “Aceptar” en el aviso que aparece al entrar. Si las
          rechazás, o no elegís nada, no se guarda ninguna.
        </p>
        <p>
          Tu elección queda guardada en tu navegador para no volver a preguntarte. La cambiás borrando los datos del
          sitio desde el navegador: el aviso vuelve a aparecer.
        </p>
        <p>
          El formulario de contacto usa reCAPTCHA de Google para frenar el spam, y ese servicio puede usar sus
          propias cookies. No usamos cookies de publicidad.
        </p>
      </Apartado>

      <Apartado titulo="Cuánto tiempo los guardamos">
        <p>
          Mientras tengas el catálogo. Si te das de baja o pedís que se borre, lo borramos junto con sus datos; las
          copias de seguridad se van renovando solas en los días siguientes.
        </p>
      </Apartado>

      <Apartado titulo="Tus derechos">
        <p>Podés, en cualquier momento y sin costo:</p>
        <ul>
          <li><strong>Ver y corregir tus datos:</strong> desde el celular, con tu usuario, o escribiéndonos.</li>
          <li><strong>Pedir una copia o que se borren:</strong> escribiendo a <a href="mailto:contacto@figuriz.com">contacto@figuriz.com</a> desde el mail de tu cuenta, o por WhatsApp desde el celular de tu cuenta.</li>
        </ul>
        <p>
          En Argentina estos derechos están en la Ley 25.326 de Protección de los Datos Personales. Si creés que no
          respetamos tus datos, podés reclamar ante la Agencia de Acceso a la Información Pública, que es el organismo
          de control.
        </p>
      </Apartado>

      <Apartado titulo="Cambios">
        <p>
          Si cambiamos algo de esta política, lo publicamos en esta página con la fecha nueva. Si el cambio es
          importante, además te avisamos por el celular o el mail de tu cuenta antes de que empiece a regir. También podés leer los <Link href="/terminos">términos de uso</Link>.
        </p>
      </Apartado>
    </PaginaLegal>
  )
}
