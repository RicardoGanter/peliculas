import {
  Code, Database, TestTube, FileText,
  Cloud, Monitor,  Zap, Target, Workflow,
  type LucideIcon,
} from 'lucide-react'

export interface RoadmapItem {
	phase: string
	status: 'completed' | 'planned'
	icon: LucideIcon
	items: {
		name: string
		status: 'completed' | 'planned'
	}[]
	color: string
}

export interface ProductionGoal {
	name: string
	icon: LucideIcon
	status: 'planned'
}

export const roadmapItems: RoadmapItem[] = [
  {
    phase: 'Fase 1: Frontend Completo',
    status: 'completed',
    icon: Code,
    items: [
      { name: 'Next.js + TypeScript', status: 'completed' },
      { name: 'Sistema de Autenticación', status: 'completed' },
      { name: 'UI/UX con Tailwind + shadcn', status: 'completed' },
      { name: 'Sistema de Personalización', status: 'planned' }
    ],
    color: 'from-green-500 to-emerald-500'
  },
  {
    phase: 'Fase 2: Backend & Base de Datos',
    status: 'completed',
    icon: Database,
    items: [
      { name: 'Server Actions + Safe Actions', status: 'completed' },
      { name: 'Base de Datos (Prisma + MongoDB)', status: 'completed' },
      { name: 'Autenticación JWT', status: 'completed' },
      { name: 'Validación de Datos (Zod)', status: 'completed' },
      { name: 'Integración de IA (OpenAI)', status: 'completed' }
    ],
    color: 'from-blue-500 to-cyan-500'
  },
  {
    phase: 'Fase 3: Testing & Calidad',
    status: 'planned',
    icon: TestTube,
    items: [
      { name: 'Unit Tests (Jest)', status: 'planned' },
      { name: 'E2E Tests (Cypress)', status: 'planned' },
      { name: 'Testing de Componentes', status: 'planned' },
      { name: 'Cobertura de Código', status: 'planned' }
    ],
    color: 'from-purple-500 to-pink-500'
  },
  {
    phase: 'Fase 4: DevOps & Calidad',
    status: 'completed',
    icon: Workflow,
    items: [
      { name: 'Husky (Pre-commit hooks)', status: 'completed' },
      { name: 'ESLint + Prettier', status: 'completed' },
      { name: 'GitHub Actions CI/CD', status: 'planned' },
      { name: 'Docker + Kubernetes', status: 'planned' },
      { name: 'Monitoreo (Sentry)', status: 'planned' },
      { name: 'Gestión de Sprints (Jira)', status: 'planned' }
    ],
    color: 'from-orange-500 to-red-500'
  },
  {
    phase: 'Fase 5: Producción & Escalabilidad',
    status: 'completed',
    icon: Cloud,
    items: [
      { name: 'Despliegue en Vercel', status: 'completed' },
      { name: 'Base de Datos en Producción', status: 'completed' },
      { name: 'CDN y Optimización', status: 'completed' },
      { name: 'Firebase Storage', status: 'completed' },
      { name: 'Backup y Recuperación', status: 'planned' }
    ],
    color: 'from-purple-500 to-indigo-500'
  }
]

export const productionGoals: ProductionGoal[] = [
  { name: 'Documentación API Completa', icon: FileText, status: 'planned' },
  { name: 'Gestión de Sprints (Jira)', icon: Target, status: 'planned' },
  { name: 'Firebase Integration', icon: Zap, status: 'planned' },
  { name: 'App Performance Monitoring', icon: Monitor, status: 'planned' }
]