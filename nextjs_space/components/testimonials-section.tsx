'use client'

import { Star, Quote } from 'lucide-react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const testimonials = [
  {
    name: 'Rajesh Kumar',
    location: 'Tiruvannamalai',
    rating: 5,
    text: 'Excellent service! The team at Vamana Motors is very professional. They completed my Tata Nexon periodic service on time and explained everything clearly. Highly recommended for Tata car owners.',
    service: 'Periodic Maintenance',
  },
  {
    name: 'Priya Sundaram',
    location: 'Polur',
    rating: 5,
    text: 'Best car service center in Tiruvannamalai! Got my car AC repaired and the cooling is now perfect. The mechanics are experienced and prices are very reasonable. Free pickup and drop service was a great help.',
    service: 'AC Service',
  },
  {
    name: 'Murugan S',
    location: 'Chengam',
    rating: 4,
    text: 'Good experience with body work and painting. The denting was done perfectly and color matching was excellent. Staff is friendly and the workshop is well-maintained. Will come back for future services.',
    service: 'Body Shop',
  },
  {
    name: 'Anitha Venkat',
    location: 'Tiruvannamalai',
    rating: 5,
    text: 'Vamana Motors has been servicing my car for years. As a Tata authorized center, they use genuine parts and the service quality is consistent. The insurance claim process was also handled smoothly.',
    service: 'Insurance Claim',
  },
  {
    name: 'Kumar Selvam',
    location: 'Gingee',
    rating: 4,
    text: 'Reliable service center with honest pricing. Got wheel alignment and balancing done. The computerized equipment gives accurate results. Staff is knowledgeable and explains the issues well.',
    service: 'Wheel Alignment',
  },
  {
    name: 'Lakshmi Narayanan',
    location: 'Thirukoilur',
    rating: 5,
    text: 'Very satisfied with the engine repair work. The senior mechanics diagnosed the problem correctly and fixed it efficiently. The 20+ years of experience really shows in their work quality.',
    service: 'Engine Repair',
  },
]

export default function TestimonialsSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })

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
            What Our <span className="text-blue-600">Customers Say</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Real reviews from satisfied customers across Tiruvannamalai and nearby areas
          </p>
          <div className="flex items-center justify-center space-x-2 mt-4">
            <div className="flex items-center">
              {[1, 2, 3, 4].map((star) => (
                <Star key={star} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              ))}
              <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" style={{ clipPath: 'inset(0 50% 0 0)' }} />
            </div>
            <span className="text-slate-700 font-semibold">4.2 out of 5</span>
            <span className="text-slate-500">(72 Google Reviews)</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="bg-gradient-to-br from-slate-50 to-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-slate-100 relative"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-blue-200" />
              
              <div className="flex items-center space-x-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < testimonial.rating
                        ? 'text-yellow-400 fill-yellow-400'
                        : 'text-slate-300'
                    }`}
                  />
                ))}
              </div>

              <p className="text-slate-700 text-sm leading-relaxed mb-4 relative z-10">
                {testimonial.text}
              </p>

              <div className="border-t border-slate-200 pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-slate-900">{testimonial.name}</div>
                    <div className="text-sm text-slate-500">{testimonial.location}</div>
                  </div>
                  <div className="text-xs text-blue-600 font-medium bg-blue-50 px-3 py-1 rounded-full">
                    {testimonial.service}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
