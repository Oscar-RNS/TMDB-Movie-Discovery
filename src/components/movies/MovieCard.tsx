import { Bookmark, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { tmdbImage } from '../../lib/tmdb'
import type { Movie } from '../../features/movies/types'
import { useWatchlist } from '../../features/watchlist/WatchlistProvider'

interface Props { movie: Movie }

export function MovieCard({ movie }: Props) {
  const { isSaved, toggleMovie } = useWatchlist()
  const saved = isSaved(movie.id)
  const poster = tmdbImage(movie.poster_path)

  return (
    <article className="movie group min-w-0">
      <div className="poster relative overflow-hidden rounded-xl border border-white/[.09] bg-[#171a21] transition-colors group-hover:border-[#c4f05d]/50">
        <Link to={`/movie/${movie.id}`} aria-label={`Ver detalles de ${movie.title}`}>
          {poster ? (
            <img src={poster} alt={movie.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105 group-hover:brightness-110" />
          ) : (
            <div className="grid aspect-[2/3] place-items-center text-xs text-zinc-500">Sin póster</div>
          )}
        </Link>
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/95 via-black/70 to-transparent px-3 pb-3 pt-8">
          <span className="text-[10px] text-zinc-300">{movie.release_date?.slice(0, 4) || 'Sin fecha'}</span>
          <span className="flex items-center gap-1 rounded-md bg-[#c4f05d] px-1.5 py-1 text-[10px] font-extrabold text-[#15190d]">
            <Star size={10} fill="currentColor" /> {movie.vote_average?.toFixed(1) ?? '—'}
          </span>
        </div>
        <button
          type="button"
          onClick={() => toggleMovie(movie)}
          aria-label={saved ? 'Quitar de mi lista' : 'Agregar a mi lista'}
          title={saved ? 'Quitar de mi lista' : 'Agregar a mi lista'}
          className={`absolute right-2 top-2 grid size-8 place-items-center rounded-full border border-white/20 backdrop-blur transition ${saved ? 'bg-[#c4f05d] text-black' : 'bg-black/50 text-white hover:bg-[#c4f05d] hover:text-black'}`}
        >
          <Bookmark size={15} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>
      <Link to={`/movie/${movie.id}`} className="mt-3 block truncate text-xs font-semibold text-zinc-100 transition group-hover:text-[#c4f05d]" title={movie.title}>
        {movie.title}
      </Link>
      <p className="mt-1 text-[10px] text-zinc-500">{movie.original_language?.toUpperCase() || '—'}</p>
    </article>
  )
}
