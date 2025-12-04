import Image from 'next/image'
import Link from 'next/link'

const caseStudies = [
  {
    id: 'sgs',
    slug: 'sgs',
    title: 'SGS Art Logo',
    category: 'E-commerce',
    description: 'How we helped an art brand scale their email revenue by 312% in just 6 months.',
    image: '/case_studies_catalog/art_logo.png',
    stats: {
      revenue: '+312%',
      openRate: '45%',
      subscribers: '50K+',
    },
  },
  {
    id: 'b2b',
    slug: 'b2b-solutions',
    title: 'B2B Solutions',
    category: 'B2B',
    description: 'Transforming lead generation through targeted automation sequences.',
    image: '/case_studies_catalog/b2b.png',
    stats: {
      leads: '+185%',
      conversion: '12%',
      pipeline: '$2.5M',
    },
  },
  {
    id: 'ecommerce',
    slug: 'ecommerce-brand',
    title: 'E-commerce Brand',
    category: 'E-commerce',
    description: 'Building a retention engine that drove 40% of total revenue from email.',
    image: '/case_studies_catalog/ecommerce.png',
    stats: {
      revenue: '40%',
      retention: '+65%',
      ltv: '+85%',
    },
  },
  {
    id: 'veteran',
    slug: 'veteran-brand',
    title: 'Veteran Brand',
    category: 'Lifestyle',
    description: 'Creating an engaged community through strategic email marketing.',
    image: '/case_studies_catalog/veteran.png',
    stats: {
      engagement: '+220%',
      community: '25K',
      sales: '+150%',
    },
  },
]

export default function CaseStudiesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-20"
            style={{
              background: 'radial-gradient(50% 50% at 50% 50%, rgba(174, 42, 201, 0.4) 0%, rgba(174, 42, 201, 0) 100%)',
            }}
          />
        </div>

        <div className="container relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-responsive-hero font-sharp-grotesk font-medium mb-6">
              <span className="text-white">Case </span>
              <span className="gradient-text">Studies</span>
            </h1>
            <p className="text-radicalz-text-muted font-glacial text-lg md:text-xl">
              Real results from real partnerships. Discover how we've helped brands
              achieve radical growth through strategic marketing.
            </p>
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {caseStudies.map((study) => (
              <Link
                key={study.id}
                href={`/case-studies/${study.slug}`}
                className="group block"
              >
                <div className="relative rounded-2xl overflow-hidden bg-white/5 gradient-border hover:bg-white/10 transition-all duration-500">
                  {/* Image */}
                  <div className="aspect-video relative overflow-hidden">
                    <Image
                      src={study.image}
                      alt={study.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-radicalz-dark via-radicalz-dark/50 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <span className="inline-block px-3 py-1 rounded-full bg-radicalz-purple/30 text-radicalz-pink font-glacial text-xs uppercase tracking-wider mb-3">
                      {study.category}
                    </span>
                    <h3 className="font-sharp-grotesk text-2xl md:text-3xl text-white mb-2">
                      {study.title}
                    </h3>
                    <p className="font-glacial text-radicalz-text-muted mb-6">
                      {study.description}
                    </p>

                    {/* Stats */}
                    <div className="flex items-center gap-6">
                      {Object.entries(study.stats).map(([key, value]) => (
                        <div key={key}>
                          <p className="font-sharp-grotesk text-xl md:text-2xl text-white">{value}</p>
                          <p className="font-glacial text-xs text-radicalz-text-muted capitalize">{key}</p>
                        </div>
                      ))}
                    </div>

                    {/* Read More Link */}
                    <div className="mt-6 flex items-center gap-2 text-radicalz-pink opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="font-glacial text-sm">Read Case Study</span>
                      <Image
                        src="/arrow_right_purple.svg"
                        alt=""
                        width={16}
                        height={16}
                      />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-white/[0.02]">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="section-title mb-4">
              <span className="text-white">What Our </span>
              <span className="gradient-text">Clients Say</span>
            </h2>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="relative p-8 md:p-12 rounded-2xl bg-white/5 gradient-border">
              <div className="absolute -top-4 left-8 text-6xl text-radicalz-purple opacity-50">"</div>
              <blockquote className="font-glacial text-lg md:text-xl text-white leading-relaxed mb-8">
                Radicalz transformed our email marketing from an afterthought to our highest ROI channel.
                Their data-driven approach and creative execution helped us achieve results we never
                thought possible.
              </blockquote>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-primary" />
                <div>
                  <p className="font-sharp-grotesk text-white">Sarah Johnson</p>
                  <p className="font-glacial text-sm text-radicalz-text-muted">CEO, Fashion Brand</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="section-title mb-6">
              <span className="text-white">Be Our Next </span>
              <span className="gradient-text">Success Story</span>
            </h2>
            <p className="section-subtitle mb-10">
              Ready to transform your marketing and join our roster of successful partners?
            </p>
            <Link href="/contact" className="cta-button text-base px-8 py-4">
              Get Started Today
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
