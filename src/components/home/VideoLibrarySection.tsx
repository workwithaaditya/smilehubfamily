'use client'

import { useState } from 'react'
import AnimatedSection from '@/components/shared/AnimatedSection'
import VideoModal from '@/components/shared/VideoModal'
import { motion } from 'framer-motion'
import Link from 'next/link'

const videoCategories = [
  { id: 'all', label: 'All Videos' },
  { id: 'procedures', label: 'Procedures' },
  { id: 'testimonials', label: 'Patient Stories' },
  { id: 'education', label: 'Dental Education' },
]

const videos = [
  {
    id: 'VIDEO_ID_1',
    title: 'Root Canal Treatment Explained',
    category: 'procedures',
    thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_1/maxresdefault.jpg',
  },
  {
    id: 'VIDEO_ID_2',
    title: 'Smile Makeover Journey',
    category: 'testimonials',
    thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_2/maxresdefault.jpg',
  },
  {
    id: 'VIDEO_ID_3',
    title: 'Proper Brushing Techniques',
    category: 'education',
    thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_3/maxresdefault.jpg',
  },
  {
    id: 'VIDEO_ID_4',
    title: 'Orthodontic Treatment Process',
    category: 'procedures',
    thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_4/maxresdefault.jpg',
  },
  {
    id: 'VIDEO_ID_5',
    title: 'Kids First Dental Visit',
    category: 'education',
    thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_5/maxresdefault.jpg',
  },
  {
    id: 'VIDEO_ID_6',
    title: 'Patient Testimonial - Teeth Whitening',
    category: 'testimonials',
    thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_6/maxresdefault.jpg',
  },
]

export default function VideoLibrarySection() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null)

  const filteredVideos = selectedCategory === 'all' 
    ? videos 
    : videos.filter(video => video.category === selectedCategory)

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <AnimatedSection className="text-center mb-16">
          <span className="text-secondary font-poppins font-semibold text-sm uppercase tracking-wider">
            Video Library
          </span>
          <h2 className="font-poppins text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6">
            Treatment Videos & Education
          </h2>
          <p className="text-lg text-gray-600 font-inter max-w-2xl mx-auto">
            Watch our treatment procedures, patient testimonials, and educational content 
            to learn more about dental care.
          </p>
        </AnimatedSection>

        {/* Category Filter */}
        <AnimatedSection delay={0.2} className="flex justify-center gap-4 flex-wrap mb-12">
          {videoCategories.map((category) => (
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

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredVideos.slice(0, 6).map((video, index) => (
            <AnimatedSection key={video.id} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -8 }}
                className="card cursor-pointer group"
                onClick={() => setSelectedVideo(video.id)}
              >
                {/* <!-- YOUTUBE VIDEO LINKS PLACEHOLDER --> */}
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
                  <div className="absolute top-3 right-3 bg-black/80 text-white px-2 py-1 rounded text-xs font-inter">
                    Video
                  </div>
                </div>
                <h3 className="font-poppins font-semibold text-gray-900 group-hover:text-accent transition-colors">
                  {video.title}
                </h3>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* View All Button */}
        <AnimatedSection delay={0.6} className="text-center">
          <Link href="/videos">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-outline"
            >
              View All Videos
            </motion.button>
          </Link>
        </AnimatedSection>
      </div>

      {/* Video Modal */}
      {selectedVideo && (
        <VideoModal
          videoId={selectedVideo}
          isOpen={!!selectedVideo}
          onClose={() => setSelectedVideo(null)}
        />
      )}
    </section>
  )
}
