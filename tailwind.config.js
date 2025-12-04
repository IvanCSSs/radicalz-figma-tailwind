/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand colors
        'radicalz-dark': '#0d0818',
        'radicalz-darker': '#080411',
        'radicalz-purple': {
          DEFAULT: '#4e1b99',
          light: '#9000ff',
          bright: '#ae2ac9',
          accent: '#a618d8',
        },
        'radicalz-pink': {
          DEFAULT: '#ff4fb4',
          light: '#e66dff',
          soft: '#f5d8ff',
        },
        'radicalz-text': {
          DEFAULT: '#ffffff',
          muted: 'rgba(255, 255, 255, 0.6)',
          soft: '#c9bad1',
        },
      },
      fontFamily: {
        'sharp-grotesk': ['Sharp Grotesk', 'sans-serif'],
        'glacial': ['Glacial Indifference', 'sans-serif'],
      },
      backgroundImage: {
        // Primary brand gradient
        'gradient-primary': 'linear-gradient(90deg, #4e1b99 0%, #ae2ac9 100%)',
        // Highlight gradient for titles
        'gradient-highlight': 'linear-gradient(103.5deg, #ff4fb4 -4.69%, #8919b0 49.94%, #a618d8 95.55%)',
        // Border gradient
        'gradient-border': 'linear-gradient(103.5deg, rgba(218, 74, 186, 0.41) -4.69%, rgba(187, 179, 204, 0.07) 25.84%, rgba(177, 161, 209, 0.12) 50.3%, rgba(169, 145, 214, 0.12) 75.5%, rgba(155, 121, 221, 0.57) 95.55%)',
        // Radial gradients for backgrounds
        'gradient-radial-purple': 'radial-gradient(50% 50% at 50% 50%, rgba(174, 42, 201, 0.25) 0%, rgba(174, 42, 201, 0) 100%)',
        'gradient-radial-dark': 'radial-gradient(50% 50% at 50% 50%, rgba(0, 0, 0, 0) 0%, #0d0818 100%)',
      },
      animation: {
        'gradient': 'gradient 3s ease infinite',
        'scroll': 'scroll 20s linear infinite',
        'blur-pulse': 'blurPulse 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'partners-scroll': 'partnersScroll 30s linear infinite',
        'gradient-rotate': 'animatedgradient 5s linear infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        blurPulse: {
          '0%, 100%': { filter: 'blur(0px)' },
          '50%': { filter: 'blur(4px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        partnersScroll: {
          'to': { transform: 'translateX(calc(-50% - 32.5px))' },
        },
        animatedgradient: {
          '0%': { backgroundPosition: '0% 0%' },
          '25%': { backgroundPosition: '100% 0%' },
          '50%': { backgroundPosition: '100% 100%' },
          '75%': { backgroundPosition: '0% 100%' },
          '100%': { backgroundPosition: '0% 0%' },
        },
      },
      maxWidth: {
        'container': '1293px',
      },
      borderRadius: {
        'card': '12px',
        'button': '40px',
      },
      backdropBlur: {
        'card': '8px',
      },
    },
  },
  plugins: [],
}
