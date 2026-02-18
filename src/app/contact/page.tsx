'use client'

import { useState } from 'react'
import AnimatedSection from '@/components/shared/AnimatedSection'
import { motion } from 'framer-motion'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    preferredDate: '',
    message: '',
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitStatus('success')
      setFormData({
        name: '',
        phone: '',
        email: '',
        service: '',
        preferredDate: '',
        message: '',
      })

      // Reset status after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle')
      }, 5000)
    }, 1500)
  }

  const whatsappNumber = '91XXXXXXXXXX'
  const message = 'Hello! I would like to book an appointment at Smile Hub Family.'
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`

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
                Contact Us
              </h1>
              <p className="text-xl font-inter text-gray-600 leading-relaxed">
                Get in touch with us to schedule your appointment or ask any questions. 
                We're here to help you achieve your best smile!
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                ),
                title: 'Phone',
                info: '[PHONE NUMBER]',
                subInfo: 'Mon - Sat: 9AM - 6PM',
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                ),
                title: 'Email',
                info: '[EMAIL PLACEHOLDER]',
                subInfo: 'We reply within 24 hours',
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                ),
                title: 'Address',
                info: '[ADDRESS PLACEHOLDER]',
                subInfo: 'Visit us anytime',
              },
            ].map((contact, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="card text-center h-full"
                >
                  <div className="inline-block p-4 bg-accent/20 rounded-custom mb-4 text-accent">
                    {contact.icon}
                  </div>
                  <h3 className="font-poppins text-xl font-semibold text-gray-900 mb-2">
                    {contact.title}
                  </h3>
                  <p className="font-inter text-gray-700 font-medium mb-1">
                    {contact.info}
                  </p>
                  <p className="font-inter text-sm text-gray-500">
                    {contact.subInfo}
                  </p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Appointment Form */}
            <AnimatedSection>
              <div className="card">
                <h2 className="font-poppins text-3xl font-bold text-gray-900 mb-6">
                  Book an Appointment
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block font-inter font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-custom border-2 border-gray-200 focus:border-accent focus:outline-none font-inter"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block font-inter font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-custom border-2 border-gray-200 focus:border-accent focus:outline-none font-inter"
                      placeholder="Enter your phone number"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block font-inter font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-custom border-2 border-gray-200 focus:border-accent focus:outline-none font-inter"
                      placeholder="Enter your email"
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="block font-inter font-medium text-gray-700 mb-2">
                      Service Required *
                    </label>
                    <select
                      id="service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-custom border-2 border-gray-200 focus:border-accent focus:outline-none font-inter"
                    >
                      <option value="">Select a service</option>
                      <option value="general">General Dentistry</option>
                      <option value="root-canal">Root Canal</option>
                      <option value="smile-makeover">Smile Makeover</option>
                      <option value="kids">Kids Dentistry</option>
                      <option value="braces">Braces & Aligners</option>
                      <option value="cleaning">Teeth Cleaning</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="preferredDate" className="block font-inter font-medium text-gray-700 mb-2">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      id="preferredDate"
                      name="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-custom border-2 border-gray-200 focus:border-accent focus:outline-none font-inter"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block font-inter font-medium text-gray-700 mb-2">
                      Additional Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-custom border-2 border-gray-200 focus:border-accent focus:outline-none font-inter resize-none"
                      placeholder="Tell us more about your needs..."
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: isSubmitting ? 1 : 1.05 }}
                    whileTap={{ scale: isSubmitting ? 1 : 0.95 }}
                    className={`w-full btn-primary ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    {isSubmitting ? 'Submitting...' : 'Book Appointment'}
                  </motion.button>

                  {submitStatus === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-custom font-inter"
                    >
                      ✓ Thank you! Your appointment request has been received. We'll contact you shortly.
                    </motion.div>
                  )}

                  {submitStatus === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-custom font-inter"
                    >
                      ✗ Something went wrong. Please try again or contact us directly.
                    </motion.div>
                  )}
                </form>

                {/* WhatsApp Alternative */}
                <div className="mt-8 pt-8 border-t border-gray-200">
                  <p className="font-inter text-gray-600 text-center mb-4">
                    Or book instantly via WhatsApp
                  </p>
                  <motion.a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-secondary w-full flex items-center justify-center gap-2"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                    Chat on WhatsApp
                  </motion.a>
                </div>
              </div>
            </AnimatedSection>

            {/* Map and Hours */}
            <div className="space-y-8">
              {/* Google Map */}
              <AnimatedSection delay={0.2}>
                <div className="card p-0 overflow-hidden">
                  <h3 className="font-poppins text-2xl font-semibold text-gray-900 p-6 pb-4">
                    Find Us Here
                  </h3>
                  {/* <!-- GOOGLE MAP EMBED CODE PLACEHOLDER --> */}
                  <div className="aspect-[16/10] bg-gray-200 relative">
                    <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                      <div className="text-center">
                        <svg className="w-16 h-16 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <p className="font-inter">Google Maps Embed Placeholder</p>
                        <p className="text-sm text-gray-400 mt-1">Replace with actual map embed code</p>
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>

              {/* Clinic Hours */}
              <AnimatedSection delay={0.3}>
                <div className="card">
                  <h3 className="font-poppins text-2xl font-semibold text-gray-900 mb-6">
                    Clinic Hours
                  </h3>
                  <div className="space-y-4">
                    {[
                      { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM' },
                      { day: 'Saturday', hours: '9:00 AM - 4:00 PM' },
                      { day: 'Sunday', hours: 'Closed' },
                    ].map((schedule, index) => (
                      <div
                        key={index}
                        className="flex justify-between items-center pb-4 border-b border-gray-100 last:border-0 last:pb-0"
                      >
                        <span className="font-inter font-medium text-gray-700">{schedule.day}</span>
                        <span className={`font-inter ${schedule.hours === 'Closed' ? 'text-red-500' : 'text-accent'} font-semibold`}>
                          {schedule.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <p className="font-inter text-sm text-gray-600">
                      <strong>Note:</strong> Orthodontic services available once per month during our visiting orthodontist's scheduled visit.
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="section-padding bg-accent/5">
        <div className="container-custom">
          <AnimatedSection>
            <div className="card border-2 border-accent/20 text-center max-w-2xl mx-auto">
              <div className="inline-block p-4 bg-accent/20 rounded-full mb-4">
                <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="font-poppins text-2xl font-bold text-gray-900 mb-3">
                Dental Emergency?
              </h3>
              <p className="font-inter text-gray-600 mb-6">
                For urgent dental issues, please call us immediately. We accommodate emergency cases as quickly as possible.
              </p>
              <a
                href="tel:[PHONE NUMBER]"
                className="inline-block btn-primary"
              >
                Call Emergency Line
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
