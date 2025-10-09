'use server'

import { z } from 'zod'
import { revalidatePath } from 'next/cache'
import crypto from 'crypto'

import { actionClient } from '@/lib/safe-actions'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'
import { resend } from '@/lib/resend'


// Define constants to avoid importing from generated Prisma (prevents browser bundling issues)
const GROUP_TYPES = ['ABIERTO', 'INDEPENDIENTE', 'COMUNITARIO'] as const

const updateGroupBasicSchema = z.object({
  groupId: z.string(),
  name: z.string().min(1, 'El nombre es requerido'),
  description: z.string().optional(),
  groupType: z.enum(GROUP_TYPES),
  backgroundColor: z.string().optional(),
  password: z.string().optional(),
  passwordHint: z.string().optional(),
})

const inviteMembersSchema = z.object({
  groupId: z.string(),
  message: z.string().optional(),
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

    revalidatePath(`/aplicacion/mis-grupos/${groupId}/manage`)
    revalidatePath('/aplicacion/mis-grupos')
    revalidatePath('/aplicacion/grupos')

    return updatedGroup
  })

export const inviteMembersAction = actionClient
  .inputSchema(inviteMembersSchema)
  .action(async ({ parsedInput }) => {
    const session = await auth()
    if (!session?.user?.id) {
      throw new Error('No autorizado')
    }

    const { groupId, message } = parsedInput

    // Verify the user is the creator or admin of the group
    const group = await prisma.group.findUnique({
      where: { id: groupId },
      select: {
        id: true,
        name: true,
        description: true,
        creatorId: true,
        members: {
          where: { userId: session.user.id },
          select: { role: true }
        }
      }
    })

    if (!group) {
      throw new Error('Grupo no encontrado')
    }

    const isCreator = group.creatorId === session.user.id
    const isAdmin = group.members.some((member) => member.role === 'ADMIN')

    if (!isCreator && !isAdmin) {
      throw new Error('Solo el creador o administradores pueden invitar miembros')
    }

    try {
      // Generate invitation token
      const token = crypto.randomBytes(32).toString('hex')
      const expiresAt = new Date(Date.now() + 1 * 24 * 60 * 60 * 1000) // 1 day

      // Create invitation record (without specific email - anyone can use it)
      await prisma.groupInvitation.create({
        data: {
          email: `invitation-${token}@temp.local`, // Temporary email for the invitation
          groupId,
          token,
          message,
          expiresAt,
          invitedById: session.user.id
        }
      })

      // Generate invitation URL
      const inviteUrl = `${process.env.NEXTAUTH_URL}/invitacion/${token}`

      revalidatePath(`/aplicacion/mis-grupos/${groupId}/manage`)

      return {
        success: true,
        inviteUrl,
        message: 'Enlace de invitación generado exitosamente'
      }
    } catch (error) {
      console.error('Error generando invitación:', error)
      throw new Error('Error al generar el enlace de invitación')
    }
  })