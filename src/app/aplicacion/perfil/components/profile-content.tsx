import { Film, Star, MessageCircle, Users, TrendingUp } from "lucide-react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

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

interface ProfileContentProps {
  user: User
}

export function ProfileContentSection({ user }: ProfileContentProps) {
  const router = useRouter()

  const renderStars = (rating: number) => {
    const safeRating = isNaN(rating) ? 0 : rating
    return Array.from({ length: 5 }, (_, i) => {
      return (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < Math.floor(safeRating)
              ? "fill-chart-1 text-chart-1"
              : i < safeRating
                ? "fill-chart-1/50 text-chart-1"
                : "text-muted-foreground"
          }`}
        />
      )
    })
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
    case "rating":
      return <Star className="w-4 h-4 text-chart-1" />
    case "comment":
      return <MessageCircle className="w-4 h-4 text-chart-2" />
    case "group":
      return <Users className="w-4 h-4 text-chart-3" />
    default:
      return <div className="w-4 h-4 text-muted-foreground" />
    }
  }

  const getTimeAgo = (date: Date) => {
    try {
      const now = new Date()
      const activityDate = new Date(date)

      // Check if it"s today
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
      const activityDay = new Date(activityDate.getFullYear(), activityDate.getMonth(), activityDate.getDate())

      if (activityDay.getTime() === today.getTime()) {
        return "hoy"
      }

      const diffTime = Math.abs(now.getTime() - activityDate.getTime())
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

      if (diffDays === 1) {
        return "hace 1 día"
      }
      if (diffDays < 7) {
        return `hace ${diffDays} días`
      }
      if (diffDays < 30) {
        return `hace ${Math.floor(diffDays / 7)} semanas`
      }
      return `hace ${Math.floor(diffDays / 30)} meses`
    } catch {
      return "Fecha no disponible"
    }
  }

  const safeUser = {
    ...user,
    favoriteGenres: user.favoriteGenres || [],
    recentMovies: user.recentMovies || [],
    recentActivity: user.recentActivity || [],
    averageRating: isNaN(user.averageRating) ? 0 : user.averageRating,
    receivedDislikes: user.receivedDislikes || 0
  }

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      {/* Películas Recientes */}
      <Card className="bg-card/50 backdrop-blur-sm border-border">
        <CardHeader className="border-b border-border">
          <CardTitle className="text-card-foreground flex items-center gap-2">
            <Film className="w-5 h-5 text-chart-2" />
            Películas Calificadas
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            {safeUser.recentMovies.map((movie, index) => (
              <div
                key={`${movie.id}-${index}`}
                className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-all duration-200 hover:scale-[1.02]"
              >
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-card-foreground truncate mb-1">
                    {movie.title}
                  </h4>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>{getTimeAgo(movie.ratedAt)}</span>
                    <span>•</span>
                    <span>{movie.totalRatings} valoraciones</span>
                  </div>
                </div>
                <div className="flex items-center ml-4">
                  {renderStars(movie.rating)}
                </div>
              </div>
            ))}
          </div>
          <Button
            variant="ghost"
            className="w-full mt-4 text-chart-2 hover:text-chart-2/80 hover:bg-chart-2/10"
            onClick={() => router.push("/aplicacion/grupos/agregar-pelicula")}
          >
            <Film className="w-4 h-4 mr-2" />
            Agregar Nueva Película
          </Button>
        </CardContent>
      </Card>

      {/* Actividad Reciente */}
      <Card className="bg-card/50 backdrop-blur-sm border-border">
        <CardHeader className="border-b border-border">
          <CardTitle className="text-card-foreground flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-chart-3" />
            Actividad Reciente
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            {safeUser.recentActivity.map((activity, index) => (
              <div
                key={`${activity.id}-${index}`}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-secondary/20 transition-colors"
              >
                <div className="flex-shrink-0 mt-1">
                  {getActivityIcon(activity.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-card-foreground text-sm mb-1">
                    {activity.description}
                  </p>
                  <p className="text-muted-foreground text-xs">
                    {getTimeAgo(activity.date)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}