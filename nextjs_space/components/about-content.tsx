'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Award, Users, Target, Heart, Shield, Clock, Phone } from 'lucide-react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const values = [
  {
    icon: Shield,
    title: 'Quality First',
    description: 'We never compromise on service quality and only use genuine parts for all repairs.',
  },
  {
    icon: Heart,
    title: 'Customer Care',
    description: 'Customer satisfaction is our top priority. We treat every car as our own.',
  },
  {
    icon: Users,
    title: 'Expert Team',
    description: 'Highly trained mechanics and service advisors with decades of combined experience.',
  },
  {
    icon: Clock,
    title: 'Timely Service',
    description: 'We respect your time and ensure quick turnaround without compromising quality.',
  },
]

const milestones = [
  { year: '2000', event: 'Vamana Motors established in Tiruvannamalai' },
  { year: '2005', event: 'Became Tata Motors Authorized Service Centre' },
  { year: '2010', event: 'Expanded multi-brand car service offerings' },
  { year: '2015', event: 'Introduced computerized diagnostic equipment' },
  { year: '2020', event: 'Celebrated 20 years of trusted service' },
  { year: '2025', event: 'Continuing excellence with 4.2-star Google rating' },
]

export default function AboutContent() {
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
              About <span className="text-blue-300">Vamana Motors</span>
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              20+ Years of trusted car service excellence in Tiruvannamalai
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-600 px-4 py-2 rounded-full mb-6 font-medium">
              <Award className="w-5 h-5" />
              <span>Best in Tiruvannamalai</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
              Your Trusted Partner for Complete Car Care
            </h2>
            <div className="space-y-4 text-slate-700 text-lg leading-relaxed">
              <p>
                Vamana Motors has been serving the automotive needs of Tiruvannamalai and surrounding areas for over two decades. As a proud Tata Motors Authorized Service Centre, we combine manufacturer expertise with comprehensive multi-brand car service capabilities.
              </p>
              <p>
                Our state-of-the-art facility is equipped with modern diagnostic tools and staffed by experienced mechanics who are passionate about delivering exceptional service. Whether you drive a Tata vehicle or any other brand, we provide the same level of care and attention to detail.
              </p>
              <p>
                From routine maintenance to complex repairs, body work to insurance claims, we handle it all with professionalism and transparency. Our commitment to quality, fair pricing, and customer satisfaction has earned us a loyal customer base and a 4.2-star rating on Google.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl bg-slate-100">
              <Image
                src="https://cdn.abacus.ai/images/0c59f4ef-60dc-4bf7-9733-ae02eb7984e0.png"
                alt="Vamana Motors entrance with Tata Motors signage in Tiruvannamalai"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white p-6 rounded-xl shadow-xl">
              <div className="text-4xl font-bold">20+</div>
              <div className="text-sm">Years of Excellence</div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="text-3xl font-bold text-slate-900 text-center mb-12">Our Core Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={value.title}
                  className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                    <Icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h4 className="text-xl font-semibold text-slate-900 mb-2">{value.title}</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">{value.description}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h3 className="text-3xl font-bold text-slate-900 text-center mb-12">Our Journey</h3>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-blue-200"></div>
              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <motion.div
                    key={milestone.year}
                    className="relative flex items-start space-x-6"
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                  >
                    <div className="flex-shrink-0 w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold z-10 shadow-lg">
                      {milestone.year.slice(-2)}
                    </div>
                    <div className="flex-1 bg-gradient-to-br from-white to-blue-50 p-6 rounded-xl shadow-md border border-blue-100">
                      <div className="text-sm text-blue-700 font-bold mb-1">{milestone.year}</div>
                      <div className="text-slate-900 font-semibold">{milestone.event}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-2xl p-8 sm:p-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          <h3 className="text-2xl sm:text-3xl font-bold mb-4">Experience the Vamana Motors Difference</h3>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust us with their vehicles. Contact us today for expert car service.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:+919443352995"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold text-lg"
            >
              <Phone className="w-5 h-5" />
              <span>Call +91 94433 52995</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center px-8 py-4 bg-transparent text-white rounded-lg hover:bg-white/10 transition-all duration-200 border-2 border-white font-semibold text-lg"
            >
              Get in Touch
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
