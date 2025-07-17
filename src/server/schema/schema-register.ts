import { z } from "zod"

// export const registerSchema = z.object({
//   email: z.string().email({ message: "Email inválido" }),
//   password: z.string().min(6, { message: "La contraseña debe tener al menos 6 caracteres" }),
// })

export const registerSchemaForm = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
  confirmPassword: z.string(),
  image: z.string().optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Las contraseñas no coinciden",
  path: ["confirmPassword"],
})

export const registerSchemaApi = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
  image: z.string().optional(),
})

export type TypeRegisterSchemaForm = z.infer<typeof registerSchemaForm>


export type TypeRegisterSchemaApi = z.infer<typeof registerSchemaApi>