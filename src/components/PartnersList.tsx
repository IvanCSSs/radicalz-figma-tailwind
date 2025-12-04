'use client'

import { useEffect, useRef } from 'react'

export default function PartnersList() {
  const partnersListRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const ref = partnersListRef.current
    if (!ref) return

    const listItems = Array.from(ref.children)
    listItems.forEach((item) => {
      const duplicatedItem = item.cloneNode(true) as HTMLElement
      duplicatedItem.setAttribute('aria-hidden', 'true')
      ref.appendChild(duplicatedItem)
    })
  }, [])

  return (
    <div className="relative flex flex-col lg:flex-row items-center gap-[50px] py-[10px] pb-[100px] lg:overflow-hidden" style={{ clipPath: 'polygon(0% 0%, 200% 0%, 200% 100%, 0% 100%)' }}>
      {/* Fade out gradient on right side (desktop only) */}
      <div
        className="hidden lg:block absolute top-1/2 right-[-10px] w-[20%] h-full -translate-y-full rotate-180 z-[1]"
        style={{ backgroundImage: 'linear-gradient(269.97deg, rgba(11, 7, 19, 0) 0.03%, #0b0713 86.96%)' }}
      />

      {/* Title Section */}
      <div className="flex-shrink-0 px-[10px] py-[5px] text-white font-sharp-grotesk bg-[#0f0a1d] text-[max(20px,min(3vw,26px))] font-medium text-center lg:text-left lg:pr-20 z-[3]">
        BROUGHT SUCCESS TO
        <br />
        <span className="bg-gradient-highlight bg-clip-text text-transparent">
          OVER 250 BRANDS
        </span>
      </div>

      {/* Scrolling Partners List */}
      <div className="self-start flex-1 flex justify-center items-center lg:self-auto">
        <ul
          ref={partnersListRef}
          className="flex items-center gap-[65px] w-[2000px] animate-partners-scroll hover:[animation-play-state:paused]"
        >
          <li className="flex-[0_0_auto]">
            <img src="/logo_placeholder.png" alt="Partner logo" className="max-w-[130px]" />
          </li>
          <li className="flex-[0_0_auto]">
            <img src="/logo_placeholder.png" alt="Partner logo" className="max-w-[130px]" />
          </li>
          <li className="flex-[0_0_auto]">
            <img src="/logo_placeholder.png" alt="Partner logo" className="max-w-[130px]" />
          </li>
          <li className="flex-[0_0_auto]">
            <img src="/logo_placeholder.png" alt="Partner logo" className="max-w-[130px]" />
          </li>
          <li className="flex-[0_0_auto]">
            <img src="/logo_placeholder.png" alt="Partner logo" className="max-w-[130px]" />
          </li>
          <li className="flex-[0_0_auto]">
            <img src="/logo_placeholder.png" alt="Partner logo" className="max-w-[130px]" />
          </li>
          <li className="flex-[0_0_auto]">
            <img src="/logo_placeholder.png" alt="Partner logo" className="max-w-[130px]" />
          </li>
        </ul>
      </div>
    </div>
  )
}
