'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Play, Info } from 'lucide-react'
import type { Movie } from './movie-card'

interface HeroBannerProps {
  movie: Movie
}

export function HeroBanner({ movie }: HeroBannerProps) {
  const movieDetailsJson = encodeURIComponent(JSON.stringify(movie))

  return (
    <div className="relative h-screen w-full overflow-hidden pt-16">
      {/* Background Image */}
      <Image
        src={movie.backdropUrl || movie.imageUrl}
        alt={movie.title}
        fill
        className="object-cover"
        priority
      />

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-start justify-end p-8 md:p-16 pb-32">
        <h1 className="font-display text-5xl md:text-7xl font-bold text-white mb-4 max-w-3xl">
          {movie.title}
        </h1>

        <p className="text-white text-base md:text-lg max-w-2xl mb-8 line-clamp-3">
          {movie.description || 'Descubre esta increíble película'}
        </p>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <Link href={`/movie/${movie.id}?data=${movieDetailsJson}`}>
            <button className="flex items-center gap-2 bg-white text-black px-8 py-3 rounded-lg font-bold hover:bg-opacity-75 transition-all">
              <Play className="w-5 h-5 fill-black" />
              Reproducir
            </button>
          </Link>

          <button className="flex items-center gap-2 bg-gray-600 bg-opacity-60 text-white px-8 py-3 rounded-lg font-bold hover:bg-opacity-75 transition-all">
            <Info className="w-5 h-5" />
            Información
          </button>
        </div>
      </div>
    </div>
  )
}
