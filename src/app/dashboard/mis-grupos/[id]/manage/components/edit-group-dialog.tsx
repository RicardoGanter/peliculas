'use client'

import { useState } from 'react'
import { useAction } from 'next-safe-action/hooks'
import { toast } from 'sonner'
import { Edit } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { updateGroupAction } from '@/server/groups/update-group'
import { GroupType } from '@/generated/prisma'

interface EditGroupDialogProps {
  group: {
    id: string
    name: string
    title?: string
    description?: string
    isPrivate: boolean
    password?: string
    passwordHint?: string
    backgroundColor?: string
    backgroundImage?: string
    groupType: string
  }
  onSuccess?: () => void
}

export const EditGroupDialog = ({ group, onSuccess }: EditGroupDialogProps) => {
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState<{
    name: string
    title: string
    description: string
    isPrivate: boolean
    password: string
    passwordHint: string
    backgroundColor: string
    backgroundImage: string
    groupType: GroupType
  }>({
    name: group.name,
    title: group.title || '',
    description: group.description || '',
    isPrivate: group.isPrivate,
    password: group.password || '',
    passwordHint: group.passwordHint || '',
    backgroundColor: group.backgroundColor || '',
    backgroundImage: group.backgroundImage || '',
    groupType: group.groupType as GroupType,
  })

  const { execute, isPending } = useAction(updateGroupAction, {
    onSuccess: () => {
      toast.success('Grupo actualizado exitosamente')
      setOpen(false)
      onSuccess?.()
    },
    onError: (error) => {
      toast.error(error.error.serverError || 'Error al actualizar el grupo')
    }
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    execute({
      groupId: group.id,
      ...formData
    })
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({
      ...prev,
      [field]: field === 'groupType' ? (value as GroupType) : value
    }))
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Edit className="w-4 h-4 mr-2" />
          Editar Información
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Editar Grupo</DialogTitle>
          <DialogDescription>
            Modifica la información de tu grupo. Solo tú como creador puedes hacer estos cambios.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nombre *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="title">Título</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Descripción</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="groupType">Tipo de Grupo</Label>
            <Select value={formData.groupType} onValueChange={(value) => handleInputChange('groupType', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Selecciona un tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="NEUTRAL">Neutral</SelectItem>
                <SelectItem value="ANARCHIST">Anárquico</SelectItem>
                <SelectItem value="COMMUNIST">Comunista</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center space-x-2">
            <Switch
              id="isPrivate"
              checked={formData.isPrivate}
              onCheckedChange={(checked) => handleInputChange('isPrivate', checked)}
            />
            <Label htmlFor="isPrivate">Grupo privado</Label>
          </div>

          {formData.isPrivate && (
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="password">Contraseña</Label>
                <Input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="passwordHint">Pista de contraseña</Label>
                <Input
                  id="passwordHint"
                  value={formData.passwordHint}
                  onChange={(e) => handleInputChange('passwordHint', e.target.value)}
                />
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="backgroundColor">Color de fondo</Label>
              <Input
                id="backgroundColor"
                type="color"
                value={formData.backgroundColor}
                onChange={(e) => handleInputChange('backgroundColor', e.target.value)}
              />
              <Input
                value={formData.backgroundColor}
                onChange={(e) => {
                  let value = e.target.value
                  // Remove any existing # and add it at the beginning
                  value = value.replace(/^#/, '')
                  // Limit to 6 characters
                  value = value.slice(0, 6)
                  // Add # at the beginning
                  value = '#' + value
                  handleInputChange('backgroundColor', value)
                }}
                placeholder="#000000"
                className="font-mono mt-2"
                maxLength={7} // # + 6 characters
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="backgroundImage">Imagen de fondo (URL)</Label>
              <Input
                id="backgroundImage"
                value={formData.backgroundImage}
                onChange={(e) => handleInputChange('backgroundImage', e.target.value)}
                placeholder="https://..."
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? 'Guardando...' : 'Guardar Cambios'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}