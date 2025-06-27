import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { z } from "zod"
import { TagName } from "@/generated/prisma"
import { Role } from "@/generated/prisma"
import { Tag } from "@/generated/prisma"
// Schema exacto que usa el frontend (sin confirmPassword)
const inputSchema = z.object({
  name: z.string().min(3, "Nombre debe tener al menos 3 caracteres"),
  title: z.string().min(2, "Título debe tener al menos 2 caracteres"),
  description: z.string().min(5, "Descripción debe tener al menos 5 caracteres"),
  password: z.string().min(4, "Contraseña debe tener al menos 4 caracteres"),
  passwordHint: z.string().optional(),
  backgroundColor: z.string().optional(),
  backgroundImage: z.string().optional(),
  tags: z.array(z.nativeEnum(TagName)).min(1, "Debe seleccionar al menos un tag"),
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
      return NextResponse.json({
        success: false,
        message: "Datos inválidos",
        errors: parsed.error.errors
      }, { status: 400 })
    }

    const input = parsed.data

    const user = await prisma.user.findUnique({
      where: { email: session.user.email }
    })

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Usuario no encontrado" },
        { status: 401 }
      )
    }

    // Verificar si ya tiene un grupo
    const existingGroup = await prisma.group.findFirst({
      where: { creatorId: user.id }
    })

    if (existingGroup) {
      return NextResponse.json({
        success: false,
        message: "Ya has creado un grupo. Solo se permite un grupo por usuario."
      }, { status: 400 })
    }

    const hashedPassword = await bcrypt.hash(input.password, 10)

    // Crear tags si no existen y obtener sus IDs
    const tagRecords: Tag[] = []
for (const tagName of input.tags) {
  // Buscar primero
  let tag = await prisma.tag.findFirst({
    where: { name: tagName },
    // select: { id: true }
  })
  
  // Si no existe, crear
  if (!tag) {
    tag = await prisma.tag.create({
      data: { name: tagName }
    })
  }
  
  tagRecords.push(tag)
}
    

   const result = await prisma.$transaction(async (tx) => {
  // Crear el grupo
  const newGroup = await tx.group.create({
    data: {
      name: input.name,
      title: input.title,
      description: input.description,
      password: hashedPassword,
      passwordHint: input.passwordHint,
      backgroundColor: input.backgroundColor,
      backgroundImage: input.backgroundImage,
      creatorId: user.id,
      groupTags: {
        create: tagRecords.map((tag) => ({
          tag: { connect: { id: tag.id } }
        }))
      }
    },
    select: {
      id: true,
      name: true,
      title: true
    }
  })

  // Auto-unir al creador como ADMIN
  await tx.groupMember.create({
  data: {
    userId: user.id,
    groupId: newGroup.id,
    role: Role.ADMIN  // ← Esto está bien
  }
})
  return newGroup
})

return NextResponse.json({
  success: true,
  data: result,
  message: "Grupo creado exitosamente"
})

  } catch (error: any) {
    console.error("❌ Error al crear el grupo:", error)
    return NextResponse.json({
      success: false,
      message: error.message || "Error en el servidor"
    }, { status: 500 })
  }
}