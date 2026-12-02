import { useDeferredValue, useState } from 'react'
import { Search, RotateCcw, LoaderCircle } from 'lucide-react'
import { MovieGrid } from '../../../components/movies/MovieGrid'
import { DiscoverHero } from '../../../components/movies/DiscoverHero'
import { useDiscoverMovies, useGenres, useMovieSearch, useMovies } from '../hooks/useMovies'
import type { MovieCategory } from '../types'

// Constantes fuera del componente para evitar recálculos
const CATEGORIES: { value: MovieCategory; label: string }[] = [
  { value: 'now_playing', label: 'En cartelera' },
  { value: 'popular', label: 'Populares' },
  { value: 'top_rated', label: 'Mejor calificadas' },
  { value: 'upcoming', label: 'Próximamente' },
]

const CURRENT_YEAR = 2026
const YEARS = Array.from({ length: CURRENT_YEAR - 1970 + 1 }, (_, i) => CURRENT_YEAR - i)

export function DiscoverPage() {
  const [category, setCategory] = useState<MovieCategory>('now_playing')
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [genreId, setGenreId] = useState('')
  const [year, setYear] = useState('')
  const [sortBy, setSortBy] = useState('popularity.desc')
  
  const deferredSearch = useDeferredValue(search.trim())
  const { data: genres = [] } = useGenres()

  // Lógica de estado de filtros
  const hasFilters = Boolean(genreId || year || sortBy !== 'popularity.desc')
  const searching = deferredSearch.length >= 2
  const filtering = !searching && hasFilters

  // Queries
  const categoryQuery = useMovies(category, page)
  const searchQuery = useMovieSearch(deferredSearch, page)
  const discoverQuery = useDiscoverMovies({
    page,
    genreId: genreId ? Number(genreId) : null,
    year,
    sortBy,
  })

  // Selección de la query activa
  const activeQuery = searching ? searchQuery : filtering ? discoverQuery : categoryQuery
  const movies = activeQuery.data?.results ?? []
  const totalPages = Math.min(activeQuery.data?.total_pages ?? 1, 500)
  
  // Manejo de estados de carga
  const isLoading = activeQuery.isPending || (activeQuery.isFetching && !activeQuery.data)

  // Handlers (funciones)
  const handleResetFilters = () => {
    setSearch('')
    setGenreId('')
    setYear('')
    setSortBy('popularity.desc')
    setPage(1)
    setCategory('now_playing')
  }

  const handleCategoryChange = (value: MovieCategory) => {
    setCategory(value)
    setSearch('')
    setGenreId('')
    setYear('')
    setSortBy('popularity.desc')
    setPage(1)
  }

  return (
    <main className="mx-auto max-w-[1440px] px-5 pb-14 lg:px-10">
      {/* Componente visual separado */}
      <DiscoverHero />

      <section id="catalog" className="mt-10">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-zinc-500">La colección</p>
            <h2 className="mt-2 text-2xl font-bold tracking-[-.04em] sm:text-3xl">Descubre películas<span className="text-zinc-500">.</span></h2>
          </div>
          <span className="text-xs text-zinc-500">
            {activeQuery.data?.total_results?.toLocaleString('es-MX') ?? '—'} títulos
          </span>
        </div>

        {/* Barra de Filtros */}
        <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-white/[.09] bg-[#11141a] p-3 lg:flex-row lg:items-center">
          <label className="flex min-w-0 flex-1 items-center gap-3 rounded-xl bg-[#090b10] px-4 py-3">
            <Search size={16} className="shrink-0 text-zinc-500" />
            <input 
              value={search} 
              onChange={(e) => { setSearch(e.target.value); setPage(1) }} 
              className="w-full bg-transparent text-xs outline-none placeholder:text-zinc-600" 
              placeholder="Buscar película por título..." 
              type="search" 
            />
          </label>
          
          <div className="flex flex-wrap gap-2">
            <select 
              aria-label="Género" 
              value={genreId} 
              onChange={(e) => { setGenreId(e.target.value); setPage(1) }} 
              className="filter-select"
            >
              <option value="">Todos los géneros</option>
              {genres.map((genre) => (
                <option key={genre.id} value={genre.id}>{genre.name}</option>
              ))}
            </select>

            <select 
              aria-label="Año" 
              value={year} 
              onChange={(e) => { setYear(e.target.value); setPage(1) }} 
              className="filter-select"
            >
              <option value="">Cualquier año</option>
              {YEARS.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>

            <select 
              aria-label="Ordenar" 
              value={sortBy} 
              onChange={(e) => { setSortBy(e.target.value); setPage(1) }} 
              className="filter-select"
            >
              <option value="popularity.desc">Más populares</option>
              <option value="vote_average.desc">Mejor calificadas</option>
              <option value="primary_release_date.desc">Más recientes</option>
              <option value="primary_release_date.asc">Más antiguas</option>
              <option value="original_title.asc">Título A-Z</option>
            </select>

            <button 
              onClick={handleResetFilters} 
              className="flex items-center gap-2 rounded-xl border border-white/10 px-3 py-3 text-xs text-zinc-400 transition hover:bg-white/5 hover:text-white"
            >
              <RotateCcw size={13} /> Limpiar
            </button>
          </div>
        </div>

        {/* Categorías */}
        <div className="mt-7 flex flex-wrap gap-2">
          {CATEGORIES.map((item) => (
            <button 
              key={item.value} 
              onClick={() => handleCategoryChange(item.value)} 
              className={`rounded-full px-3.5 py-2 text-[11px] font-semibold transition ${
                category === item.value && !searching && !filtering 
                  ? 'bg-white text-zinc-900' 
                  : 'border border-white/10 text-zinc-400 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="mt-5">
          <MovieGrid 
            movies={movies} 
            isLoading={isLoading} 
            isError={activeQuery.isError} 
            errorMessage={activeQuery.error instanceof Error ? activeQuery.error.message : undefined} 
          />
        </div>

        {/* Paginación */}
        {activeQuery.data && (
          <div className="mt-9 flex items-center justify-center gap-3">
            <button 
              disabled={page <= 1} 
              onClick={() => setPage((v) => v - 1)} 
              className="rounded-lg border border-white/10 px-4 py-2 text-xs text-zinc-400 disabled:opacity-30"
            >
              ← Anterior
            </button>
            <span className="px-2 text-xs text-zinc-400">
              Página {page} / {totalPages}
            </span>
            <button 
              disabled={page >= totalPages} 
              onClick={() => setPage((v) => v + 1)} 
              className="rounded-lg bg-[#c4f05d] px-4 py-2 text-xs font-bold text-[#15190d] disabled:opacity-30"
            >
              Siguiente →
            </button>
          </div>
        )}
      </section>
    </main>
  )
}