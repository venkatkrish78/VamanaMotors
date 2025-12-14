'use client'

import Link from 'next/link'
import { Wrench, PaintBucket, Wind, Settings, Gauge, Shield, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const services = [
  {
    icon: Wrench,
    title: 'Tata Authorized Service',
    description: 'Official Tata Motors service center with genuine parts and trained technicians.',
    color: 'blue',
  },
  {
    icon: Settings,
    title: 'Multi-Brand Service',
    description: 'Expert service for all car brands with comprehensive maintenance solutions.',
    color: 'indigo',
  },
  {
    icon: PaintBucket,
    title: 'Body Shop & Painting',
    description: 'Professional denting, painting, and body repair with special offers available.',
    color: 'purple',
  },
  {
    icon: Wind,
    title: 'AC Service & Repair',
    description: 'Complete AC servicing, gas refilling, and cooling system diagnostics.',
    color: 'cyan',
  },
  {
    icon: Gauge,
    title: 'Wheel Alignment',
    description: 'Computerized wheel alignment and balancing for smooth driving experience.',
    color: 'teal',
  },
  {
    icon: Shield,
    title: 'Insurance Claims',
    description: 'Hassle-free cashless insurance claims processing for all major insurers.',
    color: 'green',
  },
]

export default function ServicesOverview() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const colorClasses: Record<string, { bg: string; icon: string; hover: string }> = {
    blue: { bg: 'bg-blue-50', icon: 'text-blue-600', hover: 'hover:bg-blue-100' },
    indigo: { bg: 'bg-indigo-50', icon: 'text-indigo-600', hover: 'hover:bg-indigo-100' },
    purple: { bg: 'bg-purple-50', icon: 'text-purple-600', hover: 'hover:bg-purple-100' },
    cyan: { bg: 'bg-cyan-50', icon: 'text-cyan-600', hover: 'hover:bg-cyan-100' },
    teal: { bg: 'bg-teal-50', icon: 'text-teal-600', hover: 'hover:bg-teal-100' },
    green: { bg: 'bg-green-50', icon: 'text-green-600', hover: 'hover:bg-green-100' },
  }

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Comprehensive Car <span className="text-blue-600">Service Solutions</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            From routine maintenance to major repairs, we offer complete automotive care for your vehicle
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            const colors = colorClasses[service.color] ?? colorClasses.blue

            return (
              <motion.div
                key={service.title}
                className={`p-6 rounded-xl ${colors.bg} ${colors.hover} transition-all duration-300 shadow-md hover:shadow-xl group cursor-pointer`}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-white shadow-md mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-6 h-6 ${colors.icon}`} />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">{service.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{service.description}</p>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Link
            href="/services"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold"
          >
            <span>View All Services</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
