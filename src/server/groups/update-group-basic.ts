'use server'

import { z } from 'zod'
import { revalidatePath } from 'next/cache'

import { actionClient } from '@/lib/safe-actions'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'


// Define constants to avoid importing from generated Prisma (prevents browser bundling issues)
const GROUP_TYPES = ['NEUTRAL', 'ANARCHIST', 'COMMUNIST'] as const

const updateGroupBasicSchema = z.object({
  groupId: z.string(),
  name: z.string().min(1, 'El nombre es requerido'),
  description: z.string().optional(),
  groupType: z.enum(GROUP_TYPES),
  backgroundColor: z.string().optional(),
  password: z.string().optional(),
  passwordHint: z.string().optional(),
})

export const updateGroupBasicAction = actionClient
  .inputSchema(updateGroupBasicSchema)
  .action(async ({ parsedInput }) => {
    const session = await auth()
    if (!session?.user?.id) {
      throw new Error('No autorizado')
    }

    const { groupId, ...updateData } = parsedInput

    // Verify the user is the creator
    const group = await prisma.group.findUnique({
      where: { id: groupId },
      select: { creatorId: true }
    })

    if (!group) {
      throw new Error('Grupo no encontrado')
    }

    if (group.creatorId !== session.user.id) {
      throw new Error('Solo el creador del grupo puede editarlo')
    }

    const updatedGroup = await prisma.group.update({
      where: { id: groupId },
      data: updateData,
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        groupTags: {
          include: {
            tag: true
          }
        },
        _count: {
          select: {
            members: true,
            movies: true
          }
        }
      }
    })

    revalidatePath(`/dashboard/mis-grupos/${groupId}/manage`)
    revalidatePath('/dashboard/mis-grupos')
    revalidatePath('/dashboard/grupos')

    return updatedGroup
  })