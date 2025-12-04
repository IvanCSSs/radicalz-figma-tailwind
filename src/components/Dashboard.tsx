'use client'

import { useState } from 'react'
import Image from 'next/image'

const FIRST_METRIC = [
  { value: '42.1', indicator: '%', indicatorValue: 'Open rate', receipients: 21 },
  { value: '19.3', indicator: '%', indicatorValue: 'Clicked rate', receipients: 17.299 },
  { value: '0', indicator: '%', indicatorValue: 'Placed order rate', receipients: 21 },
  { value: '7,239.52', indicator: '$', indicatorValue: 'Placed order value', receipients: 21, additionalMetrics: ['$314.76 AOV', '$0.08 per recipient'] },
]

const SECOND_METRIC = [
  { value: '21.19', indicator: '%', indicatorValue: 'Metric rate', receipients: 90100 },
  { value: '10', indicator: '%', indicatorValue: 'Metric clicked rate', receipients: 50 },
  { value: '20', indicator: '$', indicatorValue: 'Metric order rate', receipients: 10000 },
  { value: '123.1', indicator: '$', indicatorValue: 'Metric order value', receipients: 21, additionalMetrics: ['$314.76 AOV', '$0.08 per recipient'] },
]

const THIRD_METRIC = [
  { value: '42.1', indicator: '%', indicatorValue: 'Open rate', receipients: 21 },
  { value: '19.3', indicator: '%', indicatorValue: 'Clicked rate', receipients: 17.299 },
  { value: '0', indicator: '%', indicatorValue: 'Placed order rate', receipients: 21 },
  { value: '7,239.52', indicator: '$', indicatorValue: 'Placed order value', receipients: 21, additionalMetrics: ['$314.76 AOV', '$0.08 per recipient'] },
]

const METRICS: Record<number, typeof FIRST_METRIC> = {
  1: FIRST_METRIC,
  2: SECOND_METRIC,
  3: THIRD_METRIC,
}

const DROPDOWN = [
  { value: 1, text: 'Placed order' },
  { value: 2, text: 'Second metric' },
  { value: 3, text: 'Third metric' },
]

const SERVICE = {
  email: 1,
  automation: 2,
  seo: 3,
}

export default function Dashboard() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [selectedMetric, setSelectedMetric] = useState(1)
  const [clickedService, setClickedService] = useState<number | null>(SERVICE.email)

  const selectedDropdownEl = DROPDOWN.find((el) => el.value === selectedMetric)

  function handleMetricSelection(value: number) {
    setSelectedMetric(value)
    setIsDropdownOpen(false)
  }

  function handleServiceClick(service: number) {
    setClickedService((prev) => (prev === service ? null : service))
  }

  return (
    <section className="relative pb-[50px] sm:pt-[max(50px,5vw)] md:pb-[80px] lg:pb-[150px]">
      <div className="container">
        {/* Title Section */}
        <div className="relative flex flex-col items-center justify-center gap-[15px] sm:gap-5 md:gap-[35px] mx-auto py-10 sm:py-[50px] md:pt-[100px] pb-[60px] sm:pb-[100px] z-[1]">
          <h2 className="max-w-[17ch] text-white font-sharp-grotesk text-[max(26px,min(5vw,60px))] font-medium text-center">
            WHERE BUSINESS{' '}
            <span className="bg-gradient-highlight bg-clip-text text-transparent">
              GROWTH
            </span>{' '}
            MEETS DESIGN BRILLIANCE
          </h2>
          <p className="text-[#c9bad1] font-glacial text-[14px] sm:text-[17px] leading-none text-center sm:max-w-[80%] md:max-w-[60%]">
            Enterprise-grade email strategy, delivered seamlessly. The expertise
            that typically requires a full department, optimized for brands
            scaling to $50M+.
          </p>
        </div>

        {/* Services List */}
        <ul className="relative flex items-end justify-center gap-5 sm:gap-[55px] mt-auto pb-[5%] z-[1]">
          {/* Email Service */}
          <li
            className="flex-[0_1_200px] flex flex-col items-center gap-5 cursor-pointer"
            onClick={() => handleServiceClick(SERVICE.email)}
          >
            <div className="relative flex justify-center items-center w-20 h-20 p-3 z-[1]">
              <div
                className={`absolute inset-0 rounded-full pointer-events-none transition-all duration-150 ${
                  clickedService === SERVICE.email
                    ? 'opacity-100 animate-gradient-rotate'
                    : 'opacity-0'
                }`}
                style={{
                  backgroundImage: 'radial-gradient(circle, #e66dff 0%, rgba(230,109,255,0.6) 25%, rgba(230,109,255,0.3) 50%, rgba(230,109,255,0.1) 75%, rgba(255,255,255,0) 100%)',
                  backgroundSize: '150% 150%',
                }}
              />
              <Image
                width={50}
                height={50}
                src="/email_icon.svg"
                alt="Email marketing services"
                className="h-[50px] w-auto relative z-[1]"
              />
            </div>
            <p className={`max-w-[80%] sm:max-w-full text-[14px] sm:text-base font-glacial text-center ${
              clickedService === SERVICE.email ? 'text-white font-bold' : 'text-[#f5d8ff]'
            }`}>
              EMAIL & SMS MARKETING
            </p>
          </li>

          {/* Automation Service */}
          <li
            className="flex-[0_1_200px] flex flex-col items-center gap-5 cursor-pointer"
            onClick={() => handleServiceClick(SERVICE.automation)}
          >
            <div className="relative flex justify-center items-center w-20 h-20 p-3 z-[1]">
              <div
                className={`absolute inset-0 rounded-full pointer-events-none transition-all duration-150 ${
                  clickedService === SERVICE.automation
                    ? 'opacity-100 animate-gradient-rotate'
                    : 'opacity-0'
                }`}
                style={{
                  backgroundImage: 'radial-gradient(circle, #e66dff 0%, rgba(230,109,255,0.6) 25%, rgba(230,109,255,0.3) 50%, rgba(230,109,255,0.1) 75%, rgba(255,255,255,0) 100%)',
                  backgroundSize: '150% 150%',
                }}
              />
              <Image
                width={50}
                height={50}
                src="/automation_icon.svg"
                alt="Automation services"
                className="h-[50px] w-auto relative z-[1]"
              />
            </div>
            <p className={`max-w-[80%] sm:max-w-full text-[14px] sm:text-base font-glacial text-center ${
              clickedService === SERVICE.automation ? 'text-white font-bold' : 'text-[#f5d8ff]'
            }`}>
              AUTOMATION SERVICES
            </p>
          </li>

          {/* SEO Service */}
          <li
            className="flex-[0_1_200px] flex flex-col items-center gap-5 cursor-pointer"
            onClick={() => handleServiceClick(SERVICE.seo)}
          >
            <div className="relative flex justify-center items-center w-20 h-20 p-3 z-[1]">
              <div
                className={`absolute inset-0 rounded-full pointer-events-none transition-all duration-150 ${
                  clickedService === SERVICE.seo
                    ? 'opacity-100 animate-gradient-rotate'
                    : 'opacity-0'
                }`}
                style={{
                  backgroundImage: 'radial-gradient(circle, #e66dff 0%, rgba(230,109,255,0.6) 25%, rgba(230,109,255,0.3) 50%, rgba(230,109,255,0.1) 75%, rgba(255,255,255,0) 100%)',
                  backgroundSize: '150% 150%',
                }}
              />
              <Image
                width={50}
                height={50}
                src="/seo_icon.svg"
                alt="SEO services"
                className="h-[50px] w-auto relative z-[1]"
              />
            </div>
            <p className={`max-w-[60%] sm:max-w-full text-[14px] sm:text-base font-glacial text-center ${
              clickedService === SERVICE.seo ? 'text-white font-bold' : 'text-[#f5d8ff]'
            }`}>
              SEO SERVICES
            </p>
          </li>
        </ul>

        {/* Dashboard Card */}
        <div className="relative p-[5px] -mx-[5px] sm:max-w-[95%] sm:mx-auto bg-[#0d0818] rounded-[20px] z-0 dashboard-animated-border">
          <div className="relative rounded-[15px] gradient-border">
            {/* Dashboard Header */}
            <div className="flex items-center gap-4 md:gap-[38px] px-[18px] md:px-10 lg:px-[50px] pt-[11px] pb-[7px] md:pt-5 md:pb-[15px] lg:pt-[25px] lg:pb-5 border-b border-[rgba(69,41,102,0.65)] text-white font-glacial">
              <p className="text-[max(14px,min(2vw,16px))]">Deliverability</p>
              <p className="text-[max(14px,min(2vw,16px))]">Watch Live</p>
            </div>

            {/* Dashboard Content */}
            <div className="p-[13px_18px] md:p-[20px_40px_15px] lg:p-[32px_89px]">
              {/* Dropdown */}
              <div>
                <p className="text-white font-glacial font-bold text-[max(13px,min(2vw,16px))]">
                  Conversion metric
                </p>
                <div className="relative mt-[7px] w-[min(190px,45%)] md:w-[230px] lg:w-[344px]">
                  <button
                    onClick={() => setIsDropdownOpen((prev) => !prev)}
                    className="flex items-center w-full p-[5px] lg:p-[14px_16px] bg-transparent border border-[rgba(69,41,102,0.65)] rounded-[5px] text-white font-glacial text-[max(14px,min(2vw,16px))] cursor-pointer"
                  >
                    <Image
                      width={24}
                      height={24}
                      src="/settings.svg"
                      alt="conversion metric"
                      className="w-[18px] h-[18px] sm:w-6 sm:h-6"
                    />
                    <span className="pl-[10px] sm:pl-7">{selectedDropdownEl?.text}</span>
                    <Image
                      src="/chevron.svg"
                      alt="open dropdown"
                      width={24}
                      height={24}
                      className={`ml-auto w-[18px] h-[18px] sm:w-6 sm:h-6 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {isDropdownOpen && (
                    <ul className="absolute left-0 right-0 top-[calc(100%-5px)] flex flex-col bg-[rgba(12,7,23,1)] border border-[rgba(69,41,102,0.65)] border-t-0 rounded-b-[5px] z-[3]">
                      {DROPDOWN.map((el) => (
                        <li
                          key={el.value}
                          className={`flex items-center p-[5px] lg:p-[10px_16px] cursor-default ${
                            selectedMetric === el.value
                              ? 'bg-[#4f1775]'
                              : 'hover:bg-[#8029ba]'
                          }`}
                          onClick={() => handleMetricSelection(el.value)}
                        >
                          <Image
                            width={24}
                            height={24}
                            src="/settings.svg"
                            alt="conversion metric"
                            className="w-[18px] h-[18px] sm:w-6 sm:h-6"
                          />
                          <p className="pl-[10px] md:pl-7 text-white font-glacial font-normal">
                            {el.text}
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Indicators Grid */}
              <div className="grid grid-cols-2 gap-[7px] md:gap-[15px] lg:gap-[30px] pt-[26px]">
                {METRICS[selectedMetric].map((metric, index) => (
                  <article
                    key={index}
                    className="p-[calc(1vw+1.5625vw)_calc(1.5vw+1.5625vw)] lg:p-[24px_27px] bg-[rgba(12,7,23,1)] border border-[rgba(69,41,102,0.65)] rounded-[10px] font-glacial z-[2]"
                  >
                    <p className="pb-2 md:pb-[15px] text-white text-[max(24px,min(6vw,48px))] font-bold">
                      {metric.value} {metric.indicator}
                    </p>
                    <p className="pb-[3px] text-white text-[max(11px,min(2.5vw,16px))] font-bold">
                      {metric.indicatorValue}
                    </p>
                    <p className="pb-[3px] text-[#ae2ac9] text-[max(11px,min(2vw,14px))]">
                      {metric.receipients} recepients
                    </p>
                    {metric.additionalMetrics?.map((additional, idx) => (
                      <p key={idx} className="pb-[3px] text-white text-[max(11px,min(2vw,14px))]">
                        {additional}
                      </p>
                    ))}
                  </article>
                ))}
              </div>
            </div>

            {/* Radial Background Glow */}
            <div
              className="absolute left-1/2 bottom-5 h-[20%] w-[95%] -translate-x-1/2 blur-[100px] pointer-events-none"
              style={{
                background: 'radial-gradient(103.33% 103.33% at 50% -3.33%, #4f1775 0%, #21012b 100%)',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
