import { auth } from '@/lib/auth'
import gemini from '@/lib/gemini'
import { fetchMovies } from '@/lib/api'
import type { Movie } from '@/types/api'

const MODEL = 'gemini-3.1-flash-lite'

export interface SearchResult {
  movie: Movie
  score: number
  reason: string
}

/**
 * Stage 1 — Extract structured search params from the natural language query.
 * Returns genre and keyword hints used to pre-filter candidates from the WT1 API.
 */
async function extractSearchParams(query: string): Promise<{ genre: string; title: string }> {
  const response = await gemini.models.generateContent({
    model: MODEL,
    contents:
      'You extract movie search parameters from natural language queries. ' +
      'Return JSON with exactly two keys: "genre" (one of: Action, Adventure, Animation, ' +
      'Comedy, Crime, Documentary, Drama, Family, Fantasy, History, Horror, Music, Mystery, ' +
      'Romance, Science Fiction, Thriller, War, Western — or empty string if unclear) and ' +
      '"title" (a short keyword from the query useful for a title search, or empty string).\n\n' +
      `Query: ${query}`,
    config: { responseMimeType: 'application/json' },
  })

  try {
    const parsed = JSON.parse(response.text ?? '{}')
    return {
      genre: typeof parsed.genre === 'string' ? parsed.genre : '',
      title: typeof parsed.title === 'string' ? parsed.title : '',
    }
  } catch {
    return { genre: '', title: '' }
  }
}

/**
 * Stage 2 — Score each candidate movie 0–10 for relevance to the original query.
 * Returns results sorted by score descending.
 */
async function rerankCandidates(
  query: string,
  candidates: Movie[]
): Promise<Array<{ id: number; score: number; reason: string }>> {
  if (candidates.length === 0) return []

  const movieList = candidates
    .map(
      (m) =>
        `[${m.ID}] ${m.Title} (${m.ReleaseDate?.slice(0, 4) ?? '?'}): ${m.Overview?.slice(0, 100) ?? ''}`
    )
    .join('\n')

  const response = await gemini.models.generateContent({
    model: MODEL,
    contents:
      'You are a movie recommendation engine. Rate each movie 0–10 for relevance to the user query. ' +
      'Be strict and discriminating: most movies should score 0–3 (not relevant), ' +
      'a few 4–6 (somewhat relevant), only the best matches 7–10. ' +
      'Consider plot, themes, tone, and setting — not just keywords. ' +
      'Return JSON with a single key "results" containing an array of ' +
      '{ "id": number, "score": number, "reason": string } objects. ' +
      `Keep reasons under 15 words.\n\nQuery: "${query}"\n\nMovies:\n${movieList}`,
    config: { responseMimeType: 'application/json' },
  })

  try {
    const parsed = JSON.parse(response.text ?? '{}')
    const results = Array.isArray(parsed.results) ? parsed.results : []
    return results.sort((a: { score: number }, b: { score: number }) => b.score - a.score)
  } catch {
    return []
  }
}

export async function POST(req: Request) {
  const session = await auth()
  if (!session?.user) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await req.json().catch(() => ({}))
  const query: string = typeof body.query === 'string' ? body.query.trim() : ''

  if (!query) {
    return Response.json({ error: 'Query is required' }, { status: 400 })
  }

  try {
    // Run param extraction and a broad candidate fetch in parallel so the
    // WT1 API call doesn't wait for the first Gemini call to finish.
    const [{ genre, title }, broadPage] = await Promise.all([
      extractSearchParams(query),
      fetchMovies({ page: 1, limit: 60 }),
    ])

    // If extraction found useful filters, fetch a targeted page too and merge.
    const hasFilters = genre || title
    const filteredPage = hasFilters
      ? await fetchMovies({ page: 1, limit: 60, genre: genre || undefined, title: title || undefined })
      : null

    const seen = new Set<number>()
    const candidates: Movie[] = []
    for (const m of [
      ...(filteredPage?.movies ?? []),
      ...broadPage.movies,
    ].map((w) => w.movie)) {
      if (!seen.has(m.ID)) {
        seen.add(m.ID)
        candidates.push(m)
      }
    }

    // Stage 3 — rerank with Gemini
    const ranked = await rerankCandidates(query, candidates.slice(0, 80))

    // Map scores back onto movie objects and return top 20
    const movieMap = new Map(candidates.map((m) => [m.ID, m]))
    const results: SearchResult[] = ranked
      .filter((r) => movieMap.has(r.id))
      .slice(0, 20)
      .map((r) => ({
        movie: movieMap.get(r.id)!,
        score: r.score,
        reason: r.reason,
      }))

    return Response.json({ results })
  } catch (error) {
    console.error('[api/search] error:', error)
    return Response.json({ error: 'Search failed. Please try again.' }, { status: 500 })
  }
}
