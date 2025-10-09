'use client'
import React, { useState } from 'react'
import { Shield, ArrowRight } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { joinGroupAction } from '@/server/groups/group/join-group'

interface Group {
  id: string
  isPrivate: boolean
  passwordHint?: string
  members?: Array<{ userId: string }>
}

interface MembershipStatus {
  [key: string]: boolean
}

export const JoinGroupButton = ({
  group,
  currentUserId,
  setMembershipStatus
}: {
  group: Group
  currentUserId?: string
  setMembershipStatus: React.Dispatch<React.SetStateAction<MembershipStatus>>
}) => {
  const [isLoading, setIsLoading] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [password, setPassword] = useState('')


  const onSuccess = (data: { groupId: string }) => {
    setMembershipStatus((prev: MembershipStatus) => ({ ...prev, [data.groupId]: true }))
  }

  const onError = (message: string) => {
    console.error('Error al unirse:', message)
  }

  // Verificar si el usuario ya es miembro del grupo
  const isUserInGroup = () => {
    if (!group.members || !currentUserId) {return false}
    return group.members.some((member: { userId: string }) => member.userId === currentUserId)
  }

  // Manejar unirse al grupo
  const handleJoinGroup = async (groupId: string, password: string | null = null) => {
    setIsLoading(true)

    try {
      const result = await joinGroupAction({ groupId, password: password || undefined })

      if (result?.data) {
        toast.success(result.data.message)
        onSuccess?.({ groupId })
        // Cerrar modal si está abierto
        setIsDialogOpen(false)
        setPassword('')
        // Redirigir al grupo
        window.location.href = `/aplicacion/grupos/${groupId}`
      }
    } catch (error) {
      toast.error('Error de conexión')
    } finally {
      setIsLoading(false)
    }
  }

  // Manejar submit del password
  const handlePasswordSubmit = () => {
    if (!password.trim()) {return}
    handleJoinGroup(group.id, password)
  }

  // Manejar click del botón principal
  const handleClick = () => {
    const isMember = isUserInGroup()
    
    if (isMember) {
      // Si ya es miembro, ir directamente al grupo
      window.location.href = `/aplicacion/grupos/${group.id}`
      return
    }

    if (group.isPrivate) {
      // Si es privado, abrir modal
      setIsDialogOpen(true)
    } else {
      // Si es público, unirse directamente
      handleJoinGroup(group.id)
    }
  }

  // Cerrar modal
  const closeDialog = () => {
    setIsDialogOpen(false)
    setPassword('')
  }

  // Textos del botón
  const getButtonText = () => {
    const isMember = isUserInGroup()
    if (isMember) {return 'Entrar al grupo'}
    return group.isPrivate ? 'Unirse (Privado)' : 'Unirse al grupo'
  }

  return (
    <>
      <Button
        onClick={handleClick}
        className="w-full group/button"
        disabled={isLoading}
      >
        <span className="flex items-center gap-2 group">
          {isLoading ? (
            <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary-foreground border-t-transparent" />
          ) : (
            <>
              {group.isPrivate && <Shield className="h-4 w-4" />}
              {getButtonText()}
              <ArrowRight className="h-4 w-4 group-hover/button:translate-x-1 transition-transform" />
            </>
          )}
        </span>
      </Button>

      {/* Dialog para grupos privados */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Unirse a grupo privado</DialogTitle>
            <DialogDescription>
              Este grupo requiere una contraseña para unirse.
            </DialogDescription>
          </DialogHeader>
         
          <div className="space-y-4">
            {group.passwordHint && (
              <div className="p-2 border-2 border-secondary rounded-lg max-h-32 overflow-y-auto">
                <p className="text-sm text-primary font-bold">Pista:</p>
                <p className="text-sm text-primary-foreground">{group.passwordHint}</p>
              </div>
            )}

           
            <div className="space-y-2">
              <Label>Contraseña del grupo</Label>
              <Input
                id="password"
                type="password"
                placeholder="Ingresa la contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handlePasswordSubmit()}
              />
            </div>
          </div>
          
          <DialogFooter>
            <Button
              variant="outline"
              onClick={closeDialog}
            >
              Cancelar
            </Button>
            <Button 
              onClick={handlePasswordSubmit} 
              disabled={!password.trim() || isLoading}
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
              ) : (
                'Unirse al grupo'
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}