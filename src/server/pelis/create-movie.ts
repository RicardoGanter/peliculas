'use server'

import z from 'zod'

import { prisma } from '@/lib/prisma'

const createMovieSchema = z.object({
  title: z.string().min(1, 'El título es requerido').max(200, 'El título no puede exceder 200 caracteres').trim(),
  description: z.string().max(1000, 'La descripción no puede exceder 1000 caracteres').optional(),
  year: z.number().int().min(1888, 'El año debe ser 1888 o posterior').max(new Date().getFullYear() + 1, 'El año no puede ser del futuro').optional(),
  imageUrl: z.string().url('La URL de la imagen debe ser válida').max(500, 'La URL no puede exceder 500 caracteres').optional().or(z.literal('')),
  groupId: z.string().min(1, 'El grupo es requerido').regex(/^[a-f\d]{24}$/i, 'ID de grupo inválido'),
  publisherId: z.string().min(1, 'El publicador es requerido').regex(/^[a-f\d]{24}$/i, 'ID de publicador inválido'),
}).strict()

export async function createMovieAction(formData: FormData) {
  try {
    const title = formData.get('title') as string
    const description = formData.get('description') as string | null
    const year = formData.get('year') ? parseInt(formData.get('year') as string) : undefined
    const imageUrl = formData.get('imageUrl') as string | null
    const groupId = formData.get('groupId') as string
    const publisherId = formData.get('publisherId') as string

    // Validate input
    const validatedData = createMovieSchema.parse({
      title,
      description: description || undefined,
      year,
      imageUrl: imageUrl || undefined,
      groupId,
      publisherId,
    })

    // Verify user is member of the group
    const membership = await prisma.groupMember.findUnique({
      where: {
        userId_groupId: {
          userId: validatedData.publisherId,
          groupId: validatedData.groupId
        }
      }
    })

    if (!membership) {
      throw new Error('No eres miembro de este grupo')
    }

    // Create the movie
    const movie = await prisma.movie.create({
      data: {
        title: validatedData.title,
        description: validatedData.description,
        year: validatedData.year,
        imageUrl: validatedData.imageUrl,
        groupId: validatedData.groupId,
        publisherId: validatedData.publisherId,
      },
      include: {
        group: {
          select: {
            id: true,
            name: true,
            title: true,
          }
        }
      }
    })
    return movie
  } catch (error) {
    console.error('Error creating movie:', error)
    const errorMessage = error instanceof Error ? error.message : 'Error desconocido al crear la película'
    console.error('Error message:', errorMessage)
    throw new Error(errorMessage)
  }
}