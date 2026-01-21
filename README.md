# mainstream.com - Live Gaming Platform

A Netflix/DStv-inspired live gaming platform with TV-style broadcasting, scheduled time slots, and 2 channels.

## Features

- **2 Channels**: Channel 101 and Channel 102
- **90-Minute Time Slots**: Streamers book slots up to 90 minutes (perfect for soccer matches)
- **Strict Scheduling**: No streaming without a pre-booked slot
- **Auto-Cutoff**: Streams automatically end when slot expires
- **Live Streaming**: Powered by Mux for HLS delivery
- **Real-time Viewer Counts**: Redis-based presence tracking
- **TV Guide**: Visual schedule showing what's live and upcoming

## Tech Stack

- **Frontend**: Next.js 16 (App Router), TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Next.js Route Handlers, Server Actions
- **Database**: PostgreSQL with Drizzle ORM
- **Cache/Realtime**: Redis (Upstash)
- **Streaming**: Mux Live Streaming
- **Auth**: BetterAuth (planned)
- **Package Manager**: pnpm

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm
- PostgreSQL database
- Upstash Redis account
- Mux account (for live streaming)

### Installation

```bash
# Install dependencies
pnpm install

# Copy environment variables
cp .env.example .env

# Update .env with your credentials

# Generate database migrations
pnpm db:generate

# Run migrations
pnpm db:migrate

# Start development server
pnpm dev
```

Visit `http://localhost:3000`

## Environment Variables

See `.env.example` for all required environment variables.

### Required Services

1. **PostgreSQL** - Database (recommend Vercel Postgres)
2. **Upstash Redis** - Caching and real-time features
3. **Mux** - Live streaming (requires credit card, ~$0.01/min)
4. **Pusher/Ably** - WebSockets (planned)
5. **Resend** - Email notifications (planned)

## Project Structure

```
src/
├── app/                 # Next.js app router pages
├── components/          # React components
│   ├── ui/             # shadcn/ui components
│   ├── layout/         # Layout components
│   ├── home/           # Homepage components
│   └── schedule/       # TV guide components
├── db/                 # Database
│   └── schema/         # Drizzle schemas
├── lib/                # Core logic
│   ├── channels/       # Channel & slot management
│   ├── mux/            # Mux streaming integration
│   ├── redis/          # Redis utilities
│   └── utils/          # Helpers
└── jobs/               # Background jobs (planned)
```

## Database Schema

- **users** - User accounts with roles (USER, STREAMER, ADMIN)
- **channels** - Virtual channels (101, 102)
- **streams** - Live stream sessions with Mux integration
- **schedules** - Time slot bookings (90-min max)
- **notifications** - In-app notifications
- **follows** - Channel and streamer follows

## Key Features

### Slot Booking System

- Streamers must book a time slot before going live
- Maximum 90 minutes per slot
- Automatic overlap detection
- Optional approval workflow
- Auto-expiration of past slots

### Channel Management

- 2 channels (expandable)
- One stream per channel at a time
- Real-time availability checking
- TV guide interface

### Streaming

- Mux-powered HLS streaming
- Automatic stream cutoff at slot end
- 5-minute warning before cutoff
- Stream health monitoring

## Development

```bash
# Run dev server
pnpm dev

# Type checking
pnpm tsc --noEmit

# Linting
pnpm lint

# Database operations
pnpm db:generate    # Generate migrations
pnpm db:migrate     # Run migrations
pnpm db:push        # Push schema changes
pnpm db:studio      # Open Drizzle Studio
```

## Deployment

Deploy to Vercel:

```bash
vercel
```

Make sure to set all environment variables in Vercel dashboard.

## License

MIT

## Status

🚧 **In Development** - Core infrastructure complete, authentication and UI in progress.
