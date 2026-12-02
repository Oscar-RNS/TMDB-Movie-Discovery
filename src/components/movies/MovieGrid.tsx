import { LoaderCircle, Film } from 'lucide-react'
import type { Movie } from '../../features/movies/types'
import { MovieCard } from './MovieCard'

interface Props {
  movies: Movie[]
  isLoading: boolean
  isError: boolean
  errorMessage?: string
}

export function MovieGrid({ movies, isLoading, isError, errorMessage }: Props) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-3 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-5">
        {Array.from({ length: 15 }).map((_, index) => (
          <div key={index}>
            <div className="aspect-[2/3] animate-pulse rounded-xl bg-white/[.06]" />
            <div className="mt-3 h-3 w-3/4 animate-pulse rounded bg-white/[.06]" />
            <div className="mt-2 h-2 w-1/3 animate-pulse rounded bg-white/[.06]" />
          </div>
        ))}
      </div>
    )
  }

  if (isError) {
    return <div className="py-16 text-center text-sm text-red-300">{errorMessage || 'No fue posible cargar las películas.'}</div>
  }

  if (!movies.length) {
    return (
      <div className="py-16 text-center text-zinc-500">
        <Film className="mx-auto mb-3" size={28} />
        <p className="text-sm">No encontramos películas con esos criterios.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-3 gap-x-4 gap-y-7 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-5">
      {movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}
    </div>
  )
}
