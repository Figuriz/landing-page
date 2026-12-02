"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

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
  const headerAnimation = useScrollAnimation({ animation: "fade-in-up" })
  const contentAnimation = useScrollAnimation({ animation: "fade-in-up", delay: 150 })

  return (
    <section id="faq" className="py-20 md:py-32 bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headerAnimation.ref} className={`text-center mb-12 ${headerAnimation.className}`}>
          <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-heading)] text-foreground">
            Preguntas <span className="text-primary">frecuentes</span>
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Lo que nos preguntan los comercios antes de arrancar.
          </p>
        </div>

        <div ref={contentAnimation.ref} className={contentAnimation.className}>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-border rounded-xl px-6 bg-muted/20 hover:bg-muted/40 transition-colors data-[state=open]:bg-muted/40"
              >
                <AccordionTrigger className="text-left font-semibold font-[family-name:var(--font-heading)] text-foreground hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
