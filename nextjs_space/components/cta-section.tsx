'use client'

import Image from 'next/image'
import { Phone, MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function CTASection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section ref={ref} className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900">
        <div className="absolute inset-0 opacity-10">
          <div className="relative w-full h-full">
            <Image
              src="https://cdn.abacus.ai/images/29c2162a-6b80-4718-81c5-fcd24b68fef7.png"
              alt="Vamana Motors workshop interior in Tiruvannamalai"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Service Your Car?
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Get in touch with us today for expert car service. Special offers available on periodic service and body work!
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href="tel:+919443352995"
              className="inline-flex items-center space-x-3 px-8 py-4 bg-white text-blue-900 rounded-lg hover:bg-blue-50 transition-all duration-200 shadow-xl hover:shadow-2xl font-semibold text-lg w-full sm:w-auto justify-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Phone className="w-6 h-6" />
              <span>Call +91 94433 52995</span>
            </motion.a>

            <motion.a
              href="https://wa.me/919443352995?text=Hi%20Vamana%20Motors%2C%20I%20would%20like%20to%20inquire%20about%20car%20service."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 px-8 py-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all duration-200 shadow-xl hover:shadow-2xl font-semibold text-lg w-full sm:w-auto justify-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <MessageCircle className="w-6 h-6" />
              <span>WhatsApp Us</span>
            </motion.a>
          </div>

          <div className="mt-10 flex items-center justify-center space-x-8 text-white">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-300">20+</div>
              <div className="text-sm text-blue-100">Years Experience</div>
            </div>
            <div className="w-px h-12 bg-blue-400/30"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-300">4.2★</div>
              <div className="text-sm text-blue-100">Google Rating</div>
            </div>
            <div className="w-px h-12 bg-blue-400/30"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-300">100%</div>
              <div className="text-sm text-blue-100">Genuine Parts</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
