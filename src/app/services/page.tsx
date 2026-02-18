'use client'

import AnimatedSection from '@/components/shared/AnimatedSection'
import { motion } from 'framer-motion'
import Link from 'next/link'

const services = [
  {
    id: 'general',
    title: 'General Dentistry',
    icon: '🦷',
    description: 'Comprehensive oral health care for the entire family',
    features: [
      'Regular Check-ups & Examinations',
      'Professional Teeth Cleaning',
      'Cavity Fillings',
      'Dental X-Rays',
      'Oral Cancer Screening',
      'Preventive Care Education',
    ],
    longDescription: 'Our general dentistry services form the foundation of good oral health. We provide thorough examinations, professional cleanings, and preventive care to keep your smile healthy and beautiful.',
  },
  {
    id: 'root-canal',
    title: 'Root Canal Treatment',
    icon: '💉',
    description: 'Pain-free treatment to save your natural teeth',
    features: [
      'Advanced Painless Techniques',
      'Single Sitting Procedures',
      'Precision Endodontic Treatment',
      'Post-Treatment Care',
      'High Success Rate',
      'Digital X-Ray Guidance',
    ],
    longDescription: 'Our root canal treatments are performed using the latest techniques and technology, ensuring a comfortable, pain-free experience while saving your natural tooth.',
  },
  {
    id: 'smile-makeover',
    title: 'Smile Makeover',
    icon: '✨',
    description: 'Transform your smile with cosmetic dentistry',
    features: [
      'Teeth Whitening',
      'Dental Veneers',
      'Cosmetic Bonding',
      'Smile Design',
      'Gum Contouring',
      'Complete Smile Transformation',
    ],
    longDescription: 'Achieve the smile you\'ve always dreamed of with our comprehensive smile makeover services. We combine art and science to create beautiful, natural-looking results.',
  },
  {
    id: 'kids',
    title: 'Kids Dentistry',
    icon: '👶',
    description: 'Gentle dental care for children',
    features: [
      'Child-Friendly Environment',
      'Preventive Care',
      'Dental Sealants',
      'Fluoride Treatments',
      'Cavity Treatment',
      'Behavior Management',
    ],
    longDescription: 'We specialize in making dental visits fun and stress-free for children. Our gentle approach helps kids develop positive attitudes toward dental care.',
  },
  {
    id: 'cleaning',
    title: 'Professional Teeth Cleaning',
    icon: '🪥',
    description: 'Deep cleaning for optimal oral health',
    features: [
      'Plaque & Tartar Removal',
      'Scaling & Polishing',
      'Stain Removal',
      'Gum Disease Prevention',
      'Fresh Breath Treatment',
      'Oral Hygiene Guidance',
    ],
    longDescription: 'Regular professional cleaning is essential for maintaining healthy teeth and gums. Our thorough cleaning removes buildup that regular brushing can\'t reach.',
  },
  {
    id: 'braces',
    title: 'Braces & Aligners',
    icon: '🦷',
    description: 'Orthodontic solutions for perfect alignment',
    features: [
      'Traditional Metal Braces',
      'Clear Aligners',
      'Retainers',
      'Bite Correction',
      'Periodic Adjustments',
      'Post-Treatment Care',
    ],
    longDescription: 'Achieve perfectly aligned teeth with our orthodontic treatments. Provided by our visiting orthodontist who brings years of specialized expertise.',
  },
]

export default function ServicesPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-accent/10 to-secondary/10">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="font-poppins text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                Our Services
              </h1>
              <p className="text-xl font-inter text-gray-600 leading-relaxed">
                Comprehensive dental care tailored to your unique needs. From preventive care 
                to advanced cosmetic procedures, we're here for every stage of your dental journey.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          {services.map((service, index) => (
            <div
              key={service.id}
              id={service.id}
              className={`mb-20 last:mb-0 ${index % 2 === 0 ? '' : ''}`}
            >
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 0 ? '' : 'lg:grid-flow-dense'
              }`}>
                {/* Content */}
                <AnimatedSection className={index % 2 === 0 ? '' : 'lg:col-start-2'}>
                  <div>
                    <div className="text-6xl mb-4">{service.icon}</div>
                    <h2 className="font-poppins text-4xl font-bold text-gray-900 mb-4">
                      {service.title}
                    </h2>
                    <p className="text-xl text-accent font-inter font-semibold mb-4">
                      {service.description}
                    </p>
                    <p className="text-gray-600 font-inter mb-6 leading-relaxed">
                      {service.longDescription}
                    </p>

                    <h3 className="font-poppins text-xl font-semibold text-gray-900 mb-4">
                      What's Included:
                    </h3>
                    <div className="space-y-3 mb-6">
                      {service.features.map((feature, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: idx * 0.05 }}
                          className="flex items-center gap-3"
                        >
                          <div className="w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                            <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <span className="text-gray-700 font-inter">{feature}</span>
                        </motion.div>
                      ))}
                    </div>

                    <Link href="/contact">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="btn-primary"
                      >
                        Book This Service
                      </motion.button>
                    </Link>
                  </div>
                </AnimatedSection>

                {/* Image */}
                <AnimatedSection delay={0.2} className={index % 2 === 0 ? '' : 'lg:col-start-1 lg:row-start-1'}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                    className="card p-0 overflow-hidden"
                  >
                    <div className="aspect-[4/3] bg-gradient-to-br from-accent/10 to-secondary/10 flex items-center justify-center">
                      <div className="text-8xl">{service.icon}</div>
                    </div>
                  </motion.div>
                </AnimatedSection>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-neutral">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-poppins text-4xl font-bold text-gray-900 mb-4">
              Why Choose Smile Hub Family?
            </h2>
            <p className="text-lg text-gray-600 font-inter max-w-2xl mx-auto">
              Experience the difference of patient-centered dental care
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Expert Care',
                description: 'Experienced professionals with advanced training',
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                ),
              },
              {
                title: 'Modern Technology',
                description: 'Latest equipment for accurate diagnosis and treatment',
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                ),
              },
              {
                title: 'Patient Comfort',
                description: 'Gentle techniques and a welcoming environment',
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                ),
              },
            ].map((item, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="card text-center"
                >
                  <div className="inline-block p-4 bg-accent/20 rounded-custom mb-4 text-accent">
                    {item.icon}
                  </div>
                  <h3 className="font-poppins text-xl font-semibold text-gray-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="font-inter text-gray-600">{item.description}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-accent to-accent/90 text-white">
        <div className="container-custom text-center">
          <AnimatedSection>
            <h2 className="font-poppins text-3xl md:text-4xl font-bold mb-6">
              Ready to Transform Your Smile?
            </h2>
            <p className="text-xl font-inter mb-8 max-w-2xl mx-auto">
              Book your appointment today and experience the Smile Hub Family difference
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-accent px-10 py-5 rounded-custom font-poppins font-semibold text-lg transition-all duration-300 hover:shadow-2xl"
              >
                Book an Appointment
              </motion.button>
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
