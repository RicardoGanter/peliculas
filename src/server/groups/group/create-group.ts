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
  title: z.string().min(2, 'Título debe tener al menos 2 caracteres'),
  description: z.string().min(5, 'Descripción debe tener al menos 5 caracteres'),
  password: z.string().min(4, 'Contraseña debe tener al menos 4 caracteres'),
  passwordHint: z.string().optional(),
  backgroundColor: z.string().optional(),
  backgroundImage: z.string().optional(),
  groupType: z.string().default('NEUTRAL'),
  tags: z.array(z.enum(TAG_NAMES)).min(1, 'Debe seleccionar al menos un tag'),
})

export const createGroupAction = actionClient
  .inputSchema(createGroupSchema)
  .action(async ({ parsedInput }) => {
    const session = await auth()
    if (!session?.user?.email) {throw new Error('No autorizado')}

    const user = await prisma.user.findUnique({
      where: { email: session.user.email }
    })
    if (!user) {throw new Error('Usuario no encontrado')}

    // Verificar si ya tiene un grupo
    const existingGroup = await prisma.group.findFirst({
      where: { creatorId: user.id }
    })
    if (existingGroup) {
      throw new Error('Ya has creado un grupo. Solo se permite un grupo por usuario.')
    }

    const hashedPassword = await bcrypt.hash(parsedInput.password, 10)

    // Crear tags si no existen
    const tagRecords: Tag[] = []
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

    const result = await prisma.$transaction(async (tx) => {
      const newGroup = await tx.group.create({
        data: {
          name: parsedInput.name,
          title: parsedInput.title,
          description: parsedInput.description,
          password: hashedPassword,
          passwordHint: parsedInput.passwordHint,
          backgroundColor: parsedInput.backgroundColor,
          backgroundImage: parsedInput.backgroundImage,
          creatorId: user.id,
          groupTags: {
            create: tagRecords.map((tag) => ({
              tag: { connect: { id: tag.id } }
            }))
          }
        },
        select: {
          id: true,
          name: true,
          title: true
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
    revalidatePath('/dashboard/grupos')
    return result
  })