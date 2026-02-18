'use client'

import AnimatedSection from '@/components/shared/AnimatedSection'
import AnimatedCounter from '@/components/shared/AnimatedCounter'
import { motion } from 'framer-motion'

const stats = [
  { number: 1000, suffix: '+', label: 'Happy Patients' },
  { number: 15, suffix: '+', label: 'Years Experience' },
  { number: 50, suffix: '+', label: 'Treatments Per Week' },
  { number: 98, suffix: '%', label: 'Success Rate' },
]

export default function StatisticsSection() {
  return (
    <section className="section-padding bg-gradient-to-br from-accent to-accent/90 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <AnimatedSection className="text-center mb-16">
          <h2 className="font-poppins text-4xl md:text-5xl font-bold mb-6">
            Trusted by Thousands of Patients
          </h2>
          <p className="text-xl font-inter max-w-2xl mx-auto opacity-90">
            Our commitment to excellence and patient satisfaction speaks through our numbers
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <AnimatedCounter
                  end={stat.number}
                  suffix={stat.suffix}
                />
                <p className="font-inter text-xl mt-4 opacity-90">{stat.label}</p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          {[
            {
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              ),
              title: 'Safe & Sterile',
              description: 'Highest standards of sterilization and safety protocols'
            },
            {
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ),
              title: 'Convenient Hours',
              description: 'Flexible scheduling including evening appointments'
            },
            {
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ),
              title: 'Patient Comfort',
              description: 'Gentle care focused on your comfort and wellbeing'
            }
          ].map((feature, index) => (
            <AnimatedSection key={index} delay={0.4 + index * 0.1}>
              <div className="text-center">
                <div className="inline-block p-4 bg-white/20 rounded-custom mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-poppins text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="font-inter opacity-90">{feature.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
