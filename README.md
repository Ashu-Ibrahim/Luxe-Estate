# Luxe Estate

A premium, magazine-style luxury real estate site built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. White + deep maroon palette with a small warm-gold accent, sticky glass header, cinematic Ken Burns hero, and scroll-reveal animations throughout.

## Screens

| Route | Description |
|---|---|
| `/` | Home — cinematic hero, auto-scrolling property reel, brand intro, "why us" grid, all listings, communities, testimonials, insights |
| `/listings` | All listings with status/type/area filters |
| `/property/[id]` | Property detail — hero, quick stats, gallery, amenities, neighbourhood, related listings, sticky contact banner |
| `/neighborhoods` | Community guide with lifestyle highlights and average pricing |
| `/agents` | Advisor profiles with listing counts |
| `/insights` + `/insights/[slug]` | Blog-style market & design articles (5 posts) |
| `/about` | Brand story, history timeline, founder quote, values |
| `/sell-with-us` | Multi-step consignment intake form |
| `/contact` | Contact form with preferred-date picker |
| `/health` | Health-check page, fetches live JSON from `/api/health` |

## Tech notes

- Server Components by default; `"use client"` only where interactive: `Header` (scroll listener + dropdown), `SearchFilters`, `ContactForm`, `SellForm`, and `Reveal` (Framer Motion scroll animation wrapper).
- Hero uses a CSS-only Ken Burns zoom (`.ken-burns` in `globals.css`) as a stand-in for video, since no licensed video asset is available.
- Property/neighbourhood/agent/insight data lives in `src/lib/properties.ts` and `src/lib/data.ts` as mock data.
- Placeholders included for features that need external services/API keys: 360-degree tour button, interactive map block, floor plan panel.
- Env var structure documented in `.env.example`. `.env*` is git-ignored.

## Run locally

\`\`\`bash
npm install
npm run dev
\`\`\`

## Deploy to Vercel

1. Push this repo to GitHub.
2. Go to vercel.com/new, import the repo.
3. Framework preset auto-detects as Next.js, no config needed.
4. Every push to any branch gets its own preview URL; main deploys to production.
