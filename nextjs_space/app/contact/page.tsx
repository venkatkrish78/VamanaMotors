import { Metadata } from 'next'
import Header from '@/components/header'
import Footer from '@/components/footer'
import WhatsAppFloat from '@/components/whatsapp-float'
import ContactContent from '@/components/contact-content'

export const metadata: Metadata = {
  title: 'Contact Us - Get Quote for Car Service | Vamana Motors Tiruvannamalai',
  description: 'Contact Vamana Motors for car service quotes. Visit us at Chettikula Medu St, Tiruvannamalai. Call +91 94433 52995. Open Mon-Sat 9 AM - 7 PM. Free pickup & drop service available.',
  keywords: 'car service contact Tiruvannamalai, Vamana Motors location, car repair quote, service center near me',
}

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        <ContactContent />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
