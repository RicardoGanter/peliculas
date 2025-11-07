"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { useAction } from "next-safe-action/hooks"
import { CheckCircle, XCircle, Clock, Users, Film, Mail, Loader2 } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { acceptInvitationAction, getInvitationDetails } from "@/server/groups/accept-invitation"

interface InvitationDetails {
  id: string
  email: string | null
  groupId: string
  token: string
  message?: string | null
  expiresAt: Date
  invitedBy: {
    name: string | null
    email: string | null
  }
  group: {
    id: string
    name: string
    description: string | null
    isPrivate: boolean
    _count: {
      members: number
      movies: number
    }
  }
  isExpired: boolean
  isUsed: boolean
}

export default function AcceptInvitationPage() {
  const params = useParams()
  const router = useRouter()
  const token = params.token as string

  const [invitation, setInvitation] = useState<InvitationDetails | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const { execute: executeAccept, isPending } = useAction(acceptInvitationAction, {
    onSuccess: (result) => {
      if (result.data) {
        toast.success(result.data.message)
        router.push(`/aplicacion/grupos/${result.data.groupId}`)
      }
    },
    onError: (error) => {
      toast.error(error.error.serverError || "Error al aceptar la invitación")
    }
  })

  useEffect(() => {
    const fetchInvitationDetails = async () => {
      try {
        const details = await getInvitationDetails(token)
        if (!details) {
          setError("Invitación no encontrada")
        } else {
          setInvitation(details)
        }
      } catch (err) {
        console.error("Error fetching invitation:", err)
        setError("Error al cargar la invitación")
      } finally {
        setLoading(false)
      }
    }

    if (token) {
      fetchInvitationDetails()
    }
  }, [token])

  const handleAcceptInvitation = () => {
    if (invitation) {
      executeAccept({ token })
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-primary" />
          <h2 className="text-xl font-semibold text-secondary-foreground">Cargando invitación...</h2>
        </div>
      </div>
    )
  }

  if (error || !invitation) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <XCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
            <CardTitle className="text-destructive">Invitación no válida</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-secondary-foreground mb-4">
              {error || "Esta invitación no existe o ha expirado."}
            </p>
            <Button onClick={() => router.push("/")} variant="outline">
              Ir al inicio
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const isExpired = invitation.isExpired
  const isUsed = invitation.isUsed

  return (
    <div className="min-h-screen flex items-center justify-center">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            {isExpired || isUsed ? (
              <XCircle className="w-12 h-12 text-primary" />
            ) : (
              <Mail className="w-12 h-12 text-primary" />
            )}
          </div>
          <CardTitle className="text-2xl">
            {isExpired || isUsed ? "Invitación no disponible" : "¡Has sido invitado a un grupo!"}
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-6">
          {isExpired && (
            <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 rounded-lg">
              <Clock className="w-5 h-5 text-red-500" />
              <div>
                <p className="font-medium text-red-800">Invitación expirada</p>
                <p className="text-sm text-red-600">
                  Esta invitación expiró el {invitation.expiresAt.toLocaleDateString()}
                </p>
              </div>
            </div>
          )}

          {isUsed && !isExpired && (
            <div className="flex items-center gap-2 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <CheckCircle className="w-5 h-5 text-yellow-500" />
              <div>
                <p className="font-medium text-yellow-800">Invitación ya utilizada</p>
                <p className="text-sm text-yellow-600">
                  Esta invitación ya fue aceptada anteriormente
                </p>
              </div>
            </div>
          )}

          {!isExpired && !isUsed && (
            <>
              {/* Información del grupo */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-secondary-foreground mb-2">
                    Grupo: {invitation.group.name}
                  </h3>
                  {invitation.group.description && (
                    <p className="text-secondary-foreground">{invitation.group.description}</p>
                  )}
                </div>

                <div className="flex gap-4">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-primary" />
                    <span className="text-sm text-primary">
                      {invitation.group._count.members} miembros
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Film className="w-4 h-4 text-primary" />
                    <span className="text-sm text-primary">
                      {invitation.group._count.movies} películas
                    </span>
                  </div>
                </div>

                {invitation.group.isPrivate && (
                  <Badge variant="secondary">Grupo privado</Badge>
                )}
              </div>


              {/* Mensaje personalizado */}
              {invitation.message && (
                <div className="p-4 bg-secondary rounded-lg">
                  <h4 className="text-sm text-secondary-foreground">Mensaje del invitador:</h4>
                  <p className="text-sm text-secondary-foreground">{invitation.message}</p>
                </div>
              )}

              {/* Información del invitador */}
              <div className="p-4 bg-secondary rounded-lg">
                <p className="text-sm text-secondary-foreground">
                  <span className="font-medium">
                    {invitation.invitedBy.name || invitation.invitedBy.email}
                  </span>{" "}
                  te ha invitado a unirte a este grupo.
                </p>
              </div>

              {/* Botones de acción */}
              <div className="flex gap-3 pt-4">
                <Button
                  onClick={handleAcceptInvitation}
                  disabled={isPending}
                  className="flex-1"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Aceptando...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Aceptar Invitación
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => router.push("/")}
                  className="flex-1"
                >
                  Más tarde
                </Button>
              </div>
            </>
          )}

          {(isExpired || isUsed) && (
            <div className="text-center pt-4">
              <Button onClick={() => router.push("/")} variant="outline">
                Ir al inicio
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}