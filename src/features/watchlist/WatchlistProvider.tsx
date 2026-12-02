import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import type { PropsWithChildren } from 'react'
import type { Movie } from '../movies/types'

/**
 * Valor expuesto por el contexto de la watchlist.
 *
 * @property movies     Lista actual de películas guardadas (orden: más reciente primero).
 * @property isSaved    Comprueba si una película está guardada por su id.
 * @property toggleMovie Añade la película si no existe o la elimina si ya existe.
 * @property removeMovie Elimina una película por su id (idempotente).
 * @property clear       Vacía por completo la watchlist.
 */
export interface WatchlistContextValue {
  movies: Movie[]
  isSaved: (movieId: number) => boolean
  toggleMovie: (movie: Movie) => void
  removeMovie: (movieId: number) => void
  clear: () => void
}

/** Clave de almacenamiento en `localStorage`. */
const STORAGE_KEY = 'frame:watchlist'

/**
 * Contexto de React que almacena la watchlist.
 * Se inicializa en `null` para poder detectar su uso fuera del provider.
 */
const WatchlistContext = createContext<WatchlistContextValue | null>(null)

/**
 * Comprueba si un valor desconocido tiene la forma mínima de un `Movie`.
 *
 * Se valida solo lo imprescindible (`id` numérico) para evitar corromper el
 * estado global si el `localStorage` fue manipulado o proviene de una versión
 * anterior con un esquema distinto.
 *
 * @param value Valor a validar.
 * @returns `true` si el valor parece una película válida.
 */
function isMovieLike(value: unknown): value is Movie {
  if (typeof value !== 'object' || value === null) return false
  const candidate = value as { id?: unknown }
  return typeof candidate.id === 'number' && Number.isFinite(candidate.id)
}

/**
 * Lee la watchlist desde `localStorage` de forma segura.
 *
 * - Si no hay datos, devuelve un array vacío.
 * - Si el JSON es inválido o el acceso a `localStorage` falla, devuelve `[]`.
 * - Si el array contiene elementos inválidos, se descartan.
 *
 * @returns Lista de películas guardadas.
 */
function readWatchlist(): Movie[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []

    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []

    return parsed.filter(isMovieLike)
  } catch {
    // JSON corrupto, localStorage no disponible o bloqueado por privacidad.
    return []
  }
}

/**
 * Persiste la watchlist en `localStorage` de forma segura.
 *
 * No lanza excepciones: si el almacenamiento falla (cuota llena, modo
 * privado, etc.) simplemente se ignora, manteniendo el estado en memoria.
 *
 * @param movies Lista de películas a guardar.
 */
function writeWatchlist(movies: Movie[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(movies))
  } catch {
    // Silencioso: la app sigue funcionando con el estado en memoria.
  }
}

/**
 * Provider de la watchlist.
 *
 * Responsabilidades:
 * - Mantener la lista de películas en estado local.
 * - Persistir automáticamente en `localStorage` ante cada cambio.
 * - Sincronizar cambios entre pestañas mediante el evento `storage`.
 * - Exponer acciones estables y memorizadas a los consumidores.
 *
 * Debe envolver a cualquier componente que use {@link useWatchlist}.
 *
 * @example
 * ```tsx
 * <WatchlistProvider>
 *   <App />
 * </WatchlistProvider>
 * ```
 */
export function WatchlistProvider({ children }: PropsWithChildren) {
  const [movies, setMovies] = useState<Movie[]>(readWatchlist)

  // Persistencia automática ante cada cambio de estado.
  useEffect(() => {
    writeWatchlist(movies)
  }, [movies])

  // Sincronización entre pestañas: si otra pestaña modifica la watchlist,
  // reflejamos los cambios en esta pestaña.
  useEffect(() => {
    function handleStorage(event: StorageEvent) {
      if (event.key !== STORAGE_KEY) return
      setMovies(readWatchlist())
    }

    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  /** Comprueba si una película está guardada. */
  const isSaved = useCallback(
    (movieId: number) => movies.some((movie) => movie.id === movieId),
    [movies],
  )

  /** Añade o elimina una película según su estado actual. */
  const toggleMovie = useCallback((movie: Movie) => {
    setMovies((current) =>
      current.some((item) => item.id === movie.id)
        ? current.filter((item) => item.id !== movie.id)
        : [movie, ...current],
    )    
  }, [])

  /** Elimina una película por id. Idempotente si no existe. */
  const removeMovie = useCallback((movieId: number) => {
    setMovies((current) => current.filter((movie) => movie.id !== movieId))
  }, [])

  /** Vacía la watchlist por completo. */
  const clear = useCallback(() => {
    setMovies([])
  }, [])

  // Memoizamos el valor del contexto para que los consumidores solo se
  // re-rendericen cuando alguna de las piezas cambie realmente.
  const value = useMemo<WatchlistContextValue>(
    () => ({ movies, isSaved, toggleMovie, removeMovie, clear }),
    [movies, isSaved, toggleMovie, removeMovie, clear],
  )

  return (
    <WatchlistContext.Provider value={value}>
      {children}
    </WatchlistContext.Provider>
  )
}

/**
 * Hook de acceso al contexto de la watchlist.
 *
 * @throws {Error} Si se usa fuera de un {@link WatchlistProvider}.
 * @returns API de la watchlist (`movies`, `isSaved`, `toggleMovie`, `removeMovie`, `clear`).
 *
 * @example
 * ```tsx
 * const { movies, toggleMovie, isSaved } = useWatchlist()
 * ```
 */
export function useWatchlist(): WatchlistContextValue {
  const context = useContext(WatchlistContext)
  if (!context) {
    throw new Error('useWatchlist debe utilizarse dentro de WatchlistProvider')
  }
  return context
}