# Personal Portfolio

A modern, bilingual personal portfolio website with dark/light theme support.

## Features

- **Dark/Light Theme** - Toggle between themes with localStorage persistence
- **Bilingual Support** - Chinese/English language switching
- **Modern Design** - Glassmorphism UI with neon accents and gradient effects
- **Scroll Animations** - Smooth reveal animations on scroll
- **Responsive** - Mobile-first design that works on all devices

## Tech Stack

- Next.js 16
- React 19
- Tailwind CSS 4
- TypeScript

## Getting Started

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

## Project Structure

```
app/
├── data/
│   └── portfolio.ts    # Content data (projects, skills, translations)
├── context.tsx         # Theme and language state management
├── globals.css         # Global styles and CSS variables
├── layout.tsx          # Root layout
└── page.tsx           # Main portfolio page
```

## Customization

Edit `app/data/portfolio.ts` to update:

- Personal info (name, title, bio, stats)
- Projects (title, description, tags)
- Skills list
- Social links
- All UI text (supports EN/ZH)

## Deploy

Deploy to Vercel with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)
