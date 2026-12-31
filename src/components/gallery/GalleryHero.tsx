import Image from 'next/image'
import { Award, CheckCircle2, Clock, MapPin } from 'lucide-react'

const stats = [
  { value: '5000+', label: 'Happy Customers', Icon: CheckCircle2 },
  { value: '15+', label: 'Years Experience', Icon: Award },
  { value: '4', label: 'States Served', Icon: MapPin },
  { value: '24x7', label: 'Always Available', Icon: Clock },
]

export default function GalleryHero() {
  return (
    <section className="relative isolate flex min-h-[540px] items-center overflow-hidden bg-[#111] py-16 lg:min-h-[620px]">
      <Image src="/images/gallery-hero.webp" alt="" fill preload sizes="100vw" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-black/65 lg:bg-transparent lg:bg-gradient-to-r lg:from-black/90 lg:via-black/65 lg:to-black/10" />
      <div className="wrap">
        <div className="max-w-3xl">
          <span className="tag">Our Portfolio</span>
          <h1 className="title-hero mt-5">Our <span className="text-[var(--red-on-dark)]">Gallery</span></h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white md:text-xl">
            A visual glimpse into our professional moving services. Every frame captures our standard of care, absolute
            precision, and moving excellence.
          </p>
          <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
            {stats.map(({ value, label, Icon }) => (
              <li key={label} className="flex flex-col items-center rounded-[14px] border border-white/30 bg-black/50 px-2 py-5 text-center text-white">
                <Icon size={22} className="text-[var(--red-on-dark)]" aria-hidden="true" />
                <strong className="mt-3 text-2xl font-extrabold leading-none md:text-3xl">{value}</strong>
                <span className="mt-2 text-sm leading-tight text-white/90">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
