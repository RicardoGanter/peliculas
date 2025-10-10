'use client'

import { motion } from 'framer-motion'
import { CheckCircle, Circle, ArrowRight } from 'lucide-react'
import Link from 'next/link'

import { roadmapItems, productionGoals } from '@/data/roadmap-data'

export const Roadmap = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="py-32 md:py-40 px-6 md:px-16"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        > 
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary">
						Roadmap de Desarrollo
          </h2> 
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
						Mi viaje hacia la creación de una aplicación full-stack de nivel producción
          </p>
        </motion.div>

        {/* Roadmap Timeline */}
        <div className="relative max-w-6xl mx-auto">
          {/* Timeline Line - Centered */}
          <div className="hidden sm:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-accent to-primary opacity-40 transform -translate-x-1/2"></div>

          <div className="space-y-16">
            {roadmapItems.map((phase, index) => (
              <motion.div
                key={phase.phase}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
                className={`relative flex items-center flex-col sm:flex-row ${index % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'}`}
              >
                {/* Content Card */}
                <div className={`w-full sm:w-5/12 ${index % 2 === 0 ? 'sm:pr-8 sm:text-right' : 'sm:pl-8 sm:text-left'} text-center sm:text-left`}>
                  <motion.div
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="bg-card/90 backdrop-blur-lg p-6 rounded-2xl border border-border/50 shadow-xl"
                  >
                    <div className="flex flex-col items-start mb-4 gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium self-start ${
                        phase.status === 'completed'
                          ? 'bg-green-500/20 text-green-300 border border-green-500/30'
                          : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                      }`}>
                        {phase.status === 'completed' ? 'Completado' : 'Planificado'}
                      </span>
                      <h3 className="text-xl font-bold text-card-foreground">
                        {phase.phase}
                      </h3>
                    </div>

                    <div className="space-y-3">
                      {phase.items.map((item, itemIndex) => (
                        <motion.div
                          key={item.name}
                          initial={{ opacity: 0, x: index % 2 === 0 ? 20 : -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: itemIndex * 0.1 }}
                          viewport={{ once: true }}
                          className={`flex items-center space-x-3 p-3 bg-background/50 rounded-lg sm:flex-row ${index % 2 === 0 ? 'sm:flex-row-reverse sm:space-x-reverse' : ''}`}
                        >
                          {item.status === 'completed' ? (
                            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                          ) : (
                            <Circle className="w-4 h-4 text-blue-500 flex-shrink-0" />
                          )}
                          <span className="text-sm text-muted-foreground">{item.name}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Timeline Node - Centered */}
                <div className="flex-shrink-0 relative z-10">
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    className={`w-20 h-20 rounded-full bg-gradient-to-r ${phase.color} flex items-center justify-center shadow-2xl border-4 border-background`}
                  >
                    <phase.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  {/* Status Indicator */}
                  <div className="absolute -bottom-3 -right-3 w-8 h-8 rounded-full bg-background border-3 border-border flex items-center justify-center shadow-lg">
                    {phase.status === 'completed' ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : (
                      <Circle className="w-5 h-5 text-blue-500" />
                    )}
                  </div>
                </div>

                {/* Spacer for symmetry */}
                <div className="hidden sm:block w-5/12"></div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Production Goals Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4 text-primary">
							 Objetivos de Producción
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
							Características avanzadas para llevar PelisApp al siguiente nivel
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {productionGoals.map((goal, index) => (
              <motion.div
                key={goal.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-card/80 backdrop-blur-lg p-6 rounded-2xl border border-border/50 shadow-lg text-center group"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <goal.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-card-foreground mb-2">{goal.name}</h4>
                <div className="flex justify-center">
                  <Circle className="w-4 h-4 text-blue-500" />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-8 rounded-3xl border border-primary/20">
            <h3 className="text-2xl font-bold mb-4 text-card-foreground">
              🚀 ¿Quieres ver el progreso en tiempo real?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Sigue mi viaje de desarrollo en GitHub y LinkedIn para ver cómo evoluciona PelisApp
              de una idea a una aplicación full-stack de nivel producción.
            </p>
            <Link href={'https://github.com/RicardoGanter/peliculas.git'} target="_blank" rel="noopener noreferrer" className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center space-x-2 bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-full font-medium transition-colors"
              >
                <span>Ver en GitHub</span>
                <ArrowRight className="w-5 h-5" />
              </motion.div>
            </Link>
          </div>
        </motion.div>
      </div>
    </motion.section>
  )
}