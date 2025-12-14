import Link from 'next/link'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold text-white mb-4">
              Vamana <span className="text-blue-400">Motors</span>
            </h3>
            <p className="text-sm mb-4">
              Tata Motors Authorized Service Centre with 20+ years of excellence in Tiruvannamalai.
            </p>
            <div className="flex items-center space-x-2 text-sm">
              <div className="flex items-center">
                {[1, 2, 3, 4].map((star) => (
                  <svg
                    key={star}
                    className="w-4 h-4 text-yellow-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
                <svg className="w-4 h-4 text-yellow-400" viewBox="0 0 20 20">
                  <path
                    fill="currentColor"
                    d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0v15z"
                  />
                </svg>
              </div>
              <span className="text-white font-medium">4.2</span>
              <span className="text-slate-400">(72 reviews)</span>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
                <span className="text-sm">
                  Chettikula Medu St, Vengikkal<br />
                  Tiruvannamalai, Tamil Nadu 606601
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <a href="tel:+919443352995" className="text-sm hover:text-blue-400 transition-colors">
                  +91 94433 52995
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
                <div className="text-sm">
                  <div>Mon - Sat: 9:00 AM - 7:00 PM</div>
                  <div className="text-slate-400">Sunday: Closed</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <div className="space-y-2">
              <Link href="/services" className="block text-sm hover:text-blue-400 transition-colors">
                Our Services
              </Link>
              <Link href="/about" className="block text-sm hover:text-blue-400 transition-colors">
                About Us
              </Link>
              <Link href="/contact" className="block text-sm hover:text-blue-400 transition-colors">
                Get Quote
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-800 text-center text-sm text-slate-400">
          <p>&copy; {new Date().getFullYear()} Vamana Motors. All rights reserved. Tata Motors Authorized Service Centre.</p>
        </div>
      </div>
    </footer>
  )
}
