'use client'

import { useEffect, useRef, useState } from 'react'

export default function Video() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const [showOverlay, setShowOverlay] = useState(true)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.8 && videoRef.current) {
          videoRef.current.play()
          setIsPlaying(true)
          setShowOverlay(false)
        }
      },
      {
        threshold: Array.from({ length: 101 }, (_, i) => i / 100),
      }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  return (
    <section className="relative z-[1]">
      <div className="container max-md:max-w-full">
        <div
          ref={containerRef}
          className="relative p-[2px] h-[30vh] sm:h-[60vh] lg:h-[70vh] xl:h-[90vh] md:rounded-[15px] transition-[margin] duration-200 gradient-border"
        >
          {/* Video Overlay */}
          <div
            className={`absolute inset-0 z-[1] rounded-[inherit] pointer-events-none transition-opacity duration-1000 ${
              showOverlay ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              backgroundImage: 'linear-gradient(180deg, rgba(224, 208, 255, 0.3534) 0%, rgba(43, 12, 63, 0.62) 100%)',
            }}
          />

          {/* Video Element */}
          <video
            ref={videoRef}
            className="w-full h-full object-cover rounded-[inherit]"
            muted={isMuted}
            playsInline
            loop
          >
            <source
              src="http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
              type="video/mp4"
            />
          </video>

          {/* Custom Controls */}
          <div className="absolute right-5 sm:right-[30px] lg:right-[50px] bottom-[50px] sm:bottom-[85px] lg:bottom-[88px] z-[2] flex items-center gap-4">
            {/* Mute Button */}
            <button
              onClick={toggleMute}
              className="w-[30px] h-[30px] sm:w-[68px] sm:h-[65px] lg:w-[74px] lg:h-[68px] flex items-center justify-center bg-[#200a28]/50 rounded-[15px] transition-colors hover:bg-[#200a28]"
              aria-label={isMuted ? 'Unmute' : 'Mute'}
            >
              <svg
                className="w-[18px] h-[18px] sm:w-9 sm:h-9"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
              >
                {isMuted ? (
                  <>
                    <path d="M11 5L6 9H2v6h4l5 4V5z" />
                    <line x1="23" y1="9" x2="17" y2="15" />
                    <line x1="17" y1="9" x2="23" y2="15" />
                  </>
                ) : (
                  <>
                    <path d="M11 5L6 9H2v6h4l5 4V5z" />
                    <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                  </>
                )}
              </svg>
            </button>

            {/* Play/Pause Button */}
            <button
              onClick={togglePlay}
              className="w-[30px] h-[30px] sm:w-[68px] sm:h-[65px] lg:w-[74px] lg:h-[68px] flex items-center justify-center bg-[#200a28] rounded-[15px] transition-colors hover:bg-[#200a28]/80"
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              <svg
                className="w-[18px] h-[18px] sm:w-9 sm:h-9"
                viewBox="0 0 24 24"
                fill="white"
              >
                {isPlaying ? (
                  <>
                    <rect x="6" y="4" width="4" height="16" />
                    <rect x="14" y="4" width="4" height="16" />
                  </>
                ) : (
                  <polygon points="5 3 19 12 5 21 5 3" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
