'use client'

import Image from 'next/image'
import { Star } from 'lucide-react'

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Waldman & Smallwood handled my personal injury case with exceptional professionalism and care. They kept me informed every step of the way and secured a settlement that exceeded my expectations. I highly recommend their services.",
      name: "Robert Martinez",
      role: "Personal Injury Client",
      image: "/images/testimonial-testimonials-0-1770826064350.jpg",
      rating: 5
    },
    {
      quote: "After my accident, I was overwhelmed and didn't know where to turn. The team at Waldman & Smallwood made the entire process manageable. Their dedication and expertise gave me peace of mind during a difficult time.",
      name: "Sarah Thompson",
      role: "Auto Accident Client",
      role: "Business Law Client",
      image: "/images/testimonial-testimonials-0-1770826065178.jpg",
      rating: 5
    },
    {
      quote: "I've worked with several attorneys over the years, but none compare to Waldman & Smallwood. Their local knowledge of Port Arthur and genuine commitment to their clients sets them apart. They truly care about the outcome.",
      name: "James Wilson",
      role: "Estate Planning Client",
      image: "/images/testimonial-testimonials-0-1770826065763.jpg",
      rating: 5
    }
  ]

  return (
    <section id="testimonials" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-20">
          <h2 className="text-4xl font-light text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-gray-600 font-light">
            Real experiences from clients we've had the privilege to serve
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-sm p-8 hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-primary-500 text-primary-500"
                  />
                ))}
              </div>

              <blockquote className="text-gray-700 font-light leading-relaxed mb-8">
                "{testimonial.quote}"
              </blockquote>

              <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
                <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-600 font-light">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-gray-600 font-light">
            Join the many satisfied clients who have trusted us with their legal needs
          </p>
        </div>
      </div>
    </section>
  )
}