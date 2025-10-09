'use client'

import { useState, useEffect } from 'react'
import { useAction } from 'next-safe-action/hooks'
import { toast } from 'sonner'
import { Edit, AlertTriangle, Palette, Eye, Shield, Zap, Crown, User, Users, Calendar, Lock, Check, X } from 'lucide-react'
import { HexColorPicker } from 'react-colorful'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { updateGroupBasicAction } from '@/server/groups/update-group-basic'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { GroupType } from '@/generated/prisma'
import { Label } from '@/components/ui/label'

interface EditGroupBasicDialogProps {
  group: {
    id: string
    name: string
    description?: string
    groupType: string
    backgroundColor?: string
    password?: string
    passwordHint?: string
  }
  onSuccess?: () => void
}

export const EditGroupBasicDialog = ({ group, onSuccess }: EditGroupBasicDialogProps) => {
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: group.name,
    description: group.description || '',
    groupType: group.groupType as GroupType,
    backgroundColor: group.backgroundColor || '',
    password: group.password || '',
    passwordHint: group.passwordHint || '',
  })
  const [showPreview, setShowPreview] = useState(false)
  const [isEditingPassword, setIsEditingPassword] = useState(false)
  const [isEditingHint, setIsEditingHint] = useState(false)
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    newHint: '',
  })
  const [hintData, setHintData] = useState({
    newHint: '',
  })
  const [passwordError, setPasswordError] = useState('')

  // Update form data when group prop changes
  useEffect(() => {
    setFormData({
      name: group.name,
      description: group.description || '',
      groupType: group.groupType as GroupType,
      backgroundColor: group.backgroundColor || '',
      password: group.password || '',
      passwordHint: group.passwordHint || '',
    })
  }, [group])

  const { execute, isPending } = useAction(updateGroupBasicAction, {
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

  const handleInputChange = (field: string, value: string) => {
    if (field === 'groupType') {
      setFormData((prev) => ({
        ...prev,
        [field]: value as GroupType
      }))
    } else {
      setFormData((prev) => ({
        ...prev,
        [field]: value
      }))
    }
  }

  const handlePasswordInputChange = (field: string, value: string) => {
    setPasswordData((prev) => ({
      ...prev,
      [field]: value
    }))
    setPasswordError('')
  }

  const handlePasswordSubmit = () => {
    // Validate current password
    if (passwordData.currentPassword !== formData.password) {
      setPasswordError('La contraseña actual es incorrecta')
      return
    }

    // Validate new password
    if (passwordData.newPassword.length < 4) {
      setPasswordError('La nueva contraseña debe tener al menos 4 caracteres')
      return
    }

    // Validate password confirmation
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordError('Las contraseñas nuevas no coinciden')
      return
    }

    // Update form data
    setFormData((prev) => ({
      ...prev,
      password: passwordData.newPassword,
      passwordHint: passwordData.newHint || prev.passwordHint
    }))

    // Reset password editing state
    setIsEditingPassword(false)
    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
      newHint: '',
    })
    setPasswordError('')
  }

  const handleCancelPasswordEdit = () => {
    setIsEditingPassword(false)
    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
      newHint: '',
    })
    setPasswordError('')
  }

  const handleHintInputChange = (field: string, value: string) => {
    setHintData((prev) => ({
      ...prev,
      [field]: value
    }))
  }

  const handleHintSubmit = () => {
    // Update form data with new hint
    setFormData((prev) => ({
      ...prev,
      passwordHint: hintData.newHint
    }))

    // Reset hint editing state
    setIsEditingHint(false)
    setHintData({
      newHint: '',
    })
  }

  const handleCancelHintEdit = () => {
    setIsEditingHint(false)
    setHintData({
      newHint: '',
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Edit className="w-4 h-4 mr-2" />
          Editar Grupo
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Editar Información Básica y Pista de Contraseña</DialogTitle>
          <DialogDescription>
            Modifica el nombre, descripción, tipo y pista de contraseña de tu grupo.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-sm font-medium">Nombre *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm font-medium">Descripción</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              rows={3}
            />
          </div>

          {/* Password Hint Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium">Pista de Contraseña</Label>
              {!isEditingHint ? (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setIsEditingHint(true)}
                  className="flex items-center gap-2"
                >
                  <Edit className="w-4 h-4" />
                  {formData.passwordHint ? 'Editar Pista' : 'Agregar Pista'}
                </Button>
              ) : (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleCancelHintEdit}
                  className="flex items-center gap-2"
                >
                  <X className="w-4 h-4" />
                  Cancelar
                </Button>
              )}
            </div>

            {!isEditingHint ? (
              <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg">
                <Edit className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  {formData.passwordHint ? `Pista actual: "${formData.passwordHint}"` : 'Sin pista configurada'}
                </span>
              </div>
            ) : (
              <div className="space-y-4 p-4 border rounded-lg bg-muted/20">
                <div className="space-y-2">
                  <Label htmlFor="newHint" className="text-sm font-medium">Nueva Pista de Contraseña</Label>
                  <Input
                    id="newHint"
                    value={hintData.newHint}
                    onChange={(e) => handleHintInputChange('newHint', e.target.value)}
                    placeholder="Escribe una pista para recordar la contraseña"
                  />
                  <p className="text-xs text-muted-foreground">
                    Esta pista ayudará a recordar la contraseña del grupo
                  </p>
                </div>

                <div className="flex justify-end gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleCancelHintEdit}
                  >
                    Cancelar
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    onClick={handleHintSubmit}
                    className="flex items-center gap-2"
                  >
                    <Check className="w-4 h-4" />
                    Guardar Pista
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Password Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium">Contraseña del Grupo</Label>
              {!isEditingPassword ? (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setIsEditingPassword(true)}
                  className="flex items-center gap-2"
                >
                  <Lock className="w-4 h-4" />
                  Cambiar Contraseña
                </Button>
              ) : (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleCancelPasswordEdit}
                  className="flex items-center gap-2"
                >
                  <X className="w-4 h-4" />
                  Cancelar
                </Button>
              )}
            </div>

            {!isEditingPassword ? (
              <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg">
                <Lock className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  {formData.password ? 'Contraseña configurada' : 'Sin contraseña'}
                </span>
              </div>
            ) : (
              <div className="space-y-4 p-4 border rounded-lg bg-muted/20">
                <div className="space-y-2">
                  <Label htmlFor="currentPassword" className="text-sm font-medium">Contraseña Actual *</Label>
                  <Input
                    id="currentPassword"
                    type="password"
                    value={passwordData.currentPassword}
                    onChange={(e) => handlePasswordInputChange('currentPassword', e.target.value)}
                    placeholder="Ingresa tu contraseña actual"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="newPassword" className="text-sm font-medium">Nueva Contraseña *</Label>
                    <Input
                      id="newPassword"
                      type="password"
                      value={passwordData.newPassword}
                      onChange={(e) => handlePasswordInputChange('newPassword', e.target.value)}
                      placeholder="Nueva contraseña"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword" className="text-sm font-medium">Confirmar Nueva Contraseña *</Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      value={passwordData.confirmPassword}
                      onChange={(e) => handlePasswordInputChange('confirmPassword', e.target.value)}
                      placeholder="Confirma la nueva contraseña"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="newHint" className="text-sm font-medium">Nueva Pista de Contraseña (opcional)</Label>
                  <Input
                    id="newHint"
                    value={passwordData.newHint}
                    onChange={(e) => handlePasswordInputChange('newHint', e.target.value)}
                    placeholder="Nueva pista para recordar la contraseña"
                  />
                </div>

                {passwordError && (
                  <div className="flex items-center gap-2 p-2 bg-destructive/10 border border-destructive/20 rounded text-sm text-destructive">
                    <X className="w-4 h-4" />
                    {passwordError}
                  </div>
                )}

                <div className="flex justify-end gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleCancelPasswordEdit}
                  >
                    Cancelar
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    onClick={handlePasswordSubmit}
                    disabled={!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword}
                    className="flex items-center gap-2"
                  >
                    <Check className="w-4 h-4" />
                    Cambiar Contraseña
                  </Button>
                </div>
              </div>
            )}

          </div>

          <div className="space-y-2">
            <Label htmlFor="groupType" className="text-sm font-medium">Tipo de Grupo</Label>
            <Select value={formData.groupType} onValueChange={(value) => handleInputChange('groupType', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Selecciona un tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ABIERTO">Abierto</SelectItem>
                <SelectItem value="INDEPENDIENTE">Independiente</SelectItem>
                <SelectItem value="COMUNITARIO">Comunitario</SelectItem>
              </SelectContent>
            </Select>

            {/* Warning para tipo independiente */}
            {formData.groupType === 'INDEPENDIENTE' && (
              <Alert className="border-orange-200 bg-orange-50">
                <AlertTriangle className="h-4 w-4 text-orange-600" />
                <AlertDescription className="text-orange-800">
                  <strong>Advertencia:</strong> En grupos independientes, cualquier miembro puede eliminar el grupo.
                  Asegúrate de que confías en todos los miembros antes de cambiar a este tipo.
                </AlertDescription>
              </Alert>
            )}
          </div>

          {/* Sección de Background */}
          <div className="space-y-4 border-t pt-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Palette className="w-4 h-4 text-primary" />
                <Label className="text-sm font-medium">Personalización del Grupo</Label>
              </div>
              <Button
                type="button"
                variant={showPreview ? 'default' : 'outline'}
                size="sm"
                onClick={() => setShowPreview(!showPreview)}
                className="flex items-center gap-2"
              >
                <Eye className="w-4 h-4" />
                {showPreview ? 'Ocultar' : 'Mostrar'} Preview
              </Button>
            </div>

            <div className="space-y-4">
              <HexColorPicker
                color={formData.backgroundColor}
                onChange={(color) => handleInputChange('backgroundColor', color)}
                className="w-full max-w-xs mx-auto"
              />
              <div className="flex items-center gap-2 w-full max-w-xs mx-auto">
                <div
                  className="w-8 h-8 rounded border-2 border-gray-300"
                  style={{ backgroundColor: formData.backgroundColor }}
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
                  className="flex-1 font-mono"
                  maxLength={7} // # + 6 characters
                />
              </div>
            </div>

            {/* Preview del grupo */}
            {showPreview && (
              <div className="space-y-2">
                <label className="text-sm font-medium">Vista Previa del Grupo</label>
                <div className="text-xs text-muted-foreground mb-2">Preview activado - Cambios en tiempo real</div>
                <div className="max-w-md mx-auto border rounded-lg p-4 bg-muted/30">
                  <div className="group relative" key={`${formData.name}-${formData.description}-${formData.groupType}-${formData.backgroundColor}`}>
                    {/* Always show the preview card */}
                    <div
                      className={`relative overflow-hidden rounded-3xl border-2 bg-card transition-all duration-300 ${formData.backgroundColor ? '' : 'border-blue-200'}`}
                      style={formData.backgroundColor ? { borderColor: formData.backgroundColor } : {}}
                    >
                      {/* Header decorativo con color del tipo de grupo */}
                      <div
                        className={`h-4 ${formData.backgroundColor ? '' : 'bg-gradient-to-r from-blue-50 to-blue-100'}`}
                        style={formData.backgroundColor ? { backgroundColor: formData.backgroundColor } : {}}
                      />

                      {/* Contenido principal */}
                      <div className="relative p-6">
                        {/* Badge de tipo de grupo */}
                        <div className="flex items-center justify-between mb-4">
                          <Badge
                            variant="secondary"
                            className="flex items-center gap-2 px-3 py-1 shadow-sm"
                          >
                            {formData.groupType === 'INDEPENDIENTE' ? (
                              <Zap className="w-5 h-5" />
                            ) : formData.groupType === 'COMUNITARIO' ? (
                              <Crown className="w-5 h-5" />
                            ) : (
                              <Shield className="w-5 h-5" />
                            )}
                            <span className="font-medium">
                              {formData.groupType === 'INDEPENDIENTE' ? 'Independiente' :
                                formData.groupType === 'COMUNITARIO' ? 'Comunitario' : 'Abierto'}
                            </span>
                          </Badge>
                        </div>

                        <div className="space-y-3">
                          <h3 className="text-xl font-bold text-card-foreground line-clamp-2">
                            {formData.name || 'Nombre del Grupo'}
                          </h3>
                          <p className="text-muted-foreground line-clamp-2 leading-relaxed">
                            {formData.description || 'Sin descripción disponible'}
                          </p>
                        </div>

                        {/* Info del grupo mejorada */}
                        <div className="space-y-3 mb-6">
                          <div className="flex items-center gap-3 text-sm">
                            <div className="p-2 rounded-full bg-blue-50 shadow-sm">
                              <User className="h-3 w-3 text-blue-700" />
                            </div>
                            <span className="text-muted-foreground">Por <span className="font-medium text-foreground">Tú</span></span>
                          </div>

                          <div className="flex items-center gap-3 text-sm">
                            <div className="p-2 rounded-full bg-blue-50 shadow-sm">
                              <Users className="h-3 w-3 text-blue-700" />
                            </div>
                            <span className="text-muted-foreground"><span className="font-medium text-foreground">1</span> miembro</span>
                          </div>

                          <div className="flex items-center gap-3 text-sm">
                            <div className="p-2 rounded-full bg-blue-50 shadow-sm">
                              <Calendar className="h-3 w-3 text-blue-700" />
                            </div>
                            <span className="text-muted-foreground">Creado recientemente</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Efecto sutil de elevación */}
                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  </div>
                </div>
              </div>
            )}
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