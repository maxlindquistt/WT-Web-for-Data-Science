# CineScope – Movie Data Explorer

An interactive dashboard for exploring a dataset of 45,000+ movies, with charts, a filterable movie browser, and AI-powered semantic search.

## Features

- **GitHub sign-in:** OAuth 2.0 authentication through NextAuth.js.
- **Interactive dashboard:** four charts built from a sample of 12,500+ movies:
  - Genre frequency (bar chart)
  - Rating distribution (histogram)
  - Movies released per year (line chart)
  - Budget vs. revenue (log-scale scatter plot)
- **Movie browser:** browse every movie in the dataset, 20 per page, filtered by title, genre, language or release year. Loading skeletons show while data loads.
- **Movie detail pages:** overview, cast, runtime, budget, revenue and a link to IMDb.
- **Semantic search:** describe what you want to watch in plain English, for example *"a tense thriller set on a submarine"*, and get the best-matching movies back, each with a short reason it matched.

## How the semantic search works

1. **Query understanding:** Gemini reads the query and extracts structured parameters such as genres and keywords.
2. **Candidate retrieval:** those parameters are used to fetch candidate movies from the movie API.
3. **Re-ranking:** Gemini scores each candidate against the original query and returns the top 20, each with a short explanation.

All Gemini calls run server-side in a Next.js Route Handler, so the API key never reaches the browser.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4 |
| Charts | Chart.js via react-chartjs-2 |
| Data fetching | SWR |
| Authentication | NextAuth.js v5 (GitHub provider) |
| AI | Google Gemini (`@google/genai`) |

All requests to the movie API go through Next.js Route Handlers instead of the browser, which avoids CORS and TLS issues. SWR keeps the current page on screen while the next one loads, so paging doesn't flash empty results.

## Getting started

### Prerequisites

- Node.js 20+
- A [GitHub OAuth app](https://github.com/settings/developers) (callback URL: `http://localhost:3000/api/auth/callback/github`)
- A [Google Gemini API key](https://aistudio.google.com)

### Setup

```bash
git clone https://github.com/maxlindquistt/WT-Web-for-Data-Science.git
cd WT-Web-for-Data-Science
npm install
cp .env.example .env.local
```

Fill in `.env.local`:

| Variable | Description |
|---|---|
| `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET` | Credentials from your GitHub OAuth app |
| `AUTH_SECRET` | Random secret for NextAuth (`openssl rand -base64 32`) |
| `GEMINI_API_KEY` | Google Gemini API key |
| `NEXT_PUBLIC_API_BASE_URL` | Base URL of the movie API |

Then start the dev server:

```bash
npm run dev
```

Open http://localhost:3000.

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm start` | Run the production build |
| `npm run lint` / `lint:fix` | Lint with ESLint |
| `npm run format` / `format:check` | Format with Prettier |

## Project structure

```
src/
├── app/
│   ├── api/          # Route Handlers: auth, movies, chart data, semantic search
│   └── dashboard/    # Dashboard, movie browser, movie details, search pages
├── components/       # Auth, charts, movies, search and UI components
├── hooks/            # SWR data hooks (useMovies, useChartData, useSemanticSearch)
├── lib/              # API client, auth config, chart helpers, Gemini client
└── types/            # Shared TypeScript types
```

## Background

I built CineScope as a project for the *Web Technology – Web for Data Science* course at Linnaeus University. It uses a movie REST API that I built in an earlier assignment.

## Acknowledgements

- [NextAuth.js](https://authjs.dev/) for authentication
- [Chart.js](https://www.chartjs.org/) for data visualization
- [SWR](https://swr.vercel.app/) for data fetching
- [Google Gemini](https://ai.google.dev/) for semantic search
