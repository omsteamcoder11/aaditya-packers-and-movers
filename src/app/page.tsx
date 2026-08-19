import HeroSection from '@/components/HeroSection'
import ServicesSection from '@/components/ServicesSection'
import AboutSection from '@/components/AboutSection'
import WhyChooseUs from '@/components/WhyChooseUs'
import OurProcess from "@/components/OurProcess"
import Testimonials from "@/components/Testimonials"

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <WhyChooseUs />
      <OurProcess />
      <Testimonials />
    </main>
  )
}