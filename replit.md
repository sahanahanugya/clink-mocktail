# replit.md

## Overview

This is a full-stack beverage e-commerce/landing page application for a non-alcoholic cocktail brand. The project showcases premium mocktail products with a tropical beach theme, featuring email newsletter subscription functionality. Built as a monorepo with React frontend and Express backend, it uses PostgreSQL for data persistence.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with custom tropical/beach color theme
- **UI Components**: shadcn/ui component library (Radix UI primitives)
- **Animations**: Framer Motion for complex animations and marquee effects
- **Form Handling**: React Hook Form with Zod validation
- **Build Tool**: Vite with path aliases (`@/` for client src, `@shared/` for shared code)

### Backend Architecture
- **Framework**: Express 5 on Node.js
- **Language**: TypeScript with ES modules
- **API Pattern**: REST endpoints defined in `shared/routes.ts` with Zod schemas for type-safe request/response validation
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Build**: esbuild for production bundling with selective dependency bundling for cold start optimization

### Shared Code Pattern
- `shared/schema.ts`: Drizzle table definitions and Zod insert schemas
- `shared/routes.ts`: API route definitions with input/output type schemas
- Both frontend and backend import from shared directory for type consistency

### Data Storage
- **Database**: PostgreSQL (required via `DATABASE_URL` environment variable)
- **Schema Management**: Drizzle Kit for migrations (`npm run db:push`)
- **Current Tables**: `subscribers` (id, email, createdAt)

### Development vs Production
- Development: Vite dev server with HMR, served through Express middleware
- Production: Static files built to `dist/public`, served by Express static middleware

## External Dependencies

### Database
- PostgreSQL database (connection via `DATABASE_URL` environment variable)
- Drizzle ORM for database operations
- connect-pg-simple for session storage capability

### Frontend Libraries
- @tanstack/react-query for data fetching
- framer-motion for animations
- Full shadcn/ui component suite (Radix UI based)
- react-day-picker for calendar functionality
- embla-carousel-react for carousels
- recharts for charts (via shadcn chart component)

### Build & Development
- Vite with React plugin
- Replit-specific plugins (@replit/vite-plugin-runtime-error-modal, cartographer, dev-banner)
- esbuild for server bundling
- TypeScript with strict mode

### Fonts
- Google Fonts: Outfit (display), DM Sans (body), Fira Code (mono)