"use client"

import { motion } from "framer-motion"
import { CheckCircle, Sparkles, Clock, ArrowRight } from "lucide-react"
import { Dialog, DialogContent, DialogTrigger, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { roadmapItems, type RoadmapItem } from "@/data/roadmap-data"
import { FontPoppins } from "@/fonts/fonts"
import { slideLeftToRight } from "@/components/frame-motion-animation/slide"

interface StatusIconProps {
  status: string
  color: string
  size?: number
}

const StatusIcon = ({ status, color, size = 6 }: StatusIconProps) => {
  const className = `w-${size} h-${size}`
  const props = { className, style: { color } }
  if (status === "completed") {return <CheckCircle {...props} />}
  if (status === "in-progress") {return <Sparkles {...props} />}
  return <Clock {...props} />
}

const calculateProgress = (items: RoadmapItem["items"]) => {
  const completed = items.filter((item) => item.status === "completed").length
  return Math.round((completed / items.length) * 100)
}

const getPhaseStatus = (items: RoadmapItem["items"]) => {
  const completed = items.filter((item) => item.status === "completed").length
  const inProgress = items.filter((item) => item.status === "in-progress").length
  if (completed === items.length) {{return "completed"}}
  return inProgress > 0 || completed > 0 ? "in-progress" : "upcoming"
}

const getStatusLabel = (status: string) => {
  const labels = { completed: "Completado", "in-progress": "En progreso", planned: "Planeado", upcoming: "Próximo" }
  return labels[status as keyof typeof labels] || status
}

const getItemColor = (itemStatus: string, phaseColor: string) => {
  if (itemStatus === "completed") {return phaseColor}
  return itemStatus === "in-progress" ? "#eab308" : "#6b7280"
}

export const Roadmap = ({ id }: { id?: string }) => {
  return (
    <motion.section id={id} {...slideLeftToRight()} viewport={{ once: true }} className="min-h-screen flex flex-col justify-center">
      {/* Header */}
      <motion.div {...slideLeftToRight(0.1)} viewport={{ once: true }} className="text-center mb-20">
        <h2 className={`${FontPoppins.className} text-4xl md:text-5xl font-bold mb-4 text-primary`}>
          Roadmap de Desarrollo
        </h2>
        <p className="text-3xl font-light text-muted-foreground max-w-3xl mx-auto">
          Mi viaje hacia la creación de una aplicación full-stack de nivel producción
        </p>
      </motion.div>

      {/* Timeline Grid */}
      <div className="w-full mx-auto px-4">
        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 space-y-4 w-full">
          {roadmapItems.map((phase, index) => {
            const progress = calculateProgress(phase.items)
            const phaseStatus = getPhaseStatus(phase.items)
            const phaseName = phase.phase.replace(/Fase \d+: /, "")

            return (
              <div key={phase.phase} className="relative">
                <motion.div {...slideLeftToRight(index * 0.1)} viewport={{ once: true }}>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Card className="cursor-pointer transition-all hover:shadow-xl border-2" style={{ borderColor: phaseStatus === "completed" ? phase.colorHex : "transparent" }}>
                        <CardHeader className="pb-3">
                          <div className="flex items-center gap-3">
                            <StatusIcon status={phaseStatus} color={phase.colorHex} />
                            <h3 className="text-lg font-semibold flex-1">{phaseName}</h3>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm text-muted-foreground">
                              <span>{phase.items.filter((item) => item.status === "completed").length} / {phase.items.length}</span>
                              <span>{progress}%</span>
                            </div>
                            <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${progress}%` }}
                                transition={{ duration: 1, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="h-full rounded-full"
                                style={{ backgroundColor: phase.colorHex }}
                              />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </DialogTrigger>

                    <DialogContent className="max-w-md">
                      <DialogHeader>
                        <DialogTitle className="flex items-center gap-3">
                          <div className="bg-muted p-2 rounded-full border border-border">
                            <StatusIcon status={phaseStatus} color={phase.colorHex} size={8} />
                          </div>
                          <div>
                            <h2 className="text-xl font-bold">{phaseName}</h2>
                            <p className="text-sm font-medium mt-1" style={{ color: phase.colorHex }}>{getStatusLabel(phaseStatus)}</p>
                          </div>
                        </DialogTitle>
                      </DialogHeader>

                      {/* Progress Bar */}
                      <div className="space-y-2 mb-6">
                        <div className="flex justify-between text-sm text-muted-foreground">
                          <span>Progreso</span>
                          <span>{phase.items.filter((item) => item.status === "completed").length} / {phase.items.length}</span>
                        </div>
                        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                          <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 0.6 }} className="h-full rounded-full" style={{ backgroundColor: phase.colorHex }} />
                        </div>
                      </div>

                      {/* Items */}
                      <div className="space-y-3 max-h-96 overflow-y-auto">
                        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Tareas Incluidas</h3>
                        <div className="space-y-2">
                          {phase.items.map((item) => (
                            <div key={item.name} className={`flex items-center gap-3 p-3 rounded-lg ${item.status === "completed" ? "bg-muted border border-border" : item.status === "planned" ? "bg-muted/50 border border-border/50 opacity-70" : "bg-muted border border-border"}`}>
                              <StatusIcon status={item.status} color={getItemColor(item.status, phase.colorHex)} />
                              <div className="flex-1">
                                <p className={`text-sm font-medium ${item.status === "planned" ? "text-muted-foreground" : "text-foreground"}`}>
                                  {item.name}
                                </p>
                                <p className="text-xs text-muted-foreground">{getStatusLabel(item.status)}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </motion.div>

                {/* Arrows */}
                {index < roadmapItems.length - 1 && (
                  <>
                    <motion.div animate={{ y: [0, 3, 0], opacity: [0.7, 1, 0.7] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} className="md:hidden flex justify-center mt-4">
                      <ArrowRight className="w-5 h-5 text-primary rotate-90" />
                    </motion.div>
                    {index % 2 === 0 && index < roadmapItems.length - 1 && (
                      <motion.div animate={{ x: [0, 3, 0], opacity: [0.7, 1, 0.7] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} className="hidden md:flex lg:hidden absolute top-1/2 -right-6 transform -translate-y-1/2 z-10">
                        <ArrowRight className="w-5 h-5 text-primary" />
                      </motion.div>
                    )}
                    {index % 3 !== 2 && (
                      <motion.div animate={{ x: [0, 3, 0], opacity: [0.7, 1, 0.7] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} className="hidden lg:flex absolute top-1/2 -right-6 transform -translate-y-1/2 z-10">
                        <ArrowRight className="w-5 h-5 text-primary" />
                      </motion.div>
                    )}
                  </>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </motion.section>
  )
}