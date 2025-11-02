// lib/auth-actions.ts
import { cookies } from "next/headers"

import { actionClient } from "./safe-actions"
import { prisma } from "./prisma"

export const privateActionClient = actionClient.use(async ({ next }) => {
  const cookieStore = await cookies()
  const sessionToken = cookieStore.get("next-auth.session-token")?.value ||
                      cookieStore.get("__Secure-next-auth.session-token")?.value
  
  if (!sessionToken) {
    throw new Error("Unauthorized")
  }

  // Buscar usuario en DB
  const session = await prisma.session.findUnique({
    where: { sessionToken },
    include: { user: true }
  })

  if (!session?.user) {
    throw new Error("Invalid session")
  }

  return next({ ctx: { user: session.user } }) // ✅ Inyecta user automáticamente
})

// Usar así:
// export const createGroup = privateActionClient
//   .inputSchema(input)
//   .action(async ({ parsedInput, ctx }) => {
//     console.log("Usuario autenticado:", ctx.user.id) // ✅ Disponible automáticamente
    
//     const newGroup = await prisma.group.create({
//       data: {
//         ...parsedInput,
//         creatorId: ctx.user.id, // ✅ Seguro y automático
//       },
//     })
    
//     return { id: newGroup.id }
//   })