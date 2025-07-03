import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const inputSchema = z.object({
  groupId: z.string(),
  name: z.string().min(1, "El nombre del grupo es requerido")
})

export async function DELETE(req: NextRequest) {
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
        { success: false, message: "Datos inválidos" },
        { status: 400 }
      )
    }

    const { groupId, name } = parsed.data

    const user = await prisma.user.findUnique({
      where: { email: session.user.email }
    })
   
    if (!user) {
      return NextResponse.json(
        { success: false, message: "Usuario no encontrado" },
        { status: 404 }
      )
    }

    // Verificar grupo y permisos
    const group = await prisma.group.findUnique({
      where: { id: groupId }
    })

    if (!group) {
      return NextResponse.json(
        { success: false, message: "Grupo no encontrado" },
        { status: 404 }
      )
    }

    if (group.creatorId !== user.id) {
      return NextResponse.json(
        { success: false, message: "Solo el creador puede eliminar el grupo" },
        { status: 403 }
      )
    }

    // Verificar que el nombre coincide (capa de seguridad)
    if (name !== group.name) {
      return NextResponse.json(
        { success: false, message: "El nombre del grupo no coincide" },
        { status: 400 }
      )
    }

    // Eliminar el grupo
    await prisma.group.delete({
      where: { id: groupId }
    })

    return NextResponse.json({
      success: true,
      message: "Grupo eliminado exitosamente"
    })

  } catch (error) {
    console.error('Error deleting group:', error)
    return NextResponse.json(
      { success: false, message: "Error interno del servidor" },
      { status: 500 }
    )
  }
}