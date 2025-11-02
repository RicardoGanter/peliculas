"use server"

import { prisma } from "@/lib/prisma"

export async function voteCommentAction({
  commentId,
  movieId,
  groupId,
  userId,
  voteType
}: {
  commentId: string
  movieId: string
  groupId: string
  userId: string
  voteType: "LIKE" | "DISLIKE"
}) {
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
    throw new Error("No eres miembro de este grupo")
  }

  // Verificar que el comentario existe y pertenece a la película correcta
  const comment = await prisma.comment.findUnique({
    where: { id: commentId },
    select: { movieId: true }
  })

  if (!comment || comment.movieId !== movieId) {
    throw new Error("Comentario no encontrado")
  }

  // Verificar si el usuario ya votó en este comentario
  const existingVote = await prisma.commentVote.findUnique({
    where: {
      userId_commentId: {
        userId: userId,
        commentId
      }
    }
  })

  let result
  let action: "created" | "updated" | "removed" = "created"

  if (existingVote) {
    if (existingVote.type === voteType) {
      // Si el voto es el mismo, eliminarlo
      await prisma.commentVote.delete({
        where: {
          userId_commentId: {
            userId: userId,
            commentId
          }
        }
      })
      result = { userVote: null }
      action = "removed"
    } else {
      // Si es diferente, actualizarlo
      const updatedVote = await prisma.commentVote.update({
        where: {
          userId_commentId: {
            userId: userId,
            commentId
          }
        },
        data: { type: voteType }
      })
      result = { userVote: updatedVote.type }
      action = "updated"
    }
  } else {
    // Si no existe, crearlo
    const newVote = await prisma.commentVote.create({
      data: {
        userId: userId,
        commentId,
        type: voteType
      }
    })
    result = { userVote: newVote.type }
    action = "created"
  }

  // Calcular los nuevos conteos
  const voteCounts = await prisma.commentVote.groupBy({
    by: ["type"],
    where: { commentId },
    _count: true
  })

  const counts = {
    likes: voteCounts.find((v) => v.type === "LIKE")?._count || 0,
    dislikes: voteCounts.find((v) => v.type === "DISLIKE")?._count || 0
  }

  return {
    success: true,
    ...result,
    counts,
    action
  }
}