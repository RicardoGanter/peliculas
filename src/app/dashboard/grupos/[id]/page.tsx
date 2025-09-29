import { redirect } from 'next/navigation'

import { getMoviesAction } from '@/server/pelis/get-pelis'
import { auth } from '@/lib/auth'

import { MoviesClient } from './components/movies-client'

interface PageProps {
  params: Promise<{ [key: string]: string }>
}

const page = async ({ params }: PageProps)=>{
  const { id } = await params
  const session = await auth()

  if (!session?.user?.id) {
    redirect('/login')
  }

  const result = await getMoviesAction({
    groupId: id,
    userId: session.user.id,
    page: 1,
    limit: 50 // Get more movies for client-side filtering
  })
  const moviesData = result.data || { movies: [], page: 1, limit: 50 }

  // Transform data to match expected types
  const transformedMovies = moviesData.movies.map((movie) => ({
    ...movie,
    description: movie.description || undefined,
    year: movie.year || undefined,
    imageUrl: movie.imageUrl || undefined,
    createdAt: movie.createdAt?.toISOString()
  }))

  return(
    <div className="w-full px-4 py-8">
      <h1 className="text-2xl font-bold mb-6 text-primary">Películas del Grupo</h1>
      <MoviesClient
        initialMovies={transformedMovies}
        groupId={id}
        userId={session.user.id}
      />
    </div>
  )
}

export default page