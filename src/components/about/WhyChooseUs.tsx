import { AlarmClock, IndianRupee, Phone, ShieldCheck, Smile, Users } from 'lucide-react'
import { CallPanel, SectionHead } from '@/components/ui/shared'

const reasons = [
  { Icon: ShieldCheck, title: 'Safe & Secure Transportation', text: 'We use high-quality packing materials and well-maintained vehicles to ensure your belongings reach safely without any damage.' },
  { Icon: Users, title: 'Experienced & Professional Team', text: 'Our trained professionals handle your goods with utmost care during packing, loading, transportation, and unloading.' },
  { Icon: AlarmClock, title: 'On Time Delivery Guaranteed', text: 'We value your time. Our team ensures timely pickup and delivery at every location without any delays.' },
  { Icon: Smile, title: 'Customer Satisfaction is Our Priority', text: 'We go the extra mile to ensure every customer is fully satisfied with our service from start to finish.' },
  { Icon: Phone, title: 'Available 24x7', text: 'Our support team is available around the clock to assist you with bookings, queries, and updates anytime.' },
  { Icon: IndianRupee, title: 'Affordable & Transparent Pricing', text: "No hidden charges. We offer competitive pricing with full transparency so you know exactly what you're paying for." },
]

export default function WhyChooseUs() {
  return (
    <section className="section bg-[var(--tint)]">
      <div className="wrap">
        <SectionHead
          tag="Why Us"
          title={<>Why Choose <span className="text-[var(--red)]">Aaditya Packers</span> &amp; Movers</>}
          text="We are committed to making your move smooth, safe, and stress-free every single time."
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ Icon, title, text }, i) => (
            <li key={title} className="card card-hover p-6">
              <div className="flex items-center justify-between">
                <span className="tile"><Icon size={24} aria-hidden="true" /></span>
                <span aria-hidden="true" className="text-2xl font-extrabold leading-none tabular-nums text-[var(--navy)]">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-extrabold leading-snug text-[var(--navy)]">{title}</h3>
              <p className="mt-2 text-base leading-relaxed text-[var(--body-text)]">{text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-12 md:mt-16">
          <CallPanel title="Ready To Experience The Best Moving Service?" text="Call us now and get a free quote in minutes!" />
        </div>
      </div>
    </section>
  )
}
