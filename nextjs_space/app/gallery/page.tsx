import { Metadata } from 'next'
import Header from '@/components/header'
import Footer from '@/components/footer'
import WhatsAppFloat from '@/components/whatsapp-float'
import GalleryContent from '@/components/gallery-content'

export const metadata: Metadata = {
  title: 'Gallery - Our Workshop & Facilities | Vamana Motors Tiruvannamalai',
  description: 'View photos of our modern car service workshop in Tiruvannamalai. State-of-the-art facilities, experienced team, and quality equipment for Tata and multi-brand car service.',
  keywords: 'car service workshop Tiruvannamalai, service center photos, Tata authorized center, modern facilities',
}

export default function GalleryPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        <GalleryContent />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
