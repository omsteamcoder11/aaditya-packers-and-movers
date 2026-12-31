import { ServiceHero } from './ServiceLayout'

export default function TransportationHero() {
  return (
    <ServiceHero
      image={{ src: "/images/transportation-hero.webp", alt: "Transportation Service" }}
      title="Transportation"
      accent="Service"
      text="Timely and secure delivery through well-maintained vehicles across all locations in South India."
      crumb="Transportation"
    />
  )
}
