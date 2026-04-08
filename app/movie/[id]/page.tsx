'use client'

import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { AppBar } from '@/components/appbar'
import { Play, ChevronLeft } from 'lucide-react'
import type { Movie } from '@/components/movie-card'

export default function MovieDetailPage() {
  const searchParams = useSearchParams()
  const movieData = searchParams.get('data')

  let movie: Movie | null = null
  if (movieData) {
    try {
      movie = JSON.parse(decodeURIComponent(movieData))
    } catch (error) {
      console.error('Failed to parse movie data:', error)
    }
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <AppBar />
        <div className="text-center mt-16">
          <h1 className="text-white text-2xl mb-4">Película no encontrada</h1>
          <Link href="/" className="text-[#E50914] hover:underline">
            Volver al inicio
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black">
      <AppBar />

      {/* Back Button */}
      <Link href="/">
        <button className="fixed top-20 left-4 z-40 bg-black bg-opacity-70 hover:bg-opacity-100 text-white p-2 rounded-full transition-all">
          <ChevronLeft className="w-6 h-6" />
        </button>
      </Link>

      {/* Backdrop */}
      <div className="relative h-96 w-full overflow-hidden pt-16">
        <Image
          src={movie.backdropUrl || movie.imageUrl}
          alt={movie.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black" />
      </div>

      {/* Content */}
      <div className="relative z-10 px-4 md:px-8 py-8 -mt-24">
        <div className="max-w-4xl">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Poster */}
            <div className="flex-shrink-0 w-48 h-72">
              <Image
                src={movie.imageUrl}
                alt={movie.title}
                width={192}
                height={288}
                className="rounded-lg w-full h-full object-cover"
              />
            </div>

            {/* Details */}
            <div className="flex-1 flex flex-col justify-center">
              <h1 className="font-display text-5xl font-bold text-white mb-4">
                {movie.title}
              </h1>

              <p className="text-[#b3b3b3] text-lg mb-6 leading-relaxed">
                {movie.description || 'Descripción no disponible'}
              </p>

              {/* Play Button */}
              <button className="flex items-center gap-3 bg-[#E50914] text-white px-8 py-3 rounded-lg font-bold hover:bg-[#e50914]/90 transition-all w-fit">
                <Play className="w-6 h-6 fill-white" />
                Reproducir ahora
              </button>

              {/* Additional Info */}
              <div className="mt-8 pt-8 border-t border-[#333333]">
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                  <div>
                    <p className="text-[#b3b3b3] text-sm mb-1">Tipo</p>
                    <p className="text-white font-semibold">Película</p>
                  </div>
                  <div>
                    <p className="text-[#b3b3b3] text-sm mb-1">Clasificación</p>
                    <p className="text-white font-semibold">PG-13</p>
                  </div>
                  <div>
                    <p className="text-[#b3b3b3] text-sm mb-1">Año</p>
                    <p className="text-white font-semibold">2024</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-black border-t border-[#333333] py-8 px-4 md:px-8 text-center text-[#b3b3b3] text-sm mt-16">
        <p>&copy; 2024 MovieWind. Todos los derechos reservados.</p>
      </footer>
    </div>
  )
}
