'use server'

import { prisma } from '@/lib/prisma'

export async function createReplyAction({
  commentId,
  movieId,
  groupId,
  userId,
  content
}: {
  commentId: string
  movieId: string
  groupId: string
  userId: string
  content: string
}) {
  if (content.length > 500) {
    throw new Error('La respuesta no puede exceder 500 caracteres')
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

  // Verificar que el comentario existe, pertenece a la película correcta y es un comentario principal (no una respuesta)
  const comment = await prisma.comment.findUnique({
    where: { id: commentId },
    select: { movieId: true, parentId: true }
  })

  if (!comment || comment.movieId !== movieId) {
    throw new Error('Comentario no encontrado')
  }

  if (comment.parentId !== null) {
    throw new Error('No se pueden responder respuestas')
  }

  // Crear la respuesta
  const reply = await prisma.comment.create({
    data: {
      content,
      movieId,
      authorId: userId,
      parentId: commentId
    },
    include: {
      author: {
        select: { id: true, name: true }
      }
    }
  })

  return {
    success: true,
    reply: {
      id: reply.id,
      content: reply.content,
      createdAt: reply.createdAt.toISOString(),
      author: reply.author,
      likes: 0,
      dislikes: 0,
      replies: []
    }
  }
}