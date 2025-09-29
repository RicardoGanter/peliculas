'use client'

import React, { useState } from 'react'
import Image from 'next/image'

const getPostStyle = (score: number) => {
  if (score >= 90) {return {
    tier: 'legendary',
    classes: 'border-[var(--color-chart-1)] shadow-[0_0_30px_-5px_var(--color-chart-1)]',
    bgClass: 'bg-[var(--color-chart-1)]/10'
  }}
  if (score >= 70) {return {
    tier: 'epic',
    classes: 'border-[var(--color-chart-2)] shadow-lg',
    bgClass: 'bg-[var(--color-chart-2)]/10'
  }}
  if (score >= 50) {return {
    tier: 'rare',
    classes: 'border-[var(--color-chart-3)] shadow-md',
    bgClass: 'bg-[var(--color-chart-3)]/10'
  }}
  return {
    tier: 'common',
    classes: 'border-[var(--color-border)] filter grayscale',
    bgClass: 'bg-[var(--color-muted)]/50'
  }
}

const getTierClassName = (tier: string) => {
  switch (tier) {
  case 'legendary':
    return 'bg-yellow-500/20 text-yellow-300 border border-yellow-400/50'
  case 'epic':
    return 'bg-purple-500/20 text-purple-300 border border-purple-400/50'
  case 'rare':
    return 'bg-blue-500/20 text-blue-300 border border-blue-400/50'
  default:
    return 'bg-gray-500/20 text-gray-300 border border-gray-400/50'
  }
}

const getTierBgClassName = (tier: string) => {
  switch (tier) {
  case 'legendary':
    return 'bg-[var(--color-chart-1)]/10 text-[var(--color-chart-1)] border border-[var(--color-chart-1)]/50'
  case 'epic':
    return 'bg-[var(--color-chart-2)]/10 text-[var(--color-chart-2)] border border-[var(--color-chart-2)]/50'
  case 'rare':
    return 'bg-[var(--color-chart-3)]/10 text-[var(--color-chart-3)] border border-[var(--color-chart-3)]/50'
  default:
    return 'bg-[var(--color-muted)]/10 text-[var(--color-muted-foreground)] border border-[var(--color-border)]/50'
  }
}

export const PersonalizationPosts = () => {
  const [postScore, setPostScore] = useState(85)

  const postStyle = getPostStyle(postScore)

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-semibold text-center text-[var(--color-foreground)]">Vista Previa - Posts</h3>
      {/* Post Preview */}
      <div className="relative">
        <div className={`relative w-full h-64 rounded-3xl overflow-hidden shadow-2xl transition-all duration-700 border-4 ${postStyle.classes} ${postStyle.bgClass}`}>
          <Image
            src="/borrar.webp"
            alt="Post preview"
            fill
            style={{ objectFit: 'cover' }}
            className="transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold text-white">★</span>
                </div>
                <span className="text-sm font-medium text-white/90">CinefiloMaestro</span>
              </div>
              <div className="flex items-center space-x-1">
                <span className="text-2xl">⭐</span>
                <span className="text-lg font-bold text-white">{postScore}</span>
              </div>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">El Caballero Oscuro</h3>
            <div className="flex items-center justify-between">
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${getTierClassName(postStyle.tier)}`}>
                {postStyle.tier.toUpperCase()}
              </span>
              <div className="flex space-x-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={`text-lg ${i < Math.floor(postScore / 20) ? 'text-yellow-400' : 'text-gray-500'}`}>★</span>
                ))}
              </div>
            </div>
          </div>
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
        />
        <div className="flex items-center justify-center space-x-4">
          <span className="text-sm text-[var(--color-muted-foreground)]">Rango:</span>
          <div className={`px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wide ${getTierBgClassName(postStyle.tier)}`}>
            {postStyle.tier.toUpperCase()}
          </div>
        </div>
      </div>
    </div>
  )
}