import { redirect } from 'next/navigation'

import { auth } from '@/lib/auth'
import { getMyGroupsAction } from '@/server/groups/get-my-groups'

import { AddMovieForm } from '../../agregar-pelicula/components/add-movie-form'

interface Group {
  id: string
  name: string
  title: string
  description: string
}

const AddMovieWithGroupPage = async ({ params }: { params: { id: string } }) => {
  const { id } = await params
  const session = await auth()

  if (!session?.user?.id) {
    redirect('/login')
  }

  // Fetch groups on the server side
  let groups: Group[] = []
  try {
    const result = await getMyGroupsAction({ userId: session.user.id })
    if (result?.data?.groups) {
      groups = result.data.groups.map((group: Group) => ({
        id: group.id,
        name: group.name,
        title: group.title || group.name,
        description: group.description
      }))
    }
  } catch (error) {
    console.error('Error fetching groups:', error)
  }

  return (
    <div className="container mx-auto py-8 max-w-2xl">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Agregar Nueva Película</h1>
          <p className="text-muted-foreground mt-2">
            Completa los detalles de la película que quieres agregar a este grupo
          </p>
        </div>

        <AddMovieForm userId={session.user.id} preselectedGroupId={id} initialGroups={groups} />
      </div>
    </div>
  )
}

export default AddMovieWithGroupPage