"use client"

import { useState } from "react"
import { useAction } from "next-safe-action/hooks"
import { toast } from "sonner"
import { Edit } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { updateGroupAction } from "@/server/groups/update-group"
import { GROUP_COLORS, GroupColorKey } from "@/lib/group-colors"
type GroupType = "ABIERTO" | "INDEPENDIENTE" | "COMUNITARIO"

interface EditGroupDialogProps {
  group: {
    id: string
    name: string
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
    description: string
    isPrivate: boolean
    password: string
    passwordHint: string
    backgroundColor: GroupColorKey
    backgroundImage: string
    groupType: GroupType
  }>({
    name: group.name,
    description: group.description || "",
    isPrivate: group.isPrivate,
    password: group.password || "",
    passwordHint: group.passwordHint || "",
    backgroundColor: (group.backgroundColor as GroupColorKey) || "BLUE",
    backgroundImage: group.backgroundImage || "",
    groupType: group.groupType as GroupType,
  })

  const { execute, isPending } = useAction(updateGroupAction, {
    onSuccess: () => {
      toast.success("Grupo actualizado exitosamente")
      setOpen(false)
      onSuccess?.()
    },
    onError: (error) => {
      toast.error(error.error.serverError || "Error al actualizar el grupo")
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
      [field]: field === "groupType" ? (value as GroupType) : value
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
          <div className="space-y-2">
            <Label htmlFor="name">Nombre *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Descripción</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange("description", e.target.value)}
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="groupType">Tipo de Grupo</Label>
            <Select value={formData.groupType} onValueChange={(value) => handleInputChange("groupType", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Selecciona un tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ABIERTO">Abierto</SelectItem>
                <SelectItem value="INDEPENDIENTE">Independiente</SelectItem>
                <SelectItem value="COMUNITARIO">Comunitario</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center space-x-2">
            <Switch
              id="isPrivate"
              checked={formData.isPrivate}
              onCheckedChange={(checked) => handleInputChange("isPrivate", checked)}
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
                  onChange={(e) => handleInputChange("password", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="passwordHint">Pista de contraseña</Label>
                <Input
                  id="passwordHint"
                  value={formData.passwordHint}
                  onChange={(e) => handleInputChange("passwordHint", e.target.value)}
                />
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Color de fondo</Label>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {Object.entries(GROUP_COLORS).map(([key, { hex }]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleInputChange("backgroundColor", key as GroupColorKey)}
                    className={`flex-shrink-0 w-12 h-12 rounded border-2 transition-all ${
                      formData.backgroundColor === key ? "border-primary scale-110" : "border-border hover:border-primary/50"
                    }`}
                    style={{ backgroundColor: hex }}
                    title={key.charAt(0) + key.slice(1).toLowerCase()}
                  />
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="backgroundImage">Imagen de fondo (URL)</Label>
              <Input
                id="backgroundImage"
                value={formData.backgroundImage}
                onChange={(e) => handleInputChange("backgroundImage", e.target.value)}
                placeholder="https://..."
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? "Guardando..." : "Guardar Cambios"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}