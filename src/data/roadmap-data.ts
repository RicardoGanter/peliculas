import {
  Code, Database, TestTube, FileText,
  Cloud, Workflow, Target, Monitor,
  type LucideIcon,
} from "lucide-react"

export interface RoadmapItem {
  phase: string
  status: "completed" | "in-progress" | "planned"
  icon: LucideIcon
  colorHex: string
  colorTw: string
  items: {
    name: string
    status: "completed" | "planned" | "in-progress"
  }[]
}

export interface ProductionGoal {
  name: string
  icon: LucideIcon
  status: "planned"
}

const colorMap = {
  green: { hex: "#22c55e", tw: "bg-green-500" },
  blue: { hex: "#3b82f6", tw: "bg-blue-500" },
  purple: { hex: "#a855f7", tw: "bg-purple-500" },
  orange: { hex: "#f97316", tw: "bg-orange-500" },
  cyan: { hex: "#06b6d4", tw: "bg-cyan-500" },
  yellow: { hex: "#eab308", tw: "bg-yellow-500" },
  gray: { hex: "#6b7280", tw: "bg-gray-500" },
}

export const roadmapItems: RoadmapItem[] = [
  {
    phase: "Fase 1: Frontend Completo",
    status: "completed",
    icon: Code,
    colorHex: colorMap.green.hex,
    colorTw: colorMap.green.tw,
    items: [
      { name: "Next.js + TypeScript", status: "completed" },
      { name: "Sistema de Autenticación", status: "completed" },
      { name: "UI/UX con Tailwind + shadcn", status: "completed" },
      { name: "Sistema de Personalización", status: "in-progress" }
    ]
  },
  {
    phase: "Fase 2: Backend & Base de Datos",
    status: "completed",
    icon: Database,
    colorHex: colorMap.blue.hex,
    colorTw: colorMap.blue.tw,
    items: [
      { name: "Server Actions + Safe Actions", status: "completed" },
      { name: "Base de Datos (Prisma + MongoDB)", status: "completed" },
      { name: "Autenticación JWT", status: "completed" },
      { name: "Validación de Datos (Zod)", status: "completed" },
      { name: "Integración de IA (OpenAI)", status: "completed" }
    ]
  },
  {
    phase: "Fase 3: Testing & Calidad",
    status: "planned",
    icon: TestTube,
    colorHex: colorMap.purple.hex,
    colorTw: colorMap.purple.tw,
    items: [
      { name: "Unit Tests (Jest)", status: "planned" },
      { name: "E2E Tests (Cypress)", status: "planned" },
      { name: "Testing de Componentes", status: "planned" },
      { name: "Cobertura de Código", status: "planned" }
    ]
  },
  {
    phase: "Fase 4: DevOps & Calidad",
    status: "in-progress",
    icon: Workflow,
    colorHex: colorMap.orange.hex,
    colorTw: colorMap.orange.tw,
    items: [
      { name: "Husky (Pre-commit hooks)", status: "completed" },
      { name: "ESLint + Prettier", status: "completed" },
      { name: "GitHub Actions CI/CD", status: "in-progress" },
      { name: "Docker + Kubernetes", status: "planned" },
      { name: "Monitoreo (Sentry)", status: "planned" },
      { name: "Gestión de Sprints (Jira)", status: "planned" }
    ]
  },
  {
    phase: "Fase 5: Producción & Escalabilidad",
    status: "completed",
    icon: Cloud,
    colorHex: colorMap.cyan.hex,
    colorTw: colorMap.cyan.tw,
    items: [
      { name: "Despliegue en Vercel", status: "completed" },
      { name: "Base de Datos en Producción", status: "completed" },
      { name: "CDN y Optimización", status: "completed" },
      { name: "Firebase Storage", status: "completed" },
      { name: "Backup y Recuperación", status: "planned" }
    ]
  }
]

export const productionGoals: ProductionGoal[] = [
  { name: "Documentación API Completa", icon: FileText, status: "planned" },
  { name: "Gestión de Sprints (Jira)", icon: Target, status: "planned" },
  { name: "App Performance Monitoring", icon: Monitor, status: "planned" }
]

export const getColorHex = (color: string) => {
  return colorMap[color as keyof typeof colorMap]?.hex || "#000000"
}