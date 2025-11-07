 
"use server"
import bcrypt from "bcryptjs"

import { prisma } from "@/lib/prisma"
import { actionClient } from "@/lib/safe-actions"

import { registerSchemaApi } from "../schema/schema-register"

export const createUserAction = actionClient
  .inputSchema( registerSchemaApi )
  .action(async ({ parsedInput : { email, password, name, image } }) => {
    const existingUserEmail = await prisma.user.findFirst({ where: { email } })
    if (existingUserEmail) {
      throw new Error("USER_EXISTS")
    }
    const hashedPassword = await bcrypt.hash(password, 10)
    const user = await prisma.user.create({
      data: { email, password: hashedPassword, name, image },
    })
    return { id: user.id, email: user.email }
  })