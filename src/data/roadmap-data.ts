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
      { name: 'Sistema de Personalización', status: 'completed' }
    ],
    color: 'from-green-500 to-emerald-500'
  },
  {
    phase: 'Fase 2: Backend & Base de Datos',
    status: 'planned',
    icon: Database,
    items: [
      { name: 'API REST con Node.js', status: 'planned' },
      { name: 'Base de Datos (MongoDB)', status: 'planned' },
      { name: 'Autenticación JWT', status: 'planned' },
      { name: 'Validación de Datos', status: 'planned' }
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
    status: 'planned',
    icon: Workflow,
    items: [
      { name: 'Husky (Pre-commit hooks)', status: 'planned' },
      { name: 'ESLint + Prettier', status: 'planned' },
      { name: 'GitHub Actions CI/CD', status: 'planned' },
      { name: 'Docker + Kubernetes', status: 'planned' },
      { name: 'Monitoreo (Sentry)', status: 'planned' },
      { name: 'Gestión de Sprints (Jira)', status: 'planned' }
    ],
    color: 'from-orange-500 to-red-500'
  },
  {
    phase: 'Fase 5: Producción & Escalabilidad',
    status: 'planned',
    icon: Cloud,
    items: [
      { name: 'Despliegue en Vercel/AWS', status: 'planned' },
      { name: 'Base de Datos en Producción', status: 'planned' },
      { name: 'CDN y Optimización', status: 'planned' },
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