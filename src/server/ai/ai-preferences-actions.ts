"use server"

import { prisma } from "@/lib/prisma"
import { actionClient } from "@/lib/safe-actions"
import { z } from "zod"

// Schemas
const saveAIPreferencesSchema = z.object({
  userId: z.string(),
  personality: z.enum(["CINEPHILE", "FUNNY", "CONCISE", "THRILLING"]),
  favoriteGenres: z.array(z.string()).min(0, "Selecciona al menos un género"),
  customPrompt: z.string().max(250, "El prompt no puede exceder 250 caracteres").optional(),
  currentStep: z.string().optional(),
})

// Server Actions
export const saveAIPreferences = actionClient
  .inputSchema(saveAIPreferencesSchema)
  .action(async ({ parsedInput }) => {
    const { userId, personality, favoriteGenres, customPrompt, currentStep } = parsedInput

    const preferences = await prisma.aIUserPreferences.upsert({
      where: { userId },
      update: {
        personality,
        favoriteGenres,
        customPrompt: customPrompt || null,
        currentStep,
        updatedAt: new Date(),
      } as any,
      create: {
        userId,
        personality,
        favoriteGenres,
        customPrompt: customPrompt || null,
        currentStep,
      } as any,
    })

    return { success: true, preferences }
  })

// Helper functions
export async function getAIUserPreferences(userId: string) {
  try {
    return await prisma.aIUserPreferences.findUnique({
      where: { userId },
    })
  } catch (error) {
    console.error("Error getting AI preferences:", error)
    return null
  }
}