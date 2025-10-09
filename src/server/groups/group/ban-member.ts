'use server'

import { z } from 'zod'
import { revalidatePath } from 'next/cache'

import { actionClient } from '@/lib/safe-actions'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { Prisma } from '@/generated/prisma'


const banMemberSchema = z.object({
  groupId: z.string(),
  memberId: z.string(),
  duration: z.enum(['1h', '24h', '7d', '30d', 'permanent']).optional(),
  deleteContent: z.boolean().optional()
})

export const banMemberAction = actionClient
  .inputSchema(banMemberSchema)
  .action(async ({ parsedInput }) => {
    const session = await auth()
    if (!session?.user?.id) {throw new Error('No autorizado')}

    const { groupId, memberId, duration = 'permanent', deleteContent = false } = parsedInput

    // Verificar que el usuario sea el líder del grupo
    const group = await prisma.group.findUnique({
      where: { id: groupId },
      select: { creatorId: true }
    })

    if (!group) {throw new Error('Grupo no encontrado')}
    if (group.creatorId !== session.user.id) {throw new Error('Solo el líder puede banear miembros')}

    // No permitir banear al líder
    if (memberId === session.user.id) {throw new Error('No puedes banearte a ti mismo')}

    // Calcular bannedUntil basado en la duración
    let bannedUntil: Date | null = null
    let isPermanentlyBanned = false

    if (duration === 'permanent') {
      isPermanentlyBanned = true
    } else {
      const now = new Date()
      switch (duration) {
      case '1h':
        bannedUntil = new Date(now.getTime() + 60 * 60 * 1000)
        break
      case '24h':
        bannedUntil = new Date(now.getTime() + 24 * 60 * 60 * 1000)
        break
      case '7d':
        bannedUntil = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)
        break
      case '30d':
        bannedUntil = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000)
        break
      }
    }

    // Si deleteContent es true, eliminar comentarios y ratings del usuario en este grupo
    if (deleteContent) {
      // Eliminar comentarios del usuario en las películas del grupo
      await prisma.comment.deleteMany({
        where: {
          authorId: memberId,
          movie: {
            groupId: groupId
          }
        }
      })

      // Eliminar ratings del usuario en las películas del grupo
      await prisma.movieRating.deleteMany({
        where: {
          userId: memberId,
          movie: {
            groupId: groupId
          }
        }
      })

      // Eliminar votes del usuario en las películas del grupo
      await prisma.movieVote.deleteMany({
        where: {
          userId: memberId,
          movie: {
            groupId: groupId
          }
        }
      })

      // Eliminar votes en comentarios del grupo
      await prisma.commentVote.deleteMany({
        where: {
          userId: memberId,
          comment: {
            movie: {
              groupId: groupId
            }
          }
        }
      })
    }

    // Actualizar o crear el registro de membresía con ban
    await prisma.groupMember.upsert({
      where: {
        userId_groupId: {
          userId: memberId,
          groupId: groupId
        }
      },
      update: {
        bannedUntil,
        isPermanentlyBanned
      } as Prisma.GroupMemberUncheckedUpdateInput,
      create: {
        userId: memberId,
        groupId: groupId,
        bannedUntil,
        isPermanentlyBanned
      } as Prisma.GroupMemberUncheckedCreateInput
    })

    revalidatePath(`/aplicacion/mis-grupos/${groupId}/manage`)
    return {
      success: true,
      message: isPermanentlyBanned ? 'Miembro baneado permanentemente' : `Miembro baneado hasta ${bannedUntil?.toISOString()}`
    }
  })