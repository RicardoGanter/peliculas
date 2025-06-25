

import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'
import bcrypt from 'bcryptjs'


const inputSchema = z.object({
  groupId: z.string(),
  password: z.string().optional()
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
        { success: false, message: "Datos inválidos" },
        { status: 400 }
      )
    }

    const { groupId, password } = parsed.data

    // Buscar el grupo
    const group = await prisma.group.findUnique({
      where: { id: groupId },
      include: { members: true }
    })
    if (!group) {
      return NextResponse.json(
        { success: false, message: "Grupo no encontrado" },
        { status: 404 }
      )
    }
    
    // Obtener usuario actual
    const user = await prisma.user.findUnique({
      where: { email: session.user.email }
    })
    
    if (!user) {
      return NextResponse.json(
        { success: false, message: "Usuario no encontrado" },
        { status: 404 }
      )
    }
    
    // Verificar si ya es miembro
    const existingMember = await prisma.groupMember.findUnique({
      where: {
        userId_groupId: {
          userId: user.id,
          groupId: groupId
        }
      }
    })
    
    if (existingMember) {
      return NextResponse.json(
        { success: true, message: "Ya eres miembro del grupo" }
      )
    }
    console.log(existingMember, "pozole", password)

    // Si es grupo privado, validar contraseña
    if (group.isPrivate) {
  if (!password) {
    return NextResponse.json(
      { success: false, message: "Contraseña requerida" },
      { status: 400 }
    )
  }
  
  // Comparar contraseña encriptada
  const isPasswordValid = await bcrypt.compare(password, group.password)
  
  if (!isPasswordValid) {
    return NextResponse.json(
      { success: false, message: "Contraseña incorrecta" },
      { status: 403 }
    )
  }
}

    // Agregar como miembro
    await prisma.groupMember.create({
      data: {
        userId: user.id,
        groupId: groupId
      }
    })

    return NextResponse.json({
      success: true,
      message: "Te has unido al grupo exitosamente"
    })

  } catch (error) {
    console.error('Error joining group:', error)
    return NextResponse.json(
      { success: false, message: "Error interno del servidor" },
      { status: 500 }
    )
  }
}