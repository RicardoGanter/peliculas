"use server"

import { z } from "zod"

import { prisma } from "@/lib/prisma"
import { actionClient } from "@/lib/safe-actions"

const GetHasGroupInput = z.object({
  currentUserId: z.string().min(1, "User ID is required")
})

export const getHasGroupAction = actionClient
  .inputSchema(GetHasGroupInput)
  .action(async ({ parsedInput }) => {
    const { currentUserId } = parsedInput
    const group = await prisma.group.findFirst({
      where: {
        creatorId: currentUserId
      }
    })
    const hasGroup = !!group

    return {
      hasGroup
    }
  }
  )