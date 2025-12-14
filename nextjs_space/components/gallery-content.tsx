'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'
import { X } from 'lucide-react'

const galleryImages = [
  {
    url: 'https://cdn.abacus.ai/images/0c59f4ef-60dc-4bf7-9733-ae02eb7984e0.png',
    title: 'Main Entrance',
    description: 'Vamana Motors entrance with Tata Motors authorized service center signage',
  },
  {
    url: 'https://cdn.abacus.ai/images/e4081ab3-fa16-4dba-a692-d707bfcebd46.png',
    title: 'Service Area',
    description: 'Modern service area with Tata car under maintenance',
  },
  {
    url: 'https://cdn.abacus.ai/images/29c2162a-6b80-4718-81c5-fcd24b68fef7.png',
    title: 'Workshop Interior',
    description: 'Spacious workshop with multiple cars being serviced',
  },
  {
    url: 'https://cdn.abacus.ai/images/c41b95e7-820a-4e2a-b017-59d978d3dc90.png',
    title: 'Workshop Facilities',
    description: 'Well-equipped workshop area with modern tools and equipment',
  },
  {
    url: 'https://cdn.abacus.ai/images/f82a61dd-f19b-45d1-8bac-8aa26d765f13.png',
    title: 'Parking Area',
    description: 'Spacious parking area with customer vehicles',
  },
]

export default function GalleryContent() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null)

  return (
    <div ref={ref}>
      <div className="bg-gradient-to-br from-blue-900 to-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Our <span className="text-blue-300">Workshop Gallery</span>
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Take a look at our modern facilities and professional workshop in Tiruvannamalai
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.url}
              className="group relative bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => setSelectedImage(image)}
            >
              <div className="relative aspect-[4/3] bg-slate-100">
                <Image
                  src={image.url}
                  alt={`${image.title} - Vamana Motors Tiruvannamalai`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-lg font-semibold mb-1">{image.title}</h3>
                    <p className="text-sm text-blue-200">{image.description}</p>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-slate-900 mb-1">{image.title}</h3>
                <p className="text-sm text-slate-600">{image.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-16 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 sm:p-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
            Visit Our Workshop Today
          </h2>
          <p className="text-lg text-slate-600 mb-6 max-w-2xl mx-auto">
            Experience our state-of-the-art facilities and meet our expert team. We're located in Tiruvannamalai, easily accessible from Polur, Chengam, Gingee, and Thirukoilur.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:+919443352995"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold text-lg"
            >
              <span>Call for Appointment</span>
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=12.2303,79.0747"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-all duration-200 shadow-md hover:shadow-lg font-semibold text-lg border-2 border-blue-600"
            >
              Get Directions
            </a>
          </div>
        </motion.div>
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-blue-400 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <div className="max-w-6xl w-full" onClick={(e) => e.stopPropagation()}>
            <div className="relative aspect-[4/3] bg-slate-900 rounded-lg overflow-hidden">
              <Image
                src={selectedImage.url}
                alt={selectedImage.title}
                fill
                className="object-contain"
              />
            </div>
            <div className="mt-4 text-center">
              <h3 className="text-2xl font-bold text-white mb-2">{selectedImage.title}</h3>
              <p className="text-blue-200">{selectedImage.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
