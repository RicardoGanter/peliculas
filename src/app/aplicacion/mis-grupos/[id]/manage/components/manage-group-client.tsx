"use client"

import { useState, useEffect } from "react"
import { Users, Settings, ChevronRight, Crown, Search, Ban, ArrowLeft, UserPlus, Mail } from "lucide-react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useAction } from "next-safe-action/hooks"
import { toast } from "sonner"
import { motion } from "framer-motion"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { DeleteGroup } from "@/app/aplicacion/grupos/components/delete-group"
import { kickMemberAction } from "@/server/groups/group/kick-member"
type BanDuration = "1h" | "24h" | "7d" | "30d" | "permanent"
import { banMemberAction } from "@/server/groups/group/ban-member"
import { assignLeaderAction } from "@/server/groups/group/assign-leader"
import { inviteMembersAction } from "@/server/groups/update-group-basic"

import { EditGroupBasicDialog } from "./edit-group-basic-dialog"
import { MemberActionsDropdown } from "./member-actions-dropdown"
import { MemberActionsDialogs } from "./member-actions-dialogs"
import { Label } from "@/components/ui/label"

interface Group {
  id: string
  name: string
  description?: string
  groupType: string
  isPrivate: boolean
  creatorId: string
  backgroundColor?: string | null
  backgroundImage?: string | null
  password?: string | null
  passwordHint?: string | null
  _count?: {
    members: number
    movies: number
  }
  _originalMemberCount?: number
  members: Array<{
    userId: string
    role: string
    joinedAt: Date
    bannedUntil: Date | null
    isPermanentlyBanned?: boolean
    user: {
      id: string
      name?: string | null
      email: string | null
    }
  }>
}

interface ManageGroupClientProps {
   group: Group
   sessionUserId: string
   searchTerm: string
   onSearchChange?: (value: string) => void
   onGroupUpdate?: (updatedGroup: Group) => void
}

export const ManageGroupClient = ({ group, sessionUserId: initialSessionUserId, searchTerm: initialSearchTerm, onSearchChange, onGroupUpdate }: ManageGroupClientProps) => {
  const router = useRouter()
  const currentSessionUserId = initialSessionUserId
  const [searchTerm, setSearchTerm] = useState(initialSearchTerm)
  const [debouncedSearch, setDebouncedSearch] = useState(initialSearchTerm)

  // Debouncing del search term
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchTerm)
    }, 750)
    return () => clearTimeout(handler)
  }, [searchTerm])

  // Navigate when debounced search changes
  useEffect(() => {
    if (debouncedSearch !== initialSearchTerm) {
      const params = new URLSearchParams()
      if (debouncedSearch.trim()) {
        params.set("search", debouncedSearch.trim())
      }
      router.push(`/aplicacion/mis-grupos/${group.id}/manage?${params.toString()}`)
    }
  }, [debouncedSearch, initialSearchTerm, group.id, router])

  // Verificar si es un placeholder (datos de carga)
  const isLoading = group.name === "Cargando..." || !group.members
  const [showAllMembers, setShowAllMembers] = useState(false)
  const [banDialogOpen, setBanDialogOpen] = useState(false)
  const [selectedMemberForBan, setSelectedMemberForBan] = useState<{ id: string; name: string } | null>(null)
  const [kickDialogOpen, setKickDialogOpen] = useState(false)
  const [assignLeaderDialogOpen, setAssignLeaderDialogOpen] = useState(false)
  const [inviteDialogOpen, setInviteDialogOpen] = useState(false)
  const [selectedMemberForAction, setSelectedMemberForAction] = useState<{ id: string; name: string; action: "kick" | "assign" } | null>(null)
  const [isKickLoading, setIsKickLoading] = useState(false)
  const [inviteMessage, setInviteMessage] = useState("")
  const [generatedLink, setGeneratedLink] = useState<{inviteUrl: string, message: string} | null>(null)

  const { execute: executeKick } = useAction(kickMemberAction, {
    onSuccess: (result) => { 
      toast.success(result.data || "Miembro expulsado exitosamente")
      // revalidatePath should handle the data refresh automatically
      // Close dialog and reset state after successful action
      setKickDialogOpen(false)
      setSelectedMemberForAction(null)
      setIsKickLoading(false)
    },
    onError: (error) => {
      console.error("Kick error:", error)
      toast.error(error.error.serverError || "Error al expulsar miembro")
      setIsKickLoading(false)
      // Keep dialog open on error so user can try again
    }
  })

  const { execute: executeBan, isPending: isBanning } = useAction(banMemberAction, {
    onSuccess: (result) => {
      if (result.data) {
        toast.success(result.data.message)
        // revalidatePath should handle the data refresh automatically
        // Close dialog after successful action
        setBanDialogOpen(false)
        setSelectedMemberForBan(null)
      }
    },
    onError: (error) => {
      toast.error(error.error.serverError || "Error al banear miembro")
      // Keep dialog open on error so user can try again
    }
  })

  const { execute: executeAssignLeader, isPending: isAssigningLeader } = useAction(assignLeaderAction, {
    onSuccess: (result) => {
      if (result.data) {
        toast.success(result.data.message)
        // Since we just gave away leadership, redirect to the group page
        // as we can no longer access the manage page
        router.push(`/aplicacion/grupos/${group.id}`)
      }
    },
    onError: (error) => {
      toast.error(error.error.serverError || "Error al asignar líder")
      // Keep dialog open on error so user can try again
    }
  })

  const { execute: executeInviteMembers, isPending: isInvitingMembers } = useAction(inviteMembersAction, {
    onSuccess: (result) => {
      if (result.data) {
        setGeneratedLink({
          inviteUrl: result.data.inviteUrl,
          message: result.data.message
        })
        toast.success("Enlace de invitación generado exitosamente")
      }
    },
    onError: (error) => {
      toast.error(error.error.serverError || "Error al generar enlace de invitación")
    }
  })

  // Verificar que group existe antes de acceder a sus propiedades
  if (!group) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Cargando...</h2>
          <p className="text-muted-foreground">Obteniendo información del grupo</p>
        </div>
      </div>
    )
  }


  // Los miembros ya vienen filtrados del servidor
  const members = group.members || []
  const displayedMembers = showAllMembers ? members : members.slice(0, 10)
  const totalMembers = group._originalMemberCount || group._count?.members || members.length || 0

  const handleInviteMembers = () => {
    setInviteDialogOpen(true)
  }

  const handleSendInvitations = () => {
    executeInviteMembers({
      groupId: group.id,
      message: inviteMessage.trim() || undefined
    })
  }

  const handleSearchChange = (value: string) => {
    setSearchTerm(value)
  }

  const handleRemoveMember = (memberId: string, action: "kick" | "ban") => {
    if (action === "kick") {
      const member = members.find((m) => m.userId === memberId)
      if (member) {
        setSelectedMemberForAction({ id: memberId, name: (member.user.name || member.user.email || "Usuario") as string, action: "kick" })
        setKickDialogOpen(true)
      }
    } else if (action === "ban") {
      const member = members.find((m) => m.userId === memberId)
      if (member) {
        setSelectedMemberForBan({ id: memberId, name: (member.user.name || member.user.email || "Usuario") as string })
        setBanDialogOpen(true)
      }
    }
  }

  const handleAssignLeader = (memberId: string) => {
    const member = members.find((m) => m.userId === memberId)
    if (member) {
      setSelectedMemberForAction({ id: memberId, name: (member.user.name || member.user.email || "Usuario") as string, action: "assign" })
      setAssignLeaderDialogOpen(true)
    }
  }

  const handleKickConfirm = () => {
    if (selectedMemberForAction?.action === "kick") {
      setIsKickLoading(true)
      executeKick({ groupId: group.id, memberId: selectedMemberForAction.id })
      // Dialog will be closed in onSuccess callback
    }
  }

  const handleAssignLeaderConfirm = () => {
    if (selectedMemberForAction?.action === "assign") {
      executeAssignLeader({ groupId: group.id, newLeaderId: selectedMemberForAction.id })
      // Dialog will be closed in onSuccess callback
    }
  }

  const handleBanConfirm = (duration: BanDuration, deleteContent: boolean) => {
    if (selectedMemberForBan) {
      executeBan({
        groupId: group.id,
        memberId: selectedMemberForBan.id,
        duration,
        deleteContent
      })
      // Dialog will be closed in onSuccess callback
    }
  }

  const handleViewAllMembers = () => {
    setShowAllMembers(!showAllMembers)
  }

  return (
    <motion.div
      className="container mx-auto px-4 py-8 max-w-4xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-col gap-6">
        <motion.div
          className="flex flex-col gap-4"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          {/* Botón volver */}
          <div className="flex items-center justify-between">
            <Link href="/aplicacion/mis-grupos" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Volver a mis grupos
            </Link>
          </div>

          {/* Header del grupo */}
          <div className="flex items-center justify-between">
            <div>
              {isLoading ? (
                <div className="animate-pulse">
                  <div className="h-8 bg-gray-200 rounded w-48 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-32"></div>
                </div>
              ) : (
                <>
                  <h1 className="text-3xl font-bold text-primary transition-all duration-300 hover:scale-105">
                    {group.name}
                  </h1>
                  <p className="text-muted-foreground">Gestiona tu grupo</p>
                </>
              )}
            </div>
            <Badge variant="secondary" className="px-3 py-1 animate-in slide-in-from-right-4 duration-300 delay-200">
              {isLoading ? (
                <div className="animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-16"></div>
                </div>
              ) : (
                `${totalMembers} miembros`
              )}
            </Badge>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Información del grupo */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            <Card className="transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                Información del Grupo
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {isLoading ? (
                  <div className="space-y-4">
                    <div className="animate-pulse">
                      <div className="h-4 bg-gray-200 rounded w-16 mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded w-32"></div>
                    </div>
                    <div className="animate-pulse">
                      <div className="h-4 bg-gray-200 rounded w-20 mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded w-40"></div>
                    </div>
                    <div className="animate-pulse">
                      <div className="h-4 bg-gray-200 rounded w-12 mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded w-24"></div>
                    </div>
                    <div className="animate-pulse">
                      <div className="h-4 bg-gray-200 rounded w-14 mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded w-8"></div>
                    </div>
                  </div>
                ) : (
                  <>
                    <div>
                      <label className="text-sm font-medium">Nombre</label>
                      <p className="text-sm text-muted-foreground">{group.name}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Descripción</label>
                      <p className="text-sm text-muted-foreground">{group.description || "Sin descripción"}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Tipo</label>
                      <p className="text-sm text-muted-foreground">{group.groupType}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Privado</label>
                      <p className="text-sm text-muted-foreground">{group.isPrivate ? "Sí" : "No"}</p>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Miembros */}
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.4 }}
          >
            <Card className="transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                Miembros ({searchTerm ? `${members.length}/${totalMembers}` : totalMembers})
                </CardTitle>
                {/* Barra de búsqueda */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Buscar miembros..."
                    value={searchTerm}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    className="pl-10 transition-all duration-200 focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {isLoading ? (
                  // Skeletons para miembros
                    <>
                      {Array.from({ length: 3 }).map((_, index) => (
                        <div key={index} className="flex items-center justify-between p-3 rounded-lg border animate-pulse">
                          <div className="flex items-center gap-3">
                            <div className="w-4 h-4 bg-gray-200 rounded"></div>
                            <div>
                              <div className="h-4 bg-gray-200 rounded w-32 mb-1"></div>
                              <div className="h-3 bg-gray-200 rounded w-40"></div>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            <div className="w-8 h-8 bg-gray-200 rounded"></div>
                            <div className="w-8 h-8 bg-gray-200 rounded"></div>
                            <div className="w-8 h-8 bg-gray-200 rounded"></div>
                          </div>
                        </div>
                      ))}
                    </>
                  ) : (
                    <>
                      {displayedMembers && displayedMembers.length > 0 && displayedMembers.map((member) => (
                        <div
                          key={member.userId}
                          className="flex items-center justify-between p-3 rounded-lg border transition-all duration-200 hover:bg-muted/50 hover:shadow-sm"
                        >
                          <div className="flex items-center gap-3">
                            {member.userId === group.creatorId && (
                              <div title="Líder del grupo">
                                <Crown className="w-4 h-4 text-yellow-500" />
                              </div>
                            )}
                            {(member.isPermanentlyBanned || (member.bannedUntil && member.bannedUntil > new Date())) && (
                              <div title="Baneado">
                                <Ban className="w-4 h-4 text-red-500" />
                              </div>
                            )}
                            <div>
                              <p className="text-sm font-medium flex items-center gap-2">
                                {member.user.name || member.user.email}
                                {member.userId === group.creatorId && (
                                  <Badge variant="secondary" className="text-xs px-2 py-0">
                                  Líder
                                  </Badge>
                                )}
                                {(member.isPermanentlyBanned || (member.bannedUntil && member.bannedUntil > new Date())) && (
                                  <Badge variant="destructive" className="text-xs px-2 py-0">
                                  Baneado
                                  </Badge>
                                )}
                              </p>
                              <p className="text-xs text-muted-foreground">{member.user.email}</p>
                              {member.bannedUntil && member.bannedUntil > new Date() && (
                                <p className="text-xs text-red-600">
                                Baneado hasta: {member.bannedUntil.toLocaleString()}
                                </p>
                              )}
                              {member.isPermanentlyBanned && (
                                <p className="text-xs text-red-600">Baneado permanentemente</p>
                              )}
                            </div>
                          </div>
                          {member.userId !== currentSessionUserId && (
                            <MemberActionsDropdown
                              memberId={member.userId}
                              memberName={(member.user.name || member.user.email || "Usuario") as string}
                              isBanned={!!(member.isPermanentlyBanned || (member.bannedUntil && member.bannedUntil > new Date()))}
                              onAssignLeader={handleAssignLeader}
                              onKick={handleRemoveMember}
                              onBan={handleRemoveMember}
                            />
                          )}
                        </div>
                      ))}
                      {totalMembers > 10 && (
                        <div className="pt-2 border-t">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="w-full justify-between transition-all duration-200 hover:bg-primary/5"
                            onClick={handleViewAllMembers}
                          >
                            {showAllMembers ? "Mostrar menos" : `Ver todos los miembros (${totalMembers})`}
                            <ChevronRight className={`w-4 h-4 transition-transform duration-200 ${showAllMembers ? "rotate-90" : ""}`} />
                          </Button>
                        </div>
                      )}
                      {members.length === 0 && searchTerm && (
                        <div className="text-center py-4 text-muted-foreground">
                        No se encontraron miembros con: {searchTerm}
                        </div>
                      )}
                      {members.length === 0 && !searchTerm && (
                        <div className="text-center py-4 text-muted-foreground">
                        No hay miembros en este grupo
                        </div>
                      )}
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Acciones rápidas */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.5 }}
            className="md:col-span-2"
          >
            <Card className="transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <CardTitle>Acciones</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  <EditGroupBasicDialog
                    group={{
                      id: group.id,
                      name: group.name,
                      description: group.description,
                      groupType: group.groupType,
                      backgroundColor: group.backgroundColor || undefined,
                      password: group.password || undefined,
                      passwordHint: group.passwordHint || undefined,
                    }}
                    onSuccess={() => window.location.reload()}
                  />
                  <Button
                    variant="outline"
                    onClick={handleInviteMembers}
                    className="transition-all duration-200 hover:scale-105 hover:shadow-md"
                  >
                    <UserPlus className="w-4 h-4 mr-2" />
                    Generar Enlace de Invitación
                  </Button>
                  <DeleteGroup groupId={group.id} groupName={group.name} />
                </div>
                <div className="mt-4 p-4 bg-muted rounded-lg">
                  <h4 className="text-sm font-medium mb-2">Información sobre las acciones:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• <strong>Editar Grupo:</strong> Modifica nombre, descripción y tipo del grupo</li>
                    <li>• <strong>Generar Enlace:</strong> Crea un enlace de invitación para compartir con cualquier persona</li>
                    <li>• <strong>Eliminar Grupo:</strong> Elimina permanentemente el grupo y todos sus datos</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      <MemberActionsDialogs
        kickDialogOpen={kickDialogOpen}
        assignLeaderDialogOpen={assignLeaderDialogOpen}
        banDialogOpen={banDialogOpen}
        selectedMemberForAction={selectedMemberForAction}
        selectedMemberForBan={selectedMemberForBan}
        isKicking={isKickLoading}
        isAssigningLeader={isAssigningLeader}
        isBanning={isBanning}
        onKickDialogChange={(open) => {
          setKickDialogOpen(open)
          if (!open) {
            setSelectedMemberForAction(null)
            setIsKickLoading(false)
          }
        }}
        onAssignLeaderDialogChange={setAssignLeaderDialogOpen}
        onBanDialogChange={setBanDialogOpen}
        onKickConfirm={handleKickConfirm}
        onAssignLeaderConfirm={handleAssignLeaderConfirm}
        onBanConfirm={handleBanConfirm}
      />

      {/* Diálogo para invitar miembros */}
      <Dialog open={inviteDialogOpen} onOpenChange={setInviteDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <UserPlus className="w-5 h-5" />
              Generar Enlace de Invitación
            </DialogTitle>
            <DialogDescription>
              Genera un enlace de invitación que puedes compartir manualmente con cualquier persona para que se una a tu grupo {group.name}.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {!generatedLink ? (
              <>
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-sm font-medium">
                    Mensaje personalizado (opcional)
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="¡Hola! Te invito a unirte a nuestro grupo de películas..."
                    value={inviteMessage}
                    onChange={(e) => setInviteMessage(e.target.value)}
                    rows={3}
                    className="resize-none"
                  />
                  <p className="text-xs text-muted-foreground">
                    Este mensaje se mostrará en la página de invitación.
                  </p>
                </div>
              </>
            ) : (
              <div className="space-y-4">
                <div className="p-4 bg-secondary rounded-lg">
                  <h4 className="text-sm font-medium text-secondary-foreground">✅ Enlace de invitación generado</h4>
                  <p className="text-xs text-secondary-foreground">
                    Comparte este enlace con cualquier persona. Dura 1 día y puede ser usado por cualquiera.
                  </p>
                </div>

                <div className="p-3 border rounded-lg space-y-3">
                  <div className="flex items-center gap-2">
                    <Input
                      value={generatedLink.inviteUrl}
                      readOnly
                      className="text-xs"
                    />
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        navigator.clipboard.writeText(generatedLink.inviteUrl)
                        toast.success("Enlace copiado al portapapeles")
                      }}
                    >
                      Copiar
                    </Button>
                  </div>

                  <p className="text-xs text-muted-foreground">{generatedLink.message}</p>
                </div>
              </div>
            )}
          </div>

          <DialogFooter>
            {!generatedLink ? (
              <>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setInviteDialogOpen(false)
                    setInviteMessage("")
                  }}
                >
                  Cancelar
                </Button>
                <Button
                  onClick={handleSendInvitations}
                  disabled={isInvitingMembers}
                  className="flex items-center gap-2"
                >
                  <UserPlus className="w-4 h-4" />
                  {isInvitingMembers ? "Generando..." : "Generar Enlace"}
                </Button>
              </>
            ) : (
              <Button
                onClick={() => {
                  setInviteDialogOpen(false)
                  setInviteMessage("")
                  setGeneratedLink(null)
                }}
              >
                Cerrar
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  )
}