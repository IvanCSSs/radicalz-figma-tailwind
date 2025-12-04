'use client'

import { useState } from 'react'
import Image from 'next/image'

const services = [
  { id: 'email', label: 'Email', icon: '/email_icon.svg' },
  { id: 'automation', label: 'Automation', icon: '/automation_icon.svg' },
  { id: 'seo', label: 'SEO', icon: '/seo_icon.svg' },
]

const metrics = {
  email: [
    { label: 'Open Rate', value: '45%', change: '+12%' },
    { label: 'Click Rate', value: '8.2%', change: '+5%' },
    { label: 'Revenue', value: '$125K', change: '+28%' },
    { label: 'Subscribers', value: '50K', change: '+15%' },
  ],
  automation: [
    { label: 'Flows Active', value: '24', change: '+8' },
    { label: 'Conversion', value: '12%', change: '+4%' },
    { label: 'Revenue', value: '$85K', change: '+22%' },
    { label: 'Time Saved', value: '120h', change: '+40h' },
  ],
  seo: [
    { label: 'Keywords', value: '1.2K', change: '+300' },
    { label: 'Traffic', value: '150K', change: '+45%' },
    { label: 'Rankings', value: '#3', change: '+5' },
    { label: 'Conversions', value: '2.8%', change: '+0.8%' },
  ],
}

export default function Dashboard() {
  const [activeService, setActiveService] = useState<'email' | 'automation' | 'seo'>('email')

  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 right-0 w-[600px] h-[600px] opacity-20"
          style={{
            background: 'radial-gradient(50% 50% at 50% 50%, rgba(174, 42, 201, 0.4) 0%, rgba(174, 42, 201, 0) 100%)',
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-[400px] h-[400px] opacity-15"
          style={{
            background: 'radial-gradient(50% 50% at 50% 50%, rgba(78, 27, 153, 0.5) 0%, rgba(78, 27, 153, 0) 100%)',
          }}
        />
      </div>

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="section-title mb-4">
            <span className="text-white">Real-Time </span>
            <span className="gradient-text">Performance</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Track your marketing performance with our comprehensive dashboard.
            See the metrics that matter most to your business.
          </p>
        </div>

        {/* Service Selector */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex items-center gap-2 p-1.5 rounded-full bg-white/5 gradient-border">
            {services.map((service) => (
              <button
                key={service.id}
                onClick={() => setActiveService(service.id as 'email' | 'automation' | 'seo')}
                className={`
                  flex items-center gap-2 px-5 py-2.5 rounded-full font-glacial text-sm
                  transition-all duration-300
                  ${activeService === service.id
                    ? 'bg-gradient-primary text-white'
                    : 'text-radicalz-text-muted hover:text-white'
                  }
                `}
              >
                <Image
                  src={service.icon}
                  alt=""
                  width={18}
                  height={18}
                  className={activeService === service.id ? 'brightness-200' : 'opacity-60'}
                />
                {service.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dashboard Card */}
        <div className="max-w-4xl mx-auto">
          <div className="glass-card gradient-border p-6 md:p-10">
            {/* Metrics Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {metrics[activeService].map((metric, index) => (
                <div
                  key={index}
                  className="text-center p-4 rounded-xl bg-white/5 gradient-border"
                >
                  <p className="font-glacial text-xs text-radicalz-text-muted mb-2 uppercase tracking-wider">
                    {metric.label}
                  </p>
                  <p className="font-sharp-grotesk text-2xl md:text-3xl text-white mb-1">
                    {metric.value}
                  </p>
                  <p className="font-glacial text-sm text-green-400">
                    {metric.change}
                  </p>
                </div>
              ))}
            </div>

            {/* Chart Area */}
            <div className="mt-8 h-48 md:h-64 rounded-xl bg-white/5 gradient-border flex items-center justify-center">
              <Image
                src={
                  activeService === 'email'
                    ? '/email_showcase_graph.svg'
                    : activeService === 'seo'
                    ? '/seo_revenue_trend.svg'
                    : '/marketing_graph.svg'
                }
                alt="Performance Chart"
                width={600}
                height={200}
                className="max-w-full max-h-full object-contain p-4"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
