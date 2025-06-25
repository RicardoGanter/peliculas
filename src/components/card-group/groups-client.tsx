"use client"

import { useState } from "react"
import { GroupCard } from "./group-card"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Users, Plus } from "lucide-react"
import { joinGroup } from "@/lib/actions/groups"
import { toast } from "sonner"

interface Group {
  id: string
  name: string
  description: string
  memberCount: number
  backgroundImage?: string
  backgroundColor?: string
  createdBy: {
    name: string
    avatar?: string
  }
  passwordHint?: string
  tags?: string[]
}

interface GroupsClientProps {
  initialGroups: Group[]
  userId: string
}

export function GroupsClient({ initialGroups, userId }: GroupsClientProps) {
  const [groups] = useState(initialGroups)

  const handleJoinGroup = async (groupId: string, password?: string) => {
    try {
      const result = await joinGroup(groupId, password)
      
      if (result.success) {
        toast.success("Te has unido al grupo exitosamente")
        // Opcional: revalidar o redirigir
        window.location.href = `/groups/${groupId}`
      } else {
        toast.error(result.error || "Error al unirse al grupo")
      }
    } catch (error) {
      toast.error("Error inesperado al unirse al grupo")
    }
  }

  if (groups.length === 0) {
    return <EmptyState />
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {groups.map((group) => (
        <GroupCard 
          key={group.id} 
          group={group} 
          onJoin={handleJoinGroup}
        />
      ))}
    </div>
  )
}

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <Card className="w-full max-w-md border-dashed">
        <CardContent className="flex flex-col items-center justify-center p-8 text-center">
          <div className="rounded-full bg-muted p-4 mb-4">
            <Users className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold mb-2">
            No hay grupos disponibles
          </h3>
          <p className="text-muted-foreground mb-6 text-sm">
            Sé el primero en crear un grupo para compartir películas con amigos y construir una comunidad de cinéfilos.
          </p>
          <div className="space-y-3 w-full">
            <Button className="w-full" size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Crear el primer grupo
            </Button>
            <p className="text-xs text-muted-foreground">
              Cada usuario puede crear máximo 1 grupo privado
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}