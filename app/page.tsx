
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import HeroCarousel from '@/components/HeroCarousel'
import AtelierSection from '@/components/sections/AtelierSection'
import CollectionSection from '@/components/sections/CollectionSection'
import MiroirSection from '@/components/sections/MiroirSection'
import EditorialSection from '@/components/sections/EditorialSection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'

export default function Page() {
  return (
    <main className="min-h-screen bg-[#FDFBF7]">
      <Navbar />

      {/* Hero Carousel */}
      <HeroCarousel />

      {/* Section 1: Brand Story */}
      <AtelierSection />

      {/* Section 2: Product Categories */}
      <CollectionSection />

      {/* Section 3: AI Try-On CTA */}
      <MiroirSection />

      {/* Section 4: Tutorials */}
      <EditorialSection />

      {/* Section 5: Testimonials */}
      <TestimonialsSection />

      {/* Footer */}
      <Footer />
    </main>
  )
}
