"use client"

import { useEffect, useState } from "react"
import { Check, X, Filter, Users, Crown, Zap, Shield } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { TagName } from "@/generated/prisma"
import { getHasGroupAction } from "@/server/groups/get-hasGroup"

import { CreateGroupDialog } from "./create-group"

const generos = Object.values(TagName)

type GroupType = "ABIERTO" | "INDEPENDIENTE" | "COMUNITARIO"

const groupTypes: { value: GroupType; label: string; icon: React.ReactNode; color: string }[] = [
  {
    value: "ABIERTO",
    label: "Abierto",
    icon: <Shield className="w-4 h-4" />,
    color: "bg-blue-500"
  },
  {
    value: "INDEPENDIENTE",
    label: "Independiente",
    icon: <Zap className="w-4 h-4" />,
    color: "bg-red-500"
  },
  {
    value: "COMUNITARIO",
    label: "Comunitario",
    icon: <Crown className="w-4 h-4" />,
    color: "bg-green-500"
  }
]

export const EnhancedFilterGroup = ({ currentUserId }: { currentUserId?: string }) => {
  const [selectedGeneros, setSelectedGeneros] = useState<string[]>([])
  const [selectedGroupTypes, setSelectedGroupTypes] = useState<GroupType[]>([])
  const [debouncedSearch, setDebouncedSearch] = useState<string>()
  const [searchTerm, setSearchTerm] = useState("")
  const [hasGroup, setHasGroup] = useState(false)

  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {
    const generosFromUrl: string[] = searchParams.get("generos")?.split(",") || []
    const groupTypesFromUrl: string[] = searchParams.get("type")?.split(",") || []
    const searchFromUrl = searchParams.get("search") || ""

    // Filter only valid group types
    const validGroupTypes = groupTypesFromUrl.filter((type: string) =>
      ["ABIERTO", "INDEPENDIENTE", "COMUNITARIO"].includes(type)
    ) as GroupType[]

    setSelectedGeneros(generosFromUrl)
    setSelectedGroupTypes(validGroupTypes)
    setSearchTerm(searchFromUrl)
  }, [])

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchTerm)
    }, 750)
    return () => clearTimeout(handler)
  }, [searchTerm])

  useEffect(() => {
    const fetchHasGroup = async () => {
      if (currentUserId) {
        try {
          const result = await getHasGroupAction({ currentUserId })
          if (result?.data) {
            setHasGroup(result.data.hasGroup)
          }
        } catch (error) {
          console.error("Error fetching hasGroup:", error)
        }
      }
    }
    if (currentUserId) {
      fetchHasGroup()
    }
  }, [currentUserId])


  useEffect(() => {
    const params = new URLSearchParams()
    if (debouncedSearch) {params.set("search", debouncedSearch)}
    if (selectedGeneros.length > 0) {params.set("generos", selectedGeneros.join(","))}
    if (selectedGroupTypes.length > 0) {params.set("type", selectedGroupTypes.join(","))}
    router.push(`?${params.toString()}`)
  }, [debouncedSearch, selectedGeneros, selectedGroupTypes])

  const toggleGenero = (genero: string) => {
    setSelectedGeneros((prev: string[]) =>
      prev.includes(genero)
        ? prev.filter((g: string) => g !== genero)
        : [...prev, genero]
    )
  }

  const removeGenero = (genero: string) => {
    setSelectedGeneros((prev) => prev.filter((g) => g !== genero))
  }

  const toggleGroupType = (type: GroupType) => {
    setSelectedGroupTypes((prev: GroupType[]) =>
      prev.includes(type)
        ? prev.filter((t: GroupType) => t !== type)
        : [...prev, type]
    )
  }

  const removeGroupType = (type: GroupType) => {
    setSelectedGroupTypes((prev) => prev.filter((t) => t !== type))
  }

  return (
    <div className="space-y-4">
      {/* Barra de búsqueda y filtros */}
      <div className="flex flex-wrap gap-4 items-center">
        <div className="flex-1 min-w-[200px]">
          <Input
            placeholder="Buscar grupos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full"
          />
        </div>

        {/* Filtro por géneros */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="flex items-center gap-2">
              <Filter className="w-4 h-4" />
              Géneros {selectedGeneros.length > 0 && `(${selectedGeneros.length})`}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56">
            {generos.map((genero: string) => (
              <DropdownMenuItem
                key={genero}
                onClick={() => toggleGenero(genero)}
                className="flex items-center justify-between cursor-pointer"
              >
                <span>{genero}</span>
                {selectedGeneros.includes(genero) && (
                  <Check className="h-4 w-4" />
                )}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Filtro por tipo de grupo */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="flex items-center gap-2">
              {selectedGroupTypes.length > 0 ? (
                <>
                  <Users className="w-4 h-4" />
                  Tipos ({selectedGroupTypes.length})
                </>
              ) : (
                <>
                  <Users className="w-4 h-4" />
                  Tipo de Grupo
                </>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56">
            <DropdownMenuItem
              onClick={() => setSelectedGroupTypes([])}
              className="flex items-center justify-between cursor-pointer"
            >
              <span>Todos los tipos</span>
              {selectedGroupTypes.length === 0 && <Check className="h-4 w-4" />}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            {groupTypes.map((type) => (
              <DropdownMenuItem
                key={type.value}
                onClick={() => toggleGroupType(type.value)}
                className="flex items-center justify-between cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  {type.icon}
                  <span>{type.label}</span>
                </div>
                {selectedGroupTypes.includes(type.value) && <Check className="h-4 w-4" />}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        {!hasGroup && (
          <CreateGroupDialog
            currentUserId={currentUserId}
            onGroupCreated={() => {
              console.log("onGroupCreated called, setting hasGroup to true")
              setHasGroup(true)
            }}
          />
        )}
      </div>

      {/* Tags y filtros seleccionados */}
      {(selectedGeneros.length > 0 || selectedGroupTypes.length > 0) && (
        <div className="flex flex-wrap gap-2">
          {/* Géneros seleccionados */}
          {selectedGeneros.map((genero) => (
            <Badge
              key={genero}
              variant="secondary"
              className="flex items-center gap-1 cursor-pointer hover:bg-destructive/20"
              onClick={() => removeGenero(genero)}
            >
              {genero}
              <X className="h-3 w-3 hover:text-red-500" />
            </Badge>
          ))}

          {/* Tipos de grupo seleccionados */}
          {selectedGroupTypes.map((type) => {
            const groupTypeData = groupTypes.find((t) => t.value === type)
            return (
              <Badge
                key={type}
                variant="secondary"
                className="flex items-center gap-1 cursor-pointer hover:bg-destructive/20"
                onClick={() => removeGroupType(type)}
              >
                {groupTypeData?.icon}
                {groupTypeData?.label}
                <X className="h-3 w-3 hover:text-red-500" />
              </Badge>
            )
          })}
        </div>
      )}
    </div>
  )
}