import { Suspense } from "react" 
// import { getCurrentUser } from "@/lib/current-user"
// import { MovieCard } from "@/components/movie-card"
// import { SearchForm } from "@/components/search-form"
import { Card, CardContent } from "@/components/ui/card"
import { MovieCard } from "@/components/card-pelis/card-pelis";
// interface PageProps {
//   searchParams: {
//     [key: string]: string | string[] | undefined
//   }
// }
// { searchParams }: PageProps

export default async function HomePage() {
  // const user = await getCurrentUser()
  // const movies = await getMovies(searchParams, user?.id)

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">🎬 Descubre Películas Increíbles</h1>
          <p className="text-gray-300 text-lg">Explora, comenta y califica las mejores películas de la comunidad</p>
        </div>

        <Suspense fallback={<div className="text-white">Cargando búsqueda...</div>}>
          {/* <SearchForm /> */}
        </Suspense>
<MovieCard/>
        <div className="mt-8">
          {/* {movies.length === 0 ? (
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="text-center py-12">
                <h3 className="text-xl font-semibold text-white mb-2">No se encontraron películas</h3>
                <p className="text-gray-400">
                  {searchParams.search || searchParams.genre
                    ? "Intenta con otros términos de búsqueda"
                    : "Únete a grupos para ver más películas"}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          )} */}
        </div>
      </div>
    </div>
  )
}