import { ReactNode } from 'react'
import { IconType } from 'react-icons/lib'
import { SiPnpm, SiNextdotjs, SiTypescript, SiMongodb, SiTailwindcss } from 'react-icons/si'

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
    name: 'MongoDB',
    logo: SiMongodb
  },
  {
    name: 'PNPM',
    logo: SiPnpm
  }
]