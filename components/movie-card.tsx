'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Play, Info } from 'lucide-react'

export interface Movie {
  id: string | number
  title: string
  imageUrl: string
  backdropUrl?: string
  description?: string
}

interface MovieCardProps {
  movie: Movie
}

export function MovieCard({ movie }: MovieCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  const movieDetailsJson = encodeURIComponent(JSON.stringify(movie))

  return (
    <Link href={`/movie/${movie.id}?data=${movieDetailsJson}`}>
      <div
        className="relative flex-shrink-0 rounded-lg overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-110 hover:z-10 group"
        style={{ width: '200px', height: '300px' }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Image
          src={movie.imageUrl}
          alt={movie.title}
          fill
          className="object-cover"
          sizes="200px"
        />

        {/* Hover Overlay */}
        {isHovered && (
          <div className="absolute inset-0 bg-black bg-opacity-80 flex flex-col items-center justify-center gap-3 p-4">
            <Play className="w-12 h-12 text-[#E50914] fill-[#E50914]" />
            <h3 className="text-white text-center text-sm font-bold line-clamp-2">
              {movie.title}
            </h3>
            <p className="text-[#b3b3b3] text-xs text-center line-clamp-3">
              {movie.description || 'Ver más'}
            </p>
          </div>
        )}
      </div>
    </Link>
  )
}
