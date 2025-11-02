import { redirect } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Users, Settings } from "lucide-react"

import { getMoviesAction } from "@/server/pelis/get-pelis"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { Button } from "@/components/ui/button"

import { MoviesClient } from "./components/movies-client"

interface PageProps {
  params: Promise<{ [key: string]: string }>
}

const page = async ({ params }: PageProps)=>{
  const { id } = await params
  const session = await auth()

  if (!session?.user?.id) {
    redirect("/login")
  }

  // Fetch group details
  const group = await prisma.group.findUnique({
    where: { id },
    select: {
      name: true,
      backgroundColor: true,
      creator: {
        select: {
          id: true,
          name: true
        }
      },
      _count: {
        select: {
          members: true
        }
      }
    }
  })

  if (!group) {
    redirect("/aplicacion/grupos")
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
      {/* Group header */}
      <div
        className="mb-6 p-4 rounded-lg text-white"
        style={{
          background: `linear-gradient(to bottom, rgba(0,0,0,0.8), ${group.backgroundColor || "#1c5bc0"})`
        }}
      >
        <div className="mt-6 mb-4 flex items-center justify-between">
          <Link href="/aplicacion/grupos" className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Volver a grupos
          </Link>
          {group.creator.id === session.user.id && (
            <Button asChild variant="outline" size="sm">
              <Link href={`/aplicacion/mis-grupos/${id}/manage`}>
                <Settings className="w-4 h-4 mr-2" />
                Editar
              </Link>
            </Button>
          )}
        </div>
        <div>
          <h1 className="text-2xl font-bold mb-2">{group.name}</h1>
          <p className="text-sm opacity-90">Creado por {group.creator?.name || "Usuario"}</p>
          <div className="flex items-center gap-2 mt-1">
            <Users className="w-4 h-4" />
            <span className="text-sm">{group._count.members} Miembros</span>
          </div>
        </div>
      </div>

      <MoviesClient
        initialMovies={transformedMovies}
        groupId={id}
        userId={session.user.id}
      />
    </div>
  )
}

export default page