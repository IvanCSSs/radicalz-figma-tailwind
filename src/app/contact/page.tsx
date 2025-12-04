import Contact from '@/components/Contact'
import Calendly from '@/components/Calendly'

export default function ContactPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-8 md:pt-40 md:pb-12 overflow-hidden">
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
              <span className="text-white">Get In </span>
              <span className="gradient-text">Touch</span>
            </h1>
            <p className="text-radicalz-text-muted font-glacial text-lg md:text-xl">
              Ready to transform your marketing? We'd love to hear from you.
              Let's discuss how we can help you achieve radical results.
            </p>
          </div>
        </div>
      </section>

      <Contact />
      <Calendly />
    </>
  )
}
