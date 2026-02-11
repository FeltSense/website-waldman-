'use client'

import Image from 'next/image'
import { Scale, Users, Award, MapPin } from 'lucide-react'

export default function About() {
  const stats = [
    { icon: Scale, value: '25+', label: 'Years Combined Experience' },
    { icon: Users, value: '1000+', label: 'Clients Represented' },
    { icon: Award, value: '95%', label: 'Success Rate' },
    { icon: MapPin, value: 'Local', label: 'Port Arthur Experts' },
  ]

  const values = [
    {
      title: 'Client-Centered Approach',
      description: 'We prioritize your needs and goals, ensuring you receive personalized attention and clear communication throughout your legal journey.',
    },
    {
      title: 'Local Knowledge',
      description: 'As Port Arthur natives, we understand the local legal landscape and have established relationships with courts and legal professionals in the area.',
    },
    {
      title: 'Proven Results',
      description: 'Our track record speaks for itself. We have successfully represented clients in a wide range of legal matters, from personal injury to business law.',
    },
  ]

  return (
    <section id="about" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
            Trusted Legal Partners in{' '}
            <span className="font-semibold text-primary-500">Port Arthur</span>
          </h2>
          <p className="text-xl text-gray-600 font-light leading-relaxed">
            For over two decades, Waldman & Smallwood Law Firm has been serving the Port Arthur community with integrity, expertise, and unwavering dedication to justice.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 mb-32">
          {/* Image */}
          <div className="relative h-[500px] lg:h-[600px] rounded-lg overflow-hidden shadow-md">
            <Image
              src="/images/about-background-1770826081663.png"
              alt="Waldman & Smallwood Law Firm office in Port Arthur, Texas"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          {/* Story Content */}
          <div className="flex flex-col justify-center">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">
              Our Story
            </h3>
            <div className="space-y-6 text-gray-600 leading-relaxed">
              <p>
                Founded on the principle that everyone deserves quality legal representation, Waldman & Smallwood Law Firm has grown from a small practice into one of Port Arthur's most respected legal teams.
              </p>
              <p>
                Our founders, seasoned attorneys with deep roots in the community, recognized the need for a law firm that combines sophisticated legal expertise with genuine care for clients. We believe that legal representation should be accessible, understandable, and always in your best interest.
              </p>
              <p>
                Today, we continue that mission by providing comprehensive legal services across multiple practice areas. Whether you're facing a personal injury claim, need business counsel, or require family law guidance, we bring the same commitment to excellence and personal attention that has defined our firm from day one.
              </p>
              <p className="text-primary-500 font-medium">
                We don't just represent clients—we stand beside them, fighting for their rights and protecting their interests every step of the way.
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center p-8 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors duration-300"
            >
              <stat.icon className="w-10 h-10 text-primary-500 mx-auto mb-4" strokeWidth={1.5} />
              <div className="text-4xl font-semibold text-gray-900 mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-gray-600 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Values */}
        <div>
          <h3 className="text-3xl font-light text-gray-900 mb-12 text-center">
            What Sets Us Apart
          </h3>
          <div className="grid md:grid-cols-3 gap-12">
            {values.map((value, index) => (
              <div key={index} className="text-center md:text-left">
                <h4 className="text-xl font-semibold text-gray-900 mb-4">
                  {value.title}
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Closing Statement */}
        <div className="mt-32 max-w-4xl mx-auto text-center">
          <p className="text-xl text-gray-700 leading-relaxed mb-8">
            When you choose Waldman & Smallwood Law Firm, you're choosing a partner who will stand by you through every challenge, celebrate every victory, and never stop fighting for the justice you deserve.
          </p>
          <a
            href="#contact"
            className="inline-block px-8 py-4 bg-primary-500 text-white font-medium rounded-lg hover:bg-primary-600 transition-colors duration-300 shadow-sm hover:shadow-md"
          >
            Schedule a Consultation
          </a>
        </div>
      </div>
    </section>
  )
}