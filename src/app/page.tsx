import { Archivo } from 'next/font/google'
import Hero from '@/components/home/Hero'
import MoveStory from '@/components/home/MoveStory'
import Reviews from '@/components/home/Reviews'
import { About, CallUs, Reasons, Services } from '@/components/home/Sections'
import s from '@/components/home/home.module.css'

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'] })

export default function Home() {
  return (
    <div className={`${archivo.className} ${s.home}`}>
      <Hero />
      <MoveStory />
      <Services />
      <About />
      <Reasons />
      <Reviews />
      <CallUs />
    </div>
  )
}
