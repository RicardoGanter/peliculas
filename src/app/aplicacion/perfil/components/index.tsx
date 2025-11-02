"use client"

import { useState, useEffect } from "react"
import { X } from "lucide-react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { signOut } from "next-auth/react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { deleteAccountAction } from "@/server/user/delete-account"
import { ProfileHeader } from "./profile-header"
import { ProfileStats } from "./profile-stats"
import { ProfileContentSection } from "./profile-content"

interface User {
  id: string
  name: string | null
  email: string | null
  image: string | null
  createdAt: Date
  role: string
  password?: string | null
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
  justLinked?: boolean
}

export function ProfileContent({ user, justLinked }: ProfileContentProps) {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [deleteConfirmation, setDeleteConfirmation] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDeleteAccount = async () => {
    if (deleteConfirmation !== "ELIMINAR CUENTA") {
      toast.error("Debes escribir exactamente "ELIMINAR CUENTA" para confirmar")
      return
    }

    setIsDeleting(true)
    try {
      const result = await deleteAccountAction({
        confirmText: deleteConfirmation
      })

      if (result.data) {
        toast.success("Cuenta eliminada exitosamente")
        // Cerrar sesión y redirigir
        await signOut({ callbackUrl: "/" })
      } else {
        toast.error(result.serverError || "Error al eliminar la cuenta")
      }
    } catch (error) {
      toast.error("Error inesperado al eliminar la cuenta")
      console.error("Error deleting account:", error)
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Mostrar mensaje de éxito si acaba de vincular */}
      {justLinked && (
        <div className="mb-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
          <p className="text-green-600 dark:text-green-400 font-medium">
            ✅ Email vinculado exitosamente. Ahora puedes iniciar sesión con Google.
          </p>
        </div>
      )}

      <ProfileHeader user={user} />
      <ProfileStats user={user} />
      <ProfileContentSection user={user} />

      {/* Zona de Peligro - Eliminar Cuenta */}
      <Card className="bg-destructive/5 border-destructive/20">
        <CardHeader className="border-b border-destructive/20">
          <CardTitle className="text-destructive flex items-center gap-2">
            <X className="w-5 h-5" />
            Zona de Peligro
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-destructive mb-2">
                Eliminar Cuenta Permanentemente
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Esta acción no se puede deshacer. Se eliminará permanentemente tu cuenta y todos los datos asociados,
                incluyendo películas, comentarios, grupos y configuraciones.
              </p>
            </div>

            <Dialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
              <DialogTrigger asChild>
                <Button variant="destructive" className="w-full">
                  <X className="w-4 h-4 mr-2" />
                  Eliminar Cuenta
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle className="text-destructive">¿Estás completamente seguro?</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">
                      Esta acción eliminará permanentemente:
                    </p>
                    <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1">
                      <li>Tu cuenta de usuario</li>
                      <li>Todas tus películas agregadas</li>
                      <li>Todos tus comentarios y votos</li>
                      <li>Tus grupos creados y membresías</li>
                      <li>Todas tus configuraciones y preferencias</li>
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirmation" className="text-sm font-medium">
                      Para confirmar, escribe exactamente: <strong>ELIMINAR CUENTA</strong>
                    </Label>
                    <Input
                      id="confirmation"
                      value={deleteConfirmation}
                      onChange={(e) => setDeleteConfirmation(e.target.value)}
                      placeholder="ELIMINAR CUENTA"
                      className="font-mono"
                    />
                  </div>

                  <div className="flex justify-end gap-3">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setIsDeleteModalOpen(false)
                        setDeleteConfirmation("")
                      }}
                      disabled={isDeleting}
                    >
                      Cancelar
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={handleDeleteAccount}
                      disabled={isDeleting || deleteConfirmation !== "ELIMINAR CUENTA"}
                    >
                      {isDeleting ? "Eliminando..." : "Eliminar Cuenta Permanentemente"}
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}