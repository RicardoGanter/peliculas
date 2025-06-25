import { z } from "zod"

export const registerSchema = z.object({
  email: z.string().email({ message: "Email inválido" }),
  password: z.string().min(6, { message: "La contraseña debe tener al menos 6 caracteres" }),
})

export type RegisterSchema = z.infer<typeof registerSchema>