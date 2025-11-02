"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { updateUserAction } from "@/server/user/update-user"
import { uploadImageAction } from "@/server/images/upload-image"
import { ImageEditor } from "@/components/ui/image-editor"
import { toast } from "sonner"
import { Edit } from "lucide-react"

interface User {
  id: string
  name: string | null
  email: string | null
  image: string | null
  createdAt: Date
  role: string
  password?: string | null
}

interface EditProfileModalProps {
  user: User
}

export function EditProfileModal({ user }: EditProfileModalProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [editName, setEditName] = useState(user.name || "")
  const [editImage, setEditImage] = useState(user.image || "")
  const [isUpdating, setIsUpdating] = useState(false)

  // Calcular si hay cambios
  const nameChanged = editName.trim() !== (user.name || "")
  const imageChanged = editImage !== (user.image || "")
  const hasChanges = nameChanged || imageChanged

  const handleUpdateProfile = async () => {
    if (!editName.trim()) {
      toast.error("El nombre es requerido")
      return
    }

    setIsUpdating(true)
    try {
      let finalImageUrl = editImage

      // If we have a data URL (preview), upload to ImageKit first
      if (editImage && editImage.startsWith("data:")) {
        console.log("Uploading image to ImageKit...")
        const result = await uploadImageAction({
          imageData: editImage,
          fileName: "profile-image.png"
        })

        if (result.data?.success) {
          finalImageUrl = result.data.url
          console.log("Image uploaded successfully:", finalImageUrl)
        } else if (result.serverError) {
          throw new Error(result.serverError)
        } else {
          throw new Error("Failed to upload image")
        }
      }

      // Check if anything actually changed
      const nameChanged = editName.trim() !== (user.name || "")
      const imageChanged = finalImageUrl !== (user.image || "")

      if (!nameChanged && !imageChanged) {
        toast.info("No se hicieron cambios")
        setIsUpdating(false)
        return
      }

      console.log("Saving profile:", {
        name: editName.trim(),
        image: finalImageUrl,
        nameChanged,
        imageChanged
      })

      const result = await updateUserAction({
        name: editName.trim(),
        image: finalImageUrl || undefined,
      })

      console.log("Update result:", result)

      if (result.data) {
        toast.success("Perfil actualizado correctamente")
        setIsOpen(false)
        // Refresh the page to show updated data
        window.location.reload()
      } else if (result.serverError) {
        toast.error(result.serverError)
      }
    } catch (error) {
      toast.error("Error al actualizar el perfil")
      console.error("Error updating profile:", error)
    } finally {
      setIsUpdating(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          className="bg-background/10 hover:bg-background/20 text-card-foreground border-border backdrop-blur-sm transition-all duration-200 hover:scale-105"
          variant="outline"
          onClick={() => {
            setEditName(user.name || "")
            setEditImage(user.image || "")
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
        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="name">
              Nombre de usuario
            </Label>
            <Input
              id="name"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              placeholder="Tu nombre de usuario"
            />
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-medium">
              Imagen de perfil
            </Label>
            <ImageEditor
              onSave={(imageData) => {
                console.log("ImageEditor onSave called with:", imageData?.substring(0, 50) + "...")
                setEditImage(imageData)
              }}
              onCancel={() => {}}
            />
          </div>
        </div>
        <div className="flex justify-end gap-3">
          <Button
            variant="outline"
            onClick={() => setIsOpen(false)}
            disabled={isUpdating}
          >
            Cancelar
          </Button>
          <Button
            onClick={handleUpdateProfile}
            disabled={isUpdating || (!nameChanged && !imageChanged)}
          >
            {isUpdating ? "Guardando..." : "Guardar"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}