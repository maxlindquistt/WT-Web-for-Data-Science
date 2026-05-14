import { fetchMovies } from '@/lib/api'
import { auth } from '@/lib/auth'
import type { MovieQueryParams } from '@/types/api'

/** Proxy route — forwards movie queries from the browser to the WT1 API. */
export async function GET(req: Request) {
  const session = await auth()
  if (!session?.user) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { searchParams } = new URL(req.url)

  const params: MovieQueryParams = {
    page: searchParams.has('page') ? Number(searchParams.get('page')) : undefined,
    limit: searchParams.has('limit') ? Number(searchParams.get('limit')) : 20,
    title: searchParams.get('title') ?? undefined,
    genre: searchParams.get('genre') ?? undefined,
    language: searchParams.get('language') ?? undefined,
    release_year: searchParams.get('release_year') ?? undefined,
  }

  try {
    const data = await fetchMovies(params)
    return Response.json(data)
  } catch (error) {
    console.error('[api/movies] fetch failed:', error)
    return Response.json({ error: 'Failed to fetch movies' }, { status: 500 })
  }
}
