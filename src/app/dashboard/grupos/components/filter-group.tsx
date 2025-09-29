// "use client"
// import { useEffect, useState } from "react"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Badge } from "@/components/ui/badge"
// import { Check, X } from "lucide-react"
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu"
// import { useRouter, useSearchParams } from "next/navigation"
// import { CreateGroupDialog } from "./create-group"
// import { TagName } from "@/generated/prisma"

// const generos = Object.values(TagName)
// export const FilterGroup = () => {
//   const [selectedGeneros, setSelectedGeneros] = useState<string[]>([])
//   const [debouncedSearch, setDebouncedSearch] = useState<string>()
//   const [searchTerm, setSearchTerm] = useState("")
  
//   const router = useRouter()
//   const searchParams = useSearchParams()

// useEffect(() => {
//   const generosFromUrl: any = searchParams.get("generos")?.split(",") || []
//   const searchFromUrl = searchParams.get("search") || ""
//   setSelectedGeneros(generosFromUrl)
//   setSearchTerm(searchFromUrl)
// }, [])

// useEffect(() => {
//   const handler = setTimeout(() => {
//     setDebouncedSearch(searchTerm)
//   }, 750)
//   return () => clearTimeout(handler) 
// }, [searchTerm])

// useEffect(() => {
//   const params = new URLSearchParams()
//   if (debouncedSearch) params.set("search", debouncedSearch)
//   if (selectedGeneros.length > 0) params.set("generos", selectedGeneros.join(","))
//   router.push(`?${params.toString()}`)
// }, [debouncedSearch, selectedGeneros])

//   const toggleGenero = (genero:any) => {
//     setSelectedGeneros((prev:any) => 
//       prev.includes(genero) 
//         ? prev.filter((g:any) => g !== genero)
//         : [...prev, genero]
//     )
//   }

//   const removeGenero = (genero:any) => {
//     setSelectedGeneros(prev => prev.filter(g => g !== genero))
//   }

//   return (
//     <div className="space-y-4">
//       {/* Barra de búsqueda y botón crear */}
//       <div className="flex gap-4 items-center">
//         <div className="flex-1">
//           <Input
//             placeholder="Buscar grupos..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             className="w-full"
//           />
//         </div>
        
//         <DropdownMenu>
//           <DropdownMenuTrigger asChild>
//             <Button variant="outline">
//               Géneros {selectedGeneros.length > 0 && `(${selectedGeneros.length})`}
//             </Button>
//           </DropdownMenuTrigger>
//           <DropdownMenuContent className="w-56">
//             {generos.map((genero: any) => (
//               <DropdownMenuItem
//                 key={genero}
//                 onClick={() => toggleGenero(genero)}
//                 className="flex items-center justify-between cursor-pointer"
//               >
//                 <span>{genero}</span>
//                 {selectedGeneros.includes(genero) && (
//                   <Check className="h-4 w-4" />
//                 )}
//               </DropdownMenuItem>
//             ))}
//           </DropdownMenuContent>
//         </DropdownMenu>
//         {/* <CreateGroupPopover/> */}
//         <CreateGroupDialog/>
//         {/* <Button>
//           Crear Grupo
//         </Button> */}
//       </div>
//       {/* Tags seleccionados */}
//       {selectedGeneros.length > 0 && (
//         <div className="flex flex-wrap gap-2">
//           {selectedGeneros.map((genero) => (
//             <Badge
//               key={genero}
//               variant="secondary"
//               className="flex items-center gap-1 cursor-pointer"
//               onClick={() => removeGenero(genero)}
//             >
//               {genero}
//               <X className="h-3 w-3 hover:text-red-500" />
//             </Badge>
//           ))}
//         </div>
//       )}
//     </div>
//   )
// }