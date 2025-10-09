'use server'

import { z } from 'zod'
import { revalidatePath } from 'next/cache'

import { actionClient } from '@/lib/safe-actions'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'

const deleteGroupSchema = z.object({
  groupId: z.string(),
  name: z.string().min(1)
})

export const deleteGroupAction = actionClient
  .inputSchema(deleteGroupSchema)
  .action(async ({ parsedInput }) => {
    const session = await auth()
    if (!session?.user?.email) {throw new Error('No autorizado')}

    const { groupId, name } = parsedInput

    const user = await prisma.user.findUnique({
      where: { email: session.user.email }
    })
    if (!user) {throw new Error('Usuario no encontrado')}

    const group = await prisma.group.findUnique({
      where: { id: groupId }
    })
    
    if (!group) {throw new Error('Grupo no encontrado')}

    if (group.creatorId !== user.id) {throw new Error('No autorizado')}
    if (group.name !== name) {throw new Error('Nombre no coincide')}

    // Delete all comments in the group first to avoid relation issues
    // First, orphan all replies by setting parentId to null
    await prisma.comment.updateMany({
      where: {
        movie: {
          groupId
        },
        parentId: {
          not: null
        }
      },
      data: {
        parentId: null
      }
    })

    // Then delete all comments
    await prisma.comment.deleteMany({
      where: {
        movie: {
          groupId
        }
      }
    })

    await prisma.group.delete({ where: { id: groupId } })
    revalidatePath('/aplicacion/grupos')
    revalidatePath('/aplicacion/mis-grupos')
  })
