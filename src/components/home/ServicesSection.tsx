'use client'

import AnimatedSection from '@/components/shared/AnimatedSection'
import { motion } from 'framer-motion'
import Link from 'next/link'

const services = [
  {
    title: 'General Dentistry',
    description: 'Comprehensive oral health care including check-ups, cleanings, and preventive treatments.',
    icon: '🦷',
    href: '/services#general'
  },
  {
    title: 'Root Canal',
    description: 'Pain-free root canal treatment using advanced techniques to save your natural teeth.',
    icon: '💉',
    href: '/services#root-canal'
  },
  {
    title: 'Smile Makeover',
    description: 'Transform your smile with cosmetic procedures tailored to your unique needs.',
    icon: '✨',
    href: '/services#smile-makeover'
  },
  {
    title: 'Kids Dentistry',
    description: 'Gentle, child-friendly dental care creating positive experiences for young patients.',
    icon: '👶',
    href: '/services#kids'
  },
  {
    title: 'Braces & Aligners',
    description: 'Orthodontic solutions provided by our visiting orthodontist for perfect alignment.',
    icon: '🦷',
    href: '/orthodontics'
  },
  {
    title: 'Teeth Cleaning',
    description: 'Professional dental cleaning for optimal oral health and a brighter smile.',
    icon: '🪥',
    href: '/services#cleaning'
  },
]

export default function ServicesSection() {
  return (
    <section className="section-padding bg-neutral">
      <div className="container-custom">
        <AnimatedSection className="text-center mb-16">
          <span className="text-secondary font-poppins font-semibold text-sm uppercase tracking-wider">
            Our Services
          </span>
          <h2 className="font-poppins text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6">
            Comprehensive Dental Care
          </h2>
          <p className="text-lg text-gray-600 font-inter max-w-2xl mx-auto">
            From routine check-ups to advanced cosmetic procedures, we offer a complete range 
            of dental services for the entire family.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <Link href={service.href}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="card h-full cursor-pointer group"
                >
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="font-poppins text-2xl font-semibold text-gray-900 mb-3 group-hover:text-accent transition-colors">
                    {service.title}
                  </h3>
                  <p className="font-inter text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                  <motion.div 
                    className="mt-4 flex items-center text-accent font-inter font-semibold"
                    whileHover={{ x: 5 }}
                  >
                    Learn More
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.div>
                </motion.div>
              </Link>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.6} className="text-center mt-12">
          <Link href="/services">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
            >
              View All Services
            </motion.button>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  )
}
