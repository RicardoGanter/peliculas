'use client'

import { motion } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { slideBottomToTop } from '@/components/frame-motion-animation/slide'
import { FontPoppins } from '@/fonts/fonts'
import { carouselData } from '@/data/carousel-data'

export const Features = ({ id }: { id?: string }) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % carouselData.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + carouselData.length) % carouselData.length)
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
    resetTimer()
  }

  const resetTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
    }
    timerRef.current = setInterval(nextSlide, 9000)
  }

  useEffect(() => {
    resetTimer()

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [])

  const currentItem = carouselData[currentIndex]

  return (
    <motion.section id={id || 'explorar'} {...slideBottomToTop(0)} viewport={{ once: true, amount: 0.6 }} className="flex flex-col justify-center min-h-screen mt-0 md:mt-10">
      <div className="text-center mb-16">
        <h2 className={`${FontPoppins.className} text-4xl md:text-5xl font-bold mb-4 text-primary`}>
          Conecta con el Cine que Amas
        </h2>
        <p className="text-3xl font-light text-muted-foreground max-w-3xl mx-auto">
          Únete a una comunidad cinéfila. Comparte, descubre y vive el cine junto a tus amigos.
        </p>
      </div>

      <div className="flex justify-center">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 250 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -250 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true, amount: 0.6 }} 
          className="w-full max-w-[600px]"
        >
          <Card className="border-2 border-primary/20 shadow-lg">
            <CardContent className="p-8">
              <div className="flex items-center mb-4">
                <currentItem.icon className="w-8 h-8 text-secondary-foreground mr-3 flex-shrink-0" />
                <h3 className="text-2xl font-semibold text-secondary-foreground">{currentItem.title}</h3>
              </div>

              <div className="w-full h-px bg-primary mb-4"></div>

              <p className="text-primary text-lg leading-relaxed mb-4">
                {currentItem.description}
              </p>

              <div className="w-full h-px bg-primary"></div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="flex justify-center items-center mt-8 space-x-4">
        <Button
          variant="outline"
          size="icon"
          onClick={() => {
            prevSlide()
            resetTimer()
          }}
          className="rounded-full border-primary/30 hover:bg-primary/10 hover:scale-110 transition-all duration-200"
        >
          <ChevronLeft className="w-5 h-5 text-primary" />
        </Button>

        <div className="flex space-x-2">
          {carouselData.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 hover:scale-110 ${
                index === currentIndex
                  ? 'bg-primary scale-125 shadow-lg'
                  : 'bg-primary/30 hover:bg-primary/50'
              }`}
            />
          ))}
        </div>

        <Button
          variant="outline"
          size="icon"
          onClick={() => {
            nextSlide()
            resetTimer()
          }}
          className="rounded-full border-primary/30 hover:bg-primary/10 hover:scale-110 transition-all duration-200"
        >
          <ChevronRight className="w-5 h-5 text-primary" />
        </Button>
      </div>
    </motion.section>
  )
}