import { Metadata } from 'next'
import Header from '@/components/header'
import Footer from '@/components/footer'
import WhatsAppFloat from '@/components/whatsapp-float'
import AboutContent from '@/components/about-content'

export const metadata: Metadata = {
  title: 'About Us - 20+ Years of Trusted Car Service | Vamana Motors',
  description: 'Vamana Motors has been serving Tiruvannamalai for over 20 years as the best Tata authorized service center. Experienced mechanics, modern facilities, customer satisfaction guaranteed.',
  keywords: 'best car service Tiruvannamalai, Tata authorized center, experienced mechanics, car service near me, Tiruvannamalai car repair',
}

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        <AboutContent />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
