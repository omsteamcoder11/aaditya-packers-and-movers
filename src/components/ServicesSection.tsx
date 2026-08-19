import { Package, Truck, Home, ArrowUpDown } from 'lucide-react'

const services = [
  {
    icon: Package,
    title: 'Packing & Unpacking',
    description:
      'We use high-quality packing materials to ensure the safe handling and transportation of your belongings.',
  },
  {
    icon: ArrowUpDown,
    title: 'Loading & Unloading',
    description:
      'Our trained professionals handle your goods with utmost care during loading and unloading.',
  },
  {
    icon: Truck,
    title: 'Transportation',
    description:
      'Timely and secure delivery through well-maintained vehicles across all locations.',
  },
  {
    icon: Home,
    title: 'Household & Office Shifting',
    description:
      'Reliable relocation services for homes, offices, and commercial spaces. We handle both local and long-distance moving efficiently.',
  },
]

export default function ServicesSection() {
  return (
    <section className="w-full bg-white py-16 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block bg-[#cc0000] text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-widest mb-4">
            {'What We Offer'}
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#1a1a6e] mb-4">
            {'OUR SERVICES'}
          </h2>
          {/* Underline */}
          <div className="flex items-center justify-center gap-2">
            <div className="w-12 h-1 bg-[#cc0000] rounded" />
            <div className="w-3 h-3 bg-[#cc0000] rounded-full" />
            <div className="w-12 h-1 bg-[#cc0000] rounded" />
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-xl hover:border-[#cc0000] transition-all duration-300 text-center"
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-[#1a1a6e] group-hover:bg-[#cc0000] rounded-full flex items-center justify-center mx-auto mb-5 transition-colors duration-300">
                <service.icon size={28} color="white" />
              </div>

              {/* Title */}
              <h3 className="text-[#1a1a6e] font-bold text-lg mb-3 group-hover:text-[#cc0000] transition-colors duration-300">
                {service.title}
              </h3>

              {/* Divider */}
              <div className="w-10 h-0.5 bg-[#cc0000] mx-auto mb-3" />

              {/* Description */}
              <p className="text-gray-500 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}