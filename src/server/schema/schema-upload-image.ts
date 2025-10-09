import { z } from 'zod'

export const uploadImageSchema = z.object({
  imageData: z.string().min(1, 'Los datos de la imagen son requeridos'),
  fileName: z.string().optional(),
  folder: z.string().optional(),
})

export type TypeUploadImageSchema = z.infer<typeof uploadImageSchema>