"use server"

import { z } from "zod"
import { revalidatePath } from "next/cache"

import { actionClient } from "@/lib/safe-actions"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"


const assignLeaderSchema = z.object({
  groupId: z.string(),
  newLeaderId: z.string()
})

export const assignLeaderAction = actionClient
  .inputSchema(assignLeaderSchema)
  .action(async ({ parsedInput }) => {
    const session = await auth()
    if (!session?.user?.id) {throw new Error("No autorizado")}

    const { groupId, newLeaderId } = parsedInput

    // Verificar que el usuario sea el líder actual del grupo
    const group = await prisma.group.findUnique({
      where: { id: groupId },
      select: { creatorId: true }
    })

    if (!group) {throw new Error("Grupo no encontrado")}
    if (group.creatorId !== session.user.id) {throw new Error("Solo el líder actual puede asignar un nuevo líder")}

    // Verificar que el nuevo líder sea miembro del grupo
    const newLeaderMembership = await prisma.groupMember.findUnique({
      where: {
        userId_groupId: {
          userId: newLeaderId,
          groupId: groupId
        }
      }
    })

    if (!newLeaderMembership) {throw new Error("El nuevo líder debe ser miembro del grupo")}

    // Actualizar el creador del grupo
    await prisma.group.update({
      where: { id: groupId },
      data: { creatorId: newLeaderId }
    })

    revalidatePath(`/aplicacion/mis-grupos/${groupId}/manage`)
    return { success: true, message: "Nuevo líder asignado exitosamente" }
  })