import Image from 'next/image'
import Link from 'next/link'

const values = [
  {
    title: 'Data-Driven',
    description: 'Every decision we make is backed by data and analytics to ensure maximum ROI.',
    icon: '/seo_icon.svg',
  },
  {
    title: 'Results-Focused',
    description: 'We measure success by the tangible results we deliver for our partners.',
    icon: '/money.svg',
  },
  {
    title: 'Innovation',
    description: 'We stay ahead of trends and continuously evolve our strategies.',
    icon: '/automation_icon.svg',
  },
  {
    title: 'Partnership',
    description: 'We work as an extension of your team, invested in your success.',
    icon: '/dm_icon.svg',
  },
]

const stats = [
  { value: '100+', label: 'Brands Served' },
  { value: '$50M+', label: 'Revenue Generated' },
  { value: '45%', label: 'Avg. Open Rate' },
  { value: '312%', label: 'Avg. ROI' },
]

export default function AboutUsPage() {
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
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <h1 className="text-responsive-hero font-sharp-grotesk font-medium mb-6">
                <span className="text-white">About </span>
                <span className="gradient-text">Radicalz</span>
              </h1>
              <p className="text-radicalz-text-muted font-glacial text-lg md:text-xl mb-8">
                We're a team of marketing strategists, designers, and data analysts
                obsessed with delivering radical results for e-commerce brands.
              </p>
              <p className="text-radicalz-text-muted font-glacial text-base mb-8">
                Founded with the belief that great marketing is both an art and a science,
                we combine creative excellence with data-driven strategies to help brands
                achieve extraordinary growth.
              </p>
              <Link href="/contact" className="cta-button text-base px-8 py-4">
                Work With Us
              </Link>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="p-6 rounded-2xl bg-white/5 gradient-border text-center"
                >
                  <p className="font-sharp-grotesk text-3xl md:text-4xl text-white mb-2">
                    {stat.value}
                  </p>
                  <p className="font-glacial text-sm text-radicalz-text-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 md:py-24 bg-white/[0.02]">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="section-title mb-8">
              <span className="text-white">Our </span>
              <span className="gradient-text">Story</span>
            </h2>
            <p className="font-glacial text-lg text-radicalz-text-muted mb-6">
              Radicalz was born from a simple observation: most e-commerce brands were
              leaving money on the table with underperforming marketing strategies.
            </p>
            <p className="font-glacial text-lg text-radicalz-text-muted mb-6">
              We set out to change that by building a team of specialists who understand
              the unique challenges of e-commerce and can deliver strategies that actually
              move the needle.
            </p>
            <p className="font-glacial text-lg text-radicalz-text-muted">
              Today, we've helped over 100 brands generate more than $50 million in
              additional revenue through our email marketing, automation, and SEO services.
            </p>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="section-title mb-4">
              <span className="text-white">Our </span>
              <span className="gradient-text">Values</span>
            </h2>
            <p className="section-subtitle max-w-2xl mx-auto">
              The principles that guide everything we do.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl bg-white/5 gradient-border text-center hover:bg-white/10 transition-all duration-300"
              >
                <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center rounded-xl bg-gradient-primary">
                  <Image
                    src={value.icon}
                    alt=""
                    width={28}
                    height={28}
                    className="brightness-200"
                  />
                </div>
                <h3 className="font-sharp-grotesk text-xl text-white mb-3">
                  {value.title}
                </h3>
                <p className="font-glacial text-sm text-radicalz-text-muted">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center p-8 md:p-12 rounded-2xl bg-gradient-to-r from-radicalz-purple/20 to-radicalz-purple-bright/20 gradient-border">
            <h2 className="section-title mb-6">
              <span className="text-white">Ready to Join Our </span>
              <span className="gradient-text">Success Stories?</span>
            </h2>
            <p className="section-subtitle mb-10 max-w-xl mx-auto">
              Let's discuss how we can help you achieve radical results
              for your brand.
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
