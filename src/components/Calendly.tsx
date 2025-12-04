'use client'

import { useEffect } from 'react'

export default function Calendly() {
  useEffect(() => {
    // Load Calendly widget script
    const script = document.createElement('script')
    script.src = 'https://assets.calendly.com/assets/external/widget.js'
    script.async = true
    document.body.appendChild(script)

    return () => {
      document.body.removeChild(script)
    }
  }, [])

  return (
    <section className="py-20 md:py-32">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="section-title mb-4">
            <span className="text-white">Book a </span>
            <span className="gradient-text">Free Consultation</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Schedule a call with our team to discuss your marketing goals
            and discover how we can help you achieve radical results.
          </p>
        </div>

        {/* Calendly Widget Container */}
        <div className="max-w-4xl mx-auto rounded-2xl overflow-hidden gradient-border">
          <div
            className="calendly-inline-widget"
            data-url="https://calendly.com/radicalz/consultation?hide_gdpr_banner=1&background_color=0d0818&text_color=ffffff&primary_color=ae2ac9"
            style={{ minWidth: '320px', height: '700px' }}
          />
        </div>
      </div>
    </section>
  )
}
