import { Film, Star, Heart, Award } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface User {
  id: string
  name: string | null
  email: string | null
  image: string | null
  createdAt: Date
  role: string
  _count: {
    comments: number
    movieRatings: number
    createdGroups: number
    givenUserRatings: number
  }
  averageRating: number
  favoriteGenres: string[]
  recentMovies: Array<{
    id: string
    title: string
    rating: number
    ratedAt: Date
    totalRatings: number
  }>
  recentActivity: Array<{
    id: string
    type: "rating" | "comment" | "group"
    description: string
    date: Date
  }>
  receivedLikes: number
  receivedDislikes: number
}

interface ProfileStatsProps {
  user: User
}

export function ProfileStats({ user }: ProfileStatsProps) {
  const safeUser = {
    ...user,
    favoriteGenres: user.favoriteGenres || [],
    recentMovies: user.recentMovies || [],
    recentActivity: user.recentActivity || [],
    averageRating: isNaN(user.averageRating) ? 0 : user.averageRating,
    receivedDislikes: user.receivedDislikes || 0
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/70 transition-all duration-200 hover:scale-105">
        <CardContent className="p-6 text-center">
          <Film className="w-8 h-8 text-chart-2 mx-auto mb-3" />
          <div className="text-3xl font-bold text-card-foreground mb-1">
            {safeUser._count?.movieRatings || 0}
          </div>
          <div className="text-muted-foreground text-sm">Películas Calificadas</div>
        </CardContent>
      </Card>

      <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/70 transition-all duration-200 hover:scale-105">
        <CardContent className="p-6 text-center">
          <Star className="w-8 h-8 text-chart-1 mx-auto mb-3" />
          <div className="text-3xl font-bold text-card-foreground mb-1">
            {safeUser._count?.givenUserRatings || 0}
          </div>
          <div className="text-muted-foreground text-sm">Calificaciones Dadas</div>
        </CardContent>
      </Card>

      <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/70 transition-all duration-200 hover:scale-105">
        <CardContent className="p-6 text-center">
          <Heart className="w-8 h-8 text-chart-3 mx-auto mb-3" />
          <div className="text-3xl font-bold text-card-foreground mb-1">
            {safeUser.receivedLikes || 0} / {safeUser.receivedDislikes || 0}
          </div>
          <div className="text-muted-foreground text-sm">Likes / Dislikes Recibidos</div>
        </CardContent>
      </Card>

      <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/70 transition-all duration-200 hover:scale-105">
        <CardContent className="p-6 text-center">
          <Award className="w-8 h-8 text-chart-4 mx-auto mb-3" />
          <div className="text-3xl font-bold text-card-foreground mb-1">
            {safeUser.averageRating.toFixed(1)}
          </div>
          <div className="text-muted-foreground text-sm">Calificación Promedio</div>
        </CardContent>
      </Card>
    </div>
  )
}