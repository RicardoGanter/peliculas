"use server"

import { z } from "zod"
import { revalidatePath } from "next/cache"

import { actionClient } from "@/lib/safe-actions"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"


const kickMemberSchema = z.object({
  groupId: z.string(),
  memberId: z.string()
})

export const kickMemberAction = actionClient
  .inputSchema(kickMemberSchema)
  .action(async ({ parsedInput }) => {
    const session = await auth()
    if (!session?.user?.id) {throw new Error("No autorizado")}

    const { groupId, memberId } = parsedInput

    // Verificar que el usuario sea el líder del grupo
    const group = await prisma.group.findUnique({
      where: { id: groupId },
      select: { creatorId: true }
    })

    if (!group) {throw new Error("Grupo no encontrado")}
    if (group.creatorId !== session.user.id) {throw new Error("Solo el líder puede expulsar miembros")}

    // No permitir expulsar al líder
    if (memberId === session.user.id) {throw new Error("No puedes expulsarte a ti mismo")}

    // Verificar que el miembro existe en el grupo
    const memberExists = await prisma.groupMember.findUnique({
      where: {
        userId_groupId: {
          userId: memberId,
          groupId: groupId
        }
      }
    })

    if (!memberExists) {throw new Error("El usuario no es miembro de este grupo")}

    // Expulsar al miembro (eliminar membresía)
    await prisma.groupMember.delete({
      where: {
        userId_groupId: {
          userId: memberId,
          groupId: groupId
        }
      }
    })

    revalidatePath(`/aplicacion/mis-grupos/${groupId}/manage`)
    return "Miembro expulsado exitosamente"
  })