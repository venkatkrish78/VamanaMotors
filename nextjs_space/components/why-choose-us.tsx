'use client'

import { Award, Users, Clock, ThumbsUp, Wrench, Shield } from 'lucide-react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState, useEffect } from 'react'

const features = [
  {
    icon: Award,
    title: '20+ Years Legacy',
    description: 'Over two decades of trusted car service in Tiruvannamalai',
    stat: '20',
    suffix: '+ Years',
  },
  {
    icon: Users,
    title: 'Expert Mechanics',
    description: 'Highly trained and experienced service advisors and technicians',
    stat: '72',
    suffix: ' Reviews',
  },
  {
    icon: Wrench,
    title: 'Dual Service',
    description: 'Tata authorized service center plus multi-brand car service',
    stat: '100',
    suffix: '% Quality',
  },
  {
    icon: Clock,
    title: 'Quick Turnaround',
    description: 'Fast and efficient service without compromising quality',
    stat: '24',
    suffix: ' Hrs',
  },
  {
    icon: Shield,
    title: 'Genuine Parts',
    description: 'Only authentic parts used for all repairs and maintenance',
    stat: '4.2',
    suffix: ' Rating',
  },
  {
    icon: ThumbsUp,
    title: 'Customer Satisfaction',
    description: 'Free pickup & drop, cashless insurance, special offers',
    stat: '99',
    suffix: '%',
  },
]

function Counter({ end, duration = 2000, inView }: { end: number; duration?: number; inView: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return

    let startTime: number | null = null
    const startValue = 0

    const animate = (currentTime: number) => {
      if (startTime === null) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)
      const current = Math.floor(progress * (end - startValue) + startValue)
      setCount(current)

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [end, duration, inView])

  return <span>{count}</span>
}

export default function WhyChooseUs() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Why Choose <span className="text-blue-600">Vamana Motors</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            The best Tata authorized service center in Tiruvannamalai, trusted by thousands of customers
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            const numericStat = parseFloat(feature.stat)

            return (
              <motion.div
                key={feature.title}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 group"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors duration-300">
                      <Icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors duration-300" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="text-3xl font-bold text-blue-600 mb-1">
                      <Counter end={numericStat} inView={inView} />
                      {feature.suffix}
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">{feature.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
