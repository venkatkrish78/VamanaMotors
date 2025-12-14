'use client'

import { useState } from 'react'
import { MapPin, Phone, Clock, Mail, Send, Loader2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import toast, { Toaster } from 'react-hot-toast'

const services = [
  'Tata Authorized Service',
  'Multi-Brand Service',
  'Periodic Maintenance',
  'Body Shop & Painting',
  'AC Service & Repair',
  'Wheel Alignment',
  'Engine Repair',
  'Insurance Claim',
  'Other',
]

const faqs = [
  {
    question: 'What are your service charges?',
    answer: 'Service charges vary based on the car model and type of service required. Please call us or submit an inquiry for a detailed quote.',
  },
  {
    question: 'Do you provide free pickup and drop?',
    answer: 'Yes, we offer free pickup and drop service for all our customers within Tiruvannamalai city limits.',
  },
  {
    question: 'How long does a typical service take?',
    answer: 'Periodic service typically takes 2-4 hours. Major repairs may take 1-2 days depending on parts availability. We will provide an estimated timeline when you book.',
  },
  {
    question: 'Do you service cars other than Tata?',
    answer: 'Yes! While we are a Tata authorized center, we also provide multi-brand car service for all major brands including Maruti, Hyundai, Honda, Toyota, Ford, and more.',
  },
  {
    question: 'What insurance companies do you work with?',
    answer: 'We process cashless insurance claims for all major insurance companies. Bring your insurance documents and we will handle the paperwork.',
  },
  {
    question: 'Are genuine parts used for repairs?',
    answer: 'Absolutely! We only use genuine OEM parts for Tata vehicles and high-quality replacement parts for other brands.',
  },
]

export default function ContactContent() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceType: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        toast.success('Thank you! Your inquiry has been submitted successfully. We will contact you soon.')
        setFormData({ name: '', email: '', phone: '', serviceType: '', message: '' })
      } else {
        toast.error(data?.error ?? 'Failed to submit. Please try calling us directly.')
      }
    } catch (error) {
      console.error('Contact form error:', error)
      toast.error('Failed to submit inquiry. Please call us directly at +91 94433 52995')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <div ref={ref}>
      <Toaster position="top-center" />
      
      <div className="bg-gradient-to-br from-blue-900 to-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Contact <span className="text-blue-300">Us</span>
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Get in touch for expert car service. We're here to help!
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <motion.div
            className="bg-gradient-to-br from-blue-600 to-blue-700 text-white p-8 rounded-xl shadow-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <Phone className="w-12 h-12 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Call Us</h3>
            <a href="tel:+919443352995" className="text-lg hover:text-blue-200 transition-colors">
              +91 94433 52995
            </a>
            <p className="text-sm text-blue-100 mt-2">Mon - Sat: 9 AM - 7 PM</p>
          </motion.div>

          <motion.div
            className="bg-gradient-to-br from-indigo-600 to-indigo-700 text-white p-8 rounded-xl shadow-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <MapPin className="w-12 h-12 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Visit Us</h3>
            <p className="text-sm leading-relaxed">
              Chettikula Medu St, Vengikkal<br />
              Tiruvannamalai, Tamil Nadu<br />
              606601
            </p>
          </motion.div>

          <motion.div
            className="bg-gradient-to-br from-purple-600 to-purple-700 text-white p-8 rounded-xl shadow-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Clock className="w-12 h-12 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Business Hours</h3>
            <p className="text-sm">
              Monday - Saturday<br />
              9:00 AM - 7:00 PM<br />
              <span className="text-purple-200">Sunday: Closed</span>
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Send Us an Inquiry</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                  Your Name *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 pl-4 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Enter your name"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">
                  Phone Number *
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 pl-4 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Enter your phone number"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                  Email Address *
                </label>
                <div className="relative">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 pl-4 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="serviceType" className="block text-sm font-medium text-slate-700 mb-2">
                  Service Required
                </label>
                <select
                  id="serviceType"
                  name="serviceType"
                  value={formData.serviceType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                >
                  <option value="">Select a service</option>
                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                  placeholder="Tell us about your car service needs..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center space-x-2 px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Send Inquiry</span>
                  </>
                )}
              </button>

              <p className="text-sm text-slate-600 text-center">
                Your information is safe with us. We will contact you within 24 hours.
              </p>
            </form>
          </motion.div>

          <motion.div
            className="bg-white rounded-xl shadow-lg overflow-hidden"
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="w-full h-full min-h-[500px] relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3908.5!2d79.0716246!3d12.247051!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bacc0f3e6be534f%3A0xd17ed1c92399c3d1!2sVAMANA%20MOTORS!5e0!3m2!1sen!2sin!4v1734160890123"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '500px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Vamana Motors Location"
              />
            </div>
          </motion.div>
        </div>

        <motion.div
          className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-8 sm:p-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.05 }}
              >
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{faq.question}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
