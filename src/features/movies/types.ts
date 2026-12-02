export interface Movie {
  id: number
  title: string
  original_title: string
  overview: string
  poster_path: string | null
  backdrop_path: string | null
  release_date: string
  vote_average: number
  vote_count: number
  popularity: number
  genre_ids: number[]
  original_language: string
  runtime?: number | null
  genres?: Genre[]
}

export interface Genre {
  id: number
  name: string
}

export interface PaginatedResponse<T> {
  page: number
  results: T[]
  total_pages: number
  total_results: number
}

export type MovieCategory = 'now_playing' | 'popular' | 'top_rated' | 'upcoming'

export interface MovieFilters {
  page: number
  genreId: number | null
  year: string
  sortBy: string
}

export interface MovieDetails extends Movie {
  runtime: number | null
  genres: Genre[]
  tagline: string
  status: string
  budget: number
  revenue: number
  videos: { results: MovieVideo[] }
  credits: { cast: CastMember[]; crew: CrewMember[] }
  recommendations: { results: Movie[] }
}

export interface MovieVideo {
  id: string
  key: string
  name: string
  site: string
  type: string
  official: boolean
}

export interface CastMember {
  id: number
  name: string
  character: string
  profile_path: string | null
  order: number
}

export interface CrewMember {
  id: number
  name: string
  job: string
}
