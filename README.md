# Assignment WT - Web for Data Science

## Project Name

CineScope - Movie Data Explorer

## Objective

Create a functional, visually engaging, and *interactive* data visualization web application that consumes the API you built in the previous assignment. The application must authenticate users via OAuth and be publicly accessible.

CineScope is an interactive dashboard for exploring a dataset of over 45,000 movies. After logging in with GitHub, users can browse the dataset through four charts, a filterable and paginated movie browser, individual movie detail pages, and a semantic search feature powered by Google Gemini. The search lets users describe what they are looking for in plain language and get relevant results back, ranked by how well they match the description.

## Deployed Application

> URL: https://cu2145.camp.lnu.se

## Requirements

See [all requirements in Issues](../../issues/). Close issues as you implement them. Create additional issues for any custom functionality.

### Functional Requirements

| Requirement | Issue | Status |
|---|---|---|
| API Integration -- the app consumes your WT1 API | [#14](../../issues/14) | Done |
| OAuth Authentication -- users log in via OAuth 2.0 | [#15](../../issues/15) | Done |
| Interactive data visualization with aggregation/adaptation for 10 000+ data points | [#11](../../issues/11) | Done |
| Efficient loading -- pagination, lazy loading, loading indicators | [#13](../../issues/13) | Done |

### Non-Functional Requirements

| Requirement | Issue | Status |
|---|---|---|
| Clear and well-structured code | [#1](../../issues/1) | Done |
| Code reuse | [#2](../../issues/2) | Done |
| Dependency management and scripts | [#3](../../issues/3) | Done |
| Source code documentation | [#4](../../issues/4) | Done |
| Coding standard | [#5](../../issues/5) | Done |
| Examiner can follow the creation process | [#6](../../issues/6) | Done |
| Publicly accessible over the internet | [#7](../../issues/7) | Done |
| Keys and tokens handled correctly | [#8](../../issues/8) | Done |
| Complete assignment report with correct links | [#9](../../issues/9) | Done |

### VG -- AI/ML Feature (optional)

For a VG grade, integrate **one** AI/ML feature into the application. Pick one below or propose your own of similar scope. See the [VG issue](../../issues/12) for full details and acceptance criteria.

| Option | Status |
|---|---|
| Semantic Search -- natural language queries matched by meaning | Done |
| Content-Based Recommendations -- "items similar to this one" | |
| Sentiment Analysis -- analyze and visualize text sentiment | |
| Text Summarization / Generation -- LLM-powered summaries | |
| Clustering & Grouping -- auto-group similar items visually | |
| RAG -- natural language Q&A grounded in your dataset | |
| Other: *describe* | |

The semantic search works in two stages. First, Gemini reads the user's query and extracts structured parameters like genre and keywords, which are used to fetch candidate movies from the WT1 API. Then Gemini scores each candidate for relevance to the original query and returns the top 20 results with a short explanation for each match. The Gemini API key is only used server-side inside a Next.js Route Handler and never reaches the browser.

## Core Technologies Used

| Layer | Choice |
|---|---|
| **Visualization** | Chart.js via react-chartjs-2 |
| **Front-end** | Next.js 15 (App Router, TypeScript) |
| **Styling** | Tailwind CSS |
| **Authentication** | NextAuth.js v5 with GitHub OAuth |
| **Data fetching** | SWR |
| **AI/ML** | Google Gemini API (gemini-2.0-flash-lite) |

Next.js was chosen because its Route Handlers let all WT1 API calls happen server-side, which avoids CORS and TLS issues that would come up if the browser tried to call the API directly. Chart.js handles all four chart types needed and integrates cleanly with React through react-chartjs-2. SWR makes paginated browsing smooth by keeping the previous page visible while the next one loads. Tailwind CSS keeps styling consistent and includes dark mode support. Gemini was picked for the AI feature because it has a free tier, responds fast enough for interactive use, and reliably returns structured JSON.

## How to Use

Visit the app and sign in with your GitHub account. After logging in you will land on the dashboard.

The dashboard shows four charts built from over 12,500 movies sampled from the dataset. The genre bar chart shows which genres appear most often. The rating histogram shows how vote averages are distributed across the dataset. The release year line chart shows how many movies came out each year. The budget vs revenue scatter plot shows financial performance on a log scale so both small and large productions are visible.

The Movies page lets you browse all 45,000+ movies, 20 at a time. You can filter by title, genre, language, or release year. Clicking a movie card opens a detail page with the full overview, cast, runtime, budget, revenue, and a link to the IMDb page.

The Search page is where the AI feature lives. Type a description of what you want to watch in plain English, for example "a tense thriller set on a submarine" or "lighthearted comedies from the 1990s", and the app will return the most relevant movies from the dataset along with a short reason for each result.

## Acknowledgements

- Movie dataset served by the WT1 API built in the previous assignment
- [NextAuth.js](https://authjs.dev/) for authentication
- [Chart.js](https://www.chartjs.org/) for data visualization
- [SWR](https://swr.vercel.app/) for data fetching
- [Google Gemini](https://ai.google.dev/) for semantic search
