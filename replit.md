# WastedBucks

## Overview

WastedBucks is a satirical web application that allows users to "waste" $1 on a 10-second digital animation. The project embraces a "Corporate Brutalism" design aesthetic with bold yellow/black color schemes, heavy borders, and shame-based humor. Users pay $1 via Stripe, receive a brief thank-you animation, and optionally have their name displayed on a "Wall of Shame" with a country leaderboard tracking total dollars wasted globally.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript, using Vite as the build tool
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **State Management**: TanStack React Query for server state and caching
- **Styling**: Tailwind CSS with a custom "Corporate Brutalism" theme (neon yellow, black borders, no rounded corners)
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **Path Aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript, executed via tsx
- **API Pattern**: RESTful endpoints under `/api/` prefix
- **Build Process**: esbuild for server bundling, Vite for client bundling
- **Development**: Hot module replacement via Vite middleware

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts` (shared between frontend and backend)
- **Migrations**: Managed via `drizzle-kit push`
- **Tables**: `users`, `wasters` (payment records), `stats` (aggregate totals)

### Key Data Models
- **Wasters**: Tracks each $1 payment with name, reason, country, emails, and Stripe session ID
- **Stats**: Maintains running total of dollars wasted
- **CountryLeaderboard**: Aggregated view of wasted amounts by country

## External Dependencies

### Payment Processing
- **Stripe**: Handles $1 checkout sessions for the "Digital High Five" product
- **Environment Variable**: `STRIPE_SECRET_KEY`

### Email Service
- **Resend**: Sends dedication emails to users and their friends after payment
- **Environment Variable**: `RESEND_API_KEY`

### Geolocation
- **ipapi.co**: Free IP geolocation API to determine user's country for the leaderboard

### Database
- **PostgreSQL**: Primary data store
- **Environment Variable**: `DATABASE_URL`

### Development Tools
- **Replit Plugins**: Runtime error overlay, cartographer, and dev banner for Replit environment