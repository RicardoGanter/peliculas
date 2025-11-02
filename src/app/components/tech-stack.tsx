"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { techStackData } from "@/data/tech-stack-data"
import { FontPoppins } from "@/fonts/fonts"

export const TechStack = ({ id }: { id?: string }) => {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, amount: 0.3 }}
      className="py-32 md:py-40"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className={`${FontPoppins.className} text-4xl md:text-5xl font-bold mb-4 text-primary`}>
          Tecnologías
        </h2>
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
                <h3 className="font-semibold text-sm text-card-foreground group-hover:text-primary transition-colors">
                  {tech.name}
                </h3>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.section>
  )
}