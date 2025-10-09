import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-card/20 flex items-center justify-center px-4">
      <div className="text-center space-y-6 max-w-md">
        <div className="text-6xl">😢</div>
        <h1 className="text-4xl font-bold text-primary">404</h1>
        <h2 className="text-2xl font-semibold text-foreground">Página no encontrada</h2>
        <p className="text-muted-foreground">
          Lo sentimos, la página que buscas no se encuentra.
        </p>
        <Link href="/">
          <Button size="lg" className="mt-4">
            Volver al inicio
          </Button>
        </Link>
      </div>
    </div>
  )
}