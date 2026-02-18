'use client'

import { useState } from 'react'
import AnimatedSection from '@/components/shared/AnimatedSection'
import VideoModal from '@/components/shared/VideoModal'
import { motion } from 'framer-motion'
import Link from 'next/link'

const faqs = [
  {
    question: 'What age should children start orthodontic treatment?',
    answer: 'The American Association of Orthodontists recommends that children have their first orthodontic evaluation by age 7. However, treatment timing varies based on individual needs.',
  },
  {
    question: 'How long does orthodontic treatment typically take?',
    answer: 'Treatment duration varies depending on the complexity of the case, but typically ranges from 18 to 24 months. Your orthodontist will provide a personalized timeline during your consultation.',
  },
  {
    question: 'Are braces painful?',
    answer: 'Modern braces are more comfortable than ever. You may experience some mild discomfort for a few days after adjustments, but this is temporary and manageable with over-the-counter pain relief.',
  },
  {
    question: 'Can adults get braces?',
    answer: 'Absolutely! There is no age limit for orthodontic treatment. Many adults successfully undergo treatment with both traditional braces and clear aligners.',
  },
  {
    question: 'How often do I need to visit for adjustments?',
    answer: 'Typically, you will need to visit once a month for adjustments and progress checks. During the visiting orthodontist\'s monthly visit, all appointments are scheduled.',
  },
  {
    question: 'What is the difference between braces and clear aligners?',
    answer: 'Traditional braces use metal brackets and wires, while clear aligners are removable transparent trays. Both are effective; your orthodontist will recommend the best option for your specific needs.',
  },
]

export default function OrthodonticsPage() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null)
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index)
  }

  const videos = [
    { id: 'ORTHO_VIDEO_1', title: 'Understanding Orthodontic Treatment' },
    { id: 'ORTHO_VIDEO_2', title: 'Braces vs Clear Aligners' },
    { id: 'ORTHO_VIDEO_3', title: 'Life with Braces - Patient Experience' },
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-secondary/20 to-accent/10 relative overflow-hidden">
        {/* <!-- ORTHO HERO IMAGE --> */}
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="font-poppins text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                Orthodontic Services
              </h1>
              <p className="text-xl font-inter text-gray-600 leading-relaxed mb-8">
                Achieve the perfectly aligned smile you've always wanted with our expert orthodontic treatments
              </p>
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary text-lg"
                >
                  Schedule Consultation
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Visiting Orthodontist Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <AnimatedSection>
              <div className="relative">
                {/* <!-- ORTHO IMAGE --> */}
                <div className="aspect-[4/5] bg-gradient-to-br from-secondary/20 to-accent/20 rounded-custom overflow-hidden shadow-soft">
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    <svg className="w-32 h-32" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                </div>
                <motion.div
                  className="absolute -bottom-6 -right-6 w-48 h-48 bg-secondary/10 rounded-custom -z-10"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                />
              </div>
            </AnimatedSection>

            {/* Content */}
            <AnimatedSection delay={0.2}>
              <div>
                <span className="text-secondary font-poppins font-semibold text-sm uppercase tracking-wider">
                  Expert Orthodontist
                </span>
                
                <h2 className="font-poppins text-4xl font-bold text-gray-900 mt-4 mb-4">
                  {/* <!-- ORTHODONTIST NAME --> */}
                  [ORTHODONTIST NAME PLACEHOLDER]
                </h2>
                
                <p className="text-lg text-accent font-inter font-semibold mb-6">
                  Visiting Orthodontist - In Clinic Once a Month
                </p>
                
                <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-custom mb-6">
                  <p className="font-inter text-gray-700">
                    {/* <!-- ORTHO BIO --> */}
                    Our visiting orthodontist is a highly qualified specialist with extensive experience 
                    in treating both children and adults. With advanced training in modern orthodontic 
                    techniques and a patient-centered approach, they ensure every patient receives 
                    personalized care for optimal results.
                  </p>
                </div>

                <div className="space-y-3">
                  {[
                    'Specialized Training in Orthodontics',
                    'Years of Clinical Experience',
                    'Latest Treatment Techniques',
                    'Excellent Patient Outcomes'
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
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Services Offered */}
      <section className="section-padding bg-neutral">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-poppins text-4xl font-bold text-gray-900 mb-4">
              Orthodontic Treatments We Offer
            </h2>
            <p className="text-lg text-gray-600 font-inter max-w-2xl mx-auto">
              Comprehensive orthodontic solutions for all ages and needs
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Traditional Braces',
                description: 'Effective metal braces for complex alignment issues. Time-tested solution with excellent results.',
                features: ['Highly Effective', 'Cost-Effective', 'Suitable for All Cases', 'Proven Results'],
              },
              {
                title: 'Clear Aligners',
                description: 'Nearly invisible removable aligners for discreet orthodontic treatment. Perfect for adults and teens.',
                features: ['Virtually Invisible', 'Removable', 'Comfortable', 'No Food Restrictions'],
              },
              {
                title: 'Retainers',
                description: 'Post-treatment care to maintain your beautiful new smile. Essential for long-term success.',
                features: ['Maintains Results', 'Custom-Made', 'Comfortable Fit', 'Easy to Wear'],
              },
            ].map((service, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="card h-full"
                >
                  <h3 className="font-poppins text-2xl font-semibold text-gray-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="font-inter text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-gray-700 font-inter">
                        <svg className="w-5 h-5 text-secondary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Treatment Videos */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-poppins text-4xl font-bold text-gray-900 mb-4">
              Learn About Orthodontic Treatment
            </h2>
            <p className="text-lg text-gray-600 font-inter max-w-2xl mx-auto">
              Watch our educational videos to understand the treatment process
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {videos.map((video, index) => (
              <AnimatedSection key={video.id} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="card cursor-pointer"
                  onClick={() => setSelectedVideo(video.id)}
                >
                  <div className="relative aspect-video bg-gray-200 rounded-custom overflow-hidden mb-4">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        whileHover={{ scale: 1.2 }}
                        className="w-16 h-16 bg-accent/90 rounded-full flex items-center justify-center"
                      >
                        <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z"/>
                        </svg>
                      </motion.div>
                    </div>
                  </div>
                  <h3 className="font-poppins font-semibold text-gray-900">{video.title}</h3>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Before/After Slider would go here - similar to home page */}

      {/* FAQ Section */}
      <section className="section-padding bg-neutral">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-poppins text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600 font-inter max-w-2xl mx-auto">
              Get answers to common questions about orthodontic treatment
            </p>
          </AnimatedSection>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <AnimatedSection key={index} delay={index * 0.05}>
                <motion.div
                  initial={false}
                  className="card cursor-pointer"
                  onClick={() => toggleFaq(index)}
                >
                  <div className="flex justify-between items-center">
                    <h3 className="font-poppins text-lg font-semibold text-gray-900 pr-4">
                      {faq.question}
                    </h3>
                    <motion.div
                      animate={{ rotate: openFaqIndex === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex-shrink-0"
                    >
                      <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </motion.div>
                  </div>
                  <motion.div
                    initial={false}
                    animate={{ height: openFaqIndex === index ? 'auto' : 0, opacity: openFaqIndex === index ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="font-inter text-gray-600 pt-4 leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-secondary to-secondary/90 text-white">
        <div className="container-custom text-center">
          <AnimatedSection>
            <h2 className="font-poppins text-3xl md:text-4xl font-bold mb-6">
              Start Your Journey to a Perfect Smile
            </h2>
            <p className="text-xl font-inter mb-8 max-w-2xl mx-auto">
              Schedule a consultation with our visiting orthodontist today
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-secondary px-10 py-5 rounded-custom font-poppins font-semibold text-lg transition-all duration-300 hover:shadow-2xl"
              >
                Book Consultation
              </motion.button>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Video Modal */}
      {selectedVideo && (
        <VideoModal
          videoId={selectedVideo}
          isOpen={!!selectedVideo}
          onClose={() => setSelectedVideo(null)}
        />
      )}
    </div>
  )
}
