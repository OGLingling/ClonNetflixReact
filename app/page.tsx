'use client'

import { AppBar } from '@/components/appbar'
import { HeroBanner } from '@/components/hero-banner'
import { MovieRow } from '@/components/movie-row'
import { useMovies } from '@/hooks/use-movies'
import type { Movie } from '@/components/movie-card'

const FEATURED_MOVIE: Movie = {
  id: '1',
  title: 'MovieWind Original',
  imageUrl:
    'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1200&h=600&fit=crop',
  backdropUrl:
    'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1920&h=1080&fit=crop',
  description: 'Descubre historias épicas y emociones sin límite en MovieWind',
}

export default function Home() {
  const { movies, loading } = useMovies()

  return (
    <div className="min-h-screen bg-black">
      <AppBar />

      {/* Hero Banner */}
      <HeroBanner movie={FEATURED_MOVIE} />

      {/* Movie Sections */}
      <div className="bg-gradient-to-b from-black to-black">
        {!loading && movies.length > 0 && (
          <>
            <MovieRow title="Tendencias ahora" movies={movies.slice(0, 10)} />
            <MovieRow
              title="Aclamadas por la crítica"
              movies={movies.slice(10, 20)}
            />
            {movies.length > 20 && (
              <MovieRow title="Recomendadas para ti" movies={movies.slice(20)} />
            )}
          </>
        )}

        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="text-[#E50914] font-display text-2xl">
              Cargando películas...
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-black border-t border-[#333333] py-8 px-4 md:px-8 text-center text-[#b3b3b3] text-sm">
        <p>&copy; 2024 MovieWind. Todos los derechos reservados.</p>
      </footer>
    </div>
  )
}
