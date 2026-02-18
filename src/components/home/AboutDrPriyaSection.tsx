'use client'

import AnimatedSection from '@/components/shared/AnimatedSection'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function AboutDrPriyaSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <AnimatedSection>
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              {/* <!-- DR PRIYA IMAGE --> */}
              <div className="aspect-[4/5] bg-gradient-to-br from-accent/20 to-secondary/20 rounded-custom overflow-hidden shadow-soft">
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
              </div>
              <motion.div
                className="absolute -bottom-6 -right-6 w-48 h-48 bg-accent/10 rounded-custom -z-10"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              />
            </motion.div>
          </AnimatedSection>

          {/* Content */}
          <AnimatedSection delay={0.2}>
            <div>
              <motion.span 
                className="text-secondary font-poppins font-semibold text-sm uppercase tracking-wider"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                Meet Our Expert
              </motion.span>
              
              <h2 className="font-poppins text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6">
                Dr. Priya
              </h2>
              
              <p className="text-lg text-gray-600 font-inter mb-4">
                <span className="font-semibold text-accent">General Dentist</span> with a passion for creating healthy, beautiful smiles
              </p>
              
              <p className="text-gray-600 font-inter mb-4 leading-relaxed">
                Dr. Priya brings years of experience and expertise in comprehensive dental care. 
                Her gentle approach and commitment to patient comfort have made her a trusted 
                choice for families seeking quality dental treatment.
              </p>
              
              <p className="text-gray-600 font-inter mb-6 leading-relaxed">
                With advanced training in modern dental techniques and a dedication to continuing 
                education, Dr. Priya ensures every patient receives the highest standard of care 
                in a warm, welcoming environment.
              </p>

              <div className="space-y-3 mb-8">
                {[
                  'Comprehensive Dental Care',
                  'Patient-Centered Treatment',
                  'Advanced Dental Technology',
                  'Years of Clinical Excellence'
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-700 font-inter">{item}</span>
                  </motion.div>
                ))}
              </div>

              <Link href="/about">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-outline"
                >
                  Learn More About Dr. Priya
                </motion.button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
