import { Helmet } from 'react-helmet-async'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Properties from '../components/Properties'
import Regions from '../components/Regions'
import Differentials from '../components/Differentials'
import Testimonials from '../components/Testimonials'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import WhatsAppFloat from '../components/WhatsAppFloat'

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>Briani Imóveis | Alto Padrão no Norte da Ilha - Florianópolis</title>
        <meta name="description" content="Imobiliária especializada em imóveis de alto padrão no Norte da Ilha de Florianópolis. Jurerê Internacional e Ingleses. 18 anos de experiência." />
      </Helmet>
      <Navbar />
      <Hero />
      <Properties />
      <Regions />
      <Differentials />
      <Testimonials />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
