'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Film, X } from 'lucide-react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent } from '@/components/ui/card'

import { createMovieAction } from '../../../../../server/pelis/create-movie'

const movieSchema = z.object({
  title: z.string().min(1, 'El título es requerido'),
  description: z.string().optional(),
  year: z.string().optional().refine(
    (val) => !val || (!isNaN(Number(val)) && Number(val) >= 1888 && Number(val) <= new Date().getFullYear() + 1),
    'El año debe ser un número válido entre 1888 y ' + (new Date().getFullYear() + 1)
  ),
  imageUrl: z.string().url('URL de imagen inválida').optional().or(z.literal('')),
  groupId: z.string().min(1, 'Debes seleccionar un grupo'),
})

type MovieFormData = z.infer<typeof movieSchema>

interface Group {
  id: string
  name: string
  title: string
  description: string
}

interface AddMovieFormProps {
  userId: string
  preselectedGroupId?: string
  initialGroups?: Group[]
}

export const AddMovieForm = ({ userId, preselectedGroupId, initialGroups = [] }: AddMovieFormProps) => {
  const [groups] = useState<Group[]>(initialGroups)
  const [imagePreview, setImagePreview] = useState<string>('')
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    control,
    formState: { errors },
  } = useForm<MovieFormData>({
    resolver: zodResolver(movieSchema),
    defaultValues: {
      groupId: preselectedGroupId || '',
    },
  })

  const watchedImageUrl = watch('imageUrl')

  useEffect(() => {
    if (watchedImageUrl && watchedImageUrl.trim()) {
      setImagePreview(watchedImageUrl.trim())
    } else {
      setImagePreview('')
    }
  }, [watchedImageUrl])

  const onSubmit = async (data: MovieFormData) => {
    if (Object.keys(errors).length > 0) {
      return
    }

    setIsLoading(true)
    try {
      const formData = new FormData()
      formData.append('title', data.title)
      if (data.description) {formData.append('description', data.description)}
      if (data.year) {formData.append('year', data.year)}
      if (data.imageUrl) {formData.append('imageUrl', data.imageUrl)}
      formData.append('groupId', data.groupId)
      formData.append('publisherId', userId)

      const result = await createMovieAction(formData)

      if (result) {
        router.push(`/dashboard/grupos/${data.groupId}`)
      } else {
        alert('Error desconocido al crear la película')
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido'
      alert(`Error al crear la película: ${errorMessage}`)
    } finally {
      setIsLoading(false)
    }
  }

  const clearImage = () => {
    setValue('imageUrl', '')
    setImagePreview('')
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Image Preview Section - Left Side */}
      <div className="lg:col-span-1">
        <Card>
          <CardContent className="p-6">
            <div className="space-y-4">
              <Label className="text-sm font-medium">Vista Previa del Póster</Label>

              {/* Image Preview */}
              <div className="relative w-full aspect-[2/3] mx-auto">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Vista previa del póster"
                    className="w-full h-full object-cover rounded-lg border shadow-sm"
                    onError={() => setImagePreview('')}
                  />
                ) : (
                  <div className="w-full h-full bg-muted rounded-lg border-2 border-dashed flex flex-col items-center justify-center">
                    <Film className="w-16 h-16 text-muted-foreground mb-2" />
                    <p className="text-sm text-muted-foreground text-center">
                      La vista previa aparecerá aquí
                    </p>
                  </div>
                )}
              </div>

              {/* URL Input */}
              <div className="space-y-2">
                <Label htmlFor="imageUrl" className="text-sm">URL del Póster</Label>
                <div className="flex gap-2">
                  <Input
                    id="imageUrl"
                    placeholder="https://ejemplo.com/póster.jpg"
                    {...register('imageUrl')}
                    className="flex-1"
                  />
                  {imagePreview && (
                    <Button type="button" variant="outline" size="sm" onClick={clearImage}>
                      <X className="w-4 h-4" />
                    </Button>
                  )}
                </div>
                {errors.imageUrl && (
                  <p className="text-sm text-red-500">{errors.imageUrl.message}</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Form Fields Section - Right Side */}
      <div className="lg:col-span-2">
        <Card>
          <CardContent className="p-6">
            {/* eslint-disable-next-line @typescript-eslint/no-misused-promises */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Group Selection */}
              <div className="space-y-2">
                <Label htmlFor="groupId">Grupo *</Label>
                <Controller
                  name="groupId"
                  control={control}
                  render={({ field }) => (
                    <Select
                      value={field.value || ''}
                      onValueChange={field.onChange}
                      disabled={!!preselectedGroupId}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona un grupo" />
                      </SelectTrigger>
                      <SelectContent>
                        {groups.map((group) => (
                          <SelectItem key={group.id} value={group.id}>
                            {group.title || group.name}
                          </SelectItem>
                        ))}
                        {groups.length === 0 && (
                          <div className="px-2 py-1.5 text-sm text-muted-foreground">
                            No hay grupos disponibles
                          </div>
                        )}
                      </SelectContent>
                    </Select>
                  )}
                />
                {errors.groupId && (
                  <p className="text-sm text-red-500">{errors.groupId.message}</p>
                )}
                {preselectedGroupId && (
                  <p className="text-sm text-muted-foreground">
                    Grupo pre-seleccionado
                  </p>
                )}
              </div>

              {/* Movie Title */}
              <div className="space-y-2">
                <Label htmlFor="title">Título de la Película *</Label>
                <Input
                  id="title"
                  placeholder="Ej: El Padrino"
                  {...register('title')}
                />
                {errors.title && (
                  <p className="text-sm text-red-500">{errors.title.message}</p>
                )}
              </div>

              {/* Movie Description */}
              <div className="space-y-2">
                <Label htmlFor="description">Descripción</Label>
                <Textarea
                  id="description"
                  placeholder="Breve descripción de la película..."
                  rows={4}
                  {...register('description')}
                />
                {errors.description && (
                  <p className="text-sm text-red-500">{errors.description.message}</p>
                )}
              </div>

              {/* Movie Year */}
              <div className="space-y-2">
                <Label htmlFor="year">Año de Estreno</Label>
                <Input
                  id="year"
                  type="number"
                  placeholder="2024"
                  min="1888"
                  max={new Date().getFullYear() + 1}
                  {...register('year')}
                />
                {errors.year && (
                  <p className="text-sm text-red-500">{errors.year.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <div className="flex gap-4 pt-4">
                <Button type="submit" disabled={isLoading} className="flex-1">
                  {isLoading ? 'Creando...' : 'Crear Película'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                >
                  Cancelar
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}