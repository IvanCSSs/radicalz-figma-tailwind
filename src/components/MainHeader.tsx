import Link from 'next/link'

export default function MainHeader() {
  return (
    <header className="relative z-[1] overflow-x-hidden">
      {/* Globe background effect */}
      <div className="globe" />

      <div className="container flex flex-col min-h-screen py-[43px] md:py-[43px] pt-[150px] md:pt-[43px]">
        {/* Spacer for navbar */}
        <div className="flex-1 basis-1/2" />

        {/* Content */}
        <div className="flex-1 basis-1/2 flex flex-col md:pt-[10%]">
          <h1 className="text-white font-sharp-grotesk font-medium text-center text-[max(26px,min(5vw,60px))] leading-tight cursor-default m-0">
            RADICAL RESULTS REQUIRE{' '}
            <span className="bg-gradient-highlight bg-clip-text text-transparent">
              RADICAL
            </span>{' '}
            SOLUTIONS
          </h1>

          <p className="pt-[37px] mx-auto max-w-[85%] md:max-w-[65%] text-[#c9bad1] font-glacial text-[max(14px,min(2vw,18px))] font-normal text-center">
            While others follow yesterday's playbook, you'll be leading
            tomorrow's market.
          </p>

          <div className="flex justify-center mt-8">
            <Link
              href="/contact"
              className="cta-button px-[58px] py-4 text-base md:px-8 md:py-4 hover:shadow-[0px_0px_8px_0px_rgba(230,109,255,1)] transition-shadow duration-200"
            >
              LET'S CHAT
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
