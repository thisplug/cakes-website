import { useState } from 'react'
import ClickSpark from '@/components/effects/ClickSpark/ClickSpark'
import Footer from '@/components/layout/Footer/Footer'
import Header from '@/components/layout/Header/Header'
import OrderModal from '@/components/order/OrderModal/OrderModal'
import { type Cake } from '@/data/site'
import { usePreloadSiteImages } from '@/hooks/usePreloadSiteImages'
import { scrollToSection } from '@/lib/scrollToSection'
import AboutSection from '@/sections/AboutSection'
import CatalogSection from '@/sections/CatalogSection'
import GallerySection from '@/sections/GallerySection'
import HeroSection from '@/sections/HeroSection'
import OrderSection from '@/sections/OrderSection'
import PricesSection from '@/sections/PricesSection'

export default function App() {
  const [orderCake, setOrderCake] = useState<Cake | null>(null)

  usePreloadSiteImages()

  const openOrder = (cake: Cake) => setOrderCake(cake)
  const closeOrder = () => setOrderCake(null)

  return (
    <ClickSpark sparkColor="#f97316" sparkCount={12} sparkRadius={22}>
      <OrderModal cake={orderCake} open={orderCake !== null} onClose={closeOrder} />

      <div className="relative min-h-svh w-full bg-ink text-cream">
        <div className="full-bleed pointer-events-none absolute inset-0 bg-grid" aria-hidden />
        <Header onNav={scrollToSection} />
        <HeroSection onOrder={openOrder} />
        <AboutSection />
        <GallerySection />
        <CatalogSection onOrder={openOrder} />
        <PricesSection />
        <OrderSection />
        <Footer />
      </div>
    </ClickSpark>
  )
}
