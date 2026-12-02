import { BookmarkX } from 'lucide-react'
import { Link } from 'react-router-dom'
import { MovieGrid } from '../../components/movies/MovieGrid'
import { useWatchlist } from './WatchlistProvider'

export function WatchlistPage() {
  const { movies } = useWatchlist()

  return (
    <main className="mx-auto min-h-[60vh] max-w-[1440px] px-5 pb-14 pt-12 lg:px-10">
      <p className="text-[10px] font-bold uppercase tracking-[.2em] text-zinc-500">Biblioteca</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Películas de colección <span className="text-zinc-500">.</span></h1>
      {movies.length ? (
        <div className="mt-8"><MovieGrid movies={movies} isLoading={false} isError={false} /></div>
      ) : (
        <div className="py-24 text-center">
          <BookmarkX className="mx-auto text-zinc-600" size={36} />
          <h2 className="mt-4 text-lg font-bold">Tu lista está vacía</h2>
          <p className="mt-2 text-sm text-zinc-500">Guarda las películas que quieras ver más tarde.</p>
          <Link to="/" className="mt-6 inline-block rounded-full bg-[#c4f05d] px-5 py-3 text-xs font-bold text-[#15190d]">Explorar películas</Link>
        </div>
      )}
    </main>
  )
}
