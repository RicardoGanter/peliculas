import { ReactNode } from 'react'
import { IconType } from 'react-icons/lib'
import { SiPnpm, SiNextdotjs, SiTypescript, SiMongodb, SiTailwindcss, SiFirebase, SiVercel, SiGit } from 'react-icons/si'
import { FaShieldAlt } from 'react-icons/fa'

export interface TechItem {
	name: string
	logo: IconType
}

export const techStackData: TechItem[] = [
  {
    name: 'Next.js',
    logo: SiNextdotjs
  },
  {
    name: 'Tailwind CSS',
    logo: SiTailwindcss
  },
  {
    name: 'TypeScript',
    logo: SiTypescript
  },
  {
    name: 'Prisma + MongoDB',
    logo: SiMongodb
  },
  {
    name: 'PNPM',
    logo: SiPnpm
  },
  {
    name: 'shadcn/ui',
    logo: SiNextdotjs // Using Next.js as placeholder
  },
  {
    name: 'Firebase',
    logo: SiFirebase
  },
  {
    name: 'Zod',
    logo: FaShieldAlt // Using shield as placeholder
  },
  {
    name: 'Vercel',
    logo: SiVercel
  },
  {
    name: 'Git',
    logo: SiGit
  },
  {
    name: 'Turbopack',
    logo: SiNextdotjs // Using Next.js as placeholder
  }
]