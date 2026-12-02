import { Clapperboard, Bookmark } from 'lucide-react'
import { NavLink, Link } from 'react-router-dom'
import { useWatchlist } from '../../features/watchlist/WatchlistProvider'

export function Header() {
  const { movies } = useWatchlist()

  return (
    <header className="sticky top-0 z-40 border-b border-white/[.08] bg-[#090b10]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-5 px-5 py-4 lg:px-10">
        <Link to="/" className="brand flex items-center gap-2.5 text-xl font-extrabold tracking-[-.06em]">
          <span className="grid size-9 place-items-center rounded-xl bg-[#c4f05d] text-[#10130b]">
            <Clapperboard size={20} />
          </span>
          TMDB<span className="text-[#c4f05d]"> MOVIE .</span>
        </Link>
        <nav className="flex items-center gap-5 text-xs font-semibold text-zinc-400 sm:gap-7">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'text-white' : 'transition hover:text-white'}>Cartelera</NavLink>
          <NavLink to="/watchlist" className={({ isActive }) => isActive ? 'text-white' : 'transition hover:text-white'}>
            <span className="flex items-center gap-2"><Bookmark size={14} /> Mi lista <span className="text-[#c4f05d]">{movies.length}</span></span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
