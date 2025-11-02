"use server"

import { getServerSession } from "next-auth/next"
import { z } from "zod"

import { authOptions } from "@/lib/auth-options"
import { prisma } from "@/lib/prisma"
import { actionClient } from "@/lib/safe-actions"

const deleteAccountSchema = z.object({
  confirmText: z.string().refine((val) => val === "ELIMINAR CUENTA", {
    message: "Debes escribir 'ELIMINAR CUENTA' para confirmar"
  })
})

export const deleteAccountAction = actionClient
  .inputSchema(deleteAccountSchema)
  .action(async ({ parsedInput: { confirmText } }) => {
    // Verificar sesión del usuario
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return { error: "No autorizado" }
    }

    const userId = session.user.id

    // Verificar que el usuario existe
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, name: true, email: true }
    })

    if (!user) {
      return { error: "Usuario no encontrado" }
    }

    // Eliminar todos los datos del usuario en orden para respetar las restricciones de clave externa
    await prisma.$transaction(async (tx) => {
      // 1. Eliminar votos de comentarios
      await tx.commentVote.deleteMany({
        where: { userId }
      })

      // 2. Eliminar votos de películas
      await tx.movieVote.deleteMany({
        where: { userId }
      })

      // 3. Eliminar calificaciones de películas
      await tx.movieRating.deleteMany({
        where: { userId }
      })

      // 4. Eliminar calificaciones de usuario
      await tx.userRating.deleteMany({
        where: { giverId: userId }
      })

      await tx.userRating.deleteMany({
        where: { receiverId: userId }
      })

      // 5. Eliminar invitaciones enviadas
      await tx.groupInvitation.deleteMany({
        where: { invitedById: userId }
      })

      // 6. Eliminar membresías de grupos (esto también elimina las películas del usuario)
      await tx.groupMember.deleteMany({
        where: { userId }
      })

      // 7. Eliminar sesiones
      await tx.session.deleteMany({
        where: { userId }
      })

      // 8. Eliminar cuentas OAuth
      await tx.account.deleteMany({
        where: { userId }
      })

      // 9. Eliminar tokens de verificación
      if (user.email) {
        await tx.verificationToken.deleteMany({
          where: { identifier: user.email }
        })
      }

      // 10. Eliminar recomendaciones de usuario
      await tx.userRecommendation.deleteMany({
        where: { userId }
      })

      // 11. Eliminar preferencias de IA
      await tx.aIUserPreferences.deleteMany({
        where: { userId }
      })

      // 12. Eliminar calificaciones de películas de IA
      await tx.aIMovieRating.deleteMany({
        where: { userId }
      })

      // 13. Eliminar uso diario de IA
      await tx.aIDailyUsage.deleteMany({
        where: { userId }
      })

      // 14. Eliminar películas de setup de IA
      await tx.aISurveyMovies.deleteMany({
        where: { userId }
      })

      // 15. Finalmente, eliminar el usuario
      await tx.user.delete({
        where: { id: userId }
      })
    })

    return { success: true, message: "Cuenta eliminada exitosamente" }
  })