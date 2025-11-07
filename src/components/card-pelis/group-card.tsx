import { Users, User, Settings, Film } from "lucide-react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"

import { JoinGroupButton } from "@/app/aplicacion/grupos/components/join-group"
import { DeleteGroup } from "@/app/aplicacion/grupos/components/delete-group"
import { LeaveGroup } from "@/app/aplicacion/grupos/components/leave-group"

import { GroupType } from "@/generated/prisma"
import { GROUP_COLORS, getTextColor } from "@/lib/group-colors"

interface Creator {
  id: string
  name: string | null
  email: string | null
}

interface Member {
  userId: string
}

interface GroupTag {
  tag: {
    name: string
    id: string
  }
}

interface Group {
   id: string
   name: string
   description: string
   groupType: GroupType
   backgroundColor?: string | null
   isPrivate: boolean
   creator: Creator
   members: Member[]
   groupTags: GroupTag[]
   _count: {
     members: number
     movies: number
   }
   createdAt: Date
   updatedAt: Date
   isMember: boolean
}

interface GroupCardProps {
  group: Group
  currentUserId?: string
  membershipStatus: {[key: string]: boolean}
  setMembershipStatus: React.Dispatch<React.SetStateAction<{[key: string]: boolean}>>
  tagStyle: string
}

export const GroupCard = ({
  group,
  currentUserId,
  membershipStatus,
  setMembershipStatus,
  tagStyle
}: GroupCardProps) => {
  const router = useRouter()

  const isUserMember = (group: Group) => {
    if (membershipStatus[group.id] !== undefined) {
      return membershipStatus[group.id]
    }
    return group.members?.some((member: Member) => member.userId === currentUserId) || false
  }

  const bgColorKey = group.backgroundColor as keyof typeof GROUP_COLORS || "BLUE"
  const bgColor = GROUP_COLORS[bgColorKey]?.hex || "#3b82f6"
  const textColor = getTextColor(bgColorKey)

  return (
    <Card
      key={group.id}
      className="pt-0 group relative overflow-hidden hover:shadow-xl transition-all duration-300 max-w-sm"
    >
      {/* Header con gradient dinámico */}
      <CardHeader
        className="relative p-6 border-b-0"
        style={{
          background: `linear-gradient(135deg, ${bgColor}, ${bgColor}dd)`
        }}
      >
        <div className="relative z-10 flex justify-between items-start">
          <div className="flex-1">
            <h3 className={`text-2xl tracking-tight line-clamp-2 ${textColor}`} style={{ WebkitTextStrokeColor: "hsl(var(--primary-foreground))", WebkitTextStrokeWidth: "1px" }}>
              {group.name || "Grupo sin título"}
            </h3>
            <p className={`text-xs mt-2 leading-relaxed font-light ${textColor}`} style={{ WebkitTextStrokeColor: "hsl(var(--primary-foreground))", WebkitTextStrokeWidth: "1px" }}>
              {group.description || "Sin descripción disponible"}
            </p>
          </div>

          {group.creator.id === currentUserId && (
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation()
                router.push(`/aplicacion/mis-grupos/${group.id}/manage`)
              }}
              className="p-2 bg-white/10 hover:bg-white/20 backdrop-blur ml-2"
            >
              <Settings className={`w-4 h-4 ${textColor}`} />
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Tags */}
        {group.groupTags && Array.isArray(group.groupTags) && group.groupTags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {group.groupTags.slice(0, 3).map((groupTag: GroupTag, index: number) => (
              <Badge
                key={index}
                variant="secondary"
                className={`text-xs ${tagStyle}`}
              >
                {groupTag.tag?.name || "Tag"}
              </Badge>
            ))}
            {group.groupTags.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{group.groupTags.length - 3} más
              </Badge>
            )}
          </div>
        )}

        {/* Autor */}
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
            style={{
              backgroundColor: `${bgColor}20`,
              color: bgColor
            }}
          >
            <User className="w-4 h-4" />
          </div>
          <span className="text-sm text-muted-foreground">
            Por <span className="font-medium text-foreground">{group.creator?.name || "Usuario desconocido"}</span>
          </span>
        </div>

        {/* Stats compactos */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 flex-shrink-0" style={{ color: bgColor }} />
            <p className="text-sm font-bold text-foreground leading-none">{group._count?.members || 0}</p>
            <p className="text-xs text-muted-foreground">Miembros</p>
          </div>

          <div className="flex items-center gap-2">
            <Film className="w-4 h-4 flex-shrink-0" style={{ color: bgColor }} />
            <p className="text-sm font-bold text-foreground leading-none">{group._count?.movies || 0}</p>
            <p className="text-xs text-muted-foreground">Películas</p>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-0">
        <div className="grid grid-cols-2 gap-3 w-full">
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
      </CardFooter>
    </Card>
  )
}