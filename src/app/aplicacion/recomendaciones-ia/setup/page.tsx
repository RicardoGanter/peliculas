import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"

import { AISetupClient } from "./components/ai-setup-client"
import { getAIUserPreferences } from "@/server/ai/ai-preferences-actions"
import { getAIMovieRatings } from "@/server/ai/ai-ratings-actions"

export default async function AISetupPage() {
  const session = await auth()

  if (!session?.user?.id) {
    redirect("/login")
  }

  // Check if user has already completed setup
  const preferences = await getAIUserPreferences(session.user.id)
  const ratings = await getAIMovieRatings(session.user.id)

  const hasCompletedSetup = !!(preferences && (ratings.length >= 9 || preferences.currentStep === "completed"))

  // If already completed, redirect to main recommendations
  if (hasCompletedSetup) {
    redirect("/aplicacion/recomendaciones-ia")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-card/20">
      <div className="w-full px-4 py-8 xl:max-w-7xl xl:mx-auto">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-primary">Configuración de IA</h1>
            <p className="text-muted-foreground mt-2">
              Configura tu perfil de IA para obtener recomendaciones personalizadas
            </p>
          </div>

          <AISetupClient
            userId={session.user.id}
            initialPreferences={preferences}
            initialRatings={ratings}
          />
        </div>
      </div>
    </div>
  )
}