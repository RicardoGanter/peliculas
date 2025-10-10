'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'

export const RedirectButton = () => {
  return (
    <Link href="/aplicacion" passHref>
      <Button>
        Ir a la app
      </Button>
    </Link>
  )
}