import Image from 'next/image'

const steps = [
  {
    number: '01',
    title: 'Discovery',
    description: 'We dive deep into your business, understanding your goals, audience, and current challenges to create a tailored strategy.',
    icon: '/search_icon.svg',
  },
  {
    number: '02',
    title: 'Strategy',
    description: 'Our team develops a comprehensive plan combining email marketing, automation, and SEO to maximize your ROI.',
    icon: '/settings.svg',
  },
  {
    number: '03',
    title: 'Execution',
    description: 'We implement, test, and optimize every campaign with data-driven decisions to ensure radical results.',
    icon: '/automation_icon.svg',
  },
]

export default function OurApproach() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Background Effect */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-10 pointer-events-none"
        style={{
          background: 'radial-gradient(50% 50% at 50% 50%, rgba(174, 42, 201, 0.4) 0%, rgba(174, 42, 201, 0) 100%)',
        }}
      />

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <h2 className="section-title mb-4">
            <span className="text-white">Our </span>
            <span className="gradient-text">Approach</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            A proven three-step process that transforms your marketing
            and delivers measurable results.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="group relative"
            >
              {/* Card */}
              <div className="relative h-full p-8 rounded-2xl bg-white/5 backdrop-blur-sm gradient-border transition-all duration-500 hover:bg-white/10">
                {/* Step Number */}
                <div className="absolute -top-4 left-8">
                  <span className="inline-block px-4 py-1 rounded-full bg-gradient-primary font-glacial text-sm text-white">
                    {step.number}
                  </span>
                </div>

                {/* Icon */}
                <div className="w-14 h-14 mb-6 mt-4 flex items-center justify-center rounded-xl bg-white/5 gradient-border">
                  <Image
                    src={step.icon}
                    alt=""
                    width={28}
                    height={28}
                    className="opacity-80 group-hover:opacity-100 transition-opacity"
                  />
                </div>

                {/* Content */}
                <h3 className="font-sharp-grotesk text-xl md:text-2xl text-white mb-4">
                  {step.title}
                </h3>
                <p className="font-glacial text-radicalz-text-muted leading-relaxed">
                  {step.description}
                </p>

                {/* Hover Arrow */}
                <div className="mt-6 flex items-center gap-2 text-radicalz-pink opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="font-glacial text-sm">Learn more</span>
                  <Image
                    src="/arrow_right_purple.svg"
                    alt=""
                    width={16}
                    height={16}
                  />
                </div>
              </div>

              {/* Connecting Line (hidden on last item) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-px bg-gradient-to-r from-radicalz-purple to-radicalz-purple-bright opacity-30" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
