

// app/actions/create-group.ts
'use server'
import { actionClient } from '@/lib/safe-actions'
import { z } from 'zod'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'
import { TagName, Role, Tag } from '@/generated/prisma'
import { revalidatePath } from 'next/cache'

const createGroupSchema = z.object({
  name: z.string().min(3, "Nombre debe tener al menos 3 caracteres"),
  title: z.string().min(2, "Título debe tener al menos 2 caracteres"),
  description: z.string().min(5, "Descripción debe tener al menos 5 caracteres"),
  password: z.string().min(4, "Contraseña debe tener al menos 4 caracteres"),
  passwordHint: z.string().optional(),
  backgroundColor: z.string().optional(),
  backgroundImage: z.string().optional(),
  tags: z.array(z.nativeEnum(TagName)).min(1, "Debe seleccionar al menos un tag"),
})

export const createGroupAction = actionClient
  .inputSchema(createGroupSchema)
  .action(async ({ parsedInput }) => {
    const session = await auth()
    if (!session?.user?.email) throw new Error('No autorizado')

    const user = await prisma.user.findUnique({
      where: { email: session.user.email }
    })
    if (!user) throw new Error('Usuario no encontrado')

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

      await tx.groupMember.create({
        data: {
          userId: user.id,
          groupId: newGroup.id,
          role: Role.ADMIN
        }
      })

      return newGroup
    })
    revalidatePath('/dashboard/grupos')
    return result
  })