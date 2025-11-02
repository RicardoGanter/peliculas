"use client"

import { Calendar } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { ProfileActions } from "./profile-actions"

interface User {
  id: string
  name: string | null
  email: string | null
  image: string | null
  createdAt: Date
  role: string
  password?: string | null
}

interface ProfileHeaderProps {
  user: User
}

export function ProfileHeader({ user }: ProfileHeaderProps) {
  const formatDate = (date: Date) => {
    try {
      return new Date(date).toLocaleDateString("es-ES", {
        year: "numeric",
        month: "long",
        day: "numeric"
      })
    } catch {
      return "Fecha no disponible"
    }
  }

  const getInitials = (name: string | null) => {
    if (!name) {
      return "U"
    }
    return name.split(" ").map((n) => n[0]).join("").toUpperCase()
  }

  return (
    <Card className="mb-8 bg-card/50 backdrop-blur-sm border-border overflow-hidden">
      <div className="absolute" />
      <CardContent className="relative p-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">
          <div className="relative">
            <Avatar className="w-24 h-24 border-4 border-border shadow-2xl">
              <AvatarImage src={user.image || undefined} alt={user.name || "Usuario"} className="object-cover"/>
              <AvatarFallback className="text-2xl font-bold bg-gradient-to-br from-primary to-chart-1 text-primary-foreground">
                {getInitials(user.name)}
              </AvatarFallback>
            </Avatar>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-card-foreground mb-2">
                  {user.name || "Usuario Sin Nombre"}
                </h1>
                <p className="text-muted-foreground text-lg mb-3">
                  {user.email?.includes("@unknown.unknown")
                    ? "Email no vinculado"
                    : user.email
                  }
                </p>
                <div className="flex items-start justify-center gap-2 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>Miembro desde {formatDate(user.createdAt)}</span>
                </div>
              </div>
              <ProfileActions user={user} />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}