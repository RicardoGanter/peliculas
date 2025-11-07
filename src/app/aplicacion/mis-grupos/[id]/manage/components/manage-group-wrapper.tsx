"use client"

import { useEffect, useState, useCallback } from "react"
import { useAction } from "next-safe-action/hooks"
import { useSearchParams } from "next/navigation"

import { getGroupDetailsAction } from "@/server/groups/get-group-details"

import { ManageGroupClient } from "./manage-group-client"

interface Group {
  id: string
  name: string
  description?: string
  groupType: string
  isPrivate: boolean
  creatorId: string
  backgroundColor?: string | null
  backgroundImage?: string | null
  password?: string | null
  passwordHint?: string | null
  _count?: {
    members: number
    movies: number
  }
  _originalMemberCount?: number
  members: Array<{
    userId: string
    role: string
    joinedAt: Date
    bannedUntil: Date | null
    isPermanentlyBanned?: boolean
    user: {
      id: string
      name?: string | null
      email: string | null
    }
  }>
}

interface ManageGroupWrapperProps {
  groupId: string
  sessionUserId: string
}

export const ManageGroupWrapper = ({ groupId, sessionUserId }: ManageGroupWrapperProps) => {
  const [group, setGroup] = useState<Group | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [debouncedSearch, setDebouncedSearch] = useState("")
  const [initialLoad, setInitialLoad] = useState(true)
  const searchParams = useSearchParams()

  const { execute } = useAction(getGroupDetailsAction, {
    onSuccess: (result) => {
      if (result.data) {
        setGroup(result.data)
      }
      setLoading(false)
      setInitialLoad(false)
    },
    onError: (error) => {
      setError(error.error.serverError || "Error al cargar el grupo")
      setLoading(false)
      setInitialLoad(false)
    }
  })

  // Cargar datos iniciales desde URL
  useEffect(() => {
    const searchFromUrl = searchParams.get("search") || ""
    setSearchTerm(searchFromUrl)
    setDebouncedSearch(searchFromUrl)

    if (groupId && sessionUserId && initialLoad) {
      setLoading(true)
      execute({ groupId, search: searchFromUrl })
    } else if (!groupId || !sessionUserId) {
      setError("Parámetros inválidos")
      setLoading(false)
      setInitialLoad(false)
    }
  }, [groupId, sessionUserId, searchParams, execute, initialLoad])

  // Debouncing del search term (similar al filtro de grupos - 750ms)
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchTerm)
    }, 750)
    return () => clearTimeout(handler)
  }, [searchTerm])

  // Ejecutar búsqueda cuando cambie el debounced search
  useEffect(() => {
    if (debouncedSearch !== (searchParams.get("search") || "")) {
      // Actualizar URL sin navegación completa
      const params = new URLSearchParams(searchParams.toString())
      if (debouncedSearch.trim()) {
        params.set("search", debouncedSearch.trim())
      } else {
        params.delete("search")
      }
      window.history.replaceState(null, "", `?${params.toString()}`)

      // Ejecutar búsqueda solo si hay un cambio real y no es carga inicial
      if (groupId && sessionUserId && !initialLoad) {
        execute({ groupId, search: debouncedSearch.trim() })
      }
    }
  }, [debouncedSearch, groupId, sessionUserId, searchParams, execute, initialLoad])

  const handleSearchChange = useCallback((value: string) => {
    setSearchTerm(value)
  }, [])
  
  if (error) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Error</h2>
          <p className="text-muted-foreground">{error}</p>
        </div>
      </div>
    )
  }

  // Si no hay datos pero tampoco está cargando inicialmente, mostrar componente con datos vacíos
  const groupData: Group = group || {
    id: groupId,
    name: "Cargando...",
    description: "",
    groupType: "NEUTRAL",
    isPrivate: false,
    creatorId: "",
    backgroundColor: null,
    backgroundImage: null,
    password: null,
    passwordHint: null,
    _count: { members: 0, movies: 0 },
    members: [],
    _originalMemberCount: 0
  }

  return (
    <ManageGroupClient
      group={groupData}
      sessionUserId={sessionUserId}
      searchTerm={searchTerm}
      onSearchChange={handleSearchChange}
      onGroupUpdate={setGroup}
    />
  )
}