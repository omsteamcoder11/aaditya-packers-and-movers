import { Clock, MapPin, Navigation, Phone } from 'lucide-react'
import { CallPanel, SectionHead, phones, showPhone } from '@/components/ui/shared'

export default function ContactMap() {
  return (
    <section className="section bg-white">
      <div className="wrap">
        <SectionHead
          tag="Find Us"
          title={<>Our <span className="text-[var(--red)]">Location</span></>}
          text="Visit us at our main office — we welcome client visits 24x7!"
        />
        <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_330px] lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="card flex overflow-hidden bg-[var(--tint)]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.0!2d80.1728!3d13.0878!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sMogappair+West+Chennai!5e0!3m2!1sen!2sin!4v1"
              className="block h-[320px] w-full border-0 md:h-auto"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Aaditya Packers & Movers Location"
            />
          </div>

          <div className="card flex flex-col p-6">
            <div className="flex items-center gap-4">
              <span className="tile"><MapPin size={24} aria-hidden="true" /></span>
              <h3 className="text-xl font-extrabold text-[var(--navy)]">Main Office</h3>
            </div>
            <p className="mt-4 text-base leading-7 text-[var(--body-text)]">
              No: 7/499, 10th Cross Street,<br />
              7th Block, Mogappair West,<br />
              Chennai - 600037.
            </p>
            <ul className="my-5 border-y border-[var(--line)] py-3">
              {phones.map((n) => (
                <li key={n}>
                  <a href={`tel:+91${n}`} className="flex min-h-11 items-center gap-3 text-base font-semibold text-[var(--navy)] transition-colors hover:text-[var(--red)]">
                    <Phone size={18} className="text-[var(--red)]" aria-hidden="true" />
                    {showPhone(n)}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mb-6 flex items-center gap-3 text-base font-semibold text-[var(--navy)]">
              <Clock size={18} className="flex-none text-[var(--red)]" aria-hidden="true" />
              Open 24x7, client visits welcome
            </p>
            <a href="https://maps.google.com/?q=Mogappair+West+Chennai+600037" target="_blank" rel="noopener noreferrer" className="btn btn-navy mt-auto w-full">
              <Navigation size={18} aria-hidden="true" />
              Get Directions
            </a>
          </div>
        </div>
        <div className="mt-12 md:mt-16">
          <CallPanel title="Ready To Move? Call Us Now!" text="Get a free quote in minutes — our team is ready 24x7!" />
        </div>
      </div>
    </section>
  )
}
