import { ServiceHero } from './ServiceLayout'

export default function PackingHero() {
  return (
    <ServiceHero
      image={{ src: "/images/packing-hero.webp", alt: "Packing and Unpacking Service" }}
      title="Packing &"
      accent="Unpacking"
      text="Professional packing solutions ensuring safe handling of your belongings at every step."
      crumb="Packing & Unpacking"
    />
  )
}
