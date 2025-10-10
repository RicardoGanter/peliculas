'use client'

import React, { useState } from 'react'
import { ThumbsUp, ThumbsDown } from 'lucide-react'

interface CommentStyle {
  bgClass: string
  textClass: string
  borderClass: string
  fontClass: string
  icon?: string
  specialEffects?: string[]
}

const getCommentStyle = (likePercentage: number): CommentStyle => {
  if (likePercentage >= 90) {
    return {
      bgClass: 'bg-[var(--color-chart-1)]/10',
      textClass: 'text-[var(--color-foreground)]',
      borderClass: 'border-[var(--color-chart-1)]',
      fontClass: 'font-semibold',
      icon: '⭐',
      specialEffects: ['shadow-lg']
    }
  } else if (likePercentage >= 75) {
    return {
      bgClass: 'bg-[var(--color-chart-2)]/10',
      textClass: 'text-[var(--color-foreground)]',
      borderClass: 'border-[var(--color-chart-2)]',
      fontClass: 'font-medium',
      icon: '🌟',
      specialEffects: ['shadow-md']
    }
  } else if (likePercentage >= 60) {
    return {
      bgClass: 'bg-[var(--color-chart-3)]/10',
      textClass: 'text-[var(--color-foreground)]',
      borderClass: 'border-[var(--color-chart-3)]',
      fontClass: 'font-normal'
    }
  } else if (likePercentage >= 40) {
    return {
      bgClass: 'bg-[var(--color-card)]',
      textClass: 'text-[var(--color-card-foreground)]',
      borderClass: 'border-[var(--color-border)]',
      fontClass: 'font-normal'
    }
  } else if (likePercentage >= 25) {
    return {
      bgClass: 'bg-[var(--color-chart-4)]/10',
      textClass: 'text-[var(--color-foreground)]',
      borderClass: 'border-[var(--color-chart-4)]',
      fontClass: 'font-normal italic'
    }
  } else {
    return {
      bgClass: 'bg-[var(--color-chart-5)]/10',
      textClass: 'text-[var(--color-foreground)]',
      borderClass: 'border-[var(--color-chart-5)]',
      fontClass: 'font-light italic',
      specialEffects: ['opacity-75']
    }
  }
}

export const PersonalizationComments = () => {
  const [likePercentage, setLikePercentage] = useState(85)
  const [spoilerRevealed, setSpoilerRevealed] = useState(false)
  const [showSpoiler, setShowSpoiler] = useState(false)
  const [showBadges, setShowBadges] = useState(false)

  const userBadges = [
    { icon: '🏆', name: 'Crítico Experto', color: 'text-yellow-500' },
    { icon: '🎬', name: 'Cinéfilo', color: 'text-blue-500' },
    { icon: '⭐', name: 'Valorador Activo', color: 'text-purple-500' },
    { icon: '🔥', name: 'Trend Setter', color: 'text-red-500' },
    { icon: '👑', name: 'Leyenda', color: 'text-orange-500' }
  ]

  const commentStyle = getCommentStyle(likePercentage)
  const commentText = 'Esta es una película increíble con una historia fascinante y actuaciones excepcionales que te mantendrán al borde de tu asiento.'

  const handleSpoilerClick = () => {
    setSpoilerRevealed(true)
  }

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-semibold text-center text-[var(--color-foreground)]">Vista Previa - Comentarios</h3>
      <div className="flex items-center justify-center space-x-4 mb-6">
        <span className="text-sm text-[var(--color-muted-foreground)]">Modo normal</span>
        <button
          onClick={() => {
            setShowSpoiler(!showSpoiler)
            setSpoilerRevealed(false)
          }}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            showSpoiler ? 'bg-[var(--color-primary)]' : 'bg-[var(--color-muted)]'
          }`}
          aria-label={showSpoiler ? 'Cambiar a modo normal' : 'Cambiar a modo spoiler'}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              showSpoiler ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
        <span className="text-sm text-[var(--color-muted-foreground)]">Modo spoiler</span>
      </div>
      <div className={`relative p-4 rounded-xl border-2 transition-all duration-300 ${commentStyle.bgClass} ${commentStyle.borderClass} ${commentStyle.specialEffects?.join(' ')} overflow-hidden`}>
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-[var(--color-muted)] rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-sm text-[var(--color-muted-foreground)]">U</span>
          </div>
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <span className="font-medium text-sm text-[var(--color-foreground)]">UsuarioEjemplo</span>
              <div className="flex items-center space-x-1">
                {userBadges.slice(0, 2).map((badge, index) => (
                  <span key={index} className={`text-sm ${badge.color}`} title={badge.name}>
                    {badge.icon}
                  </span>
                ))}
                {userBadges.length > 2 && (
                  <button
                    onClick={() => setShowBadges(!showBadges)}
                    className="text-xs bg-[var(--color-muted)] hover:bg-[var(--color-accent)] text-[var(--color-muted-foreground)] hover:text-[var(--color-accent-foreground)] px-1 rounded transition-colors relative"
                    aria-label={`Mostrar ${userBadges.length - 2} insignias más`}
                  >
                    +{userBadges.length - 2}
                    {showBadges && (
                      <div className="absolute top-full left-0 mt-2 p-3 bg-[var(--color-card)] border border-[var(--color-border)] rounded-lg shadow-lg z-10 min-w-[200px]">
                        <h4 className="text-sm font-semibold text-[var(--color-foreground)] mb-2">Insignias</h4>
                        <div className="grid grid-cols-2 gap-2">
                          {userBadges.map((badge, index) => (
                            <div key={index} className="flex items-center space-x-2 p-2 bg-[var(--color-muted)]/50 rounded">
                              <span className={`text-lg ${badge.color}`}>{badge.icon}</span>
                              <span className="text-xs text-[var(--color-muted-foreground)]">{badge.name}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </button>
                )}
              </div>
              {commentStyle.icon && <span>{commentStyle.icon}</span>}
              <span className="text-xs text-[var(--color-muted-foreground)]">{likePercentage}% likes</span>
            </div>
            {showSpoiler ? (
              <div className="space-y-2">
                {!spoilerRevealed ? (
                  <button
                    onClick={handleSpoilerClick}
                    className="w-full p-3 bg-black/80 rounded-lg border-2 border-dashed border-[var(--color-border)] hover:border-[var(--color-primary)] transition-colors cursor-pointer"
                  >
                    <div className="text-center">
                      <span className="text-white font-bold text-sm">SPOILER</span>
                    </div>
                  </button>
                ) : (
                  <div
                    onClick={() => setSpoilerRevealed(false)}
                    className="p-3 bg-red-900/20 border border-red-500/30 rounded-lg cursor-pointer hover:bg-red-900/30 transition-colors"
                    title="Click para ocultar"
                  >
                    <p className={`${commentStyle.textClass} ${commentStyle.fontClass} text-sm leading-relaxed`}>
                      {commentText}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <p className={`${commentStyle.textClass} ${commentStyle.fontClass} text-sm leading-relaxed`}>
                {commentText}
              </p>
            )}
            <div className="flex items-center space-x-4 mt-3">
              <div className="flex items-center space-x-1">
                <ThumbsUp size={14} className="text-[var(--color-chart-2)]" />
                <span className="text-xs text-[var(--color-muted-foreground)]">{Math.round(likePercentage * 0.8)}</span>
              </div>
              <div className="flex items-center space-x-1">
                <ThumbsDown size={14} className="text-[var(--color-chart-5)]" />
                <span className="text-xs text-[var(--color-muted-foreground)]">{Math.round((100 - likePercentage) * 0.8)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Controls */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-[var(--color-muted-foreground)]">Porcentaje de likes:</span>
          <span className="font-bold text-[var(--color-primary)]">{likePercentage}%</span>
        </div>
        <input
          type="range"
          value={likePercentage}
          onChange={(e) => setLikePercentage(Number(e.target.value))}
          min={0}
          max={100}
          className="w-full accent-primary"
          aria-label="Porcentaje de likes"
        />
        <div className="text-center">
          <p className="text-sm text-[var(--color-muted-foreground)]">
            Mueve el slider para ver cómo cambian los estilos de los comentarios
          </p>
        </div>
      </div>
    </div>
  )
}