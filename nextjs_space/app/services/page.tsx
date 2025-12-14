import { Metadata } from 'next'
import Header from '@/components/header'
import Footer from '@/components/footer'
import WhatsAppFloat from '@/components/whatsapp-float'
import ServicesDetail from '@/components/services-detail'

export const metadata: Metadata = {
  title: 'Our Services - Tata Authorized & Multi-Brand Car Service | Vamana Motors',
  description: 'Complete car service solutions in Tiruvannamalai. Tata authorized service, periodic maintenance, body shop, AC repair, wheel alignment, engine overhaul, electrical work, cashless insurance claims.',
  keywords: 'Tata service Tiruvannamalai, car maintenance, body shop Tiruvannamalai, AC repair, wheel alignment, engine repair, car service Polur, car service Chengam',
}

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        <ServicesDetail />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
