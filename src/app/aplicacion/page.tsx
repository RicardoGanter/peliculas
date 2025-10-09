import { redirect } from 'next/navigation'

import { getMostCommentedMoviesAction } from '@/server/pelis/get-most-commented-movies'
import { getTopCommentsWeekAction } from '@/server/pelis/get-top-comments-week'
import { getWorstCommentsWeekAction } from '@/server/pelis/get-worst-comments-week'
import { getTopGroupsAction } from '@/server/groups/get-top-groups'
import { generateRecommendationsAction } from '@/server/recommendations/generate-recommendations'
import { auth } from '@/lib/auth'

import { MoviesSection } from './components/movies-section'
import { TopCommentsSection } from './components/top-comments-section'
import { WorstCommentsSection } from './components/worst-comments-section'
import { RecommendationsSection } from './components/recommendations-section'

const DashboardPage = async () => {
  const session = await auth()

  if (!session?.user?.id) {
    redirect('/login')
  }

  const [moviesResult, topCommentsResult, worstCommentsResult, recommendationsResult] = await Promise.all([
    getMostCommentedMoviesAction({
      userId: session.user.id,
      limit: 9
    }),
    getTopCommentsWeekAction({
      userId: session.user.id,
      limit: 10
    }),
    getWorstCommentsWeekAction({
      userId: session.user.id,
      limit: 10
    }),
    generateRecommendationsAction({
      userId: session.user.id,
      forceRefresh: false // Volver a false después de probar
    }).catch(() => ({ data: { recommendations: [] } })) // Fallback if AI fails
  ])

  const { movies } = moviesResult.data || { movies: [] }
  const { comments: topComments } = topCommentsResult.data || { comments: [] }
  const { comments: worstComments } = worstCommentsResult.data || { comments: [] }
  const { recommendations } = recommendationsResult.data || { recommendations: [] }
  const safeRecommendations = Array.isArray(recommendations) ? recommendations as { title: string; description: string }[] : []

  // Transform data to match expected types
  const transformedMovies = movies.map((movie) => ({
    ...movie,
    description: movie.description || undefined,
    year: movie.year || undefined,
    imageUrl: movie.imageUrl || undefined,
    createdAt: movie.createdAt?.toISOString()
  }))

  // Transform top comments
  const transformedTopComments = topComments.map((comment) => ({
    ...comment,
    author: {
      ...comment.author,
      name: comment.author.name || undefined,
      image: comment.author.image || undefined
    },
    createdAt: comment.createdAt?.toISOString() || new Date().toISOString()
  }))

  // Transform worst comments
  const transformedWorstComments = worstComments.map((comment) => ({
    ...comment,
    author: {
      ...comment.author,
      name: comment.author.name || undefined,
      image: comment.author.image || undefined
    },
    createdAt: comment.createdAt?.toISOString() || new Date().toISOString()
  }))

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-card/20">
      <div className="w-full px-4 py-8 xl:max-w-7xl xl:mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-primary">Inicio</h1>

        <RecommendationsSection recommendations={safeRecommendations} />
        <MoviesSection movies={transformedMovies} userId={session.user.id} />
        <TopCommentsSection comments={transformedTopComments} userId={session.user.id} />
        <WorstCommentsSection comments={transformedWorstComments} userId={session.user.id} />
      </div>
    </div>
  )
}

export default DashboardPage