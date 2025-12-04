'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/contact_background.png"
          alt=""
          fill
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-radicalz-dark via-radicalz-dark/90 to-transparent" />
      </div>

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Form */}
          <div>
            <h2 className="section-title mb-4">
              <span className="text-white">Let's Create </span>
              <span className="gradient-text">Something Radical</span>
            </h2>
            <p className="section-subtitle mb-10">
              Ready to transform your marketing? Get in touch with our team
              and let's discuss how we can help you achieve radical results.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block font-glacial text-sm text-radicalz-text-muted mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-glacial placeholder:text-radicalz-text-muted focus:outline-none focus:border-radicalz-purple transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block font-glacial text-sm text-radicalz-text-muted mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-glacial placeholder:text-radicalz-text-muted focus:outline-none focus:border-radicalz-purple transition-colors"
                    placeholder="john@company.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="company" className="block font-glacial text-sm text-radicalz-text-muted mb-2">
                  Company Name
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-glacial placeholder:text-radicalz-text-muted focus:outline-none focus:border-radicalz-purple transition-colors"
                  placeholder="Your Company"
                />
              </div>

              <div>
                <label htmlFor="message" className="block font-glacial text-sm text-radicalz-text-muted mb-2">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-glacial placeholder:text-radicalz-text-muted focus:outline-none focus:border-radicalz-purple transition-colors resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              <button
                type="submit"
                className="cta-button text-base px-8 py-4 w-full sm:w-auto"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Right Column - Info Cards */}
          <div className="space-y-6">
            {/* Email Card */}
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm gradient-border">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-primary">
                  <Image
                    src="/email_icon.svg"
                    alt=""
                    width={24}
                    height={24}
                    className="brightness-200"
                  />
                </div>
                <div>
                  <h3 className="font-sharp-grotesk text-lg text-white mb-1">
                    Email Us
                  </h3>
                  <a
                    href="mailto:hello@radicalz.io"
                    className="font-glacial text-radicalz-text-muted hover:text-radicalz-pink transition-colors"
                  >
                    hello@radicalz.io
                  </a>
                </div>
              </div>
            </div>

            {/* Schedule Card */}
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm gradient-border">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-primary">
                  <Image
                    src="/dm_icon.svg"
                    alt=""
                    width={24}
                    height={24}
                    className="brightness-200"
                  />
                </div>
                <div>
                  <h3 className="font-sharp-grotesk text-lg text-white mb-1">
                    Schedule a Call
                  </h3>
                  <p className="font-glacial text-radicalz-text-muted">
                    Book a free consultation with our team
                  </p>
                </div>
              </div>
            </div>

            {/* Social Proof */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-radicalz-purple/20 to-radicalz-purple-bright/20 gradient-border">
              <div className="flex items-center gap-4 mb-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-gradient-primary border-2 border-radicalz-dark"
                    />
                  ))}
                </div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Image
                      key={i}
                      src="/star.svg"
                      alt=""
                      width={16}
                      height={16}
                    />
                  ))}
                </div>
              </div>
              <p className="font-glacial text-sm text-white">
                <span className="font-bold">100+ brands</span> trust Radicalz for their marketing needs
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
