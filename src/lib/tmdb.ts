import axios from 'axios';

export const tmdbClient = axios.create({
  baseURL: '/api/tmdb',
  headers: {
    accept: 'application/json',
  },
  timeout: 15000,
});

export const TMDB_IMAGE_BASE = 
import.meta.env.VITE_TMDB_IMAGE_URL || 'https://tmdb.org';

export function tmdbImage(path: string | null, size = 'w500') {
  return path ? `${TMDB_IMAGE_BASE}/${size}${path}` : '';
}