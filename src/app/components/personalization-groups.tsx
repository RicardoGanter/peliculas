'use client'

import React, { useState } from 'react'

export const PersonalizationGroups = () => {
  const [selectedGroupAvatar, setSelectedGroupAvatar] = useState('🎬')
  const [selectedGroupBanner, setSelectedGroupBanner] = useState('cinema')

  const groupAvatars = ['🎬', '🎭', '🍿', '🎪', '🎨', '🌟', '🎯']
  const groupBanners = [
    { id: 'cinema', name: 'Cine Clásico', gradient: 'from-purple-600 to-blue-600', emoji: '🎬' },
    { id: 'action', name: 'Acción', gradient: 'from-red-600 to-orange-600', emoji: '💥' },
    { id: 'horror', name: 'Terror', gradient: 'from-gray-800 to-black', emoji: '👻' },
    { id: 'comedy', name: 'Comedia', gradient: 'from-yellow-400 to-orange-400', emoji: '😂' },
    { id: 'drama', name: 'Drama', gradient: 'from-indigo-600 to-purple-600', emoji: '🎭' },
    { id: 'scifi', name: 'Sci-Fi', gradient: 'from-cyan-500 to-blue-500', emoji: '🚀' }
  ]

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-semibold text-center text-[var(--color-foreground)]">Vista Previa - Grupos</h3>
      {/* Group Preview */}
      <div className="relative">
        <div className="relative w-full h-48 rounded-3xl overflow-hidden shadow-2xl border-4 border-[var(--color-primary)]">
          {/* Group Banner */}
          <div className={`absolute inset-0 bg-gradient-to-r ${groupBanners.find((b) => b.id === selectedGroupBanner)?.gradient || 'from-purple-600 to-blue-600'}`} />
          <div className="absolute inset-0 bg-black/30" />
          {/* Group Avatar */}
          <div className="absolute top-4 left-4 w-16 h-16 bg-white/20 backdrop-blur-lg rounded-full border-4 border-white/50 flex items-center justify-center">
            <span className="text-3xl">{selectedGroupAvatar}</span>
          </div>
          {/* Group Info */}
          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="text-xl font-bold text-white mb-1">Grupo de Cine</h3>
            <p className="text-white/80 text-sm">Comparte tus películas favoritas con amigos</p>
            <div className="flex items-center space-x-2 mt-2">
              <div className="flex -space-x-2">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="w-6 h-6 bg-white/30 rounded-full border-2 border-white/50" />
                ))}
              </div>
              <span className="text-white/80 text-xs">12 miembros</span>
            </div>
          </div>
        </div>
      </div>
      {/* Group Customization Options */}
      <div className="space-y-6">
        {/* Avatar Selection */}
        <div>
          <h4 className="font-semibold text-[var(--color-foreground)] mb-3">Elige Avatar del Grupo</h4>
          <div className="grid grid-cols-6 gap-3">
            {groupAvatars.map((avatar, index) => (
              <button
                key={index}
                onClick={() => setSelectedGroupAvatar(avatar)}
                className={`p-3 rounded-xl border-2 transition-all ${
                  selectedGroupAvatar === avatar
                    ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/10'
                    : 'border-[var(--color-border)] hover:border-[var(--color-primary)]'
                }`}
              >
                <span className="text-2xl">{avatar}</span>
              </button>
            ))}
          </div>
        </div>
        {/* Banner Selection */}
        <div>
          <h4 className="font-semibold text-[var(--color-foreground)] mb-3">Elige Banner del Grupo</h4>
          <div className="grid grid-cols-2 gap-3">
            {groupBanners.map((banner) => (
              <button
                key={banner.id}
                onClick={() => setSelectedGroupBanner(banner.id)}
                className={`p-4 rounded-xl border-2 transition-all ${
                  selectedGroupBanner === banner.id
                    ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/10'
                    : 'border-[var(--color-border)] hover:border-[var(--color-primary)]'
                }`}
              >
                <div className={`w-full h-16 rounded-lg bg-gradient-to-r ${banner.gradient} flex items-center justify-center`}>
                  <span className="text-2xl">{banner.emoji}</span>
                </div>
                <p className="text-sm text-[var(--color-foreground)] mt-2">{banner.name}</p>
              </button>
            ))}
          </div>
        </div>
        {/* Instructions */}
        <div className="bg-[var(--color-muted)]/50 p-4 rounded-xl">
          <h4 className="font-semibold text-[var(--color-foreground)] mb-2">💡 Cómo Personalizar Grupos</h4>
          <ul className="text-sm text-[var(--color-muted-foreground)] space-y-1">
            <li>• Elige un avatar que represente el tema del grupo</li>
            <li>• Selecciona un banner que combine con el estilo</li>
            <li>• Los avatares y banners se aplican automáticamente</li>
            <li>• Solo administradores pueden cambiar la personalización</li>
          </ul>
        </div>
      </div>
    </div>
  )
}