"use server"

import { z } from "zod"
import { prisma } from "@/lib/prisma"
import { actionClient } from "@/lib/safe-actions"
import { auth } from "@/lib/auth"

const updateUserSchema = z.object({
  name: z.string().min(1, "El nombre es requerido").max(100, "El nombre es demasiado largo"),
  image: z.string().optional().refine((val) => {
    if (!val || val === "") { return true } // Allow empty/null
    try {
      const url = new URL(val)
      // Allow HTTP/HTTPS URLs (including ImageKit URLs)
      return url.protocol === "http:" || url.protocol === "https:"
    } catch {
      return false
    }
  }, "La URL de la imagen debe ser una URL válida (HTTP/HTTPS)"),
})

export const updateUserAction = actionClient
  .inputSchema(updateUserSchema)
  .action(async ({ parsedInput }) => {
    const session = await auth()
    if (!session?.user?.id) {
      throw new Error("Usuario no autenticado")
    }

    const { name, image } = parsedInput 
    try {
      const updatedUser = await prisma.user.update({
        where: { id: session.user.id },
        data: {
          name,
          image: image || null, // Convert empty string to null
        },
        select: {
          id: true,
          name: true,
          email: true,
          image: true,
        },
      }) 
      return { success: true, user: updatedUser }
    } catch (error) {
      console.error("Error updating user:", error)
      throw new Error("Error al actualizar el perfil")
    }
  })