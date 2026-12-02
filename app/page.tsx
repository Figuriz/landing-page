import { Header } from "@/components/header"
import { HeroCatalogo } from "@/components/catalogo/hero-catalogo"
import { Clientes } from "@/components/catalogo/clientes"
import { ComoFunciona } from "@/components/catalogo/como-funciona"
import { QueIncluye } from "@/components/catalogo/que-incluye"
import { FAQ } from "@/components/faq"
import { Cierre } from "@/components/catalogo/cierre"
import { Pie } from "@/components/catalogo/pie"

export default function Home() {
  return (
    <main className="tema-claro min-h-screen">
      <Header />
      <HeroCatalogo />
      <Clientes />
      <ComoFunciona />
      <QueIncluye />
      <FAQ />
      <Cierre />
      <Pie />
    </main>
  )
}
