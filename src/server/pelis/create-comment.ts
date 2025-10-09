'use server'

import { prisma } from '@/lib/prisma'

export async function createCommentAction({
  movieId,
  groupId,
  userId,
  content
}: {
  movieId: string
  groupId: string
  userId: string
  content: string
}) {
  if (content.length > 500) {
    throw new Error('El comentario no puede exceder 500 caracteres')
  }

  // Verificar que el usuario sea miembro del grupo
  const membership = await prisma.groupMember.findUnique({
    where: {
      userId_groupId: {
        userId,
        groupId
      }
    }
  })

  if (!membership) {
    throw new Error('No eres miembro de este grupo')
  }

  // Verificar que la película pertenezca al grupo
  const movie = await prisma.movie.findUnique({
    where: { id: movieId },
    select: { groupId: true }
  })

  if (!movie || movie.groupId !== groupId) {
    throw new Error('Película no encontrada en este grupo')
  }

  // Crear el comentario
  const comment = await prisma.comment.create({
    data: {
      content,
      movieId,
      authorId: userId
    },
    include: {
      author: {
        select: { id: true, name: true }
      }
    }
  })

  return {
    success: true,
    comment: {
      id: comment.id,
      content: comment.content,
      createdAt: comment.createdAt.toISOString(),
      author: comment.author,
      likes: 0,
      dislikes: 0,
      replies: []
    }
  }
}