// server/group/create-group.ts
// "use server"

// import { z } from "zod"
// import { TagName } from "@/generated/prisma"
// import { prisma } from "@/lib/prisma"
// import bcrypt from "bcryptjs"
// import { privateActionClient } from "@/lib/safe-actions"
// // Esquema de validación de entrada
// const inputSchema = z.object({
//   name: z.string().min(3, "Nombre debe tener al menos 3 caracteres"),
//   title: z.string().min(2, "Título debe tener al menos 2 caracteres"),
//   description: z.string().min(5, "Descripción debe tener al menos 5 caracteres"),
//   password: z.string().min(4, "Contraseña debe tener al menos 4 caracteres"),
//   confirmPassword: z.string().min(4, "Confirmar contraseña es requerido"), // solo frontend
//   passwordHint: z.string().optional(),
//   backgroundColor: z.string().optional(),
//   backgroundImage: z.string().optional(),
//   tags: z.array(z.nativeEnum(TagName)).min(1, "Debe seleccionar al menos un tag"),
// })

// // Definir el tipo de contexto que esperamos del middleware
// type ActionContext = {
//   user: {
//     id: string
//     email: string | null
//     name: string | null
//     role: string
//   }
// }

// // Exportar la acción segura
// export const createGroup = privateActionClient
//   .inputSchema(inputSchema)
//   .action(async ({ input, ctx }: { input: z.infer<typeof inputSchema>, ctx: ActionContext }) => {
//     try {
//       console.log(`👤 Usuario autenticado: ${ctx.user.id}`)
      
//       // Verificar si el usuario ya ha creado un grupo (si es necesario)
//       const existingGroup = await prisma.group.findFirst({
//         where: { creatorId: ctx.user.id },
//         select: { id: true }
//       })

//       if (existingGroup) {
//         throw new Error("Ya has creado un grupo. Solo se permite un grupo por usuario.")
//       }

//       // Hashear la contraseña
//       const hashedPassword = await bcrypt.hash(input.password, 10)
      
//       // Crear el grupo
//       const newGroup = await prisma.group.create({
//         data: {
//           name: input.name,
//           title: input.title,
//           description: input.description,
//           password: hashedPassword,
//           passwordHint: input.passwordHint,
//           backgroundColor: input.backgroundColor,
//           backgroundImage: input.backgroundImage,
//           creatorId: ctx.user.id,
//           // Asociar etiquetas si se proporcionan
//           ...(input.tagIds.length > 0 && {
//             tags: {
//               connect: input.tagIds.map(id => ({ id }))
//             }
//           })
//         },
//         select: {
//           id: true,
//           name: true,
//           title: true
//         }
//       })

//       console.log(`✅ Grupo creado exitosamente: ${newGroup.id}`)
//       return { 
//         success: true, 
//         data: newGroup,
//         message: "Grupo creado exitosamente"
//       }
      
//     } catch (error) {
//       console.error("❌ Error al crear el grupo:", error)
//       // Relanzar el error para que sea manejado por el manejador de errores de privateActionClient
//       throw error
//     }
//   })
// export async function POST(request: NextRequest) {
//   try {
//     const session = await getServerSession(authOptions)
//     if (!session?.user?.id) {
//       return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
//     }

//     const body = await request.json()
//     const { name, description, isPrivate, password, passwordHint, backgroundColor, backgroundImage } = body

//     // Validaciones
//     if (!name || name.length < 3) {
//       return NextResponse.json({ error: "El nombre debe tener al menos 3 caracteres" }, { status: 400 })
//     }

//     if (!description) {
//       return NextResponse.json({ error: "La descripción es requerida" }, { status: 400 })
//     }

//     // Verificar si el usuario es admin
//     const user = await prisma.user.findUnique({
//       where: { id: session.user.id },
//       select: { role: true },
//     })

//     // Restricciones según el rol
//     if (user?.role !== "ADMIN") {
//       // Usuarios normales solo pueden crear grupos privados
//       if (!isPrivate) {
//         return NextResponse.json({ error: "Solo los administradores pueden crear grupos públicos" }, { status: 403 })
//       }

//       // Verificar si el usuario ya tiene un grupo
//       const existingGroups = await prisma.group.count({
//         where: { createdById: session.user.id },
//       })

//       if (existingGroups > 0) {
//         return NextResponse.json({ error: "Solo puedes crear un grupo" }, { status: 403 })
//       }

//       // Verificar contraseña para grupos privados
//       if (!password) {
//         return NextResponse.json({ error: "Los grupos privados requieren contraseña" }, { status: 400 })
//       }
//     }

//     const group = await prisma.group.create({
//       data: {
//         name,
//         description,
//         isPrivate,
//         password: isPrivate ? password : null,
//         passwordHint: isPrivate ? passwordHint : null,
//         backgroundColor,
//         backgroundImage,
//         createdById: session.user.id,
//       },
//       include: {
//         createdBy: {
//           select: { id: true, name: true, avatar: true },
//         },
//       },
//     })

//     // Agregar al creador como miembro del grupo
//     await prisma.groupMember.create({
//       data: {
//         userId: session.user.id,
//         groupId: group.id,
//       },
//     })

//     // Revalidar la página de grupos
//     revalidatePath("/")

//     return NextResponse.json({
//       id: group.id,
//       name: group.name,
//       description: group.description,
//       isPrivate: group.isPrivate,
//       passwordHint: group.passwordHint,
//       backgroundColor: group.backgroundColor,
//       backgroundImage: group.backgroundImage,
//       createdAt: group.createdAt.toISOString(),
//       createdBy: {
//         id: group.createdBy.id,
//         name: group.createdBy.name,
//         avatar: group.createdBy.avatar,
//       },
//       memberCount: 1,
//     })
//   } catch (error) {
//     console.error("Error creating group:", error)
//     return NextResponse.json({ error: "Error creating group" }, { status: 500 })
//   }
// }