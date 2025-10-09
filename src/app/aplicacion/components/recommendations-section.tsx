'use client'

import { Card, CardContent, CardHeader } from '@/components/ui/card'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'

interface Recommendation {
  title: string
  description: string
}

interface RecommendationsSectionProps {
  recommendations: Recommendation[]
}

export const RecommendationsSection = ({ recommendations }: RecommendationsSectionProps) => {
  return (
    <section className="mb-12">
      <h2 className="text-2xl font-semibold mb-6 text-secondary-foreground">IA Recomendaciones de la Semana</h2>
      {recommendations.length > 0 ? (
        <Carousel className="w-full max-w-4xl mx-auto">
          <CarouselContent>
            {recommendations.map((rec, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card>
                    <CardHeader className="pb-3">
                      <h3 className="font-semibold text-lg line-clamp-2">{rec.title}</h3>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <p className="text-sm text-muted-foreground">{rec.description}</p>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            No hay información suficiente para generar recomendaciones personalizadas.
          </p>
        </div>
      )}
    </section>
  )
}