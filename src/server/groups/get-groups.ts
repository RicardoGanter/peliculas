"only server"
import { prisma } from '@/lib/prisma'
import { actionClient } from '@/lib/safe-actions'
import { searchParamsSchema } from '../schema/schema-group'
import { TagName } from '@/generated/prisma'

export const getGroupsAction = actionClient
  .inputSchema(searchParamsSchema)
  .action(async ({ parsedInput }) => {
    const { search, tags, page, limit, userId } = parsedInput
    const where: any = {}
    if (search) {
      where.OR = [
        {
          name: {
            contains: search,
            mode: 'insensitive'
          }
        },
        {
          description: {
            contains: search,
            mode: 'insensitive'
          }
        }
      ]
    }
    if (tags) {
  const tagArray = tags
  .split(',')
  .filter(tag => Object.values(TagName).includes(tag as TagName))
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
          createdAt: 'desc'
        },
        skip,
        take: limit
      }),
      prisma.group.count({ where })
    ])
   
    return {
      groups: groups.map(group => ({
        ...group,
        isMember: userId ? group.members.some(member => member.userId === userId) : false
      })),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  })