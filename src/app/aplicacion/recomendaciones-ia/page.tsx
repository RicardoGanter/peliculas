import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

import { AIRecommendationsClient } from "./components/ai-recommendations-client"
import { AIEditButton } from "./components/ai-edit-button"
import { getAIUserPreferences } from "@/server/ai/ai-preferences-actions"
import { getAIMovieRatings } from "@/server/ai/ai-ratings-actions"
import { getDailyUsage } from "@/server/ai/get-daily-usage"

export default async function AIRecommendationsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const session = await auth()

  if (!session?.user?.id) {
    redirect("/login")
  }

  // Check if user has completed setup
  const preferences = await getAIUserPreferences(session.user.id)
  const movieRatings = await getAIMovieRatings(session.user.id)
  const dailyUsage = await getDailyUsage(session.user.id)

  const hasCompletedSetup = !!(preferences && (movieRatings.length >= 9 || preferences.currentStep === "completed"))

  // If not completed setup, redirect to setup
  if (!hasCompletedSetup) {
    redirect("/aplicacion/recomendaciones-ia/setup")
  }

  // Parse pagination params
  const params = await searchParams
  const page = Math.max(1, parseInt((params.page as string) || "1"))
  const count = Math.min(50, Math.max(1, parseInt((params.count as string) || "10"))) // Max 50 per page
  const search = (params.search as string) || ""
  const ratings = (params.ratings as string)?.split(",") || []

  return (
    <div>
      <div className="w-full px-4 py-8 xl:max-w-7xl xl:mx-auto">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <AIEditButton userId={session.user.id} />
          </div>

          <AIRecommendationsClient
            userId={session.user.id}
            hasCompletedSetup={hasCompletedSetup}
            initialRatings={movieRatings}
            initialDailyUsage={dailyUsage}
            page={page}
            count={count}
            search={search}
            ratings={ratings}
          />
        </div>
      </div>
    </div>
  )
}