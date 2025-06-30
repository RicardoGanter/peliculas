import Link from "next/link"
import { Button } from "@/components/ui/button"
import { HeroSection } from "@/app/components/hero-section"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
// import { getCurrentUser } from "@/lib/auth"

export default async function HomePage() {
  const session = await getServerSession(authOptions)
  return (
    <div className="flex flex-col">
      {/* Header */}
      <header className="flex justify-between items-center p-6">
        <h1 className="text-3xl font-bold text-primary">MoviePlatform</h1>
      </header>
      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4">
        <div className="container mx-auto py-16">
          <HeroSection />
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-12">
             { session ?
                <Link href="/dashboard">
                  <Button size="lg" variant={"default"} className="w-full sm:w-auto">
                    Ir al Dashboard
                  </Button>
                </Link>
              : (
                <>
                  <Link href="/login">
                    <Button size="lg" variant={"default"} className="sm:w-auto">
                      Iniciar Sesión
                    </Button>
                  </Link>
                  <Link href="/register">
                    <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                      Crear Cuenta
                    </Button>
                  </Link>
                </>
              )
             }
          </div>
        </div>
      </main>
    </div>
  )
}