import { prisma } from "@/lib/prisma"
import { actionClient } from "@/lib/safe-actions"

import { searchParamsSchema } from "../schema/schema-group"

// Define tag names to avoid importing from generated Prisma (prevents browser bundling issues)
const TAG_NAMES = [
  "TERROR", "COMEDIA", "DRAMA", "ACCION", "CIENCIA_FICCION", "ROMANCE",
  "ANIMACION", "DOCUMENTAL", "SUSPENSO", "AVENTURA", "FANTASIA", "MISTERIO",
  "CRIMEN", "BELICO", "WESTERN", "MUSICAL", "BIOGRAFIA", "DEPORTES",
  "FAMILIAR", "HISTORICO", "THRILLER", "HORROR", "SUPERHEROES", "NOIR"
] as const

export const getMyGroupsAction = actionClient
  .inputSchema(searchParamsSchema)
  .action(async ({ parsedInput }) => {
    const { search, tags, groupType, page, limit, userId } = parsedInput

    if (!userId) {
      throw new Error("User ID is required for my groups")
    }

    // Parse group types from comma-separated string
    const groupTypesArray = groupType ? groupType.split(",").filter((type) =>
      ["NEUTRAL", "ANARCHIST", "COMMUNIST"].includes(type)
    ) : []
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const where: Record<string, any> = {
      members: {
        some: {
          userId: userId
        }
      }
    }
    if (search) {
      where.OR = [
        {
          name: {
            contains: search,
            mode: "insensitive"
          }
        },
        {
          description: {
            contains: search,
            mode: "insensitive"
          }
        }
      ]
    }
    if (tags) {
      const tagArray = tags
        .split(",")
        .filter((tag) => TAG_NAMES.includes(tag as typeof TAG_NAMES[number]))
      if (tagArray.length > 0) {
        where.groupTags = {
          some: {
            tag: {
              name: {
                in: tagArray
              }
            }
          }
        }
      }
    }

    // Filter by group types
    if (groupTypesArray.length > 0) {
      where.groupType = {
        in: groupTypesArray
      }
    }
   
    const skip = (page - 1) * limit
   
    const [groups, total] = await Promise.all([
      prisma.group.findMany({
        where,
        include: {
          creator: {
            select: {
              id: true,
              name: true,
              email: true
            }
          },
          groupTags: {
            include: {
              tag: true
            }
          },
          _count: {
            select: {
              members: true,
              movies: true
            }
          },
          members: {
            select:{
              userId: true
            }
          }
        },
        orderBy: {
          createdAt: "desc"
        },
        skip,
        take: limit
      }),
      prisma.group.count({ where })
    ])
   
    return {
      groups: groups.map((group) => ({
        ...group,
        isMember: true // Since we filtered by membership
      })),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  })