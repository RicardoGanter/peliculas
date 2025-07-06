import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const inputSchema = z.object({
  title: z.string().min(1, 'El título es requerido'),
  posterUrl: z.string().url('Debe ser una URL válida').optional().or(z.literal('')),
  description: z.string().min(10, 'La descripción debe tener al menos 10 caracteres'),
  movieUrl: z.string().url('La URL de la película es requerida'),
  groupId: z.string().min(1, 'El ID del grupo es requerido')
})

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.email) {
      return NextResponse.json(
        { success: false, message: "No autorizado" },
        { status: 401 }
      )
    }

    const body = await req.json()
    const parsed = inputSchema.safeParse(body)
    
    if (!parsed.success) {
      return NextResponse.json(
        { 
          success: false, 
          message: "Datos inválidos",
          errors: parsed.error.errors
        },
        { status: 400 }
      )
    }

    const { title, posterUrl, description, movieUrl, groupId } = parsed.data

    // Obtener el usuario actual
    const user = await prisma.user.findUnique({
      where: { email: session.user.email }
    })
    
    if (!user) {
      return NextResponse.json(
        { success: false, message: "Usuario no encontrado" },
        { status: 404 }
      )
    }

    // Verificar que el grupo existe
    const group = await prisma.group.findUnique({
      where: { id: groupId }
    })

    if (!group) {
      return NextResponse.json(
        { success: false, message: "Grupo no encontrado" },
        { status: 404 }
      )
    }

    // Verificar que el usuario es miembro del grupo
    const membership = await prisma.groupMember.findUnique({
      where: {
        userId_groupId: {
          userId: user.id,
          groupId: groupId
        }
      }
    })

    if (!membership) {
      return NextResponse.json(
        { success: false, message: "No tienes permisos para crear películas en este grupo" },
        { status: 403 }
      )
    }

    // Crear la película
    const movie = await prisma.movie.create({
      data: {
        title,
        description,
        imageUrl: posterUrl || null,
        groupId,
        publisherId: user.id,
        // Nota: movieUrl no está en el esquema de Prisma que proporcionaste
        // Si necesitas guardarlo, deberás agregarlo al modelo Movie
      },
      include: {
        group: {
          select: {
            name: true,
            id: true
          }
        }
      }
    })

    return NextResponse.json({
      success: true,
      message: "Película creada exitosamente",
      data: {
        id: movie.id,
        title: movie.title,
        description: movie.description,
        imageUrl: movie.imageUrl,
        group: movie.group,
        createdAt: movie.createdAt
      }
    })

  } catch (error) {
    console.error('Error creating movie:', error)
    return NextResponse.json(
      { success: false, message: "Error interno del servidor" },
      { status: 500 }
    )
  }
}