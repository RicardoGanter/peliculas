"use server"

import { z } from "zod"
import bcrypt from "bcryptjs"
import { revalidatePath } from "next/cache"

import { actionClient } from "@/lib/safe-actions"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

const joinGroupSchema = z.object({
  groupId: z.string(),
  password: z.string().optional()
})

export const joinGroupAction = actionClient
  .inputSchema(joinGroupSchema)
  .action(async ({ parsedInput }) => {
    const session = await auth()
    if (!session?.user?.id) {
      throw new Error("No autorizado")
    }

    const { groupId, password } = parsedInput

    // Buscar el grupo
    const group = await prisma.group.findUnique({
      where: { id: groupId },
      include: { members: true }
    })
    if (!group) {
      throw new Error("Grupo no encontrado")
    }

    // Obtener usuario actual
    const user = await prisma.user.findUnique({
      where: { id: session.user.id }
    })

    if (!user) {
      console.error("Usuario no encontrado para id:", session.user.id)
      throw new Error("Usuario no encontrado")
    }

    // Verificar si ya es miembro
    const existingMember = await prisma.groupMember.findUnique({
      where: {
        userId_groupId: {
          userId: user.id,
          groupId: groupId
        }
      }
    })

    if (existingMember) {
      throw new Error("Ya eres miembro del grupo")
    }

    // Si es grupo privado, validar contraseña
    if (group.isPrivate) {
      if (!password) {
        throw new Error("Contraseña requerida")
      }

      // Comparar contraseña encriptada
      const isPasswordValid = await bcrypt.compare(password, group.password)

      if (!isPasswordValid) {
        throw new Error("Contraseña incorrecta")
      }
    }

    // Agregar como miembro
    await prisma.groupMember.create({
      data: {
        userId: user.id,
        groupId: groupId
      }
    })

    revalidatePath("/aplicacion/grupos")
    return { success: true, message: "Te has unido al grupo exitosamente" }
  })