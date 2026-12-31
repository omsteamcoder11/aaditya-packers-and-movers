import { ServiceContent } from './ServiceLayout'

export default function PackingContent() {
  return (
    <ServiceContent
      href="/services/packing"
      photos={[
        { src: "/images/packing1.webp", alt: "Packing Service" },
        { src: "/images/packing3.webp", alt: "Unpacking Service" },
      ]}
      title="Packing & Unpacking"
      accent="Service"
      paragraphs={[
        "At Aaditya Packers & Movers, we understand that your belongings are precious. Our professional packing team uses only the highest quality materials to ensure everything reaches your new home safe and intact.",
        "We use air bubble sheets for fragile items, cargo sheets for large furniture, and waterproof carton boxes for everything else. Every packed item is wrapped again with lamination to protect from moisture and damage during transit.",
      ]}
      features={[
        "Premium bubble wrap & foam padding for fragile items",
        "Waterproof packaging for electronics & valuables",
        "Labelled boxes for easy identification",
        "Systematic unpacking at your new location",
        "Debris & materials disposed after unpacking",
        "Dedicated packing team for every move",
      ]}
      cta={{ title: "Ready for a Stress-Free Move?", text: "Get a free quote from our packing experts today." }}
      side={{ src: "/images/packing2.webp", alt: "Quality Packing", title: "100% Safe", text: "Guaranteed Delivery" }}
    />
  )
}
