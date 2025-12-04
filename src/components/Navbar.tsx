'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about-us', label: 'About Us' },
  { href: '/our-work', label: 'Our Work' },
  { href: '/case-studies', label: 'Case Studies' },
  { href: '/blogs', label: 'Blogs' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isMenuOpen) {
      document.body.classList.add('menu-open')
    } else {
      document.body.classList.remove('menu-open')
    }
  }, [isMenuOpen])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'py-2' : 'py-4'
      }`}
    >
      <nav className="container">
        <div
          className={`
            relative flex items-center justify-between px-6 py-4 rounded-full
            backdrop-blur-md bg-radicalz-dark/80 gradient-border
            transition-all duration-300
          `}
        >
          {/* Logo */}
          <Link href="/" className="relative z-10 flex-shrink-0">
            <Image
              src="/logo.svg"
              alt="Radicalz"
              width={140}
              height={32}
              className="h-8 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`
                  font-glacial text-sm transition-colors duration-300
                  ${pathname === link.href
                    ? 'text-white'
                    : 'text-radicalz-text-muted hover:text-white'
                  }
                `}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <Link
            href="/contact"
            className="hidden lg:flex cta-button text-sm"
          >
            Get Started
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden relative z-10 w-10 h-10 flex flex-col items-center justify-center gap-1.5"
            aria-label="Toggle menu"
          >
            <span
              className={`
                w-6 h-0.5 bg-white transition-all duration-300
                ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}
              `}
            />
            <span
              className={`
                w-6 h-0.5 bg-white transition-all duration-300
                ${isMenuOpen ? 'opacity-0' : ''}
              `}
            />
            <span
              className={`
                w-6 h-0.5 bg-white transition-all duration-300
                ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}
              `}
            />
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`
            lg:hidden fixed inset-0 top-20 bg-radicalz-dark/95 backdrop-blur-lg
            transition-all duration-300 z-40
            ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}
          `}
        >
          <div className="container py-8 flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`
                  font-glacial text-2xl transition-colors duration-300
                  ${pathname === link.href
                    ? 'text-white'
                    : 'text-radicalz-text-muted hover:text-white'
                  }
                `}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="cta-button text-lg mt-4 w-fit"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>
    </header>
  )
}
