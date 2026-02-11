'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Phone, ArrowRight } from 'lucide-react'

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-hero-1770826071706.png"
          alt="Waldman & Smallwood Law Firm - Professional Legal Representation"
          fill
          priority
          className="object-cover"
          sizes="100vw"
          quality={90}
        />
        <div className="absolute inset-0 bg-slate-900/75"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-32">
        <div className="max-w-4xl">
          {/* Animated Headline */}
          <h1
            className={`text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-light text-white leading-tight mb-8 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Experienced legal representation you can{' '}
            <span className="font-semibold text-primary-400">trust</span> in Port Arthur, Texas
          </h1>

          {/* Subheadline */}
          <p
            className={`text-lg sm:text-xl lg:text-2xl text-slate-200 font-light leading-relaxed mb-12 max-w-3xl transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Waldman & Smallwood Law Firm provides dedicated, personalized legal services with a proven track record of success. Your case matters to us.
          </p>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row gap-4 transition-all duration-1000 delay-400 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Primary CTA */}
            <a
              href="tel:+18008339151"
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-accent-500 text-white text-lg font-medium rounded-sm hover:bg-accent-600 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <Phone className="w-5 h-5" />
              <span>Call Now: +1 800-833-9151</span>
            </a>

            {/* Secondary CTA */}
            <Link
              href="#features"
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-white/10 backdrop-blur-sm text-white text-lg font-medium rounded-sm hover:bg-white/20 transition-all duration-300 border border-white/20 hover:border-white/40"
            >
              <span>Learn More</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>

          {/* Trust Indicators */}
          <div
            className={`mt-16 pt-12 border-t border-white/20 transition-all duration-1000 delay-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="flex flex-wrap gap-12 text-slate-300">
              <div>
                <div className="text-3xl font-light text-white mb-1">25+</div>
                <div className="text-sm font-light">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-light text-white mb-1">1000+</div>
                <div className="text-sm font-light">Cases Handled</div>
              </div>
              <div>
                <div className="text-3xl font-light text-white mb-1">Local</div>
                <div className="text-sm font-light">Port Arthur Experts</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gradient Fade at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent z-10"></div>
    </section>
  )
}