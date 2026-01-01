# PympFun

## Overview

**PympFun** - *Instant Meme Launches, Real Holder Utility — The Responsible Launchpad for Solana*

Next-gen memecoin launchpad. One-click token creation with 10+ built-in utility features that actually reward your community.

PympFun is a Solana-native launchpad and aggregator that combines instant token launches with real, verifiable utility for creators and holders. Anyone can create a memecoin instantly — no code, no liquidity setup, no complicated contracts — but every launch on PympFun ships with configurable, on-chain economics: transparent fee splits, automated buyback & burn, staking pools for holder rewards, and optional migration to AMM liquidity.

### Key Features
- **One-click Token Launch (No-code)**: Deploy a new token and bonding-curve market in minutes
- **Configurable Fee Splits**: Trading fees transparently split on-chain between platform, creator, buyback pool, and staking rewards
- **Automated Buyback & Burn**: Accumulated treasury executes controlled purchases and burns
- **Stake-to-Earn Holder Rewards**: Holders stake tokens to earn a share of fee revenue
- **AMM Graduation & Liquidity Migration**: Tokens can "graduate" to AMM pools (Raydium/Orca)
- **Market Maker Toolkit**: Strategy library and bot tooling with dry-run simulation
- **Social Discovery & Trending Feed**: Aggregated marketplace with trending tokens
- **Safety & Transparency Built-In**: Immutable launch parameters, timelocks, public audits

Domain: `https://pympfun.app`

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Design System**: Fintech/crypto dashboard theme with cyan (#00F5FF) accent color, white backgrounds, and black text
- **Build Tool**: Vite with path aliases (@/, @shared/, @assets/)
- **Animations**: Framer Motion for UI animations
- **Charts**: Recharts for data visualization (price charts, fee distribution)

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript with ESM modules
- **API Pattern**: RESTful JSON API under /api/* routes
- **Build**: esbuild for production bundling with selective dependency bundling

### Data Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: shared/schema.ts (shared between client and server)
- **Migrations**: Drizzle Kit with migrations output to ./migrations
- **Current Storage**: In-memory storage implementation (server/storage.ts) with mock data generation - designed to be replaced with PostgreSQL

### Key Data Models
- **Users**: Basic auth with wallet address association
- **Tokens**: Full tokenomics configuration (fee splits, curve types, graduation thresholds)
- **Trades**: Buy/sell transaction history
- **Stakes**: Staking positions and rewards

### Application Features
- Token creation wizard with configurable tokenomics templates
- Bonding curve trading (buy/sell via curve)
- Fee distribution: Platform, Creator, Buyback, Staking, Reserve
- Price charts and trading history
- Holder distribution tables
- Staking panel with rewards
- Creator console for token management
- Platform analytics dashboard
- Mock wallet connection (simulated Solana wallet)

### Project Structure
```
client/src/
├── components/     # React components including shadcn/ui
├── pages/          # Route page components
├── hooks/          # Custom React hooks
├── lib/            # Utilities and query client
server/
├── index.ts        # Express server entry
├── routes.ts       # API route definitions
├── storage.ts      # Data storage interface (currently in-memory)
├── vite.ts         # Vite dev server integration
shared/
├── schema.ts       # Drizzle schema and Zod validators
```

## External Dependencies

### Database
- PostgreSQL (configured via DATABASE_URL environment variable)
- Drizzle ORM for type-safe database operations
- connect-pg-simple for session storage

### UI Components
- shadcn/ui component library (Radix UI primitives)
- Recharts for charting
- Framer Motion for animations
- Lucide React for icons

### API/Data
- TanStack React Query for data fetching and caching
- Zod for runtime validation
- drizzle-zod for schema-to-validator generation

### Build/Dev Tools
- Vite for frontend development and building
- esbuild for server bundling
- TypeScript for type checking
- Tailwind CSS with PostCSS

### Fonts
- Open Sans (primary)
- DM Sans, Fira Code, Geist Mono (additional fonts loaded)