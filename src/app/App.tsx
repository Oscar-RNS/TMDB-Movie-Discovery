import { Navigate, Route, Routes } from 'react-router-dom'
import { Header } from '../components/layout/Header'
import { Footer } from '../components/layout/Footer'
import { DiscoverPage } from '../features/movies/pages/DiscoverPage'
import { MovieDetailsPage } from '../features/movies/pages/MovieDetailsPage'
import { WatchlistPage } from '../features/watchlist/WatchlistPage'

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Routes>
        <Route path="/" element={<DiscoverPage />} />
        <Route path="/movie/:movieId" element={<MovieDetailsPage />} />
        <Route path="/watchlist" element={<WatchlistPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </div>
  )
}
