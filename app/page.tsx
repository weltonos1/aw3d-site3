import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { CatalogoServer } from '@/components/CatalogoServer'
import { ComoFunciona } from '@/components/ComoFunciona'
import { Personalizados } from '@/components/Personalizados'
import { Diferenciais } from '@/components/Diferenciais'
import { Footer } from '@/components/Footer'

export default async function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen">
        <Hero />
        <CatalogoServer />
        <ComoFunciona />
        <Personalizados />
        <Diferenciais />
        
        {/* Seção de Contato - Anchor para o footer */}
        <section id="contato" className="hidden" aria-hidden="true" />
      </main>
      <Footer />
    </>
  )
}