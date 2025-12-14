'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Wrench, PaintBucket, Wind, Settings, Gauge, Shield, Zap, Cog, Phone, CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const detailedServices = [
  {
    icon: Wrench,
    title: 'Tata Motors Authorized Service',
    description: 'As an official Tata Motors authorized service center, we provide genuine parts, trained technicians, and manufacturer-approved service procedures for all Tata vehicles.',
    features: ['Genuine Tata Parts', 'Factory-Trained Mechanics', 'Warranty Protection', 'Service History Records'],
    image: 'https://cdn.abacus.ai/images/e4081ab3-fa16-4dba-a692-d707bfcebd46.png',
  },
  {
    icon: Settings,
    title: 'Multi-Brand Car Service',
    description: 'Expert service for all car brands including Maruti, Hyundai, Honda, Toyota, Ford, and more. Complete maintenance solutions tailored to your vehicle needs.',
    features: ['All Car Brands', 'Comprehensive Diagnostics', 'Quality Service', 'Competitive Pricing'],
    image: 'https://cdn.abacus.ai/images/29c2162a-6b80-4718-81c5-fcd24b68fef7.png',
  },
  {
    icon: Cog,
    title: 'Periodic & Scheduled Maintenance',
    description: 'Regular maintenance services including oil changes, filter replacements, fluid checks, and comprehensive inspections to keep your car running smoothly.',
    features: ['Engine Oil Change', 'Filter Replacement', 'Fluid Top-ups', 'Safety Inspection'],
    image: 'https://cdn.abacus.ai/images/c41b95e7-820a-4e2a-b017-59d978d3dc90.png',
  },
  {
    icon: PaintBucket,
    title: 'Body Shop - Denting & Painting',
    description: 'Professional body repair services with precision denting work and high-quality painting. Special offers available on body shopping work.',
    features: ['Dent Removal', 'Panel Beating', 'Spray Painting', 'Color Matching'],
    image: 'https://cdn.abacus.ai/images/0c59f4ef-60dc-4bf7-9733-ae02eb7984e0.png',
  },
  {
    icon: Wind,
    title: 'AC Service & Repair',
    description: 'Complete air conditioning services including gas refilling, compressor repair, cooling system diagnostics, and AC duct cleaning.',
    features: ['Gas Refilling', 'Compressor Repair', 'Duct Cleaning', 'Cooling System Check'],
    image: 'https://cdn.abacus.ai/images/f82a61dd-f19b-45d1-8bac-8aa26d765f13.png',
  },
  {
    icon: Gauge,
    title: 'Wheel Alignment & Balancing',
    description: 'Computerized wheel alignment and precision balancing services to ensure smooth driving, better fuel efficiency, and extended tire life.',
    features: ['Computerized Alignment', 'Wheel Balancing', 'Tire Rotation', 'Suspension Check'],
    image: 'https://cdn.abacus.ai/images/30dba6e6-775c-492e-a053-674c3cbb142e.png',
  },
  {
    icon: Zap,
    title: 'Engine Repair & Overhaul',
    description: 'Comprehensive engine diagnostics, repair, and complete overhaul services by experienced mechanics with modern diagnostic equipment.',
    features: ['Engine Diagnostics', 'Component Repair', 'Complete Overhaul', 'Performance Tuning'],
    image: 'https://cdn.abacus.ai/images/c0e209ec-33ec-4fb5-9b56-be42dab2dc96.png',
  },
  {
    icon: Shield,
    title: 'Cashless Insurance Claims',
    description: 'Hassle-free cashless insurance claim processing for all major insurance companies. We handle all paperwork and coordination.',
    features: ['All Insurance Partners', 'Paperwork Handling', 'Direct Settlement', 'Quick Processing'],
    image: 'https://cdn.abacus.ai/images/9dfa10b0-84e1-4cba-8860-acdfa26f2fec.png',
  },
]

export default function ServicesDetail() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })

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
              Our <span className="text-blue-300">Services</span>
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Comprehensive car service solutions in Tiruvannamalai - From routine maintenance to major repairs
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="space-y-16">
          {detailedServices.map((service, index) => {
            const Icon = service.icon
            const isEven = index % 2 === 0

            return (
              <motion.div
                key={service.title}
                className="bg-white rounded-2xl shadow-xl overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-0 ${isEven ? '' : 'lg:grid-flow-col-dense'}`}>
                  <div className={`relative h-64 lg:h-auto ${isEven ? '' : 'lg:col-start-2'}`}>
                    <div className="relative w-full h-full bg-slate-100">
                      <Image
                        src={service.image}
                        alt={`${service.title} at Vamana Motors Tiruvannamalai`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div className={`p-8 lg:p-12 flex flex-col justify-center ${isEven ? '' : 'lg:col-start-1'}`}>
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-xl mb-6">
                      <Icon className="w-8 h-8 text-blue-600" />
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">{service.title}</h3>
                    <p className="text-slate-600 text-lg mb-6 leading-relaxed">{service.description}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                      {service.features.map((feature) => (
                        <div key={feature} className="flex items-center space-x-2">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                          <span className="text-slate-700 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <a
                      href="tel:+919443352995"
                      className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-md hover:shadow-lg font-medium w-fit"
                    >
                      <Phone className="w-5 h-5" />
                      <span>Contact for Quote</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          className="mt-16 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 sm:p-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
            Special Offers Available!
          </h3>
          <p className="text-lg text-slate-600 mb-6 max-w-2xl mx-auto">
            Get special discounts on periodic service and body shopping work. Call us today to learn more about our current offers.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:+919443352995"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold text-lg"
            >
              <Phone className="w-5 h-5" />
              <span>Call for Offers</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center px-8 py-4 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-all duration-200 shadow-md hover:shadow-lg font-semibold text-lg border-2 border-blue-600"
            >
              Get Quote
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
