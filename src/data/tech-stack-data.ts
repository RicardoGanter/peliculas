import { SiNextdotjs, SiTailwindcss, SiTypescript, SiMongodb, SiPnpm, SiFirebase, SiVercel, SiGit } from "react-icons/si"
import { FaShieldAlt } from "react-icons/fa"

export interface TechItem {
	name: string
	logo: React.ComponentType<{ className?: string }>
}

export const techStackData: TechItem[] = [
  {
    name: "Next.js",
    logo: SiNextdotjs
  },
  {
    name: "Tailwind CSS",
    logo: SiTailwindcss
  },
  {
    name: "TypeScript",
    logo: SiTypescript
  },
  {
    name: "Prisma + MongoDB",
    logo: SiMongodb
  },
  {
    name: "PNPM",
    logo: SiPnpm
  },
  {
    name: "shadcn/ui",
    logo: SiNextdotjs
  },
  {
    name: "Firebase",
    logo: SiFirebase
  },
  {
    name: "Zod",
    logo: FaShieldAlt
  },
  {
    name: "Vercel",
    logo: SiVercel
  },
  {
    name: "Git",
    logo: SiGit
  },
  {
    name: "Turbopack",
    logo: SiNextdotjs
  }
]