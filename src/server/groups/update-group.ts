'only server'
import { z } from 'zod'

import { prisma } from '@/lib/prisma'
import { actionClient } from '@/lib/safe-actions'
import { auth } from '@/lib/auth'

// Define constants to avoid importing from generated Prisma (prevents browser bundling issues)
const GROUP_TYPES = ['NEUTRAL', 'ANARCHIST', 'COMMUNIST'] as const

const updateGroupSchema = z.object({
  groupId: z.string(),
  name: z.string().min(1, 'El nombre es requerido'),
  title: z.string().optional(),
  description: z.string().optional(),
  isPrivate: z.boolean(),
  password: z.string().optional(),
  passwordHint: z.string().optional(),
  backgroundColor: z.string().optional(),
  backgroundImage: z.string().optional(),
  groupType: z.enum(GROUP_TYPES),
})

export const updateGroupAction = actionClient
  .inputSchema(updateGroupSchema)
  .action(async ({ parsedInput, ctx }) => {
    const { groupId, ...updateData } = parsedInput

    // Get user from session
    const session = await auth()
    if (!session?.user?.id) {
      throw new Error('No autorizado')
    }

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

    return updatedGroup
  })