'use client'

import AnimatedSection from '@/components/shared/AnimatedSection'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function AboutPage() {
  const qualifications = [
    'Bachelor of Dental Surgery (BDS)',
    'Advanced Training in Cosmetic Dentistry',
    'Certified in Pain-Free Dental Procedures',
    'Member of Indian Dental Association',
  ]

  const expertise = [
    { title: 'General Dentistry', years: '15+' },
    { title: 'Cosmetic Procedures', years: '12+' },
    { title: 'Root Canal Therapy', years: '15+' },
    { title: 'Pediatric Dentistry', years: '10+' },
  ]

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
                Meet Dr. Priya
              </h1>
              <p className="text-xl font-inter text-gray-600 leading-relaxed">
                Your Partner in Achieving Optimal Oral Health and a Beautiful Smile
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main About Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <AnimatedSection>
              <div className="relative">
                {/* <!-- DR PRIYA IMAGE --> */}
                <div className="aspect-[4/5] bg-gradient-to-br from-accent/20 to-secondary/20 rounded-custom overflow-hidden shadow-soft">
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    <svg className="w-32 h-32" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Content */}
            <AnimatedSection delay={0.2}>
              <div>
                <h2 className="font-poppins text-4xl font-bold text-gray-900 mb-6">
                  A Passion for Dental Excellence
                </h2>
                
                <p className="text-lg text-gray-600 font-inter mb-4 leading-relaxed">
                  Dr. Priya is a highly skilled and compassionate general dentist with over 15 years of 
                  experience in providing comprehensive dental care. Her gentle approach and attention 
                  to detail have helped thousands of patients overcome their dental anxieties and achieve 
                  beautiful, healthy smiles.
                </p>
                
                <p className="text-gray-600 font-inter mb-4 leading-relaxed">
                  With a commitment to staying at the forefront of dental technology and techniques, 
                  Dr. Priya regularly attends continuing education courses and professional development 
                  programs. This dedication ensures that her patients receive the most advanced and 
                  effective treatments available.
                </p>
                
                <p className="text-gray-600 font-inter mb-6 leading-relaxed">
                  Dr. Priya believes in a patient-centered approach, taking the time to understand each 
                  patient's unique needs, concerns, and goals. She is known for her ability to explain 
                  complex dental procedures in simple terms, ensuring her patients feel informed and 
                  empowered about their treatment decisions.
                </p>

                <Link href="/contact">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-primary"
                  >
                    Book an Appointment
                  </motion.button>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Qualifications Section */}
      <section className="section-padding bg-neutral">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-poppins text-4xl font-bold text-gray-900 mb-4">
              Education & Qualifications
            </h2>
            <p className="text-lg text-gray-600 font-inter max-w-2xl mx-auto">
              Committed to excellence through continuous learning and professional development
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {qualifications.map((qual, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="card flex items-center gap-4"
                >
                  <div className="w-12 h-12 bg-accent/20 rounded-custom flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="font-inter text-gray-700 font-medium">{qual}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-poppins text-4xl font-bold text-gray-900 mb-4">
              Areas of Expertise
            </h2>
            <p className="text-lg text-gray-600 font-inter max-w-2xl mx-auto">
              Years of dedicated practice in specialized dental procedures
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {expertise.map((item, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="card text-center"
                >
                  <div className="text-5xl font-poppins font-bold text-accent mb-3">
                    {item.years}
                  </div>
                  <h3 className="font-poppins text-xl font-semibold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="font-inter text-gray-600 text-sm mt-2">Years of Experience</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section-padding bg-gradient-to-br from-accent to-accent/90 text-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <AnimatedSection>
              <h2 className="font-poppins text-4xl font-bold mb-6">
                Our Philosophy
              </h2>
              <p className="text-xl font-inter leading-relaxed mb-8">
                "Every patient deserves compassionate care, honest communication, and treatments 
                that are tailored to their individual needs. My goal is not just to treat dental 
                problems, but to build lasting relationships based on trust and to help each patient 
                achieve and maintain optimal oral health for life."
              </p>
              <p className="text-2xl font-poppins italic">- Dr. Priya</p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-neutral">
        <div className="container-custom text-center">
          <AnimatedSection>
            <h2 className="font-poppins text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Ready to Experience World-Class Dental Care?
            </h2>
            <p className="text-lg text-gray-600 font-inter mb-8 max-w-2xl mx-auto">
              Schedule your appointment today and discover why patients trust Dr. Priya for their dental needs.
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary text-lg"
              >
                Book Your Appointment
              </motion.button>
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
