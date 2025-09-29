'use server'

import { z } from 'zod'

import { actionClient } from '@/lib/safe-actions'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'

const getGroupDetailsSchema = z.object({
  groupId: z.string(),
  search: z.string().optional()
})

export const getGroupDetailsAction = actionClient
  .inputSchema(getGroupDetailsSchema)
  .action(async ({ parsedInput }) => {
    const session = await auth()
    if (!session?.user?.id) {
      throw new Error('No autorizado')
    }

    const { groupId, search } = parsedInput

    const group = await prisma.group.findUnique({
      where: { id: groupId },
      include: {
        creator: true,
        members: {
          include: {
            user: true
          }
        },
        groupTags: {
          include: {
            tag: true
          }
        },
        _count: {
          select: {
            members: true,
            movies: true
          }
        }
      }
    })

    if (!group) {
      throw new Error('Grupo no encontrado')
    }

    if (group.creatorId !== session.user.id) {
      throw new Error('No tienes permisos para gestionar este grupo')
    }

    // Filtrar miembros si hay búsqueda
    let filteredMembers = group.members || []
    if (search && search.trim()) {
      const searchLower = search.toLowerCase().trim()
      filteredMembers = (group.members || []).filter((member) =>
        member.user?.name?.toLowerCase().includes(searchLower) ||
        member.user?.email?.toLowerCase().includes(searchLower)
      )
    }

    // Construir respuesta de manera explícita para evitar problemas de serialización
    const result = {
      id: group.id,
      name: group.name,
      title: group.title,
      description: group.description,
      isPrivate: group.isPrivate,
      password: group.password,
      passwordHint: group.passwordHint,
      backgroundColor: group.backgroundColor,
      backgroundImage: group.backgroundImage,
      groupType: group.groupType,
      creatorId: group.creatorId,
      createdAt: group.createdAt,
      updatedAt: group.updatedAt,
      creator: group.creator,
      members: filteredMembers || [], // Asegurar que siempre sea un array
      groupTags: group.groupTags,
      _count: {
        members: filteredMembers?.length || 0,
        movies: group._count?.movies || 0
      },
      _originalMemberCount: group.members?.length || 0 // Mantener el conteo original
    }

    // Resultado enviado exitosamente

    return result
  })