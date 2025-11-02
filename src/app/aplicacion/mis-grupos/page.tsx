import { Suspense } from "react"
import Link from "next/link"
import { Film, Users } from "lucide-react"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
interface SearchParamsType {
  generos?: string
  search?: string
  type?: string
  page?: string
}
import { getMyGroupsAction } from "@/server/groups/get-my-groups"
import { Skeleton } from "@/components/ui/skeleton"
import { EnhancedFilterGroup } from "@/app/aplicacion/grupos/components/enhanced-filter-group"
import { EnhancedGroupCards } from "@/app/aplicacion/grupos/components/enhanced-group-cards"
import { CreateGroupDialog } from "@/app/aplicacion/grupos/components/create-group"
import { auth } from "@/lib/auth"


const page = async ({ searchParams }: { searchParams: Promise<SearchParamsType> }) => {
  const { generos, search, type, page: pageParam } = await searchParams
  const session = await auth()
  const groupsData = await getMyGroupsAction({
    search: search || undefined,
    tags: generos || undefined,
    groupType: type || undefined,
    page: pageParam ? parseInt(pageParam) : 1,
    limit: 10,
    userId: session?.user.id
  })

  // Check if user has no groups
  const hasNoGroups = !groupsData.data?.groups || groupsData.data.groups.length === 0

  if (hasNoGroups) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="flex flex-col items-start mb-4 gap-3">
          <h2 className="text-3xl text-primary"> Mis Grupos </h2>
          <p className=" text-sm text-foreground">Gestiona los grupos en los que eres miembro</p>
        </div>

        {/* Empty state */}
        <div className="flex flex-col items-center justify-center py-16 px-4">
          <div className="text-center space-y-6 max-w-md">
            <div className="mx-auto w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center">
              <Film className="w-12 h-12 text-primary" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-foreground">
                No estás unido a ningún grupo
              </h3>
              <p className="text-muted-foreground">
                Únete a grupos existentes o crea el tuyo propio para empezar a compartir películas con otros cinéfilos.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full">
              <Button asChild className="flex-1">
                <Link href="/aplicacion/grupos">
                  <Users className="w-4 h-4 mr-2" />
                  Explorar Grupos
                </Link>
              </Button>

              <CreateGroupDialog currentUserId={session?.user.id} />
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="flex flex-col items-start mb-4 gap-3">
        <h2 className="text-3xl text-primary"> Mis Grupos </h2>
        <p className=" text-sm text-foreground">Gestiona los grupos en los que eres miembro</p>
      </div>
      <div className="mb-8">
        <EnhancedFilterGroup currentUserId={session?.user.id} />
      </div>
      <Suspense fallback={
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <div className="space-y-2">
                  <Skeleton className="h-5 w-2/3" />
                  <Skeleton className="h-3 w-1/3" />
                  <div className="flex gap-2 mt-2">
                    <Skeleton className="h-4 w-10" />
                    <Skeleton className="h-4 w-14" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Skeleton className="h-3 w-1/2 mb-3" />
                <Skeleton className="h-8 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      }>
        <EnhancedGroupCards
          groupsData={groupsData.data}
          currentUserId={session?.user.id}
        />
      </Suspense>
    </div>
  )
}

export default page