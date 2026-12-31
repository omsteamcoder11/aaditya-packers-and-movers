import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpDown, CheckCircle2, ChevronRight, Home, Package, Truck } from 'lucide-react'
import { PhoneButtons } from '@/components/ui/shared'

const services = [
  { title: 'Packing & Unpacking', href: '/services/packing', Icon: Package },
  { title: 'Loading & Unloading', href: '/services/loading', Icon: ArrowUpDown },
  { title: 'Transportation', href: '/services/transportation', Icon: Truck },
  { title: 'Household & Office Shifting', href: '/services/shifting', Icon: Home },
]

type Picture = { src: string; alt: string }

export function ServiceHero({ image, title, accent, text, crumb }: { image: Picture; title: string; accent: string; text: string; crumb: string }) {
  return (
    <section>
      <div className="relative isolate flex min-h-[340px] items-end overflow-hidden bg-[#2b2b2b] md:min-h-[480px]">
        <Image src={image.src} alt={image.alt} fill preload sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/55 to-black/10" />
        <div className="wrap pb-8 pt-24 md:pb-12">
          <h1 className="title-hero">
            {title} <span className="text-[var(--red-on-dark)]">{accent}</span>
          </h1>
          <p className="mt-4 max-w-2xl text-balance text-base leading-relaxed text-white md:text-lg">{text}</p>
        </div>
      </div>
      <nav aria-label="Breadcrumb" className="bg-[var(--navy)]">
        <ol className="wrap flex flex-wrap items-center gap-x-2 text-[15px] text-white/85">
          <li><Link href="/" className="flex min-h-11 items-center hover:text-white hover:underline">Home</Link></li>
          <li aria-hidden="true"><ChevronRight size={16} className="text-[var(--red-on-dark)]" /></li>
          <li><Link href="/services" className="flex min-h-11 items-center hover:text-white hover:underline">Services</Link></li>
          <li aria-hidden="true"><ChevronRight size={16} className="text-[var(--red-on-dark)]" /></li>
          <li aria-current="page" className="font-bold text-white">{crumb}</li>
        </ol>
      </nav>
    </section>
  )
}

export function ServiceContent(p: {
  href: string
  photos: [Picture, Picture]
  title: string
  accent: string
  paragraphs: string[]
  features: string[]
  cta: { title: string; text: string }
  side: Picture & { title: string; text: string }
}) {
  return (
    <section className="section bg-[var(--tint)]">
      <div className="wrap grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-10">
        <div className="flex flex-col gap-8">
          <div className="grid grid-cols-2 gap-3 md:gap-5">
            {p.photos.map((x) => (
              <div key={x.src} className="group relative h-[200px] overflow-hidden rounded-[14px] md:h-[300px]">
                <Image src={x.src} alt={x.alt} fill sizes="(max-width: 1024px) 50vw, 430px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
            ))}
          </div>

          <div>
            <h2 className="title">
              {p.title} <span className="text-[var(--red)]">{p.accent}</span>
            </h2>
            {p.paragraphs.map((t) => (
              <p key={t} className="mt-4 text-base leading-relaxed text-[var(--body-text)] md:text-lg">{t}</p>
            ))}
          </div>

          <ul className="grid gap-3 sm:grid-cols-2 md:gap-4">
            {p.features.map((f) => (
              <li key={f} className="card card-hover flex items-center gap-3 p-4">
                <CheckCircle2 size={22} className="flex-none text-[var(--red)]" aria-hidden="true" />
                <span className="text-base font-semibold leading-snug">{f}</span>
              </li>
            ))}
          </ul>

          <div className="on-navy mt-auto flex flex-col items-center justify-between gap-5 rounded-[14px] bg-[var(--navy)] p-6 text-center text-white sm:flex-row sm:text-left md:p-8">
            <div>
              <p className="text-xl font-extrabold md:text-2xl">{p.cta.title}</p>
              <p className="mt-1 text-base text-white/90">{p.cta.text}</p>
            </div>
            <Link href="/contact#quote-form" className="btn btn-red w-full sm:w-auto">Get Free Quote</Link>
          </div>
        </div>

        <aside className="grid gap-5 sm:grid-cols-2 lg:flex lg:flex-col">
          <nav aria-label="Our services" className="card overflow-hidden">
            <h2 className="bg-[var(--navy)] px-6 py-4 text-lg font-extrabold text-white">Our Services</h2>
            <ul className="grid gap-1 p-2">
              {services.map(({ title, href, Icon }) => {
                const on = href === p.href
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={on ? 'page' : undefined}
                      className={`flex min-h-12 items-center gap-3 rounded-lg px-4 text-base font-bold leading-tight transition-colors duration-200 ${on ? 'bg-[var(--red)] text-white' : 'text-[var(--navy)] hover:bg-[#fdebeb] hover:text-[var(--red)]'}`}
                    >
                      <Icon size={20} className={on ? 'flex-none' : 'flex-none text-[var(--red)]'} aria-hidden="true" />
                      {title}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex flex-col justify-center rounded-[14px] bg-[var(--red)] p-6 text-center text-white">
            <h2 className="text-xl font-extrabold">Need Help?</h2>
            <p className="mb-5 mt-1 text-base">Call us anytime — we are available 24x7</p>
            <div className="mx-auto w-full max-w-[260px]"><PhoneButtons stack /></div>
          </div>

          <div className="group relative isolate min-h-[240px] overflow-hidden rounded-[14px] sm:col-span-2 lg:flex-1">
            <Image src={p.side.src} alt={p.side.alt} fill sizes="(max-width: 1024px) 100vw, 360px" className="-z-10 object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[var(--navy)] via-[#1a1a6e]/35 to-transparent" />
            <div className="absolute inset-x-6 bottom-5 text-white">
              <p className="text-xl font-extrabold">{p.side.title}</p>
              <p className="text-base">{p.side.text}</p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
