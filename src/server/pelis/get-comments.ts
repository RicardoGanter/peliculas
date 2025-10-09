'use server'

import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'

interface Author {
  id: string
  name: string | null
  image: string | null
}

interface Reply {
  id: string
  content: string
  createdAt: Date
  likes: number
  author: Author
}

interface Comment {
  id: string
  movieId: string
  parentId: string | null
  content: string
  createdAt: Date
  likes: number
  author: Author
  replies: Reply[]
}

export async function getCommentsAction({
  movieId,
  groupId,
  userId,
  page = 1,
  limit = 10
}: {
  movieId: string
  groupId: string
  userId: string
  page?: number
  limit?: number
}) {
  console.log('getCommentsAction - input:', { movieId, groupId, userId, page, limit })

  // Verificar que el usuario sea miembro del grupo
  const membership = await prisma.groupMember.findUnique({
    where: {
      userId_groupId: {
        userId,
        groupId
      }
    }
  })

  console.log('getCommentsAction - membership:', membership)

  if (!membership) {
    throw new Error('No eres miembro de este grupo')
  }

  // Verificar que la película pertenezca al grupo
  const movie = await prisma.movie.findFirst({
    where: {
      id: movieId,
      groupId
    }
  })

  if (!movie) {
    throw new Error('Película no encontrada')
  }

  // Obtener comentarios con sus votos
  // Get all comments for this movie and filter in JavaScript
  const allComments = await prisma.comment.findMany({
    where: {
      movieId
    },
    include: {
      author: {
        select: { id: true, name: true, image: true }
      },
      replies: {
        orderBy: { createdAt: 'asc' },
        include: {
          author: {
            select: { id: true, name: true, image: true }
          }
        }
      }
    },
    orderBy: { createdAt: 'desc' }
  })

  // Filter comments that are main comments (parentId is null)
  const comments = allComments.filter((comment) => comment.parentId === null).slice((page - 1) * limit, page * limit)


  // Obtener IDs de todos los comentarios (incluyendo respuestas)
  const allCommentIds = [
    ...comments.map((c: Comment) => c.id),
    ...comments.flatMap((c: Comment) => c.replies?.map((r: Reply) => r.id) || [])
  ]

  // Obtener conteos de votos por comentario
  const commentVoteCounts = await prisma.commentVote.groupBy({
    by: ['commentId', 'type'],
    where: {
      commentId: { in: allCommentIds }
    },
    _count: {
      type: true
    }
  })

  // Crear mapa de conteos
  const voteCountsMap: { [key: string]: { likes: number; dislikes: number } } = {}
  allCommentIds.forEach((id) => {
    const likes = commentVoteCounts.find((v) => v.commentId === id && v.type === 'LIKE')?._count.type || 0
    const dislikes = commentVoteCounts.find((v) => v.commentId === id && v.type === 'DISLIKE')?._count.type || 0
    voteCountsMap[id] = { likes, dislikes }
  })

  // Obtener votos del usuario actual
  const userVotes = await prisma.commentVote.findMany({
    where: {
      commentId: { in: allCommentIds },
      userId
    },
    select: {
      commentId: true,
      type: true
    }
  })

  // Crear mapa de votos del usuario
  const userVotesMap: { [key: string]: 'LIKE' | 'DISLIKE' } = {}
  userVotes.forEach((vote) => {
    userVotesMap[vote.commentId] = vote.type
  })

  // Agregar conteos de votos y votos del usuario a los comentarios
  const commentsWithVotes = comments.map((comment: Comment) => ({
    ...comment,
    voteCounts: voteCountsMap[comment.id] || { likes: 0, dislikes: 0 },
    userVote: userVotesMap[comment.id] || null,
    replies: comment.replies?.map((reply: Reply) => ({
      ...reply,
      voteCounts: voteCountsMap[reply.id] || { likes: 0, dislikes: 0 },
      userVote: userVotesMap[reply.id] || null
    })) || []
  }))

  // Obtener total de comentarios para paginación
  const totalComments = allComments.filter((comment) => comment.parentId === null).length

  const result = {
    comments: commentsWithVotes,
    page,
    limit,
    total: totalComments,
    totalPages: Math.ceil(totalComments / limit)
  }

  console.log('getCommentsAction - final result:', result)

  return result
}

export async function getTopCommentAction({
  movieId,
  groupId
}: {
  movieId: string
  groupId: string
}) {
  const session = await auth()
  if (!session?.user?.id) {
    throw new Error('No autorizado')
  }

  // Verificar que el usuario sea miembro del grupo
  const membership = await prisma.groupMember.findUnique({
    where: {
      userId_groupId: {
        userId: session.user.id,
        groupId
      }
    }
  })

  if (!membership) {
    throw new Error('No eres miembro de este grupo')
  }

  // Obtener el comentario con más likes
  const topComment = await prisma.comment.findFirst({
    where: {
      movieId,
      parentId: null // Solo comentarios principales
    },
    include: {
      author: {
        select: { id: true, name: true, image: true }
      }
    },
    orderBy: {
      likes: 'desc'
    }
  })

  if (!topComment) {
    return { topComment: null }
  }

  // Obtener conteos de votos para este comentario
  const voteCounts = await prisma.commentVote.groupBy({
    by: ['type'],
    where: {
      commentId: topComment.id
    },
    _count: {
      type: true
    }
  })

  const likes = voteCounts.find((v) => v.type === 'LIKE')?._count.type || 0
  const dislikes = voteCounts.find((v) => v.type === 'DISLIKE')?._count.type || 0

  // Obtener voto del usuario actual
  const userVote = await prisma.commentVote.findFirst({
    where: {
      commentId: topComment.id,
      userId: session.user.id
    },
    select: { type: true }
  })

  return {
    topComment: {
      ...topComment,
      voteCounts: { likes, dislikes },
      userVote: userVote?.type || null
    }
  }
}