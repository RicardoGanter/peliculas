'use client'

import { useState } from 'react'
import {
  Calendar,
  Edit,
  Film,
  Star,
  MessageCircle,
  Users,
  TrendingUp,
  Clock,
  Award,
  X,
  Heart
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { updateUserAction } from '@/server/user/update-user'
import { uploadImageAction } from '@/server/images/upload-image'
import { ImageEditor } from '@/components/ui/image-editor'

interface User {
  id: string
  name: string | null
  email: string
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
    type: 'rating' | 'comment' | 'group'
    description: string
    date: Date
  }>
  receivedLikes: number
}

interface ProfileContentProps {
  user: User
}

export function ProfileContent({ user }: ProfileContentProps) {

  const router = useRouter()
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [editName, setEditName] = useState(user.name || '')
  const [editImage, setEditImage] = useState(user.image || '')
  const [isUpdating, setIsUpdating] = useState(false)

  const formatDate = (date: Date) => {
    try {
      return new Date(date).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    } catch {
      return 'Fecha no disponible'
    }
  }

  const getInitials = (name: string | null) => {
    if (!name) {return 'U'}
    return name.split(' ').map((n) => n[0]).join('').toUpperCase()
  }

  const renderStars = (rating: number) => {
    const safeRating = isNaN(rating) ? 0 : rating
    return Array.from({ length: 5 }, (_, i) => {
      return (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < Math.floor(safeRating) 
              ? 'fill-chart-1 text-chart-1' 
              : i < safeRating 
                ? 'fill-chart-1/50 text-chart-1' 
                : 'text-muted-foreground'
          }`}
        />
      )
    })
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
    case 'rating':
      return <Star className="w-4 h-4 text-chart-1" />
    case 'comment':
      return <MessageCircle className="w-4 h-4 text-chart-2" />
    case 'group':
      return <Users className="w-4 h-4 text-chart-3" />
    default:
      return <Clock className="w-4 h-4 text-muted-foreground" />
    }
  }

  const getTimeAgo = (date: Date) => {
    try {
      const now = new Date()
      const activityDate = new Date(date)

      // Check if it's today
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
      const activityDay = new Date(activityDate.getFullYear(), activityDate.getMonth(), activityDate.getDate())

      if (activityDay.getTime() === today.getTime()) {
        return 'hoy'
      }

      const diffTime = Math.abs(now.getTime() - activityDate.getTime())
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

      if (diffDays === 1) {return 'hace 1 día'}
      if (diffDays < 7) {return `hace ${diffDays} días`}
      if (diffDays < 30) {return `hace ${Math.floor(diffDays / 7)} semanas`}
      return `hace ${Math.floor(diffDays / 30)} meses`
    } catch {
      return 'Fecha no disponible'
    }
  }

  const handleUpdateProfile = async () => {
    if (!editName.trim()) {
      toast.error('El nombre es requerido')
      return
    }

    setIsUpdating(true)
    try {
      let finalImageUrl = editImage

      // If we have a data URL (preview), upload to ImageKit first
      if (editImage && editImage.startsWith('data:')) {
        console.log('Uploading image to ImageKit...')
        const result = await uploadImageAction({
          imageData: editImage,
          fileName: 'profile-image.png'
        })

        if (result.data?.success) {
          finalImageUrl = result.data.url
          console.log('Image uploaded successfully:', finalImageUrl)
        } else if (result.serverError) {
          throw new Error(result.serverError)
        } else {
          throw new Error('Failed to upload image')
        }
      }

      // Check if anything actually changed
      const nameChanged = editName.trim() !== (user.name || '')
      const imageChanged = finalImageUrl !== (user.image || '')

      if (!nameChanged && !imageChanged) {
        toast.info('No se hicieron cambios')
        setIsEditModalOpen(false)
        setIsUpdating(false)
        return
      }

      console.log('Saving profile:', {
        name: editName.trim(),
        image: finalImageUrl,
        nameChanged,
        imageChanged
      })

      const result = await updateUserAction({
        name: editName.trim(),
        image: finalImageUrl || undefined,
      })

      console.log('Update result:', result)

      if (result.data) {
        toast.success('Perfil actualizado correctamente')
        setIsEditModalOpen(false)
        // Refresh the page to show updated data
        window.location.reload()
      } else if (result.serverError) {
        toast.error(result.serverError)
      }
    } catch (error) {
      toast.error('Error al actualizar el perfil')
      console.error('Error updating profile:', error)
    } finally {
      setIsUpdating(false)
    }
  }


  // Validaciones de seguridad
  const safeUser = {
    ...user,
    favoriteGenres: user.favoriteGenres || [],
    recentMovies: user.recentMovies || [],
    recentActivity: user.recentActivity || [],
    averageRating: isNaN(user.averageRating) ? 0 : user.averageRating
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Header del Perfil */}
      <Card className="mb-8 bg-card/50 backdrop-blur-sm border-border overflow-hidden">
        <div className="absolute" />
        <CardContent className="relative p-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">
            <div className="relative">
              <Avatar className="w-24 h-24 border-4 border-border shadow-2xl">
                <AvatarImage src={safeUser.image || undefined} alt={safeUser.name || 'Usuario'} className='object-cover'/>
                <AvatarFallback className="text-2xl font-bold bg-gradient-to-br from-primary to-chart-1 text-primary-foreground">
                  {getInitials(safeUser.name)}
                </AvatarFallback>
              </Avatar> 
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-bold text-card-foreground mb-2">
                    {safeUser.name || 'Usuario Sin Nombre'}
                  </h1>
                  <p className="text-muted-foreground text-lg mb-3">{safeUser.email}</p>
                  <div className="flex items-start justify-center gap-2 text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>Miembro desde {formatDate(safeUser.createdAt)}</span>
                  </div>
                </div>
                <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
                  <DialogTrigger asChild>
                    <Button
                      className="bg-background/10 hover:bg-background/20 text-card-foreground border-border backdrop-blur-sm transition-all duration-200 hover:scale-105"
                      variant="outline"
                      onClick={() => {
                        setEditName(user.name || '')
                        setEditImage(user.image || '')
                      }}
                    >
                      <Edit className="w-4 h-4 mr-2" />
                      Editar Perfil
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Editar Perfil</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-6 py-4">
                      <div className="flex items-center gap-4">
                        <Label htmlFor="name" className="text-right">
                          Nombre
                        </Label>
                        <Input
                          id="name"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="col-span-3"
                          placeholder="Tu nombre"
                        />
                      </div>

                      <div className="space-y-3">
                        <Label className="text-sm font-medium">
                          Imagen de perfil
                        </Label>
                        <ImageEditor
                          onSave={(imageData) => {
                            console.log('ImageEditor onSave called with:', imageData?.substring(0, 50) + '...')
                            setEditImage(imageData)
                          }}
                          onCancel={() => {}}
                        />
                      </div>
                    </div>
                    <div className="flex justify-end gap-3">
                      <Button
                        variant="outline"
                        onClick={() => setIsEditModalOpen(false)}
                        disabled={isUpdating}
                      >
                        Cancelar
                      </Button>
                      <Button
                        onClick={handleUpdateProfile}
                        disabled={isUpdating}
                      >
                        {isUpdating ? 'Guardando...' : 'Guardar'}
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </div>

          {/* Géneros Favoritos */}
          {safeUser.favoriteGenres.length > 0 && (
            <div className="mt-6">
              <h3 className="text-muted-foreground text-sm font-medium mb-3">Géneros Favoritos</h3>
              <div className="flex flex-wrap gap-2">
                {safeUser.favoriteGenres.map((genre, index) => (
                  <Badge 
                    key={`${genre}-${index}`} 
                    variant="secondary" 
                    className="bg-secondary/50 text-secondary-foreground hover:bg-secondary/70 transition-colors"
                  >
                    {genre}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Estadísticas */}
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
              {safeUser.receivedLikes || 0}
            </div>
            <div className="text-muted-foreground text-sm">Likes Recibidos</div>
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
              onClick={()=>router.push('/aplicacion/grupos/crear-pelicula')}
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
    </div>
  )
}