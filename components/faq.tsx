"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Seccion } from "@/components/catalogo/seccion"

const faqs = [
  {
    question: "¿Cuánto cuesta?",
    answer:
      "El primer mes es gratis. Después es una mensualidad fija y no hay costo de armado. El valor te lo pasamos por WhatsApp apenas nos escribís.",
  },
  {
    question: "¿Cuánto tarda en estar listo?",
    answer:
      "Pocos días desde que nos pasás tu lista de precios. Te lo mostramos antes de que lo compartas con tus clientes y ajustamos lo que haga falta.",
  },
  {
    question: "¿Mis clientes tienen que bajarse una aplicación?",
    answer:
      "No. Abren el enlace desde el celular, eligen y tocan enviar. El pedido sale por su WhatsApp, como cualquier mensaje.",
  },
  {
    question: "¿Quién actualiza los precios?",
    answer:
      "Vos, desde el celular, con tu usuario y tu clave. Cambiás un precio o sacás un producto que se terminó y el catálogo queda al día en el momento.",
  },
  {
    question: "Ya uso un sistema de ventas, ¿tengo que cambiarlo?",
    answer:
      "No. El catálogo se ocupa solo de recibir los pedidos y convive con lo que ya usás para vender y facturar.",
  },
  {
    question: "¿Para qué comercios sirve?",
    answer:
      "Para los que toman pedidos por mensaje: verdulerías, dietéticas, rotiserías, pollerías, kioscos, distribuidoras y parecidos. Si hoy mandás tu lista de precios por WhatsApp, te sirve.",
  },
]

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
}

export function FAQ() {
  return (
    <Seccion id="faq" titulo="Preguntas frecuentes" tituloAlCostado>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Accordion type="single" collapsible defaultValue="item-0" className="w-full border-t-[3px] border-foreground">
        {faqs.map((faq, index) => (
          <AccordionItem
            key={index}
            value={`item-${index}`}
            className="border-b border-border last:border-b"
          >
            <AccordionTrigger data-medir-pregunta={faq.question} className="rounded-none py-5 text-left text-lg font-bold text-foreground hover:no-underline [&>svg]:size-5 [&>svg]:text-foreground">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="max-w-[640px] pb-5 text-base leading-relaxed text-muted-foreground">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Seccion>
  )
}
