'use client'

import { Star, MapPin, Users, Phone, Scale, Building2 } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

interface FeatureCardProps {
  icon: React.ReactNode
  title: string
  description: string
  imagePath?: string
}

function FeatureCard({ icon, title, description, imagePath }: FeatureCardProps) {
  const [imageError, setImageError] = useState(false)

  return (
    <div className="group relative bg-white rounded-lg p-8 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
      {imagePath && !imageError && (
        <div className="absolute inset-0 overflow-hidden rounded-lg opacity-0 group-hover:opacity-5 transition-opacity duration-300">
          <Image
            src={imagePath}
            alt=""
            fill
            className="object-cover"
            onError={() => setImageError(true)}
          />
        </div>
      )}
      <div className="relative z-10">
        <div className="w-12 h-12 rounded-lg bg-primary-50 text-primary-500 flex items-center justify-center mb-6 transition-colors duration-300 group-hover:bg-primary-500 group-hover:text-white">
          {icon}
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-3">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
      </div>
    </div>
  )
}

export default function Features() {
  const features = [
    {
      icon: <Star className="w-6 h-6" />,
      title: '5.0/5 Google Rating',
      description: 'Our proven track record speaks for itself. Clients consistently rate us five stars for our dedication, communication, and results.',
      imagePath: '/images/services-feature-1770826071376.png'
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Local Expertise',
      description: 'Deep roots in Port Arthur and Southeast Texas. We understand the local legal landscape and have established relationships throughout the community.',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Personalized Attention',
      description: 'Every case receives individual focus. You\'ll work directly with experienced attorneys who take time to understand your unique situation.',
      imagePath: '/images/services-feature-1770826073608.png'
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Free Initial Consultation',
      description: 'No obligation, no pressure. Discuss your legal matter with us at no cost and get clarity on your options moving forward.',
    },
    {
      icon: <Scale className="w-6 h-6" />,
      title: 'Decades of Experience',
      description: 'Our attorneys bring extensive combined experience across multiple practice areas, ensuring knowledgeable representation.',
    },
    {
      icon: <Building2 className="w-6 h-6" />,
      title: 'Comprehensive Services',
      description: 'From family law to business matters, criminal defense to personal injury—access diverse legal expertise under one trusted roof.',
    }
  ]

  return (
    <section id="features" className="py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-20">
          <h2 className="text-4xl sm:text-5xl font-semibold text-gray-900 mb-6">
            Why Choose Waldman & Smallwood Law Firm
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            When your legal matter demands experienced counsel and personalized attention, our firm delivers both with a commitment to excellence that has earned the trust of Southeast Texas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              imagePath={feature.imagePath}
            />
          ))}
        </div>
      </div>
    </section>
  )
}