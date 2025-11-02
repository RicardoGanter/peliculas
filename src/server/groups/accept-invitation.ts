"use server"

import { z } from "zod"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

import { actionClient } from "@/lib/safe-actions"
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"

const acceptInvitationSchema = z.object({
  token: z.string(),
})

export const acceptInvitationAction = actionClient
  .inputSchema(acceptInvitationSchema)
  .action(async ({ parsedInput }) => {
    const session = await auth()
    if (!session?.user?.id) {
      throw new Error("Debes iniciar sesión para aceptar la invitación")
    }

    const { token } = parsedInput

    // Find the invitation
    const invitation = await prisma.groupInvitation.findUnique({
      where: { token },
      include: {
        group: {
          select: {
            id: true,
            name: true,
            isPrivate: true,
            password: true
          }
        }
      }
    })

    if (!invitation) {
      throw new Error("Invitación no encontrada o inválida")
    }

    // Check if invitation has expired
    if (invitation.expiresAt < new Date()) {
      throw new Error("La invitación ha expirado")
    }

    // Check if invitation was already used
    if (invitation.usedAt) {
      throw new Error("La invitación ya fue utilizada")
    }

    // Check if user is already a member
    const existingMember = await prisma.groupMember.findUnique({
      where: {
        userId_groupId: {
          userId: session.user.id,
          groupId: invitation.groupId
        }
      }
    })

    if (existingMember) {
      throw new Error("Ya eres miembro de este grupo")
    }

    // Note: This invitation can be used by anyone with the link (no email validation)

    // Add user to group
    await prisma.groupMember.create({
      data: {
        userId: session.user.id,
        groupId: invitation.groupId,
        role: "USER"
      }
    })

    // Mark invitation as used
    await prisma.groupInvitation.update({
      where: { token },
      data: { usedAt: new Date() }
    })

    revalidatePath("/aplicacion/grupos")
    revalidatePath("/aplicacion/mis-grupos")

    return {
      success: true,
      groupId: invitation.groupId,
      groupName: invitation.group.name,
      message: `¡Te has unido exitosamente al grupo "${invitation.group.name}"!`
    }
  })

// Function to get invitation details (for the page)
export async function getInvitationDetails(token: string) {
  try {
    const invitation = await prisma.groupInvitation.findUnique({
      where: { token },
      select: {
        id: true,
        email: true,
        groupId: true,
        token: true,
        message: true,
        expiresAt: true,
        usedAt: true,
        group: {
          select: {
            id: true,
            name: true,
            description: true,
            isPrivate: true,
            _count: {
              select: {
                members: true,
                movies: true
              }
            }
          }
        },
        invitedBy: {
          select: {
            name: true,
            email: true
          }
        }
      }
    })

    if (!invitation) {
      return null
    }

    // Check if expired
    const isExpired = invitation.expiresAt < new Date()
    const isUsed = !!invitation.usedAt

    return {
      ...invitation,
      isExpired,
      isUsed
    }
  } catch (error) {
    console.error("Error getting invitation details:", error)
    return null
  }
}