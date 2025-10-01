# Movie Discovery App

A modern movie discovery application built with Next.js, TypeScript, and Tailwind CSS.

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, or bun
- TMDB API access token from [https://developer.themoviedb.org/docs/getting-started](https://developer.themoviedb.org/docs/getting-started)

### Installation

1. Clone the repository
2. Install dependencies:

   ```bash
   npm install
   # or
   yarn install
   # or
   bun install
   ```

3. Run the development server:

   ```bash
   npm run dev
   # or
   yarn dev
   # or
   bun dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Environment Variables

Create a `.env` file in the root directory with your TMDB API credentials:

```env
TMDB_API_URL=https://api.themoviedb.org/3/
TMDB_READ_ACCESS_TOKEN=your_tmdb_read_access_token_here
```

### Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build the application for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Docker Production

This project includes Docker support for production deployment.

### Prerequisites for Docker

- Docker and Docker Compose installed
- TMDB API credentials (same as above)

### Production with Docker

For production deployment:

```bash
# Build and run container
docker compose up

# Run in detached mode
docker compose up -d

# Stop and remove containers
docker compose down

# View container logs
docker compose logs -f
```

## Features

- **Home Page**: Displays newest movies, top movies by streaming service, and popular movies by genre
- **Most Watched Page**: Infinite scroll with filters for release year, genre, and score
- **Movie Details Page**: Comprehensive movie information with banner, poster, description, cast, and streaming availability
- **Search Functionality**: Live search with dropdown results and keyboard navigation
- **Favorites System**: Add/remove movies from favorites with local storage persistence
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

## Pages Structure

- `/` - Home page with movie discovery sections
- `/most-watched` - Most watched movies with infinite scroll and filters
- `/movie/[id]` - Individual movie details page
- `/search` - Search results page

## Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Geist Sans & Geist Mono

## Project Structure

```
movies/
├── src/
│   ├── app/                    # Next.js App Router pages and API routes
│   ├── components/             # Reusable UI components
│   │   ├── elements/           # Basic UI elements
│   │   ├── images/             # Image components
│   │   ├── layout/             # Layout components (navbar, footer, error boundary)
│   │   ├── movie/              # Movie-specific components
│   │   ├── most-watched/       # Most watched page components
│   │   ├── sections/           # Page sections (genres, latest movies, providers)
│   │   ├── shared/             # Shared components
│   │   └── ui/                 # UI component library (shadcn/ui)
│   ├── features/               # Feature-based modules
│   │   ├── discovery/          # Movie discovery feature
│   │   ├── favourites/         # Favorites feature
│   │   ├── filters/            # Filtering feature
│   │   ├── movies/             # Movie details feature
│   │   └── search/             # Search feature
│   ├── hooks/                  # Global custom hooks
│   ├── lib/                    # Utility libraries and API clients
│   ├── mocks/                  # Mock data and handlers (MSW)
│   └── providers/              # React context providers
├── public/                     # Static assets
├── docs/                       # Documentation
└── [config files]             # Configuration files (package.json, tsconfig.json, etc.)
```

### Architecture Overview

The project follows a **feature-based architecture** with clear separation of concerns:

- **`/app`**: Next.js App Router pages and API routes
- **`/components`**: Reusable UI components organized by type
- **`/features`**: Self-contained feature modules with their own API, components, hooks, and types
- **`/lib`**: Shared utilities, API clients, and configuration
- **`/hooks`**: Global custom React hooks
- **`/providers`**: React context providers for state management
