import { ServiceContent } from './ServiceLayout'

export default function TransportationContent() {
  return (
    <ServiceContent
      href="/services/transportation"
      photos={[
        { src: "/images/transport.webp", alt: "Transportation Service" },
        { src: "/images/transport2.webp", alt: "Transportation Service" },
      ]}
      title="Transportation"
      accent="Service"
      paragraphs={[
        "At Aaditya Packers & Movers, we operate a well-maintained fleet of vehicles to ensure your goods are transported safely and on time across Tamilnadu, Kerala, Karnataka and Andhra Pradesh.",
        "Whether it is a local move or a long-distance relocation, our experienced drivers and logistics team ensure your belongings arrive at the destination in perfect condition and on schedule.",
      ]}
      features={[
        "Well-maintained fleet of vehicles for all load sizes",
        "Timely and secure delivery across all locations",
        "GPS-tracked vehicles for real-time monitoring",
        "Covers Tamilnadu, Kerala, Karnataka & Andhra Pradesh",
        "Both local and long-distance transportation available",
        "Experienced drivers with knowledge of all routes",
      ]}
      cta={{ title: "Need Reliable Transportation?", text: "Get a free quote from our team today." }}
      side={{ src: "/images/transport3.webp", alt: "Transportation Service", title: "Pan South India", text: "All Locations Covered" }}
    />
  )
}
