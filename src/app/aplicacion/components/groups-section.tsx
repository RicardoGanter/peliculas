"use client"

import { GroupCard } from "@/components/card-pelis/group-card"
import { GroupType } from "@/generated/prisma"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

interface Group {
  id: string
  name: string
  description: string
  groupType: GroupType
  backgroundColor?: string | null
  isPrivate: boolean
  creator: {
    id: string
    name: string | null
    email: string
  }
  members: Array<{
    userId: string
  }>
  groupTags: Array<{
    tag: {
      name: string
      id: string
    }
  }>
  _count: {
    members: number
    movies: number
  }
  createdAt: Date
  updatedAt: Date
  isMember: boolean
  activityScore?: number
}

interface GroupsSectionProps {
  groups: Group[]
  currentUserId?: string
  membershipStatus: {[key: string]: boolean}
  setMembershipStatus: React.Dispatch<React.SetStateAction<{[key: string]: boolean}>>
  tagStyle: string
}

export const GroupsSection = ({ groups, currentUserId, membershipStatus, setMembershipStatus, tagStyle }: GroupsSectionProps) => {
  return (
    <section className="mb-12">
      <h2 className="text-2xl font-semibold mb-6 text-secondary">Grupos Destacados</h2>
      {groups.length > 0 ? (
        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full"
        >
          <CarouselContent>
            {groups.map((group) => (
              <CarouselItem key={group.id} className="basis-[85%] sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5 2xl:basis-1/6"> 
                <GroupCard
                  group={group}
                  currentUserId={currentUserId}
                  membershipStatus={membershipStatus}
                  setMembershipStatus={setMembershipStatus}
                  tagStyle={tagStyle}
                />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-2" />
          <CarouselNext className="right-2" />
        </Carousel>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            No hay grupos destacados.
          </p>
        </div>
      )}
    </section>
  )
}