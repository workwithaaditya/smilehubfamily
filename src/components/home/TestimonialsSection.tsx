'use client'

import { useState } from 'react'
import AnimatedSection from '@/components/shared/AnimatedSection'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'

const testimonials = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    location: 'Delhi',
    rating: 5,
    text: 'Dr. Priya is absolutely wonderful! She made my root canal treatment completely painless. The clinic is modern, clean, and the staff is very friendly. Highly recommended!',
    image: '/testimonial-1.jpg',
    treatment: 'Root Canal Treatment'
  },
  {
    id: 2,
    name: 'Priya Sharma',
    location: 'Mumbai',
    rating: 5,
    text: 'I was always scared of dentists, but Smile Hub Family changed everything. The team is so caring and patient. My smile makeover exceeded all my expectations!',
    image: '/testimonial-2.jpg',
    treatment: 'Smile Makeover'
  },
  {
    id: 3,
    name: 'Amit Patel',
    location: 'Bangalore',
    rating: 5,
    text: 'The orthodontic treatment for my daughter was excellent. The visiting orthodontist is highly skilled and the results are amazing. Thank you Smile Hub Family!',
    image: '/testimonial-3.jpg',
    treatment: 'Orthodontic Treatment'
  },
  {
    id: 4,
    name: 'Sneha Reddy',
    location: 'Hyderabad',
    rating: 5,
    text: 'Best dental clinic I have visited. Dr. Priya takes time to explain everything and makes sure you are comfortable. The clinic follows strict hygiene protocols.',
    image: '/testimonial-4.jpg',
    treatment: 'General Dentistry'
  },
]

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="section-padding bg-neutral">
      <div className="container-custom">
        <AnimatedSection className="text-center mb-16">
          <span className="text-secondary font-poppins font-semibold text-sm uppercase tracking-wider">
            Patient Testimonials
          </span>
          <h2 className="font-poppins text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6">
            What Our Patients Say
          </h2>
          <p className="text-lg text-gray-600 font-inter max-w-2xl mx-auto">
            Don't just take our word for it. Hear from our satisfied patients about their experience at Smile Hub Family.
          </p>
        </AnimatedSection>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="card p-10 md:p-12"
              >
                {/* Rating Stars */}
                <div className="flex justify-center mb-6">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-6 h-6 text-yellow-400 fill-current"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="font-inter text-xl text-gray-700 text-center mb-8 leading-relaxed italic">
                  "{testimonials[currentIndex].text}"
                </p>

                {/* Patient Info */}
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-accent/20 to-secondary/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <svg className="w-10 h-10 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <h4 className="font-poppins text-xl font-semibold text-gray-900">
                    {testimonials[currentIndex].name}
                  </h4>
                  <p className="font-inter text-gray-600">{testimonials[currentIndex].location}</p>
                  <p className="font-inter text-sm text-accent mt-2">
                    {testimonials[currentIndex].treatment}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex justify-center gap-4 mt-8">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={prevTestimonial}
                className="w-12 h-12 bg-white rounded-full shadow-soft flex items-center justify-center hover:bg-accent hover:text-white transition-colors"
                aria-label="Previous testimonial"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={nextTestimonial}
                className="w-12 h-12 bg-white rounded-full shadow-soft flex items-center justify-center hover:bg-accent hover:text-white transition-colors"
                aria-label="Next testimonial"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </motion.button>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentIndex ? 'bg-accent w-8' : 'bg-gray-300'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* View All Button */}
        <AnimatedSection delay={0.4} className="text-center mt-12">
          <Link href="/testimonials">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-outline"
            >
              View All Testimonials
            </motion.button>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  )
}
