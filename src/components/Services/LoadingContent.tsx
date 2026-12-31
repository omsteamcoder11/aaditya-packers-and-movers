import { ServiceContent } from './ServiceLayout'

export default function LoadingContent() {
  return (
    <ServiceContent
      href="/services/loading"
      photos={[
        { src: "/images/loading1.webp", alt: "Loading Service" },
        { src: "/images/loading3.webp", alt: "Unloading Service" },
      ]}
      title="Loading & Unloading"
      accent="Service"
      paragraphs={[
        "At Aaditya Packers & Movers, our loading and unloading team is trained to handle all kinds of goods — from delicate antiques to heavy industrial equipment — with the highest level of care and precision.",
        "We use specialized equipment and proven techniques to ensure your goods are loaded securely and unloaded safely at the destination, minimizing any risk of damage throughout the process.",
      ]}
      features={[
        "Trained professionals handle all types of goods",
        "Heavy furniture moved with specialized equipment",
        "Zero damage guarantee on all loaded items",
        "Careful stacking to prevent shifting during transit",
        "Swift and efficient unloading at destination",
        "Team works with precision and care at every step",
      ]}
      cta={{ title: "Need Safe Loading & Unloading?", text: "Get a free quote from our experts today." }}
      side={{ src: "/images/loading4.webp", alt: "Loading Service", title: "Zero Damage", text: "Guaranteed Service" }}
    />
  )
}
