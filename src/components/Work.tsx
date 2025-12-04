'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Autoplay } from 'swiper/modules'
import type { Swiper as SwiperType } from 'swiper'

import 'swiper/css'
import 'swiper/css/navigation'

const emails = [
  { id: 1, src: '/emails/email_1.png', alt: 'Email Campaign 1' },
  { id: 2, src: '/emails/email_2.png', alt: 'Email Campaign 2' },
  { id: 3, src: '/emails/email_3.png', alt: 'Email Campaign 3' },
  { id: 4, src: '/emails/email_4.png', alt: 'Email Campaign 4' },
  { id: 5, src: '/emails/email_5.png', alt: 'Email Campaign 5' },
  { id: 6, src: '/emails/email_6.png', alt: 'Email Campaign 6' },
  { id: 7, src: '/emails/email_7.png', alt: 'Email Campaign 7' },
  { id: 8, src: '/emails/email_8.png', alt: 'Email Campaign 8' },
]

export default function Work() {
  const swiperRef = useRef<SwiperType | null>(null)

  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <Image
          src="/showcase_pattern.png"
          alt=""
          fill
          className="object-cover"
        />
      </div>

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
          <div>
            <h2 className="section-title mb-4">
              <span className="text-white">Email </span>
              <span className="gradient-text">Showcase</span>
            </h2>
            <p className="section-subtitle max-w-xl">
              Explore our collection of high-converting email designs
              that drive engagement and revenue.
            </p>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              className="w-12 h-12 flex items-center justify-center rounded-full bg-white/5 gradient-border hover:bg-white/10 transition-colors"
              aria-label="Previous slide"
            >
              <Image
                src="/chevron.svg"
                alt=""
                width={20}
                height={20}
                className="rotate-180"
              />
            </button>
            <button
              onClick={() => swiperRef.current?.slideNext()}
              className="w-12 h-12 flex items-center justify-center rounded-full bg-white/5 gradient-border hover:bg-white/10 transition-colors"
              aria-label="Next slide"
            >
              <Image
                src="/chevron.svg"
                alt=""
                width={20}
                height={20}
              />
            </button>
          </div>
        </div>

        {/* Email Carousel */}
        <Swiper
          modules={[Navigation, Autoplay]}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          spaceBetween={24}
          slidesPerView={1}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="!overflow-visible"
        >
          {emails.map((email) => (
            <SwiperSlide key={email.id}>
              <div className="group relative">
                {/* iPhone Frame */}
                <div className="relative aspect-[9/16] max-w-[280px] mx-auto">
                  {/* Phone Frame */}
                  <Image
                    src="/iphone.png"
                    alt=""
                    fill
                    className="object-contain z-10 pointer-events-none"
                  />

                  {/* Email Content */}
                  <div className="absolute inset-[4%] rounded-[32px] overflow-hidden">
                    <Image
                      src={email.src}
                      alt={email.alt}
                      fill
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
