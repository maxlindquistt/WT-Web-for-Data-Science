export interface Movie {
  ID: number
  Title: string
  Overview: string
  ReleaseDate: string // "YYYY-MM-DD"
  Runtime: number
  Budget: number
  Revenue: number
  VoteAverage: number
  VoteCount: number
  OriginalLanguage: string
  IMDBID: string
  /**
   * JSON-encoded array: [{"id": 28, "name": "Action"}, ...]
   * Must be parsed with JSON.parse before use.
   */
  Genres: string
  /**
   * JSON-encoded array: [{"name": "Warner Bros.", ...}, ...]
   * Must be parsed with JSON.parse before use.
   */
  ProductionCompanies: string
  PosterPath: string
  BackdropPath: string
}

/** A genre object after parsing Movie.Genres */
export interface Genre {
  id: number
  name: string
}

/** A production company after parsing Movie.ProductionCompanies */
export interface ProductionCompany {
  id: number
  name: string
  origin_country: string
}

/** HATEOAS link as returned by the WT1 API */
export interface HATEOASLink {
  rel: string
  href: string
}

/** A single movie entry in the paginated /movies response */
export interface MovieWithLinks {
  movie: Movie
  links: HATEOASLink[]
}

/** Parsed and normalised response from GET /movies */
export interface MoviesResponse {
  movies: MovieWithLinks[]
  nextPage: number | null
  prevPage: number | null
  count: number
}

export interface Rating {
  ID: number
  UserID: number
  MovieID: number
  Rating: number
  Timestamp: number
}

export interface RatingsResponse {
  ratings: Rating[]
  nextPage: number | null
  prevPage: number | null
  count: number
}

export interface Credit {
  ID: number
  MovieID: number
  Cast: string
  Crew: string
}

export interface CastMember {
  name: string
  character: string
  profile_path: string | null
  order: number
}

export interface CrewMember {
  name: string
  job: string
  department: string
  profile_path: string | null
}

/** Query params accepted by GET /movies */
export interface MovieQueryParams {
  page?: number
  limit?: number
  title?: string
  genre?: string
  language?: string
  release_year?: string
}

/** Query params accepted by GET /ratings */
export interface RatingQueryParams {
  page?: number
  limit?: number
  movie_id?: number
}
