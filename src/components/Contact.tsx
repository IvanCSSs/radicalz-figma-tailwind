'use client'

export default function Contact() {
  return (
    <div className="relative flex flex-col md:flex-row bg-[rgba(15,11,25,0.54)] rounded-[20px] z-0 gradient-border">
      {/* Form Section */}
      <div className="flex-[0_0_55%] px-4 py-10 md:p-10 lg:p-[50px_55px] xl:p-[82px_85px_62px_104px]">
        <h2 className="text-white font-sharp-grotesk text-[max(20px,min(3vw,40px))] font-medium text-center">
          YOUR MARKETING SHOULD PRINT MONEY
        </h2>
        <p className="max-w-[80%] mx-auto py-[25px] pb-[58px] text-white font-glacial text-sm sm:text-base font-normal text-center">
          We specialize in campaigns that convert. Tell us your challenge and
          we'll show you how to solve it.
        </p>

        <form className="flex flex-col gap-[25px]">
          <div className="contact-input-wrapper">
            <input type="text" placeholder="Your name" />
          </div>
          <div className="contact-input-wrapper">
            <input type="email" placeholder="Your email address" />
          </div>
          <div className="contact-input-wrapper h-[145px]">
            <textarea
              rows={8}
              placeholder="Type out your message"
              className="resize-none"
            />
          </div>
          <button
            type="submit"
            className="cta-button py-[15px] px-[55px] mt-[5px] text-sm z-[1] self-start relative overflow-hidden group"
          >
            LET'S CHAT
            <span className="absolute inset-[1px] rounded-[inherit] bg-gradient-to-r from-[#ae2ac9] to-[#4e1b99] opacity-0 group-hover:opacity-100 transition-opacity duration-200 -z-[1]" />
          </button>
        </form>
      </div>

      {/* Background Image Section */}
      <div
        className="relative flex-[0_0_45%] min-h-[20vh] rounded-b-[20px] md:rounded-r-[20px] md:rounded-bl-none bg-cover bg-[100%_100%] md:bg-[center_15%]"
        style={{
          backgroundImage: 'url(/contact_background.png)',
          backgroundSize: '100% 200%',
        }}
      >
        <div className="absolute inset-0 bg-black/50 rounded-[inherit]" />
      </div>
    </div>
  )
}
