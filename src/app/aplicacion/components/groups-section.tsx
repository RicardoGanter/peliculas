"use client"

import { GroupCard } from "@/components/card-pelis/group-card"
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
  isPrivate: boolean
  _count: {
    members: number
    movies: number
  }
  activityScore?: number
}

interface GroupsSectionProps {
  groups: Group[]
}

export const GroupsSection = ({ groups }: GroupsSectionProps) => {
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
                <GroupCard group={group} /> 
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