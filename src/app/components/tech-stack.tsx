'use client'

import { motion } from 'framer-motion'

import { Card, CardContent } from '@/components/ui/card'
import { techStackData } from '@/data/tech-stack-data'

export const TechStack = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, amount: 0.3 }}
      className="py-32 md:py-40 px-6 md:px-16"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary">
            Construida con Tecnología Moderna
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Potenciada por las mejores herramientas del desarrollo web
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12">
          {techStackData.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="group hover:shadow-lg transition-all duration-300">
                <CardContent className="p-2 text-center"> 
                  <tech.logo className="mx-auto mb-4 grayscale group-hover:grayscale-0 fill-primary transition-all duration-300 w-14 h-14"/>
                  {/* <Image
                      src={tech.logo}
                      alt={tech.name}
                      fill
                      className="object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                    /> */} 
                  <h3 className="font-semibold text-sm text-card-foreground group-hover:text-primary transition-colors">
                    {tech.name}
                  </h3>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}