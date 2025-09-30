'use client'

import { useRouter } from 'next/navigation'
import { useTransition, useState, useEffect } from 'react'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { HexColorPicker } from 'react-colorful'
import { FaLock, FaEye, FaEyeSlash, FaInfoCircle } from 'react-icons/fa'
import { toast } from 'sonner'
import { Shield, Zap, Crown } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { createGroupAction } from '@/server/groups/group/create-group'
import { getHasGroupAction } from '@/server/groups/get-hasGroup'

import { useUser } from '../../../user-context'

const TagName = {
  TERROR: 'TERROR',
  ACCION: 'ACCION',
  COMEDIA: 'COMEDIA',
  ROMANCE: 'ROMANCE'
} as const

type TagNameType = typeof TagName[keyof typeof TagName]
// Schema sincronizado con backend
const formSchema = z.object({
  name: z.string().min(3, 'Nombre debe tener al menos 3 caracteres'),
  title: z.string().min(2, 'Título debe tener al menos 2 caracteres'),
  description: z.string().min(5, 'Descripción debe tener al menos 5 caracteres'),
  password: z.string().min(4, 'Contraseña debe tener al menos 4 caracteres'),
  confirmPassword: z.string().min(4, 'Confirmar contraseña es requerido'),
  passwordHint: z.string().optional(),
  backgroundColor: z.string().optional(),
  backgroundImage: z.string().optional(),
  useImageBackground: z.boolean(),
  groupType: z.enum(['NEUTRAL', 'ANARCHIST', 'COMMUNIST']).default('NEUTRAL'),
  tags: z.array(z.enum([TagName.TERROR, TagName.ACCION, TagName.COMEDIA, TagName.ROMANCE])).min(1, 'Debe seleccionar al menos un tag'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Las contraseñas no coinciden',
  path: ['confirmPassword'],
})
type FormType = z.infer<typeof formSchema>


// Tipo para enviar al backend (sin confirmPassword)
type BackendPayload = Omit<FormType, 'confirmPassword' | 'useImageBackground'> & { groupType: 'NEUTRAL' | 'ANARCHIST' | 'COMMUNIST' }

export const CreateGroupDialog = ({ currentUserId, onGroupCreated }: { currentUserId?: string, onGroupCreated?: () => void }) => {
  const { user } = useUser()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [isPending, startTransition] = useTransition()
  const [hasGroup, setHasGroup] = useState(false)
  const tagsList = Object.values(TagName)

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  // TODOs: hacer que el button crear grupo se actualice en tiempo real

  useEffect(() => {
    const checkHasGroup = async () => {
      if (currentUserId) {
        try {
          const result = await getHasGroupAction({ currentUserId })
          setHasGroup(result.data?.hasGroup || false)
        } catch (error) {
          console.error('Error checking hasGroup:', error)
        }
      }
    }
    checkHasGroup()
  }, [currentUserId])

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      title: '',
      description: '',
      password: '',
      confirmPassword: '',
      backgroundColor: '#1e293b',
      backgroundImage: '',
      useImageBackground: false,
      passwordHint: '',
      groupType: 'NEUTRAL',
      tags: [],
    },
  })


  if (hasGroup) {
    return null
  }

  const useImage = watch('useImageBackground')
  const bgColor = watch('backgroundColor')
  const bgImage = watch('backgroundImage')
  const selectedTags = watch('tags') || []

  const onSubmit = async (formData: FormType) => {
    const { confirmPassword, useImageBackground, ...payload }: FormType = formData 
    startTransition(async () => {
      try {
        const result = await createGroupAction(payload)
        if (result?.data) {
          toast('¡Grupo creado exitosamente!')
          reset()
          onGroupCreated?.() // Notify parent that group was created
          router.push(`/dashboard/grupos/${result.data.id}`)
        } else {
          toast('No se pudo crear el grupo. Por favor, intente nuevamente.')
        }
      } catch (error) {
        console.error('Error al crear el grupo:', error)
        const errorMessage = error instanceof Error ? error.message : 'Ocurrió un error inesperado al crear el grupo'
        toast(errorMessage)
      }
    }) 
  }

  

  const toggleTag = (tag: TagNameType) => {
    if (selectedTags.includes(tag)) {
      setValue(
        'tags',
        selectedTags.filter((t) => t !== tag),
        { shouldValidate: true }
      )
    } else {
      setValue('tags', [...selectedTags, tag], { shouldValidate: true })
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button> Crear grupo </Button>
      </DialogTrigger>
      <DialogContent className="w-[400px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Crear Nuevo Grupo</DialogTitle>
          <DialogDescription>
            Completa los datos para crear un grupo con fondo personalizado.
          </DialogDescription>
        </DialogHeader>

        {/* eslint-disable-next-line @typescript-eslint/no-misused-promises */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 relative">
          {/* Loading overlay */}
          {isPending && (
            <div className="absolute inset-0 bg-black/80 flex items-center justify-center rounded-lg z-10">
              <div className="flex items-center gap-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
              </div>
            </div>
          )}

          {/* Nombre */}
          <div>
            <Label className="block mb-1 font-medium">Nombre del grupo</Label>
            <Input placeholder="Nombre" {...register('name')} />
            {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
          </div>

          {/* Título */}
          <div>
            <Label className="block mb-1 font-medium">Título del grupo</Label>
            <Input placeholder="Título" {...register('title')} />
            {errors.title && <p className="text-sm text-red-500">{errors.title.message}</p>}
          </div>

          {/* Descripción */}
          <div>
            <Label className="block mb-1 font-medium">Descripción</Label>
            <Textarea
              placeholder="Descripción del grupo"
              {...register('description')}
              rows={3}
            />
            {errors.description && (
              <p className="text-sm text-red-500">{errors.description.message}</p>
            )}
          </div>

          {/* Tags */}
          <div className="space-y-4">
            <Label >Tags</Label>
            <div className="flex flex-wrap gap-6">
              {tagsList.map((tag) => (
                <Button
                  key={tag}
                  value="secondary"
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className={`${
                    selectedTags.includes(tag)
                      ? 'bg-primary/70 text-primary-foreground hover:opacity-90 scale-115 ' 
                      : 'bg-muted text-primary opacity-70 hover:text-primary-foreground'
                  }`}
                >
                  {tag}
                </Button>
              ))}
            </div>
            {errors.tags && <p className="text-sm text-red-500">{errors.tags.message}</p>}
          </div>

          {/* Tipo de Grupo */}
          <div className="space-y-4">
            <Label>Tipo de Grupo</Label>
            <div className="grid grid-cols-1 gap-3">
              {[
                { value: 'NEUTRAL', label: 'Neutral', icon: <Shield className="w-5 h-5" />, description: 'Grupo equilibrado con reglas estándar' },
                { value: 'ANARCHIST', label: 'Anárquico', icon: <Zap className="w-5 h-5" />, description: 'Libertad total, sin restricciones' },
                { value: 'COMMUNIST', label: 'Comunista', icon: <Crown className="w-5 h-5" />, description: 'Igualdad absoluta para todos los miembros' }
              ].map((type) => (
                <label
                  key={type.value}
                  className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    watch('groupType') === type.value
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <input
                    type="radio"
                    value={type.value}
                    {...register('groupType')}
                    className="sr-only"
                  />
                  <div className="flex items-center gap-3 flex-1">
                    <div className={`p-2 rounded-full ${
                      type.value === 'NEUTRAL' ? 'bg-blue-100 text-blue-600' :
                        type.value === 'ANARCHIST' ? 'bg-red-100 text-red-600' :
                          'bg-green-100 text-green-600'
                    }`}>
                      {type.icon}
                    </div>
                    <div>
                      <Label>{type.label}</Label>
                      <div className="text-sm text-muted-foreground">{type.description}</div>
                    </div>
                  </div>
                  {watch('groupType') === type.value && (
                    <div className="w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                  )}
                </label>
              ))}
            </div>
            {errors.groupType && <p className="text-sm text-red-500">{errors.groupType.message}</p>}
          </div>

          {/* Contraseña */}
          <div className="relative">
            <Label className="mb-1 font-medium flex items-center gap-1">
              <FaLock className="w-4 h-4 fill-current" /> Contraseña
            </Label>
            <Input
              type={showPassword ? 'text' : 'password'}
              placeholder="Contraseña"
              {...register('password')}
            />
            <div
              className="absolute right-2 top-1/2  cursor-pointer"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash className="w-5 h-5 text-muted-foreground" /> : <FaEye className="w-5 h-5 text-muted-foreground" /> }
            </div>
            {errors.password && (
              <p className="text-sm text-red-500">{errors.password.message}</p>
            )}
          </div>

          {/* Repetir Contraseña */}
          <div className="relative">
            <Label className="mb-1 font-medium flex items-center gap-1">
              <FaLock className="w-4 h-4 fill-current" /> Repetir Contraseña
            </Label>
            <Input
              type={showConfirm ? 'text' : 'password'}
              placeholder="Repetir Contraseña"
              {...register('confirmPassword')}
            />
            <div
              className="absolute right-2 top-1/2  cursor-pointer"
              onClick={() => setShowConfirm(!showConfirm)}
            >
              {showConfirm ? <FaEyeSlash className="w-5 h-5 text-muted-foreground" /> : <FaEye className="w-5 h-5 text-muted-foreground" />}
            </div>
            {errors.confirmPassword && (
              <p className="text-sm text-red-500">{errors.confirmPassword.message}</p>
            )}
          </div>

          {/* Pista */}
          <div className="relative">
            <Label className="mb-1 font-medium flex items-center gap-1">
              <FaInfoCircle className="w-4 h-4 fill-current" /> Pista de la Contraseña (opcional)
            </Label>
            <Input placeholder="Pista para la contraseña" {...register('passwordHint')} />
          </div>

          {/* Switch fondo imagen/color */}
          <div className="flex items-center gap-2">
            <Switch
              checked={useImage}
              onCheckedChange={(checked) => setValue('useImageBackground', checked)}
            />
            <Label className="select-none">Usar imagen de fondo</Label>
          </div>

          {/* Selector de fondo */}
          {!useImage ? (
            <div className="space-y-2">
              <Label className="block mb-1 font-medium">Color de fondo</Label>
              <HexColorPicker
                style={{ width: '100%' }}
                color={bgColor || '#1e293b'}
                onChange={(color) => setValue('backgroundColor', color)}
              />
              <Input
                value={bgColor}
                onChange={(e) => {
                  let value = e.target.value
                  // Remove any existing # and add it at the beginning
                  value = value.replace(/^#/, '')
                  // Limit to 6 characters
                  value = value.slice(0, 6)
                  // Add # at the beginning
                  value = '#' + value
                  setValue('backgroundColor', value)
                }}
                placeholder="#000000"
                className="font-mono"
                maxLength={7} // # + 6 characters
              />
            </div>
          ) : (
            <div>
              <Label className="block mb-1 font-medium">URL imagen de fondo</Label>
              <Input placeholder="https://" {...register('backgroundImage')} />
              {bgImage && (
                <img
                  src={bgImage}
                  alt="Preview imagen fondo"
                  className="mt-2 max-h-40 w-full object-contain rounded"
                  onError={(e) => { (e.target as HTMLImageElement).src = '' }}
                />
              )}
            </div>
          )}

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline" type="button" disabled={isPending}>
                Cancelar
              </Button>
            </DialogClose>
            <Button type="submit" disabled={isPending}>
              {isPending ? 'Creando...' : 'Crear'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}