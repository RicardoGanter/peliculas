import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const inputSchema = z.object({
  groupId: z.string()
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

    const { groupId } = parsed.data

    const user = await prisma.user.findUnique({
      where: { email: session.user.email }
    })
    
    if (!user) {
      return NextResponse.json(
        { success: false, message: "Usuario no encontrado" },
        { status: 404 }
      )
    }

    // Eliminar membresía 
const result = await prisma.groupMember.deleteMany({
  where: {
    userId: user.id,
    groupId: groupId
  }
})

if (result.count === 0) {
  return NextResponse.json(
    { success: false, message: "No eres miembro de este grupo" },
    { status: 400 }
  )
}

    return NextResponse.json({
      success: true,
      message: "Has abandonado el grupo exitosamente"
    })

  } catch (error) {
    console.error('Error leaving group:', error)
    return NextResponse.json(
      { success: false, message: "Error interno del servidor" },
      { status: 500 }
    )
  }
}