import { Suspense } from "react"
import { Sparkles, Users, Crown, Zap } from "lucide-react"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { getGroupsAction } from "@/server/groups/get-groups"
import { Skeleton } from "@/components/ui/skeleton"
import { EnhancedFilterGroup } from "@/app/aplicacion/grupos/components/enhanced-filter-group"
import { EnhancedGroupCards } from "@/app/aplicacion/grupos/components/enhanced-group-cards"
import { auth } from "@/lib/auth"

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

interface GroupWithCreator {
  id: string
  name: string
  isPrivate: boolean
  creatorId: string
  createdAt: Date
  updatedAt: Date
  tags: string[]
  creator: {
    id: string
    name: string | null
    email: string | null
  }
  _count: {
    members: number
    movies: number
  }
}

const page = async ({ searchParams }: PageProps) => {
  const searchParamsResolved = await searchParams
  const generos = typeof searchParamsResolved.generos === "string" ? searchParamsResolved.generos : undefined
  const search = typeof searchParamsResolved.search === "string" ? searchParamsResolved.search : undefined
  const type = typeof searchParamsResolved.type === "string" ? searchParamsResolved.type : undefined
  const pageParam = typeof searchParamsResolved.page === "string" ? searchParamsResolved.page : undefined
  const session = await auth()
  const groupsData = await getGroupsAction({
    search: search || undefined,
    tags: generos || undefined,
    groupType: type || undefined,
    page: parseInt(pageParam || "1"),
    limit: 10,
    userId: session?.user.id
  })
  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="flex flex-col items-start mb-4 gap-3">
        <h2 className="text-3xl text-primary"> Grupos disponibles </h2>
        <p className=" text-sm text-foreground">Descubre y únete a comunidades increíbles</p>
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
      {/* <GroupsList searchParams={validatedParams} /> */}
    </div>
  )
}

export default page