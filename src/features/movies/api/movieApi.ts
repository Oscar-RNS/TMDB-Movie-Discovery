import { tmdbClient } from '../../../lib/tmdb'
import type {
  Genre,
  Movie,
  MovieCategory,
  MovieDetails,
  MovieFilters,
  PaginatedResponse,
} from '../types'

export const movieApi = {
  async getMovies(category: MovieCategory, page = 1) {
    const { data } = await tmdbClient.get<PaginatedResponse<Movie>>(
      `/movie/${category}`,
      { params: { page } },
    )
    return data
  },

  async searchMovies(query: string, page = 1) {
    const { data } = await tmdbClient.get<PaginatedResponse<Movie>>('/search/movie', {
      params: { query, page, include_adult: false },
    })
    return data
  },

  async discoverMovies(filters: MovieFilters) {
    const { data } = await tmdbClient.get<PaginatedResponse<Movie>>('/discover/movie', {
      params: {
        page: filters.page,
        with_genres: filters.genreId || undefined,
        primary_release_year: filters.year || undefined,
        sort_by: filters.sortBy,
        include_adult: false,
      },
    })
    return data
  },

  async getGenres() {
    const { data } = await tmdbClient.get<{ genres: Genre[] }>('/genre/movie/list')
    return data.genres
  },

  async getMovie(movieId: number) {
    const { data } = await tmdbClient.get<MovieDetails>(`/movie/${movieId}`, {
      params: { append_to_response: 'videos,credits,recommendations' },
    })
    return data
  },
}
