import Header from '@/components/header'
import Footer from '@/components/footer'
import HeroSection from '@/components/hero-section'
import ServicesOverview from '@/components/services-overview'
import WhyChooseUs from '@/components/why-choose-us'
import TestimonialsSection from '@/components/testimonials-section'
import CTASection from '@/components/cta-section'
import WhatsAppFloat from '@/components/whatsapp-float'
import LocationSection from '@/components/location-section'

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <HeroSection />
        <ServicesOverview />
        <WhyChooseUs />
        <TestimonialsSection />
        <LocationSection />
        <CTASection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
