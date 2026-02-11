'use client'

import Link from 'next/link'
import { Phone, MapPin } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-semibold text-xl mb-4">
              Waldman & Smallwood Law Firm
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed max-w-md mb-6">
              Experienced legal representation you can trust in Port Arthur, Texas. 
              We provide dedicated, personalized legal services with a proven track record of success.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-medium text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li>
                <Link 
                  href="#services" 
                  className="text-slate-400 hover:text-primary-400 transition-colors text-sm"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link 
                  href="#about" 
                  className="text-slate-400 hover:text-primary-400 transition-colors text-sm"
                >
                  About
                </Link>
              </li>
              <li>
                <Link 
                  href="#contact" 
                  className="text-slate-400 hover:text-primary-400 transition-colors text-sm"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-white font-medium text-sm uppercase tracking-wider mb-4">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li>
                <a 
                  href="tel:+18008339151" 
                  className="flex items-start gap-3 text-slate-400 hover:text-primary-400 transition-colors group"
                >
                  <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 group-hover:text-primary-400" />
                  <span className="text-sm">+1 800-833-9151</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-slate-400">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <address className="text-sm not-italic leading-relaxed">
                    221 U.S. 69 Access Rd Suite 100,<br />
                    Nederland, TX 77627, USA
                  </address>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">
              © {currentYear} Waldman & Smallwood Law Firm. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link 
                href="#privacy" 
                className="text-slate-500 hover:text-slate-300 transition-colors text-sm"
              >
                Privacy Policy
              </Link>
              <Link 
                href="#terms" 
                className="text-slate-500 hover:text-slate-300 transition-colors text-sm"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}