import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { SectionHead, phones, showPhone } from '@/components/ui/shared'

const cards = [
  { Icon: Phone, title: 'Call Us', lines: phones.map(showPhone), action: 'tel:+918248526556', label: 'Call Now' },
  { Icon: Mail, title: 'Email Us', lines: ['palaniappan.sppl@gmail.com'], action: 'mailto:palaniappan.sppl@gmail.com', label: 'Send Email' },
  { Icon: MapPin, title: 'Visit Us', lines: ['No: 7/499, 10th Cross Street,', '7th Block, Mogappair West,', 'Chennai - 600037.'], action: 'https://maps.google.com/?q=Mogappair+West+Chennai', label: 'Get Directions' },
  { Icon: Clock, title: 'Working Hours', lines: ['Monday - Sunday', 'Open 24 Hours', 'Client Visits Welcome 24x7'], action: 'tel:+918248526556', label: 'Book Now' },
]

const external = { target: '_blank', rel: 'noopener noreferrer' }

export default function ContactDetails() {
  return (
    <section className="section bg-white">
      <div className="wrap">
        <SectionHead
          tag="Reach Us"
          title={<>Our <span className="text-[var(--red)]">Contact</span> Details</>}
          text="Multiple ways to reach us — call, email, or visit us directly. We are always happy to help!"
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ Icon, title, lines, action, label }) => (
            <li key={title} className="card card-hover flex flex-col items-center p-6 text-center">
              <span className="tile"><Icon size={24} aria-hidden="true" /></span>
              <h3 className="mt-5 text-xl font-extrabold text-[var(--navy)]">{title}</h3>
              <div className="mb-6 mt-2 text-base leading-7 text-[var(--body-text)]">
                {lines.map((l) => <p key={l} className="break-words">{l}</p>)}
              </div>
              <a href={action} {...(action.startsWith('https') ? external : {})} className="btn btn-navy mt-auto w-full">{label}</a>
            </li>
          ))}
        </ul>

        <div className="on-navy mt-10 flex flex-col items-center justify-between gap-6 rounded-[14px] bg-[var(--navy)] p-6 text-center text-white md:p-9 lg:flex-row lg:text-left">
          <div>
            <h3 className="text-2xl font-extrabold">Chat on WhatsApp</h3>
            <p className="mt-1 text-base text-white/90">Get instant replies — send us a message on WhatsApp right now!</p>
          </div>
          <div className="grid w-full gap-3 sm:w-auto sm:grid-cols-2">
            {['9787623468', '9176360162'].map((n) => (
              <a key={n} href={`https://wa.me/91${n}`} {...external} className="btn btn-green">
                <MessageCircle size={18} aria-hidden="true" />
                {showPhone(n)}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
