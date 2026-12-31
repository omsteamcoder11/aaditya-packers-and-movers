import Image from 'next/image'
import { Building2, Map, PartyPopper, Rocket } from 'lucide-react'
import { SectionHead } from '@/components/ui/shared'

const milestones = [
  { year: '2006', label: 'Company Founded', Icon: Building2 },
  { year: '2010', label: 'Expanded to Kerala & Karnataka', Icon: Map },
  { year: '2015', label: 'Reached 1000+ Customers', Icon: PartyPopper },
  { year: '2024', label: '5000+ Customers', Icon: Rocket },
]

const facts = ['Registered Since 2006', 'GST Certified', 'Open 24x7', '4 States Served']

const red = 'font-bold text-[var(--red)]'
const navy = 'font-bold text-[var(--navy)]'

export default function CompanyStory() {
  return (
    <section className="section bg-white">
      <div className="wrap">
        <SectionHead
          tag="Our Story"
          title={<>How <span className="text-[var(--red)]">We Started</span></>}
          text="From a small team with a big dream — to South India's most trusted moving company."
        />

        <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="relative min-h-[280px] overflow-hidden rounded-[14px] sm:min-h-[380px]">
            <Image src="/images/packers1.webp" alt="Our team packing a customer's living room" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>

          <div className="flex flex-col justify-center gap-5 text-base leading-relaxed text-[var(--body-text)] lg:py-6 lg:text-lg">
            <h3 className="text-xl font-extrabold text-[var(--navy)] md:text-2xl">Est. 2006 — Chennai, Tamil Nadu</h3>
            <p>
              <span className={red}>Aaditya Packers &amp; Movers</span> was founded in <span className={navy}>2006</span> with
              a simple mission — to make relocation easy, affordable, and stress-free for every family and business.
            </p>
            <p>
              Starting from Chennai, we have grown into one of South India&apos;s most trusted moving companies, now
              operating across <span className={navy}>Tamil Nadu, Kerala, Karnataka &amp; Andhra Pradesh</span>.
            </p>
            <p>
              Over the years, we have successfully relocated <span className={red}>5000+ happy customers</span>, earning
              their trust through safe handling, on-time delivery, and exceptional service.
            </p>
            <blockquote className="rounded-[14px] bg-[var(--tint)] p-5 text-[var(--navy)]">
              <p className="font-semibold">&ldquo;We don&apos;t just move your belongings — we move your life with care.&rdquo;</p>
              <footer className="mt-2 text-sm text-[var(--body-text)]">Aaditya Packers &amp; Movers</footer>
            </blockquote>
            <ul className="grid grid-cols-2 gap-3">
              {facts.map((f) => (
                <li key={f} className="flex min-h-11 items-center justify-center rounded-lg border border-[var(--line)] px-2 text-center text-sm font-bold text-[var(--navy)]">
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h3 className="title mb-8 mt-16 text-center !text-[clamp(24px,2.6vw,32px)] md:mb-10 md:mt-20">Our Journey</h3>
        <ol className="relative mx-auto grid max-w-xs gap-7 md:max-w-none md:grid-cols-4 md:gap-6">
          <li aria-hidden="true" className="absolute bottom-7 left-[27px] top-7 w-0.5 bg-[var(--line)] md:bottom-auto md:left-[12.5%] md:right-[12.5%] md:h-0.5 md:w-auto" />
          {milestones.map(({ year, label, Icon }) => (
            <li key={year} className="relative flex items-center gap-5 md:flex-col md:gap-4 md:text-center">
              <span className="grid size-14 flex-none place-items-center rounded-xl bg-[var(--red)] text-white ring-8 ring-white">
                <Icon size={24} aria-hidden="true" />
              </span>
              <span>
                <strong className="block text-xl font-extrabold text-[var(--navy)]">{year}</strong>
                <span className="mt-1 block text-base text-[var(--body-text)]">{label}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
