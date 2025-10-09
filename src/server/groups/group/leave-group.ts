'use server'

import { z } from 'zod'
import { revalidatePath } from 'next/cache'

import { actionClient } from '@/lib/safe-actions'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

const leaveGroupSchema = z.object({
  groupId: z.string()
})

export const leaveGroupAction = actionClient
  .inputSchema(leaveGroupSchema)
  .action(async ({ parsedInput }) => {
    const session = await auth()
    if (!session?.user?.email) {
      throw new Error('No autorizado')
    }

    const { groupId } = parsedInput

    const user = await prisma.user.findUnique({
      where: { email: session.user.email }
    })

    if (!user) {
      throw new Error('Usuario no encontrado')
    }

    // Eliminar membresía
    const result = await prisma.groupMember.deleteMany({
      where: {
        userId: user.id,
        groupId: groupId
      }
    })

    if (result.count === 0) {
      throw new Error('No eres miembro de este grupo')
    }

    revalidatePath('/aplicacion/grupos')
    return { success: true, message: 'Has abandonado el grupo exitosamente' }
  })