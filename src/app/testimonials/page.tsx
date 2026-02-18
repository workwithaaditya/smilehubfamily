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
    text: 'Dr. Priya is absolutely wonderful! She made my root canal treatment completely painless. The clinic is modern, clean, and the staff is very friendly. I was initially very nervous about the procedure, but Dr. Priya explained everything clearly and made me feel comfortable throughout. Highly recommended!',
    image: '/testimonial-1.jpg',
    treatment: 'Root Canal Treatment',
    date: 'January 2026'
  },
  {
    id: 2,
    name: 'Priya Sharma',
    location: 'Mumbai',
    rating: 5,
    text: 'I was always scared of dentists, but Smile Hub Family changed everything. The team is so caring and patient. My smile makeover exceeded all my expectations! The transformation has boosted my confidence tremendously. Thank you to the entire team!',
    image: '/testimonial-2.jpg',
    treatment: 'Smile Makeover',
    date: 'December 2025'
  },
  {
    id: 3,
    name: 'Amit Patel',
    location: 'Bangalore',
    rating: 5,
    text: 'The orthodontic treatment for my daughter was excellent. The visiting orthodontist is highly skilled and the results are amazing. My daughter now has a beautiful, confident smile. Thank you Smile Hub Family for the wonderful care!',
    image: '/testimonial-3.jpg',
    treatment: 'Orthodontic Treatment',
    date: 'November 2025'
  },
  {
    id: 4,
    name: 'Sneha Reddy',
    location: 'Hyderabad',
    rating: 5,
    text: 'Best dental clinic I have visited. Dr. Priya takes time to explain everything and makes sure you are comfortable. The clinic follows strict hygiene protocols which gave me peace of mind. Professional yet warm atmosphere.',
    image: '/testimonial-4.jpg',
    treatment: 'General Dentistry',
    date: 'October 2025'
  },
  {
    id: 5,
    name: 'Vikram Singh',
    location: 'Pune',
    rating: 5,
    text: 'I got my teeth whitening done here and the results are fantastic! The procedure was quick, painless, and the staff was very professional. My teeth are several shades whiter now. Excellent value for money.',
    image: '/testimonial-5.jpg',
    treatment: 'Teeth Whitening',
    date: 'September 2025'
  },
  {
    id: 6,
    name: 'Kavita Menon',
    location: 'Chennai',
    rating: 5,
    text: 'Very happy with my child\'s dental experience here. The staff is patient and gentle with kids. My son actually looks forward to his dental visits now! The kids-friendly environment makes all the difference.',
    image: '/testimonial-6.jpg',
    treatment: 'Pediatric Dentistry',
    date: 'August 2025'
  },
  {
    id: 7,
    name: 'Rohit Malhotra',
    location: 'Jaipur',
    rating: 5,
    text: 'Got my braces removed last month and I couldn\'t be happier with my new smile! The entire journey was smooth and the orthodontist was always available to address any concerns. Worth every penny!',
    image: '/testimonial-7.jpg',
    treatment: 'Braces',
    date: 'July 2025'
  },
  {
    id: 8,
    name: 'Nisha Agarwal',
    location: 'Kolkata',
    rating: 5,
    text: 'Amazing experience! From booking the appointment to the actual treatment, everything was seamless. The clinic uses the latest technology and maintains high standards of cleanliness. Dr. Priya is extremely skilled and caring.',
    image: '/testimonial-8.jpg',
    treatment: 'Dental Checkup',
    date: 'June 2025'
  },
]

export default function TestimonialsPage() {
  const [filter, setFilter] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const testimonialsPerPage = 6

  const treatments = ['all', 'Root Canal Treatment', 'Smile Makeover', 'Orthodontic Treatment', 'General Dentistry']

  const filteredTestimonials = filter === 'all' 
    ? testimonials 
    : testimonials.filter(t => t.treatment === filter)

  const indexOfLastTestimonial = currentPage * testimonialsPerPage
  const indexOfFirstTestimonial = indexOfLastTestimonial - testimonialsPerPage
  const currentTestimonials = filteredTestimonials.slice(indexOfFirstTestimonial, indexOfLastTestimonial)
  const totalPages = Math.ceil(filteredTestimonials.length / testimonialsPerPage)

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
                Patient Testimonials
              </h1>
              <p className="text-xl font-inter text-gray-600 leading-relaxed">
                Real stories from real patients. Read what our satisfied patients have to say 
                about their experience at Smile Hub Family.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { number: '1000+', label: 'Happy Patients' },
              { number: '98%', label: 'Satisfaction Rate' },
              { number: '4.9/5', label: 'Average Rating' },
              { number: '500+', label: 'Five Star Reviews' },
            ].map((stat, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="text-center">
                  <div className="text-4xl font-poppins font-bold text-accent mb-2">{stat.number}</div>
                  <div className="font-inter text-gray-600">{stat.label}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="section-padding bg-neutral pt-12">
        <div className="container-custom">
          <AnimatedSection className="flex justify-center gap-4 flex-wrap mb-12">
            {treatments.map((treatment) => (
              <motion.button
                key={treatment}
                onClick={() => {
                  setFilter(treatment)
                  setCurrentPage(1)
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-custom font-inter font-medium transition-all capitalize ${
                  filter === treatment
                    ? 'bg-accent text-white shadow-hover'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {treatment === 'all' ? 'All Testimonials' : treatment}
              </motion.button>
            ))}
          </AnimatedSection>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <AnimatePresence mode="wait">
              {currentTestimonials.map((testimonial, index) => (
                <AnimatedSection key={testimonial.id} delay={index * 0.1}>
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="card h-full"
                  >
                    {/* Rating Stars */}
                    <div className="flex mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <svg
                          key={i}
                          className="w-5 h-5 text-yellow-400 fill-current"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                      ))}
                    </div>

                    {/* Testimonial Text */}
                    <p className="font-inter text-gray-700 mb-6 leading-relaxed italic">
                      "{testimonial.text}"
                    </p>

                    {/* Patient Info */}
                    <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                      <div className="w-14 h-14 bg-gradient-to-br from-accent/20 to-secondary/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg className="w-7 h-7 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-poppins font-semibold text-gray-900">
                          {testimonial.name}
                        </h4>
                        <p className="font-inter text-sm text-gray-600">{testimonial.location}</p>
                        <p className="font-inter text-xs text-accent mt-1">
                          {testimonial.treatment} • {testimonial.date}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatedSection>
              ))}
            </AnimatePresence>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className={`px-4 py-2 rounded-custom font-inter ${
                  currentPage === 1
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-white text-accent hover:bg-accent hover:text-white'
                }`}
              >
                Previous
              </motion.button>
              {[...Array(totalPages)].map((_, i) => (
                <motion.button
                  key={i + 1}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-10 h-10 rounded-custom font-inter ${
                    currentPage === i + 1
                      ? 'bg-accent text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {i + 1}
                </motion.button>
              ))}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className={`px-4 py-2 rounded-custom font-inter ${
                  currentPage === totalPages
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-white text-accent hover:bg-accent hover:text-white'
                }`}
              >
                Next
              </motion.button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-secondary to-secondary/90 text-white">
        <div className="container-custom text-center">
          <AnimatedSection>
            <h2 className="font-poppins text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl font-inter mb-8 max-w-2xl mx-auto">
              Join hundreds of satisfied patients who have transformed their smiles at Smile Hub Family
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-secondary px-10 py-5 rounded-custom font-poppins font-semibold text-lg transition-all duration-300 hover:shadow-2xl"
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
