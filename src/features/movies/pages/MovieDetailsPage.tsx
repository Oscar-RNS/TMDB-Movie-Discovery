import { ArrowLeft, CalendarDays, Clock3, PlayCircle, Star } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { MovieCard } from '../../../components/movies/MovieCard'
import { tmdbImage } from '../../../lib/tmdb'
import { useMovieDetails } from '../hooks/useMovies'
import { useWatchlist } from '../../watchlist/WatchlistProvider'

export function MovieDetailsPage() {
  const { movieId } = useParams()
  const id = Number(movieId)
  const { data: movie, isPending, isError } = useMovieDetails(id)
  const { isSaved, toggleMovie } = useWatchlist()

  if (isPending) return <main className="mx-auto max-w-6xl px-5 py-24 text-center text-sm text-zinc-400">Cargando información de la película...</main>
  if (isError || !movie) return <main className="mx-auto max-w-6xl px-5 py-24 text-center text-sm text-red-300">No fue posible encontrar esta película. <Link to="/" className="text-[#c4f05d]">Volver al catálogo</Link></main>

  const backdrop = tmdbImage(movie.backdrop_path, 'original')
  const poster = tmdbImage(movie.poster_path, 'w500')
  const trailer = movie.videos.results.find((video) => video.site === 'YouTube' && video.type === 'Trailer') ?? movie.videos.results.find((video) => video.site === 'YouTube')
  const directors = movie.credits.crew.filter((person) => person.job === 'Director')
  const cast = movie.credits.cast.slice(0, 8)

  return (
    <main className="mx-auto max-w-[1440px] px-5 pb-14 lg:px-10">
      <Link to="/" className="mt-7 inline-flex items-center gap-2 text-xs text-zinc-400 transition hover:text-[#c4f05d]"><ArrowLeft size={14} /> Volver al catálogo</Link>
      <section className="relative mt-5 overflow-hidden rounded-[28px] border border-white/10 bg-[#141820]">
        {backdrop && <img src={backdrop} alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" />}
        <div className="absolute inset-0 bg-gradient-to-r from-[#090b10] via-[#090b10]/90 to-[#090b10]/50" />
        <div className="relative grid gap-8 p-6 sm:p-10 lg:grid-cols-[260px_1fr] lg:p-14">
          <div className="mx-auto w-full max-w-[260px] overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
            {poster ? <img src={poster} alt={movie.title} className="w-full" /> : <div className="aspect-[2/3] bg-white/5" />}
          </div>
          <div className="self-center">
            <div className="flex flex-wrap gap-2">{movie.genres.map((genre) => <span key={genre.id} className="rounded-full border border-white/15 px-3 py-1 text-[10px] text-zinc-300">{genre.name}</span>)}</div>
            <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-5xl">{movie.title}</h1>
            {movie.tagline && <p className="mt-3 text-sm italic text-zinc-400">{movie.tagline}</p>}
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-zinc-400">
              <span className="flex items-center gap-1"><Star size={14} className="text-[#c4f05d]" fill="currentColor" /> {movie.vote_average.toFixed(1)} / 10</span>
              <span className="flex items-center gap-1"><CalendarDays size={14} /> {movie.release_date || 'Sin fecha'}</span>
              {movie.runtime && <span className="flex items-center gap-1"><Clock3 size={14} /> {movie.runtime} min</span>}
            </div>
            <h2 className="mt-8 text-sm font-bold">Sinopsis</h2>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-zinc-300">{movie.overview || 'No hay sinopsis disponible.'}</p>
            {directors.length > 0 && <p className="mt-5 text-xs text-zinc-400">Dirección: <span className="text-white">{directors.map((person) => person.name).join(', ')}</span></p>}
            <div className="mt-7 flex flex-wrap gap-3">
              <button onClick={() => toggleMovie(movie)} className="rounded-full bg-[#c4f05d] px-5 py-3 text-xs font-bold text-[#15190d] transition hover:bg-[#d5ff75]">{isSaved(movie.id) ? '✓ En mi lista' : '+ Agregar a mi lista'}</button>
              {trailer && <a target="_blank" rel="noreferrer" href={`https://www.youtube.com/watch?v=${trailer.key}`} className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-xs font-semibold text-white hover:bg-white/10"><PlayCircle size={15} /> Ver tráiler</a>}
            </div>
          </div>
        </div>
      </section>

      {cast.length > 0 && <section className="mt-12"><h2 className="text-xl font-bold">Reparto principal</h2><div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">{cast.map((person) => <div key={person.id} className="min-w-0"><div className="aspect-[3/4] overflow-hidden rounded-xl bg-white/5">{person.profile_path && <img src={tmdbImage(person.profile_path, 'w185')!} alt={person.name} loading="lazy" className="h-full w-full object-cover" />}</div><p className="mt-2 truncate text-xs font-semibold">{person.name}</p><p className="truncate text-[10px] text-zinc-500">{person.character}</p></div>)}</div></section>}

      {movie.recommendations.results.length > 0 && <section className="mt-12"><h2 className="text-xl font-bold">También te puede interesar</h2><div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">{movie.recommendations.results.slice(0, 6).map((item) => <MovieCard key={item.id} movie={item} />)}</div></section>}
    </main>
  )
}
