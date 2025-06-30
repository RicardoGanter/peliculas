import { Suspense } from 'react'
import { redirect } from 'next/navigation'
import { getServerSession } from 'next-auth' 
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Search, Users, Calendar, Lock, Globe, Sparkles } from 'lucide-react'
import { MultiSelect } from '@/components/ui/multi-select'
import { SearchParams, searchParamsSchema } from '@/server/schema/schema-group'
import { getGroupsAction } from '@/server/group/get-groups'
import { Skeleton } from '@/components/ui/skeleton'
import { FilterGroup } from '@/components/group/filter-group'
import { GroupCards } from '@/components/card-group/indext'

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



// Componente de lista de grupos
// async function GroupsList({ searchParams }: { searchParams: SearchParams }) {
//   const result = await getGroupsAction(searchParams)
  
//   if (!result?.data) {
//     return (
//       <div className="text-center py-8">
//         <p className="text-gray-500">Error al cargar los grupos</p>
//       </div>
//     )
//   }
  
//   const { groups, total, page, totalPages } = result.data
  
//   if (groups.length === 0) {
//     return (
//       <div className="text-center py-8">
//         <p className="text-gray-500">No se encontraron grupos</p>
//       </div>
//     )
//   }
  
//   return (
//     <div className="space-y-6">
//       <div className="flex items-center justify-between">
//         <p className="text-sm text-gray-600">
//           Mostrando {groups.length} de {total} grupos
//         </p>
//         <p className="text-sm text-gray-600">
//           Página {page} de {totalPages}
//         </p>
//       </div>
      
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {groups.map((group) => (
//           <GroupCard key={group.id} group={group} />
//         ))}
//       </div>
      
//       {totalPages > 1 && (
//         <div className="flex justify-center gap-2 mt-8">
//           {page > 1 && (
//             <Button variant="outline" asChild>
//               <a href={`/grupo?${new URLSearchParams({ 
//                 ...searchParams, 
//                 page: (page - 1).toString() 
//               }).toString()}`}>
//                 Anterior
//               </a>
//             </Button>
//           )}
          
//           {page < totalPages && (
//             <Button variant="outline" asChild>
//               <a href={`/grupo?${new URLSearchParams({ 
//                 ...searchParams, 
//                 page: (page + 1).toString() 
//               }).toString()}`}>
//                 Siguiente
//               </a>
//             </Button>
//           )}
//         </div>
//       )}
//     </div>
//   )
// }

// // Página principal

// {
//   searchParams: { [key: string]: string | string[] | undefined }
// }
//{
//   searchParams,
// }: 
const page = async () => {  
  // const validatedParams = searchParamsSchema.parse({
  //   search: typeof searchParams.search === 'string' ? searchParams.search : undefined,
  //   tags: typeof searchParams.tags === 'string' ? searchParams.tags : undefined,
  //   page: searchParams.page,
  //   limit: searchParams.limit,
  // })
  
  const groupsData = await getGroupsAction({
  search: undefined,
  tags: undefined, 
  page: 1,
  limit: 10
})
  console.log("serverrrr", groupsData.data)
  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Grupos de Películas
        </h1>
        <p className="text-gray-600">
          Encuentra y únete a grupos para descubrir nuevas películas
        </p>
      </div> */}
      <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                    Grupos disponibles
                  </h2>
                  <p className="text-gray-500 text-sm">Descubre y únete a comunidades increíbles</p>
                </div>
              </div>
      <div className="mb-8">
        {/* <GroupFilters searchParams={validatedParams} /> */}
        <FilterGroup/>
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
       <GroupCards groupsData={groupsData.data}/>
      </Suspense>
        {/* <GroupsList searchParams={validatedParams} /> */}
    </div>
  )
}

export default page