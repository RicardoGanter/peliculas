import clsx from "clsx";
import { motion } from "framer-motion"
import { MessageSquare, Palette, Zap } from "lucide-react"
 
const Wave = ({ className, inverted = false }: { className?: string; inverted?: boolean }) => (
  <div className={clsx("w-full", className)}>
    <svg
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      className="w-full h-auto block"
    >
      <defs>
        <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.1" />
          <stop offset="50%" stopColor="var(--accent)" stopOpacity="0.1" />
          <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      <path
        d={inverted ? "M0,50 C360,0 1080,100 1440,50 L1440,0 L0,0 Z" : "M0,50 C360,100 1080,0 1440,50 L1440,100 L0,100 Z"}
        fill="url(#waveGradient)"
      />
    </svg>
  </div>
);


const sectionVariants = { hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }};

export const EloSystem = () => {
  const steps = [
    {
      icon: <MessageSquare size={40} className="text-primary" />,
      title: "1. Participa y Comparte",
      description: "Escribe reseñas, comenta en posts y valora el contenido de otros para empezar tu aventura.",
      delay: 0.1
    },
    {
      icon: <Zap size={40} className="text-primary" />,
      title: "2. Gana Puntos y XP",
      description: "Cada interacción te recompensa con puntos de experiencia (XP) que te ayudan a subir de nivel y ELO.",
      delay: 0.2
    },
    {
      icon: <Palette size={40} className="text-primary" />,
      title: "3. Desbloquea Recompensas",
      description: "Asciende de rango para obtener insignias, temas de perfil y estilos de texto exclusivos.",
      delay: 0.3
    }
  ];

  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="relative py-32 md:py-40 overflow-hidden"
    >
      <Wave className="absolute top-0 left-0 w-full -translate-y-px" />
      <div className="relative bg-gradient-to-b from-background/50 to-background py-20">
        <div className="container mx-auto px-6 md:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Sistema de ELO
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Sube de nivel mientras compartes tu pasión por el cine
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: step.delay }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="bg-card/80 backdrop-blur-lg p-8 rounded-2xl border border-border/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="bg-gradient-to-br from-primary/10 to-accent/10 p-6 rounded-full mb-6 w-fit mx-auto"
                  >
                    {step.icon}
                  </motion.div>
                  <h3 className="text-2xl font-semibold mb-4 text-card-foreground text-center">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-center leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <Wave className="absolute bottom-0 left-0 w-full translate-y-px" inverted />
    </motion.section>
  )
}