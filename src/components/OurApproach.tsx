export default function OurApproach() {
  return (
    <section className="pb-10 sm:pb-[85px] lg:pb-[150px] overflow-x-hidden">
      <div className="container flex flex-col gap-[30px] sm:gap-[60px] lg:gap-[120px]">
        <h2 className="text-white font-sharp-grotesk text-[max(20px,min(4vw,50px))] font-medium text-center sm:text-left">
          OUR APPROACH
        </h2>

        <div className="relative flex justify-center items-stretch flex-wrap gap-[30px]">
          {/* Card 1 */}
          <article className="relative w-[min(410px,calc(100%-30px))] max-w-[80%] sm:max-w-full">
            <div className="approach-card">
              <h3 className="relative text-white font-sharp-grotesk text-[max(16px,min(2.5vw,32px))] font-medium leading-none z-[2]">
                UNDERSTAND. FAST
              </h3>
              <p className="relative pt-6 text-white font-glacial text-[max(14px,min(2vw,20px))] font-normal z-[2]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Praesent mollis a velit ut vulputate.
              </p>
            </div>
            <p className="absolute left-[10px] bottom-5 text-[#ad2ac7] font-glacial text-[60px] font-bold">
              01
            </p>
          </article>

          {/* Card 2 */}
          <article className="relative w-[min(410px,calc(100%-30px))] max-w-[80%] sm:max-w-full">
            <div className="approach-card">
              <h3 className="relative text-white font-sharp-grotesk text-[max(16px,min(2.5vw,32px))] font-medium leading-none z-[2]">
                SET UP A PLAN
              </h3>
              <p className="relative pt-6 text-white font-glacial text-[max(14px,min(2vw,20px))] font-normal z-[2]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Praesent mollis a velit ut vulputate.
              </p>
            </div>
            <p className="absolute left-[10px] bottom-5 text-[#ad2ac7] font-glacial text-[60px] font-bold">
              02
            </p>
          </article>

          {/* Card 3 */}
          <article className="relative w-[min(410px,calc(100%-30px))] max-w-[80%] sm:max-w-full">
            <div className="approach-card">
              <h3 className="relative text-white font-sharp-grotesk text-[max(16px,min(2.5vw,32px))] font-medium leading-none z-[2]">
                EXECUTE AND GET RESULTS
              </h3>
              <p className="relative pt-6 text-white font-glacial text-[max(14px,min(2vw,20px))] font-normal z-[2]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Praesent mollis a velit ut vulputate.
              </p>
            </div>
            <p className="absolute left-[10px] bottom-5 text-[#ad2ac7] font-glacial text-[60px] font-bold">
              03
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
