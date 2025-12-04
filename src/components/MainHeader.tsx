import Image from 'next/image'
import Link from 'next/link'

export default function MainHeader() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Main background image */}
        <Image
          src="/background.png"
          alt=""
          fill
          className="object-cover opacity-30"
          priority
        />

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-radicalz-dark via-transparent to-radicalz-dark" />

        {/* Radial glow effect */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-30"
          style={{
            background: 'radial-gradient(50% 50% at 50% 50%, rgba(174, 42, 201, 0.4) 0%, rgba(174, 42, 201, 0) 100%)',
          }}
        />
      </div>

      {/* Animated Globe */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-20 animate-float">
        <Image
          src="/glowing-globe.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      {/* Content */}
      <div className="container relative z-10 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Main Title */}
          <h1 className="text-responsive-hero font-sharp-grotesk font-medium mb-6 leading-tight">
            <span className="block text-white">RADICAL RESULTS</span>
            <span className="block text-white">REQUIRE</span>
            <span className="block gradient-text">RADICAL SOLUTIONS</span>
          </h1>

          {/* Subtitle */}
          <p className="text-radicalz-text-muted font-glacial text-lg md:text-xl max-w-2xl mx-auto mb-10">
            We help e-commerce brands scale through data-driven email marketing,
            automation, and SEO strategies that deliver measurable results.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="cta-button text-base px-8 py-4">
              Get Started
            </Link>
            <Link
              href="/our-work"
              className="inline-flex items-center gap-2 font-glacial text-white hover:text-radicalz-pink transition-colors duration-300"
            >
              View Our Work
              <Image
                src="/arrow.svg"
                alt=""
                width={16}
                height={16}
              />
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <Image
            src="/mouse_icon.svg"
            alt="Scroll down"
            width={24}
            height={36}
            className="opacity-50"
          />
        </div>
      </div>
    </section>
  )
}
