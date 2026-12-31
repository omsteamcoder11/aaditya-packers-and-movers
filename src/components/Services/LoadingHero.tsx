import { ServiceHero } from './ServiceLayout'

export default function LoadingHero() {
  return (
    <ServiceHero
      image={{ src: "/images/loading-hero.webp", alt: "Loading and Unloading Service" }}
      title="Loading &"
      accent="Unloading"
      text="Trained professionals handle your goods with utmost care during loading and unloading."
      crumb="Loading & Unloading"
    />
  )
}
