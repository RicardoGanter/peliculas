 
"use server"
import bcrypt from "bcryptjs"
import { prisma } from "@/lib/prisma"
import { actionClient } from "@/lib/safe-actions"
import { registerSchema } from "../schema/schema-register"

export const createUserAction = actionClient
  .inputSchema( registerSchema)
  .action(async ({ parsedInput : { email, password } }) => { 
  const existingUser = await prisma.user.findUnique({ where: { email } })
  if (existingUser) {
    return { error: "Error: El usuario ya existe"}
  }

  const hashedPassword = await bcrypt.hash(password, 10)
  const user = await prisma.user.create({
    data: { email, password: hashedPassword },
  })
  return { id: user.id, email: user.email }
})