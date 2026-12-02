import axios from 'axios'

const token = import.meta.env.VITE_TMDB_ACCESS_TOKEN

export const tmdbClient = axios.create({
  baseURL: import.meta.env.VITE_TMDB_BASE_URL || 'https://api.themoviedb.org/3',
  headers: {
    Authorization: `Bearer ${token}`,
    accept: 'application/json',
  },
  params: {
    language: 'es-MX',
    region: 'MX',
  },
  timeout: 15000,
})

export const TMDB_IMAGE_BASE =
  import.meta.env.VITE_TMDB_IMAGE_URL || 'https://image.tmdb.org/t/p'

export function tmdbImage(path: string | null | undefined, size = 'w500') {
  return path ? `${TMDB_IMAGE_BASE}/${size}${path}` : null
}
