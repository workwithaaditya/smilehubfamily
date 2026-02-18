import HeroSection from '@/components/home/HeroSection'
import AboutDrPriyaSection from '@/components/home/AboutDrPriyaSection'
import ServicesSection from '@/components/home/ServicesSection'
import OrthodonticsSection from '@/components/home/OrthodonticsSection'
import BeforeAfterSection from '@/components/home/BeforeAfterSection'
import VideoLibrarySection from '@/components/home/VideoLibrarySection'
import StatisticsSection from '@/components/home/StatisticsSection'
import TestimonialsSection from '@/components/home/TestimonialsSection'
import AppointmentCTASection from '@/components/home/AppointmentCTASection'

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutDrPriyaSection />
      <ServicesSection />
      <OrthodonticsSection />
      <BeforeAfterSection />
      <VideoLibrarySection />
      <StatisticsSection />
      <TestimonialsSection />
      <AppointmentCTASection />
    </>
  )
}
