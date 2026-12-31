import Image from 'next/image'

export default function ContactHero() {
  return (
    <section className="relative isolate flex min-h-[340px] items-center overflow-hidden bg-[#2b2b2b] py-16 md:min-h-[420px]">
      <Image src="/images/contact-hero.webp" alt="" fill preload sizes="100vw" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-black/60" />
      <div className="wrap text-center">
        <span className="tag">Get In Touch</span>
        <h1 className="title-hero mt-5">Contact <span className="text-[var(--red-on-dark)]">Us</span></h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-white md:text-lg">
          Call, email, or visit us — we are open 24x7.
        </p>
      </div>
    </section>
  )
}
