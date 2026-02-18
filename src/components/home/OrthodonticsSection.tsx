'use client'

import AnimatedSection from '@/components/shared/AnimatedSection'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function OrthodonticsSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <AnimatedSection>
            <div>
              <span className="text-secondary font-poppins font-semibold text-sm uppercase tracking-wider">
                Specialized Care
              </span>
              
              <h2 className="font-poppins text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6">
                Expert Orthodontic Services
              </h2>
              
              <p className="text-lg text-gray-600 font-inter mb-6 leading-relaxed">
                Achieve the perfect smile you've always dreamed of with our professional orthodontic treatments. 
                From traditional braces to modern clear aligners, we offer comprehensive solutions for all ages.
              </p>

              <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-custom mb-6">
                <p className="font-inter text-gray-700">
                  <strong className="text-accent">Special Note:</strong> Orthodontic services are provided by our 
                  visiting orthodontist{' '}
                  <span className="font-semibold">
                    {/* <!-- VISITING ORTHODONTIST NAME --> */}
                    [ORTHODONTIST NAME PLACEHOLDER]
                  </span>{' '}
                  who visits our clinic once a month.
                </p>
              </div>

              <div className="space-y-4 mb-8">
                {[
                  { title: 'Traditional Braces', description: 'Effective metal braces for complex alignment cases' },
                  { title: 'Clear Aligners', description: 'Discreet, removable aligners for your convenience' },
                  { title: 'Retainers', description: 'Post-treatment care to maintain your beautiful smile' }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-accent/20 rounded-custom flex items-center justify-center">
                      <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-poppins font-semibold text-gray-900 mb-1">{item.title}</h4>
                      <p className="font-inter text-gray-600">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <Link href="/orthodontics">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary"
                >
                  Learn More About Orthodontics
                </motion.button>
              </Link>
            </div>
          </AnimatedSection>

          {/* Image */}
          <AnimatedSection delay={0.2}>
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              {/* <!-- VISITING ORTHODONTIST IMAGE --> */}
              <div className="aspect-[4/5] bg-gradient-to-br from-secondary/20 to-accent/20 rounded-custom overflow-hidden shadow-soft">
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <motion.div
                className="absolute -top-6 -left-6 w-48 h-48 bg-secondary/10 rounded-custom -z-10"
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              />
            </motion.div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
