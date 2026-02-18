'use client'

import { useState } from 'react'
import AnimatedSection from '@/components/shared/AnimatedSection'
import { motion } from 'framer-motion'
import {
  ReactCompareSlider,
  ReactCompareSliderImage,
} from 'react-compare-slider'

export default function BeforeAfterSection() {
  const beforeAfterCases = [
    {
      id: 1,
      title: 'Smile Makeover',
      before: '/placeholder-before-1.jpg',
      after: '/placeholder-after-1.jpg',
    },
    {
      id: 2,
      title: 'Teeth Whitening',
      before: '/placeholder-before-2.jpg',
      after: '/placeholder-after-2.jpg',
    },
    {
      id: 3,
      title: 'Orthodontic Treatment',
      before: '/placeholder-before-3.jpg',
      after: '/placeholder-after-3.jpg',
    },
  ]

  const [activeCase, setActiveCase] = useState(0)

  return (
    <section className="section-padding bg-gradient-to-br from-accent/5 to-secondary/5">
      <div className="container-custom">
        <AnimatedSection className="text-center mb-16">
          <span className="text-secondary font-poppins font-semibold text-sm uppercase tracking-wider">
            Real Results
          </span>
          <h2 className="font-poppins text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6">
            See The Transformation
          </h2>
          <p className="text-lg text-gray-600 font-inter max-w-2xl mx-auto">
            Witness the life-changing results of our dental treatments. Your smile transformation is our success story.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="max-w-4xl mx-auto">
            {/* Case Title */}
            <h3 className="font-poppins text-2xl font-semibold text-center text-gray-900 mb-8">
              {beforeAfterCases[activeCase].title}
            </h3>

            {/* Slider */}
            <div className="rounded-custom overflow-hidden shadow-hover mb-8">
              {/* <!-- BEFORE AFTER IMAGES --> */}
              <div className="aspect-[16/10] bg-gradient-to-br from-gray-200 to-gray-300 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <svg className="w-16 h-16 mx-auto text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="text-gray-500 font-inter">Before & After Image Placeholder</p>
                    <p className="text-sm text-gray-400 mt-1">Drag slider to compare</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Case Selector */}
            <div className="flex justify-center gap-4 flex-wrap">
              {beforeAfterCases.map((item, index) => (
                <motion.button
                  key={item.id}
                  onClick={() => setActiveCase(index)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-6 py-3 rounded-custom font-inter font-medium transition-all ${
                    activeCase === index
                      ? 'bg-accent text-white shadow-hover'
                      : 'bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {item.title}
                </motion.button>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Note */}
        <AnimatedSection delay={0.4} className="text-center mt-12">
          <p className="text-gray-500 font-inter text-sm">
            * Individual results may vary. Photos are of actual patients who consented to their use.
          </p>
        </AnimatedSection>
      </div>
    </section>
  )
}
