# Radicalz Website - Figma Make Compatible

A Tailwind CSS implementation of the Radicalz website, designed to be compatible with Figma Make (Figma's code generation tool).

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS 3.4
- **Language:** TypeScript
- **Components:** React 19

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── about-us/          # About page
│   ├── blogs/             # Blog listing
│   ├── case-studies/      # Case studies
│   ├── contact/           # Contact page
│   └── our-work/          # Portfolio page
├── components/            # Reusable components
│   ├── Navbar.tsx         # Navigation
│   ├── Footer.tsx         # Footer
│   ├── MainHeader.tsx     # Hero section
│   ├── Dashboard.tsx      # Metrics dashboard
│   ├── OurApproach.tsx    # Process steps
│   ├── Work.tsx           # Email showcase carousel
│   ├── PartnersList.tsx   # Partner logos
│   ├── Contact.tsx        # Contact form
│   └── Calendly.tsx       # Booking widget
└── globals.css            # Global styles & Tailwind

public/
├── fonts/                 # Custom fonts (Sharp Grotesk, Glacial Indifference)
├── emails/                # Email mockup images
└── [assets]              # SVGs, PNGs, etc.
```

## Figma Make Compatibility

This project uses standard Tailwind CSS classes that Figma Make can interpret:

- **Colors:** Custom brand colors defined in `tailwind.config.js`
- **Typography:** Custom fonts loaded via `@font-face`
- **Components:** Built with semantic HTML and utility classes
- **Responsive:** Mobile-first approach with Tailwind breakpoints

## Custom Design Tokens

### Colors
- `radicalz-dark`: #0d0818 (background)
- `radicalz-purple`: #4e1b99 (primary)
- `radicalz-pink`: #ff4fb4 (accent)

### Gradients
- `gradient-primary`: Purple to pink gradient
- `gradient-highlight`: Highlight text gradient
- `gradient-border`: Subtle border gradient

### Typography
- **Sharp Grotesk:** Headings and titles
- **Glacial Indifference:** Body text and labels

## Build

```bash
npm run build
```

## License

Private - Radicalz.io
