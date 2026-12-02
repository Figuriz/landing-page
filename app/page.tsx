import { Header } from "@/components/header"
import { HeroCatalogo } from "@/components/catalogo/hero-catalogo"
import { ComoFunciona } from "@/components/catalogo/como-funciona"
import { CasoPuntoFruta } from "@/components/catalogo/caso-punto-fruta"
import { QueIncluye } from "@/components/catalogo/que-incluye"
import { CTA } from "@/components/cta"
import { FAQ } from "@/components/faq"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroCatalogo />
      <ComoFunciona />
      <CasoPuntoFruta />
      <QueIncluye />
      <FAQ />
      <CTA />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
