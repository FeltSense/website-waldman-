'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Scale, Users, FileText, Building, Shield, Briefcase } from 'lucide-react'

const services = [
  {
    icon: Scale,
    title: 'Personal Injury',
    description: 'Comprehensive representation for accident victims, including auto accidents, workplace injuries, and medical malpractice cases.',
  },
  {
    icon: Briefcase,
    title: 'Business Law',
    description: 'Strategic counsel for business formation, contracts, disputes, and transactions to protect your commercial interests.',
  },
  {
    icon: FileText,
    title: 'Estate Planning',
    description: 'Thoughtful planning for your legacy, including wills, trusts, probate administration, and asset protection.',
  },
  {
    icon: Building,
    title: 'Real Estate',
    description: 'Expert guidance through property transactions, title disputes, zoning issues, and commercial real estate matters.',
  },
  {
    icon: Users,
    title: 'Family Law',
    description: 'Compassionate support through divorce, custody matters, adoption, and other sensitive family legal issues.',
  },
  {
    icon: Shield,
    title: 'Criminal Defense',
    description: 'Aggressive defense representation protecting your rights and freedom in misdemeanor and felony cases.',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="text-sm font-semibold text-primary-500 tracking-wide uppercase mb-4">
            Practice Areas
          </h2>
          <p className="text-5xl font-light text-gray-900 mb-6">
            Comprehensive Legal Services
          </p>
          <p className="text-xl text-gray-600 font-light leading-relaxed">
            With decades of combined experience serving Port Arthur and Southeast Texas, we provide dedicated legal representation across a wide range of practice areas.
          </p>
        </div>

        <div className="mt-24 grid lg:grid-cols-2 gap-16 items-start">
          <div className="grid gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <div
                  key={index}
                  className="group cursor-pointer"
                >
                  <div className="flex gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-lg bg-primary-50 flex items-center justify-center group-hover:bg-primary-100 transition-colors">
                        <Icon className="w-6 h-6 text-primary-500" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary-500 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 font-light leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="lg:sticky lg:top-8">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-md">
              <Image
                src="/images/services-feature-1770826081481.png"
                alt="Legal consultation at Waldman & Smallwood Law Firm"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="mt-12 p-8 bg-gray-50 rounded-xl">
              <p className="text-sm font-semibold text-primary-500 tracking-wide uppercase mb-3">
                Need Legal Guidance?
              </p>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Schedule a Consultation
              </h3>
              <p className="text-gray-600 font-light mb-6 leading-relaxed">
                Every case is unique. Let's discuss your situation and determine the best path forward together.
              </p>
              <Link
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3 bg-primary-500 text-white font-medium rounded-lg hover:bg-primary-600 transition-colors w-full sm:w-auto"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-32 pt-16 border-t border-gray-200">
          <div className="grid md:grid-cols-3 gap-12">
            <div>
              <p className="text-4xl font-light text-gray-900 mb-2">25+</p>
              <p className="text-gray-600 font-light">Years Combined Experience</p>
            </div>
            <div>
              <p className="text-4xl font-light text-gray-900 mb-2">1,000+</p>
              <p className="text-gray-600 font-light">Cases Successfully Resolved</p>
            </div>
            <div>
              <p className="text-4xl font-light text-gray-900 mb-2">100%</p>
              <p className="text-gray-600 font-light">Committed to Client Success</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}