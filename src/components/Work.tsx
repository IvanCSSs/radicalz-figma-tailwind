'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Scrollbar } from 'swiper/modules'
import type { Swiper as SwiperType } from 'swiper'

import 'swiper/css'
import 'swiper/css/scrollbar'

const PHONES = [
  { title: 'Fall fits that make your brand look hot (even in the cold)' },
  { title: 'Gain Back Your Confidence' },
  { title: 'The Real Deal. The One That Fits.' },
  { title: 'Introducing a finish as unique as you' },
  { title: 'Choose Right, Get 10% Off' },
  { title: 'Time To Gear Up For The Season Ahead' },
  { title: 'Boost Your Wellness, Unlock Your Power' },
  { title: 'The Secret To Keeping Your Berries Fresh All Summer' },
  { title: 'Your Dream Luxury Vacation Starts Here' },
  { title: 'BOO! The Halloween Drop Is Live' },
  { title: "The Product Isn't The Star, Your Identity Is." },
  { title: "The Halloween Collection Is Here. It's Scary Good" },
]

export default function Work() {
  const [swiper, setSwiper] = useState<SwiperType | null>(null)

  function swipeRight() {
    swiper?.slideNext()
  }

  function swipeLeft() {
    swiper?.slidePrev()
  }

  return (
    <section className="relative pb-[clamp(40px,15vw,250px)]">
      {/* Background Blur Effects */}
      <div className="absolute top-[100px] left-0 right-0 hidden lg:flex items-center justify-between h-[calc(100%-200px)] w-full">
        <div className="work-blur" />
        <div className="work-blur mt-[100px]" />
      </div>

      <div className="container">
        {/* Header */}
        <div className="relative flex flex-col sm:flex-row items-center sm:items-center justify-between gap-[15px] z-[1]">
          <h2 className="flex-[0_1_50%] text-white font-sharp-grotesk text-[max(20px,min(4vw,50px))] font-medium leading-none text-center sm:text-left">
            LET OUR WORK DO THE{' '}
            <span className="text-[#ae2ac9]">TALKING</span>
          </h2>
          <button className="cta-button text-[max(10px,min(2vw,16px))] px-8 py-4 max-sm:px-8 max-sm:py-[10px] hover:shadow-[0px_0px_8px_0px_rgba(230,109,255,1)] transition-shadow duration-200">
            VIEW MORE
          </button>
        </div>

        {/* Scroll instruction */}
        <div className="flex items-center gap-[18px] pt-6 text-white font-glacial">
          <Image
            src="/mouse_icon.svg"
            alt="mouse icon"
            width={24}
            height={24}
          />
          scroll through the mockups to see each full email in detail.
        </div>

        {/* Swiper */}
        <div className="relative max-w-[90%] mx-auto sm:max-w-full sm:mx-0">
          <Swiper
            className="pt-[50px] sm:pt-[150px] sm:pb-[70px]"
            slidesPerView={1}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 50,
              },
            }}
            onSwiper={setSwiper}
            modules={[Scrollbar]}
            scrollbar={{
              el: '.swiper-scrollbar',
              draggable: true,
              snapOnRelease: true,
            }}
          >
            {PHONES.map((phone, index) => (
              <SwiperSlide key={index}>
                <div className="relative z-[1] max-w-[300px] md:max-w-[340px] xl:max-w-[420px] 2xl:max-w-full mx-auto sm:mx-0">
                  <div className="relative inline-block overflow-hidden">
                    {/* iPhone Frame */}
                    <img
                      src="/iphone.png"
                      alt="iPhone mockup"
                      className="relative z-[2] pointer-events-none"
                    />

                    {/* Email Content */}
                    <div className="iphone-content hide-scrollbar">
                      {/* Email Header */}
                      <div className="flex items-center gap-[9px] mx-5 mt-[15px] pb-[10px] border-b border-white/50">
                        <div className="flex-shrink-0 flex items-center justify-center w-[34px] h-[34px] bg-[#f4ce9b] rounded-full">
                          <img src="/avatar.png" alt="avatar" className="w-full h-full object-cover rounded-full" />
                        </div>
                        <div className="text-white font-apple">
                          <p className="text-[max(10px,min(1vw,14px))] font-semibold tracking-[-0.5px]">
                            BRAND YOU'VE HEARD OF
                          </p>
                          <p className="pt-1 text-xs font-medium tracking-[-0.5px]">
                            To: <span className="text-[#bdb9b9]">John</span>
                          </p>
                        </div>
                        <p className="ml-auto self-start text-[#bdb9b9] font-apple text-xs font-medium tracking-[-0.6px]">
                          Yesterday
                        </p>
                      </div>

                      {/* Email Title */}
                      <h2 className="px-5 py-[10px] pb-5 text-white text-[22px] font-apple font-bold">
                        {phone.title}
                      </h2>

                      {/* Email Image */}
                      <img
                        src={`/emails/email_${index + 1}.png`}
                        alt={`Email campaign ${index + 1}`}
                        className="block w-full"
                      />
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="swiper-scrollbar" />
        </div>

        {/* Control Buttons */}
        <div className="flex items-center justify-end gap-[15px] pt-[50px] sm:pt-5 pr-5">
          <button onClick={swipeLeft} className="control-button">
            <Image
              src="/thick_arrow.svg"
              alt="Previous"
              width={25}
              height={18}
            />
          </button>
          <button onClick={swipeRight} className="control-button">
            <Image
              src="/thick_arrow.svg"
              alt="Next"
              width={25}
              height={18}
              className="rotate-180"
            />
          </button>
        </div>
      </div>
    </section>
  )
}
