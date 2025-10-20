'use client'

import Link from 'next/link'
import { cn } from '@/lib/utils'

export const RedirectButton = ({ className }: { className?: string }) => {
  return (
    <Link href="/aplicacion" passHref>
      <button className={cn('bg-secondary py-1 px-4 lg:px-16 rounded-full cursor-pointer border-1 border-secondary-foreground/50 hover:bg-secondary/90 focus:bg-secondary/70 hidden md:block', className)}>
        Unirse ahora
      </button>
    </Link>
  )
}