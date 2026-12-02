import { useQuery } from '@tanstack/react-query'
import { movieApi } from '../api/movieApi'
import type { MovieCategory, MovieFilters } from '../types'

export function useMovies(category: MovieCategory, page: number) {
  return useQuery({
    queryKey: ['movies', category, page],
    queryFn: () => movieApi.getMovies(category, page),
  })
}

export function useMovieSearch(query: string, page: number) {
  return useQuery({
    queryKey: ['movies', 'search', query, page],
    queryFn: () => movieApi.searchMovies(query, page),
    enabled: query.trim().length >= 2,
  })
}

export function useDiscoverMovies(filters: MovieFilters) {
  return useQuery({
    queryKey: ['movies', 'discover', filters],
    queryFn: () => movieApi.discoverMovies(filters),
  })
}

export function useGenres() {
  return useQuery({
    queryKey: ['genres'],
    queryFn: movieApi.getGenres,
    staleTime: 1000 * 60 * 60 * 24,
  })
}

export function useMovieDetails(movieId: number) {
  return useQuery({
    queryKey: ['movie', movieId],
    queryFn: () => movieApi.getMovie(movieId),
    enabled: Number.isInteger(movieId) && movieId > 0,
  })
}
