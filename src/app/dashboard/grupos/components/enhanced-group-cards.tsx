'use client'

import { Lock, Users, User, Calendar, Crown, Zap, Shield, ChevronLeft, ChevronRight, Settings } from 'lucide-react'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

import { JoinGroupButton } from './join-group'
import { DeleteGroup } from './delete-group'
import { LeaveGroup } from './leave-group'


type GroupType = 'NEUTRAL' | 'ANARCHIST' | 'COMMUNIST'

interface Creator {
  id: string
  name: string
}

interface Member {
  userId: string
}

interface GroupTag {
  tag: {
    name: string
  }
}

interface Group {
  id: string
  name: string
  description: string
  groupType: GroupType
  backgroundColor?: string
  isPrivate: boolean
  creator: Creator
  members: Member[]
  groupTags: GroupTag[]
  _count: {
    members: number
  }
  createdAt: string
}

interface GroupsData {
  groups: Group[]
  total: number
  page: number
  totalPages: number
}

const groupTypeConfig = {
  NEUTRAL: {
    icon: <Shield className="w-5 h-5"/>,
    label: 'Neutral',
    color: 'bg-blue-500',
    bgColor: 'from-blue-50 to-blue-100',
    borderColor: 'border-blue-200',
    textColor: 'text-blue-700'
  },
  ANARCHIST: {
    icon: <Zap className="w-5 h-5" />,
    label: 'Anárquico',
    color: 'bg-red-500',
    bgColor: 'from-red-50 to-red-100',
    borderColor: 'border-red-200',
    textColor: 'text-red-700'
  },
  COMMUNIST: {
    icon: <Crown className="w-5 h-5" />,
    label: 'Comunista',
    color: 'bg-green-500',
    bgColor: 'from-green-50 to-green-100',
    borderColor: 'border-green-200',
    textColor: 'text-green-700'
  }
}

export const EnhancedGroupCards = ({
  groupsData,
  currentUserId
}: {
  groupsData: GroupsData
  currentUserId?: string
}) => {
  const [membershipStatus, setMembershipStatus] = useState<{[key: string]: boolean}>({})
  const router = useRouter()

  // Colores mejorados para los tags
  const tagColors = [
    'bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 hover:from-blue-200 hover:to-blue-300',
    'bg-gradient-to-r from-green-100 to-green-200 text-green-800 hover:from-green-200 hover:to-green-300',
    'bg-gradient-to-r from-purple-100 to-purple-200 text-purple-800 hover:from-purple-200 hover:to-purple-300',
    'bg-gradient-to-r from-pink-100 to-pink-200 text-pink-800 hover:from-pink-200 hover:to-pink-300',
    'bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-800 hover:from-yellow-200 hover:to-yellow-300',
    'bg-gradient-to-r from-indigo-100 to-indigo-200 text-indigo-800 hover:from-indigo-200 hover:to-indigo-300',
    'bg-gradient-to-r from-red-100 to-red-200 text-red-800 hover:from-red-200 hover:to-red-300',
    'bg-gradient-to-r from-orange-100 to-orange-200 text-orange-800 hover:from-orange-200 hover:to-orange-300'
  ]

  const getTagColor = (index: number) => {
    return tagColors[index % tagColors.length]
  }

  const formatDate = (dateString: string | Date | null | undefined) => {
    if (!dateString) {return 'Fecha no disponible'}
    try {
      return new Date(dateString).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })
    } catch (error) {
      return 'Fecha inválida'
    }
  }

  // Verificar si el usuario es miembro del grupo
  const isUserMember = (group: Group) => {
    if (membershipStatus[group.id] !== undefined) {
      return membershipStatus[group.id]
    }
    return group.members?.some((member: Member) => member.userId === currentUserId) || false
  }

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(window.location.search)
    params.set('page', page.toString())
    router.push(`?${params.toString()}`)
  }

  return (
    <div className="space-y-8">
      {/* Header con información de paginación */}
      <div className="flex justify-between items-center">
        <div className="text-sm text-secondary bg-primary px-4 py-2 rounded-lg border border-primary/20">
          <span className="font-medium">{groupsData.total}</span> grupos •
          Página <span className="font-medium">{groupsData.page}</span> de <span className="font-medium">{groupsData.totalPages}</span>
        </div>
      </div>

      {/* Grid de cards mejorado */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {groupsData.groups.map((group: Group) => {
          const groupType = (group.groupType as GroupType) || 'NEUTRAL'
          const typeConfig = groupTypeConfig[groupType] || groupTypeConfig.NEUTRAL


          return (
            <div
              key={group.id}
              className="group relative"
            >
              {/* Tarjeta principal con forma moderna */}
              <div
                className={`relative overflow-hidden rounded-xl border-2 bg-card hover:bg-card/95 transition-all duration-300 hover:shadow-lg hover:shadow-${typeConfig.color}/15 ${group.backgroundColor ? '' : typeConfig.borderColor}`}
                style={group.backgroundColor ? { borderColor: group.backgroundColor } : {}}
              >
                {/* Header decorativo con color del tipo de grupo */}
                <div
                  className={`h-4 ${group.backgroundColor ? '' : `bg-gradient-to-r ${typeConfig.bgColor}`}`}
                  style={group.backgroundColor ? { backgroundColor: group.backgroundColor } : {}}
                />

                {/* Contenido principal */}
                <div className="relative p-6">
                  {group.isPrivate && (
                    <div className="flex items-center justify-center bg-destructive p-2 rounded-full absolute top-6 right-6 shadow-lg z-10">
                      <Lock className="h-4 w-4 text-white" />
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
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-card-foreground line-clamp-2 group-hover:text-primary transition-colors flex-1">
                        {group.name || 'Grupo sin título'}
                      </h3>
                      {group.creator.id === currentUserId && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation()
                            router.push(`/dashboard/mis-grupos/${group.id}/manage`)
                          }}
                          className="p-2 hover:bg-primary/10 ml-2 flex-shrink-0"
                          title="Gestionar grupo"
                        >
                          <Settings className="w-4 h-4 text-primary" />
                        </Button>
                      )}
                    </div>
                    <p className="text-muted-foreground line-clamp-2 leading-relaxed">
                      {group.description || 'Sin descripción disponible'}
                    </p>
                  </div>

                  {/* Tags */}
                  {group.groupTags && Array.isArray(group.groupTags) && group.groupTags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {group.groupTags.slice(0, 3).map((groupTag: GroupTag, index: number) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className={`text-xs font-medium px-3 py-1 ${getTagColor(index)} border-0 shadow-sm hover:scale-105 transition-transform`}
                        >
                          {groupTag.tag?.name || 'Tag'}
                        </Badge>
                      ))}
                      {group.groupTags.length > 3 && (
                        <Badge variant="outline" className="text-xs bg-primary/10 hover:bg-primary/20 border-primary/30">
                          +{group.groupTags.length - 3} más
                        </Badge>
                      )}
                    </div>
                  )}

                  {/* Info del grupo mejorada */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 text-sm">
                      <div className={`p-2 rounded-full ${typeConfig.bgColor} shadow-sm`}>
                        <User className={`h-3 w-3 ${typeConfig.textColor}`} />
                      </div>
                      <span className="text-muted-foreground">Por <span className="font-medium text-foreground">{group.creator?.name || 'Usuario desconocido'}</span></span>
                    </div>

                    <div className="flex items-center gap-3 text-sm">
                      <div className={`p-2 rounded-full ${typeConfig.bgColor} shadow-sm`}>
                        <Users className={`h-3 w-3 ${typeConfig.textColor}`} />
                      </div>
                      <span className="text-muted-foreground"><span className="font-medium text-foreground">{group._count?.members || 0}</span> miembros</span>
                    </div>

                    <div className="flex items-center gap-3 text-sm">
                      <div className={`p-2 rounded-full ${typeConfig.bgColor} shadow-sm`}>
                        <Calendar className={`h-3 w-3 ${typeConfig.textColor}`} />
                      </div>
                      <span className="text-muted-foreground">Creado {formatDate(group.createdAt)}</span>
                    </div>
                  </div>

                  {/* Botones de acción */}
                  <div className="flex flex-wrap justify-center gap-3 pt-4 border-t border-border/50">
                    <JoinGroupButton
                      group={group}
                      currentUserId={currentUserId}
                      setMembershipStatus={setMembershipStatus}
                    />
                    {isUserMember(group) && group.creator.id !== currentUserId && (
                      <LeaveGroup setMembershipStatus={setMembershipStatus} group={group} />
                    )}
                    {group.creator.id === currentUserId && (
                      <DeleteGroup groupId={group.id} groupName={group.name}/>
                    )}
                  </div>
                </div>
              </div>

              {/* Efecto sutil de elevación */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          )
        })}
      </div>

      {/* Paginación mejorada con flechas */}
      {groupsData.totalPages > 1 && (
        <div className="flex justify-center items-center gap-6 mt-8 p-6 bg-card/50 rounded-xl border border-border/50 backdrop-blur-sm">
          <Button
            variant="outline"
            disabled={groupsData.page === 1}
            onClick={() => handlePageChange(groupsData.page - 1)}
            className="hover:bg-primary/10 hover:border-primary/30 transition-all duration-200"
            size="lg"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Anterior
          </Button>

          <div className="flex items-center px-6 py-3 bg-background rounded-lg shadow-sm border border-border/30">
            <span className="text-sm font-medium">
              Página <span className="text-primary font-bold">{groupsData.page}</span> de <span className="font-bold">{groupsData.totalPages}</span>
            </span>
          </div>

          <Button
            variant="outline"
            disabled={groupsData.page === groupsData.totalPages}
            onClick={() => handlePageChange(groupsData.page + 1)}
            className="hover:bg-primary/10 hover:border-primary/30 transition-all duration-200"
            size="lg"
          >
            Siguiente
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      )}
    </div>
  )
}