'use client'

import { useState } from 'react'
import Link from 'next/link'
import AnimatedSection from '@/components/shared/AnimatedSection'
import VideoModal from '@/components/shared/VideoModal'
import { motion } from 'framer-motion'

const categories = [
  { id: 'all', label: 'All Videos' },
  { id: 'procedures', label: 'Procedures' },
  { id: 'testimonials', label: 'Patient Stories' },
  { id: 'education', label: 'Dental Education' },
  { id: 'orthodontics', label: 'Orthodontics' },
]

const allVideos = [
  {
    id: 'VIDEO_ID_1',
    title: 'Root Canal Treatment Explained',
    category: 'procedures',
    description: 'Learn about the painless root canal procedure',
    thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_1/maxresdefault.jpg',
  },
  {
    id: 'VIDEO_ID_2',
    title: 'Complete Smile Makeover Journey',
    category: 'testimonials',
    description: 'Patient testimony of life-changing smile transformation',
    thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_2/maxresdefault.jpg',
  },
  {
    id: 'VIDEO_ID_3',
    title: 'Proper Brushing Techniques',
    category: 'education',
    description: 'Master the art of effective brushing',
    thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_3/maxresdefault.jpg',
  },
  {
    id: 'VIDEO_ID_4',
    title: 'Orthodontic Treatment Process',
    category: 'orthodontics',
    description: 'Understanding braces and aligners',
    thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_4/maxresdefault.jpg',
  },
  {
    id: 'VIDEO_ID_5',
    title: 'Kids First Dental Visit',
    category: 'education',
    description: 'Preparing your child for their first dental appointment',
    thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_5/maxresdefault.jpg',
  },
  {
    id: 'VIDEO_ID_6',
    title: 'Teeth Whitening Results',
    category: 'testimonials',
    description: 'Amazing before and after whitening results',
    thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_6/maxresdefault.jpg',
  },
  {
    id: 'VIDEO_ID_7',
    title: 'Dental Implant Procedure',
    category: 'procedures',
    description: 'Complete guide to dental implant surgery',
    thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_7/maxresdefault.jpg',
  },
  {
    id: 'VIDEO_ID_8',
    title: 'Clear Aligners vs Braces',
    category: 'orthodontics',
    description: 'Choosing the right orthodontic treatment',
    thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_8/maxresdefault.jpg',
  },
  {
    id: 'VIDEO_ID_9',
    title: 'Flossing the Right Way',
    category: 'education',
    description: 'Essential flossing techniques for healthy gums',
    thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_9/maxresdefault.jpg',
  },
  {
    id: 'VIDEO_ID_10',
    title: 'Cavity Prevention Tips',
    category: 'education',
    description: 'How to protect your teeth from cavities',
    thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_10/maxresdefault.jpg',
  },
  {
    id: 'VIDEO_ID_11',
    title: 'Invisalign Success Story',
    category: 'testimonials',
    description: 'Patient shares their clear aligner experience',
    thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_11/maxresdefault.jpg',
  },
  {
    id: 'VIDEO_ID_12',
    title: 'Wisdom Tooth Extraction',
    category: 'procedures',
    description: 'What to expect during wisdom tooth removal',
    thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_12/maxresdefault.jpg',
  },
]

export default function VideosPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredVideos = allVideos.filter(video => {
    const matchesCategory = selectedCategory === 'all' || video.category === selectedCategory
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         video.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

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
                Video Library
              </h1>
              <p className="text-xl font-inter text-gray-600 leading-relaxed">
                Educational videos, treatment procedures, and patient testimonials to help 
                you understand dental care better
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          {/* Search Bar */}
          <AnimatedSection className="max-w-2xl mx-auto mb-12">
            <div className="relative">
              <input
                type="text"
                placeholder="Search videos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-4 pr-12 rounded-custom border-2 border-gray-200 focus:border-accent focus:outline-none font-inter text-lg"
              />
              <svg
                className="absolute right-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </AnimatedSection>

          {/* Category Filter */}
          <AnimatedSection delay={0.2} className="flex justify-center gap-4 flex-wrap mb-12">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-custom font-inter font-medium transition-all ${
                  selectedCategory === category.id
                    ? 'bg-accent text-white shadow-hover'
                    : 'bg-neutral text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.label}
              </motion.button>
            ))}
          </AnimatedSection>

          {/* Results Count */}
          <div className="text-center mb-8">
            <p className="font-inter text-gray-600">
              Showing <span className="font-semibold text-accent">{filteredVideos.length}</span> video{filteredVideos.length !== 1 ? 's' : ''}
            </p>
          </div>

          {/* Video Grid */}
          {filteredVideos.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredVideos.map((video, index) => (
                <AnimatedSection key={video.id} delay={index * 0.05}>
                  <motion.div
                    whileHover={{ y: -8 }}
                    className="card cursor-pointer group"
                    onClick={() => setSelectedVideo(video.id)}
                  >
                    {/* <!-- YOUTUBE VIDEO LINKS PLACEHOLDER --> */}
                    <div className="relative aspect-video bg-gray-200 rounded-custom overflow-hidden mb-4">
                      <div className="absolute inset-0 flex items-center justify-center bg-gray-300 group-hover:bg-gray-400 transition-colors">
                        <motion.div
                          whileHover={{ scale: 1.2 }}
                          className="w-16 h-16 bg-accent/90 rounded-full flex items-center justify-center shadow-lg"
                        >
                          <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z"/>
                          </svg>
                        </motion.div>
                      </div>
                      <div className="absolute top-3 right-3 bg-black/80 text-white px-3 py-1 rounded-full text-xs font-inter font-semibold">
                        {categories.find(c => c.id === video.category)?.label}
                      </div>
                    </div>
                    <h3 className="font-poppins text-lg font-semibold text-gray-900 mb-2 group-hover:text-accent transition-colors">
                      {video.title}
                    </h3>
                    <p className="font-inter text-gray-600 text-sm line-clamp-2">
                      {video.description}
                    </p>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <svg className="w-24 h-24 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              <p className="font-inter text-gray-500 text-lg">No videos found matching your criteria</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-accent to-accent/90 text-white">
        <div className="container-custom text-center">
          <AnimatedSection>
            <h2 className="font-poppins text-3xl md:text-4xl font-bold mb-6">
              Have Questions About Our Treatments?
            </h2>
            <p className="text-xl font-inter mb-8 max-w-2xl mx-auto">
              Schedule a consultation to discuss your dental needs with our expert team
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-accent px-10 py-5 rounded-custom font-poppins font-semibold text-lg transition-all duration-300 hover:shadow-2xl"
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
