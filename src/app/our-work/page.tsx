import Image from 'next/image'
import Link from 'next/link'

const workItems = [
  {
    id: 1,
    title: 'E-commerce Email Campaign',
    category: 'Email Marketing',
    description: 'Drove 45% increase in revenue through targeted email sequences',
    image: '/emails/email_1.png',
    stats: { revenue: '+45%', openRate: '38%', clickRate: '12%' },
  },
  {
    id: 2,
    title: 'Automated Customer Journey',
    category: 'Automation',
    description: 'Built comprehensive automation flows that convert browsers to buyers',
    image: '/emails/email_2.png',
    stats: { revenue: '+32%', openRate: '42%', clickRate: '15%' },
  },
  {
    id: 3,
    title: 'SEO Optimization Campaign',
    category: 'SEO',
    description: 'Achieved first page rankings for 50+ high-value keywords',
    image: '/emails/email_3.png',
    stats: { traffic: '+120%', keywords: '50+', rankings: 'Top 3' },
  },
  {
    id: 4,
    title: 'Product Launch Sequence',
    category: 'Email Marketing',
    description: 'Generated $500K in launch week through strategic email campaigns',
    image: '/emails/email_4.png',
    stats: { revenue: '$500K', openRate: '52%', clickRate: '18%' },
  },
  {
    id: 5,
    title: 'Retention Flow Automation',
    category: 'Automation',
    description: 'Reduced churn by 35% with personalized retention sequences',
    image: '/emails/email_5.png',
    stats: { churn: '-35%', retention: '+28%', ltv: '+42%' },
  },
  {
    id: 6,
    title: 'Content Marketing & SEO',
    category: 'SEO',
    description: 'Built organic traffic engine generating 100K monthly visitors',
    image: '/emails/email_6.png',
    stats: { traffic: '100K', leads: '+65%', authority: '72' },
  },
]

const processSteps = [
  {
    number: '01',
    title: 'Audit & Analysis',
    description: 'Deep dive into your current marketing stack, audience data, and competitive landscape.',
  },
  {
    number: '02',
    title: 'Strategy Development',
    description: 'Create a customized roadmap aligned with your business goals and growth targets.',
  },
  {
    number: '03',
    title: 'Implementation',
    description: 'Execute campaigns with precision, from design to deployment and testing.',
  },
  {
    number: '04',
    title: 'Optimization',
    description: 'Continuous A/B testing and data-driven improvements for maximum ROI.',
  },
]

export default function OurWorkPage() {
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
              <span className="text-white">Our </span>
              <span className="gradient-text">Work</span>
            </h1>
            <p className="text-radicalz-text-muted font-glacial text-lg md:text-xl">
              Explore our portfolio of successful campaigns and see how we've helped
              brands achieve radical results through data-driven marketing strategies.
            </p>
          </div>
        </div>
      </section>

      {/* Work Grid */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {workItems.map((item) => (
              <div
                key={item.id}
                className="group relative rounded-2xl overflow-hidden bg-white/5 gradient-border hover:bg-white/10 transition-all duration-500"
              >
                {/* Image */}
                <div className="aspect-[4/3] relative overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-radicalz-dark via-transparent to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <span className="inline-block px-3 py-1 rounded-full bg-radicalz-purple/20 text-radicalz-pink font-glacial text-xs uppercase tracking-wider mb-3">
                    {item.category}
                  </span>
                  <h3 className="font-sharp-grotesk text-xl text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="font-glacial text-sm text-radicalz-text-muted mb-4">
                    {item.description}
                  </p>

                  {/* Stats */}
                  <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                    {Object.entries(item.stats).map(([key, value]) => (
                      <div key={key} className="text-center">
                        <p className="font-sharp-grotesk text-lg text-white">{value}</p>
                        <p className="font-glacial text-xs text-radicalz-text-muted capitalize">{key}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-16 md:py-24 bg-white/[0.02]">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="section-title mb-4">
              <span className="text-white">Our </span>
              <span className="gradient-text">Process</span>
            </h2>
            <p className="section-subtitle max-w-2xl mx-auto">
              A proven methodology that delivers consistent, measurable results.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <div
                key={index}
                className="relative p-6 rounded-2xl bg-white/5 gradient-border"
              >
                <span className="absolute -top-3 left-6 px-3 py-1 rounded-full bg-gradient-primary font-glacial text-sm text-white">
                  {step.number}
                </span>
                <h3 className="font-sharp-grotesk text-lg text-white mt-4 mb-3">
                  {step.title}
                </h3>
                <p className="font-glacial text-sm text-radicalz-text-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="section-title mb-6">
              <span className="text-white">Ready for </span>
              <span className="gradient-text">Radical Results?</span>
            </h2>
            <p className="section-subtitle mb-10">
              Let's discuss how we can transform your marketing and drive measurable growth for your business.
            </p>
            <Link href="/contact" className="cta-button text-base px-8 py-4">
              Start Your Project
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
