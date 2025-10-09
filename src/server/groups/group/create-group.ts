'use server'

import { z } from 'zod'
import bcrypt from 'bcryptjs'
import { revalidatePath } from 'next/cache'

import { actionClient } from '@/lib/safe-actions'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { GroupType, Role } from '@/generated/prisma'


// Define constants to match Prisma TagName enum
const TAG_NAMES = ['TERROR', 'ACCION', 'COMEDIA', 'ROMANCE'] as const

type Tag = {
  id: string
  name: string
}

const createGroupSchema = z.object({
  name: z.string().min(3, 'Nombre debe tener al menos 3 caracteres'),
  description: z.string().min(5, 'Descripción debe tener al menos 5 caracteres'),
  password: z.string().min(1, 'Contraseña debe tener al menos 4 caracteres'),
  passwordHint: z.string().optional(),
  backgroundColor: z.string().optional(),
  backgroundImage: z.string().optional(),
  groupType: z.string().default('NEUTRAL'),
  tags: z.array(z.enum(TAG_NAMES)).optional(),
})

export const createGroupAction = actionClient
  .inputSchema(createGroupSchema)
  .action(async ({ parsedInput }) => {
    const session = await auth()
    if (!session?.user?.email) {throw new Error('No autorizado')}

    const user = await prisma.user.findUnique({
      where: { email: session.user.email }
    })
    if (!user) {
      throw new Error('Usuario no encontrado')
    }

    // Verificar si ya tiene un grupo
    const existingGroup = await prisma.group.findFirst({
      where: { creatorId: user.id }
    })
    if (existingGroup) {
      throw new Error('Ya has creado un grupo. Solo se permite un grupo por usuario.')
    }

    const hashedPassword = await bcrypt.hash(parsedInput.password, 10)

    // Crear tags si no existen (solo si se proporcionaron)
    const tagRecords: Tag[] = []
    if (parsedInput.tags && parsedInput.tags.length > 0) {
      for (const tagName of parsedInput.tags) {
        let tag = await prisma.tag.findFirst({
          where: { name: tagName }
        })

        if (!tag) {
          tag = await prisma.tag.create({
            data: { name: tagName }
          })
        }

        tagRecords.push(tag)
      }
    }

    console.log('Parsed input for group creation:', parsedInput)
    console.log('Hashed password length:', hashedPassword.length)

    const result = await prisma.$transaction(async (tx) => {
      const groupData: {
        name: string
        description: string
        password: string
        passwordHint?: string
        backgroundColor?: string
        backgroundImage?: string
        creatorId: string
        groupTags?: { create: { tag: { connect: { id: string } } }[] }
      } = {
        name: parsedInput.name,
        description: parsedInput.description,
        password: hashedPassword,
        passwordHint: parsedInput.passwordHint,
        backgroundColor: parsedInput.backgroundColor,
        backgroundImage: parsedInput.backgroundImage,
        creatorId: user.id
      }
      if (tagRecords.length > 0) {
        groupData.groupTags = {
          create: tagRecords.map((tag) => ({
            tag: { connect: { id: tag.id } }
          }))
        }
      }
      console.log('Group data being passed to prisma.group.create:', groupData)

      const newGroup = await tx.group.create({
        data: groupData,
        select: {
          id: true,
          name: true
        }
      })
      
      await tx.group.update({
        where: { id: newGroup.id },
        data: { groupType: parsedInput.groupType as GroupType }
      })

      await tx.groupMember.create({
        data: {
          userId: user.id,
          groupId: newGroup.id,
          role: 'ADMIN' as Role
        }
      })

      return newGroup
    })
    revalidatePath('/aplicacion/grupos')
    return result
  })