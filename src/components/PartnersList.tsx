import Image from 'next/image'

const partners = [
  { name: 'Partner 1', logo: '/logo_placeholder.png' },
  { name: 'Partner 2', logo: '/logo_placeholder.png' },
  { name: 'Partner 3', logo: '/logo_placeholder.png' },
  { name: 'Partner 4', logo: '/logo_placeholder.png' },
  { name: 'Partner 5', logo: '/logo_placeholder.png' },
  { name: 'Partner 6', logo: '/logo_placeholder.png' },
]

export default function PartnersList() {
  return (
    <section className="py-16 md:py-20 overflow-hidden">
      <div className="container mb-10">
        <h2 className="text-center font-glacial text-sm uppercase tracking-widest text-radicalz-text-muted">
          Trusted by leading brands
        </h2>
      </div>

      {/* Infinite Scroll Container */}
      <div className="relative">
        {/* Gradient Masks */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-radicalz-dark to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-radicalz-dark to-transparent z-10 pointer-events-none" />

        {/* Scrolling Track */}
        <div className="flex animate-scroll hover:pause">
          {/* First set of logos */}
          {[...partners, ...partners].map((partner, index) => (
            <div
              key={index}
              className="flex-shrink-0 mx-8 md:mx-12 w-32 md:w-40 h-16 flex items-center justify-center grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
            >
              <Image
                src={partner.logo}
                alt={partner.name}
                width={120}
                height={48}
                className="max-w-full max-h-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
