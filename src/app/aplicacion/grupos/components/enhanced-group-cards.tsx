"use client"

import { Users, User, ChevronLeft, ChevronRight, Settings, Film, Crown, Zap, Shield } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"

import { GroupCard } from "@/components/card-pelis/group-card"
import { GroupType } from "@/generated/prisma"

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

interface GroupsData {
  groups: Group[]
  total: number
  page: number
  totalPages: number
  limit: number
}


const groupTypeConfig = {
  ABIERTO: {
    icon: <Shield className="w-5 h-5"/>,
    label: "Abierto",
    color: "#3b82f6",
    bgColor: "from-blue-50 to-blue-100",
    borderColor: "border-blue-200",
    textColor: "text-blue-700"
  },
  INDEPENDIENTE: {
    icon: <Zap className="w-5 h-5" />,
    label: "Independiente",
    color: "#ef4444",
    bgColor: "from-red-50 to-red-100",
    borderColor: "border-red-200",
    textColor: "text-red-700"
  },
  COMUNITARIO: {
    icon: <Crown className="w-5 h-5" />,
    label: "Comunitario",
    color: "#10b981",
    bgColor: "from-green-50 to-green-100",
    borderColor: "border-green-200",
    textColor: "text-green-700"
  }
}

export const EnhancedGroupCards = ({
  groupsData,
  currentUserId
}: {
  groupsData?: GroupsData
  currentUserId?: string
}) => {
  const [membershipStatus, setMembershipStatus] = useState<{[key: string]: boolean}>({})
  const router = useRouter()

  const tagStyle = "bg-primary/35 text-primary border-primary hover:bg-primary/50"

  const getTagColor = () => {
    return tagStyle
  }

  const isUserMember = (group: Group) => {
    if (membershipStatus[group.id] !== undefined) {
      return membershipStatus[group.id]
    }
    return group.members?.some((member: Member) => member.userId === currentUserId) || false
  }

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(window.location.search)
    params.set("page", page.toString())
    router.push(`?${params.toString()}`)
  }

  if (!groupsData) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No hay datos de grupos disponibles</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header con información de paginación */}
      <div className="text-primary"> 
        {groupsData.total}  grupos • Página {groupsData.page} de {groupsData.totalPages} 
      </div>

      {/* Grid de cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {groupsData.groups.map((group: Group) => (
          <GroupCard
            key={group.id}
            group={group}
            currentUserId={currentUserId}
            membershipStatus={membershipStatus}
            setMembershipStatus={setMembershipStatus}
            tagStyle={tagStyle}
          />
        ))}
      </div>

      {/* Paginación */}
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