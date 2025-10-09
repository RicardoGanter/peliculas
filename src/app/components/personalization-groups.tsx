'use client'

import React, { useState } from 'react'
import { Lock, Users, User, Calendar, Crown, Shield, Film } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'

export const PersonalizationGroups = () => {
  const [groupName, setGroupName] = useState('Cinéfilos Nocturnos')
  const [groupDescription, setGroupDescription] = useState('Grupo para compartir y discutir películas de culto y clásicos del cine.')
  const [backgroundColor, setBackgroundColor] = useState('#1e293b')
  const [isPrivate, setIsPrivate] = useState(false)

  // Mock data similar to the enhanced group cards
  const mockGroup = {
    id: 'mock-group-1',
    name: groupName,
    description: groupDescription,
    groupType: 'COMUNITARIO' as const,
    backgroundColor: backgroundColor,
    isPrivate: isPrivate,
    creator: { id: 'mock-creator', name: 'CineMaster Pro' },
    members: Array(15).fill({ userId: 'mock' }), // 15 members
    groupTags: [
      { tag: { name: 'Clásicos' } },
      { tag: { name: 'Culto' } },
      { tag: { name: 'Discusión' } }
    ],
    _count: {
      members: 15,
      movies: 47
    },
    createdAt: new Date().toISOString()
  }

  const groupTypeConfig = {
    COMUNITARIO: {
      icon: <Crown className="w-5 h-5" />,
      label: 'Comunitario',
      color: 'bg-green-500',
      bgColor: 'from-green-50 to-green-100',
      borderColor: 'border-green-200',
      textColor: 'text-green-700'
    }
  }

  const typeConfig = groupTypeConfig[mockGroup.groupType]

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const colorOptions = [
    '#1e293b', // slate-800
    '#7c2d12', // orange-900
    '#4c1d95', // violet-900
    '#064e3b', // emerald-900
    '#312e81', // indigo-900
    '#7c3aed', // violet-600
    '#dc2626', // red-600
    '#059669', // emerald-600
  ]

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-semibold text-center text-[var(--color-foreground)]">Vista Previa - Grupos</h3>
      <div className="flex justify-center">
        <div className="group relative max-w-md">
          {/* Tarjeta principal con forma moderna */}
          <div
            className={`relative overflow-hidden rounded-xl bg-card hover:bg-card/95 transition-all duration-300 hover:shadow-lg hover:shadow-${typeConfig.color}/15 ${mockGroup.backgroundColor ? 'border-t-4' : typeConfig.borderColor}`}
            style={mockGroup.backgroundColor ? { borderTopColor: mockGroup.backgroundColor } : {}}
          >
            {/* Header decorativo con color del tipo de grupo */}
            <div
              className={`h-8 ${mockGroup.backgroundColor ? '' : `bg-gradient-to-r ${typeConfig.bgColor}`}`}
              style={mockGroup.backgroundColor ? { backgroundColor: mockGroup.backgroundColor } : {}}
            />

            {/* Contenido principal */}
            <div className="relative p-6">
              {mockGroup.isPrivate && (
                <div className="flex items-center justify-center bg-primary/35 p-2 rounded-full absolute top-6 right-6 shadow-lg z-10">
                  <Lock className="h-4 w-4 text-primary" />
                </div>
              )}

              {/* Badge de tipo de grupo */}
              <div className="flex items-center justify-between mb-4">
                <Badge
                  variant="secondary"
                  className="flex items-center gap-2 px-3 py-1 shadow-sm"
                >
                  {typeConfig.icon}
                  <span className="font-medium">{typeConfig.label}</span>
                </Badge>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-bold text-card-foreground line-clamp-2 group-hover:text-primary transition-colors">
                  {mockGroup.name}
                </h3>
                <p className="text-muted-foreground line-clamp-2 leading-relaxed">
                  {mockGroup.description}
                </p>
              </div>

              {/* Tags */}
              {mockGroup.groupTags && mockGroup.groupTags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {mockGroup.groupTags.slice(0, 3).map((groupTag, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="text-xs font-medium px-3 py-1 bg-primary/35 text-primary border-primary hover:bg-primary/50 border shadow-sm"
                    >
                      {groupTag.tag.name}
                    </Badge>
                  ))}
                </div>
              )}

              {/* Info del grupo mejorada */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-sm">
                  <div className="p-2 rounded-full bg-primary/35 shadow-sm">
                    <User className="h-3 w-3 text-primary" />
                  </div>
                  <span className="text-muted-foreground">Por <span className="font-medium text-foreground">{mockGroup.creator.name}</span></span>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <div className="p-2 rounded-full bg-primary/35 shadow-sm">
                    <Users className="h-3 w-3 text-primary" />
                  </div>
                  <span className="text-muted-foreground"><span className="font-medium text-foreground">{mockGroup._count.members}</span> miembros</span>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <div className="p-2 rounded-full bg-primary/35 shadow-sm">
                    <Film className="h-3 w-3 text-primary" />
                  </div>
                  <span className="text-muted-foreground"><span className="font-medium text-foreground">{mockGroup._count.movies}</span> películas</span>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <div className="p-2 rounded-full bg-primary/35 shadow-sm">
                    <Calendar className="h-3 w-3 text-primary" />
                  </div>
                  <span className="text-muted-foreground">Creado {formatDate(mockGroup.createdAt)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Efecto sutil de elevación */}
          <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        </div>
      </div>

      {/* Personalization Controls */}
      <div className="space-y-6 max-w-md mx-auto">
        <div>
          <label className="text-sm font-medium text-[var(--color-foreground)] mb-2 block">Nombre del Grupo</label>
          <Input
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
            placeholder="Nombre del grupo"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-[var(--color-foreground)] mb-2 block">Descripción</label>
          <Textarea
            value={groupDescription}
            onChange={(e) => setGroupDescription(e.target.value)}
            placeholder="Descripción del grupo"
            rows={3}
          />
        </div>

        <div>
          <label className="text-sm font-medium text-[var(--color-foreground)] mb-2 block">Color de Fondo</label>
          <div className="grid grid-cols-4 gap-2">
            {colorOptions.map((color) => (
              <button
                key={color}
                onClick={() => setBackgroundColor(color)}
                className={`w-12 h-12 rounded-lg border-2 transition-all ${
                  backgroundColor === color
                    ? 'border-primary scale-110'
                    : 'border-border hover:border-primary/50'
                }`}
                style={{ backgroundColor: color }}
                title={color}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-[var(--color-foreground)]">Grupo Privado</label>
          <Button
            variant={isPrivate ? 'default' : 'outline'}
            size="sm"
            onClick={() => setIsPrivate(!isPrivate)}
          >
            {isPrivate ? 'Privado' : 'Público'}
          </Button>
        </div>
      </div>
    </div>
  )
}