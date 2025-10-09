'use client'

import { Users, Film, MessageSquare, ThumbsUp } from 'lucide-react'
import { useRouter } from 'next/navigation'

import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

interface Group {
  id: string
  name: string
  description: string
  isPrivate: boolean
  _count: {
    members: number
    movies: number
  }
  activityScore?: number
}

export const GroupCard = ({ group }: { group: Group }) => {
  const router = useRouter()

  const handleGoToGroup = () => {
    router.push(`/aplicacion/grupos/${group.id}`)
  }

  return (
    <Card className="hover:shadow-md transition-shadow h-full overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between mb-2">
          <Badge variant={group.isPrivate ? 'destructive' : 'secondary'}>
            {group.isPrivate ? 'Privado' : 'Público'}
          </Badge>
          {group.activityScore && (
            <span className="text-xs text-muted-foreground">
              Score: {group.activityScore}
            </span>
          )}
        </div>
        <h3 className="font-semibold text-lg line-clamp-2">{group.name}</h3>
        <p className="text-sm text-muted-foreground line-clamp-2">{group.description}</p>
      </CardHeader>
      <CardContent className="pt-0 flex-1 flex flex-col">
        <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-primary" />
            <span>{group._count.members} miembros</span>
          </div>
          <div className="flex items-center gap-2">
            <Film className="w-4 h-4 text-primary" />
            <span>{group._count.movies} películas</span>
          </div>
        </div>
        <Button onClick={handleGoToGroup} className="w-full mt-auto">
          Ir al Grupo
        </Button>
      </CardContent>
    </Card>
  )
}