import { Suspense } from 'react'

import { Card, CardContent, CardHeader } from '@/components/ui/card'
interface SearchParamsType {
  generos?: string
  search?: string
  type?: string
  page?: string
}
import { getMyGroupsAction } from '@/server/groups/get-my-groups'
import { Skeleton } from '@/components/ui/skeleton'
import { EnhancedFilterGroup } from '@/app/aplicacion/grupos/components/enhanced-filter-group'
import { EnhancedGroupCards } from '@/app/aplicacion/grupos/components/enhanced-group-cards'
import { auth } from '@/lib/auth'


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