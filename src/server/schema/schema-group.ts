import { z } from "zod"


export const searchParamsSchema = z.object({
  search: z.string().optional(),
  tags: z.string().optional(),
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(50).default(10),
  userId: z.string().optional()
})

// Tipos
export type SearchParams = z.infer<typeof searchParamsSchema>