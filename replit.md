# replit.md

## Overview

This is a full-stack D2C website for CLINK, a premium non-alcoholic mocktail brand. The site features a colorful tropical design with 3 pages: Home, Offer, and Interest form. Built as a monorepo with React frontend and Express backend, it uses PostgreSQL for lead generation data persistence.

## User Preferences

- Preferred communication style: Simple, everyday language
- Brand name: CLINK (not Jimmy's)
- Design: Colorful tropical theme inspired by drinkjimmys.com - NO black and white
- Only 4 mocktail flavors with real can images
- Indian Rupee (₹) pricing

## Page Structure

### 1. Home Page (/)
- Hero: Full-screen image (hero-party-starter.png) with "CLINK" brand name and headline "Now have your favourite mocktails, on the go without hitting the cafe or bar"
- CTA: "Join the CLINK List" → routes to /interest
- Featured section: "A Lot Like a Cafe-Made" with hero-cafe-made.png
- Value blocks: Bar-inspired flavours, Low sugar alcohol-free, Ready to pour, Perfect for everyday moments
- Footer with navigation to all pages

### 2. Offer Page (/offer)
- Hero: Full-screen image (hero-friends.png) with "250ml cans" headline
- Featured product: Blue Lagoon with beach image
- Flavor gallery: Spiced Ginger, Berry & Pina Colada lifestyle images
- Use cases: House parties, Weekday wind-downs, Hosting, Gifting
- Product highlights: Bar-quality taste, Low sugar, Alcohol-free, Recyclable cans
- CTA: "Register Your Interest" → /interest

### 3. Interest Form Page (/interest)
- Hero header with hero-cafe-made.png background
- Extended lead generation form (LOCKED - DO NOT MODIFY):
  - Basic info: Name, Email, Phone
  - Purchase intent: SKU Interest (multi-select), Quantity, Budget range, Timeline, Location
  - Optional: Key requirements, Biggest concerns
- Form submits directly to n8n webhook: https://clinkmocktails.app.n8n.cloud/webhook/Replit
- Success message on submit

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (3 routes: /, /offer, /interest)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with custom tropical/beach color theme
- **UI Components**: shadcn/ui component library (Radix UI primitives)
- **Animations**: Framer Motion for complex animations and marquee effects
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Framework**: Express 5 on Node.js
- **Language**: TypeScript with ES modules
- **API Pattern**: REST endpoint POST /api/interests
- **Database ORM**: Drizzle ORM with PostgreSQL dialect

### Data Storage
- **Database**: PostgreSQL (required via `DATABASE_URL` environment variable)
- **Schema Management**: Drizzle Kit for migrations (`npm run db:push`)
- **Tables**: 
  - `subscribers` (id, email, createdAt) - legacy
  - `interests` (id, name, email, phone, skuInterest[], quantity, budgetRange, timeline, location, requirements, concerns[], createdAt)

### Assets
- Mocktail can images stored in `client/public/images/`:
  - pina-colada.png
  - virgin-mojito.png
  - blue-lagoon.png
  - watermelon-fizz.png

## External Dependencies

### Frontend Libraries
- @tanstack/react-query for data fetching
- framer-motion for animations
- Full shadcn/ui component suite (Radix UI based)
- lucide-react for icons

### Build & Development
- Vite with React plugin
- esbuild for server bundling
- TypeScript with strict mode

### Fonts
- Google Fonts: Outfit (display), DM Sans (body), Fira Code (mono)
