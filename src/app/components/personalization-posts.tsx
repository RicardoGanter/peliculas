'use client'

import React, { useState } from 'react'
import { MovieCard } from '@/components/card-pelis/card-pelis'
import { movieData } from '@/data/mockup'

export const PersonalizationPosts = () => {
  const [postScore, setPostScore] = useState(85)

  // Adaptar los datos de mockup al formato Movie esperado por MovieCard
  const mockMovie = {
    id: 'mock-post-1',
    title: movieData.title,
    description: movieData.description,
    year: 2024, // Agregar año mock
    imageUrl: 'https://ik.imagekit.io/84rnikwub/ImgPelis/borrar.webp?updatedAt=1760051592335',
    links: [],
    publisherId: 'mock-user-1',
    publisher: { name: movieData.publisher },
    ratings: [
      { rating: 4, userId: 'mock-user-1' },
      { rating: 5, userId: 'mock-user-2' },
    ],
    _count: {
      comments: 0,
      ratings: 2,
      votes: 0,
    },
    comments: [],
    createdAt: new Date().toISOString(),
  }

  const getGrayscaleClass = (score: number) => {
    if (score < 50) { return 'grayscale' }
    if (score < 70) { return 'grayscale-[0.5]' }
    if (score < 90) { return 'grayscale-[0.2]' }
    return ''
  }

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-semibold text-center text-[var(--color-foreground)]">Vista Previa - Posts</h3>
      <div className="flex justify-center">
        <div className={`transition-all duration-700 ${getGrayscaleClass(postScore)}`}>
          <MovieCard movie={mockMovie} userId="mock-user-viewer" />
        </div>
      </div>
      {/* Controls */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-[var(--color-muted-foreground)]">Puntuación del post:</span>
          <span className="font-bold text-[var(--color-primary)]">{postScore}/100</span>
        </div>
        <input
          type="range"
          value={postScore}
          onChange={(e) => setPostScore(Number(e.target.value))}
          min={0}
          max={100}
          className="w-full accent-primary"
          aria-label="Puntuación del post"
        />
      </div>
    </div>
  )
}