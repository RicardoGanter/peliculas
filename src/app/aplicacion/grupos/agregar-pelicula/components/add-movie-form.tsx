"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Film, X, Search } from "lucide-react"
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"

import { createMovieAction } from "../../../../../server/pelis/create-movie"

const movieSchema = z.object({
  title: z.string().min(1, "El título es requerido"),
  description: z.string().optional(),
  year: z.string().optional().refine(
    (val) => !val || (!isNaN(Number(val)) && Number(val) >= 1888 && Number(val) <= new Date().getFullYear()),
    "El año debe ser un número válido entre 1888 y " + new Date().getFullYear()
  ),
  imageUrl: z.string().url("URL de imagen inválida").optional().or(z.literal("")),
  links: z.array(z.string().url("Cada enlace debe ser una URL válida")).optional(),
  groupId: z.string().min(1, "Debes seleccionar un grupo"),
})

type MovieFormData = z.infer<typeof movieSchema>

interface Group {
  id: string
  name: string
  description: string
}

interface IMDBMovie {
  "#TITLE": string
  "#YEAR": number
  "#AKA": string
  "#IMG_POSTER": string
  "#ACTORS"?: string
  "#IMDB_ID"?: string
}

interface AddMovieFormProps {
  userId: string
  preselectedGroupId?: string
  initialGroups?: Group[]
}

export const AddMovieForm = ({ userId, preselectedGroupId, initialGroups = [] }: AddMovieFormProps) => {
  const [groups] = useState<Group[]>(initialGroups)
  const [imagePreview, setImagePreview] = useState<string>("")
  const [links, setLinks] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [titleLength, setTitleLength] = useState(0)
  const [descriptionLength, setDescriptionLength] = useState(0)
  const [mode, setMode] = useState<"manual" | "automatic">("manual")
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<IMDBMovie[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [selectedMovie, setSelectedMovie] = useState<IMDBMovie | null>(null)
  const router = useRouter()

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    control,
    formState: { errors },
  } = useForm<MovieFormData>({
    resolver: zodResolver(movieSchema),
    defaultValues: {
      groupId: preselectedGroupId || "",
      year: new Date().getFullYear().toString(),
    },
  })

  const watchedImageUrl = watch("imageUrl")

  useEffect(() => {
    if (watchedImageUrl && watchedImageUrl.trim()) {
      setImagePreview(watchedImageUrl.trim())
    } else {
      setImagePreview("")
    }
  }, [watchedImageUrl])

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      return
    }

    setIsSearching(true)
    try {
      const response = await fetch(`https://imdb.iamidiotareyoutoo.com/search?q=${encodeURIComponent(searchQuery.trim())}`)
      if (!response.ok) {
        throw new Error("Error al buscar películas")
      }
      const data = await response.json()
      setSearchResults(data.description || [])
    } catch (error) {
      console.error("Search error:", error)
      toast.error("Error al buscar películas")
      setSearchResults([])
    } finally {
      setIsSearching(false)
    }
  }

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, "") // Remove special characters
      .replace(/\s+/g, "-") // Replace spaces with hyphens
  }

  const selectMovie = (movie: IMDBMovie) => {
    const yearMatch = movie["#AKA"].match(/\(([^)]+)\)/)
    const extractedYear = yearMatch ? yearMatch[1] : movie["#YEAR"].toString()

    setSelectedMovie(movie)
    setValue("title", movie["#TITLE"])
    setValue("year", extractedYear)
    setValue("description", "") // Don"t auto-fill description
    setValue("imageUrl", movie["#IMG_POSTER"])
    setTitleLength(movie["#TITLE"].length)
    setDescriptionLength(0)

    // Generate Gnula search URL
    const gnulaSearch = generateSlug(movie["#TITLE"])

    // Add multiple streaming URLs automatically - Gnula first for Spanish content
    const streamingUrls = [
      `https://gnula.nu/?s=${gnulaSearch}`, // Gnula search - Spanish content
      `https://vidsrc.net/embed/movie/${movie["#IMDB_ID"]}`, // Low ads, good quality
      `https://player.smashy.stream/movie/${movie["#IMDB_ID"]}`, // Spanish subtitles
      `https://www.2embed.cc/embed/${movie["#IMDB_ID"]}`, // Multiple sources
      `https://www.imdb.com/title/${movie["#IMDB_ID"]}` // IMDB page
    ]
    setLinks(streamingUrls) // Replace existing links with streaming URLs

    setSearchResults([])
    setSearchQuery("")
  }

  const removeSelectedMovie = () => {
    setSelectedMovie(null)
    setValue("title", "")
    setValue("year", new Date().getFullYear().toString())
    setValue("description", "")
    setValue("imageUrl", "")
    setTitleLength(0)
    setDescriptionLength(0)
    setLinks([]) // Clear streaming links
  }

  const onSubmit = async (data: MovieFormData) => {
    if (Object.keys(errors).length > 0) {
      return
    }

    setIsLoading(true)
    try {
      const filteredLinks = links.filter((link) => link.trim() !== "")
      const formData = new FormData()
      formData.append("title", data.title)
      if (data.description) {formData.append("description", data.description)}
      if (data.year) {formData.append("year", data.year)}
      if (data.imageUrl) {formData.append("imageUrl", data.imageUrl)}
      filteredLinks.forEach((link) => formData.append("links", link))
      formData.append("groupId", data.groupId)
      formData.append("publisherId", userId)

      const result = await createMovieAction(formData)

      if (result) {
        router.push(`/aplicacion/grupos/${data.groupId}`)
      } else {
        alert("Error desconocido al crear la película")
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Error desconocido"
      toast.error(`Error al crear la película: ${errorMessage}`)
    } finally {
      setIsLoading(false)
    }
  }

  const addLink = () => {
    setLinks([...links, ""])
  }

  const removeLink = (index: number) => {
    setLinks(links.filter((_, i) => i !== index))
  }

  const updateLink = (index: number, value: string) => {
    const newLinks = [...links]
    newLinks[index] = value
    setLinks(newLinks)
  }

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Image Preview Section - Compact - Only in Manual Mode */}
      {mode === "manual" && (
        <div className="lg:w-80 lg:flex-shrink-0">
          <Card className="w-full">
            <CardContent className="p-4">
              <div className="space-y-4">
                <Label className="text-sm font-medium text-center block">Vista Previa del Póster</Label>

                {/* Image Preview - Simple */}
                <div className="relative aspect-[2/3] w-full max-h-64 lg:max-h-none flex items-center justify-center">
                  {imagePreview ? (
                    <Image
                      src={imagePreview}
                      alt="Vista previa del póster"
                      width={200}
                      height={300}
                      className="rounded-lg border shadow-sm object-cover w-full h-full"
                      unoptimized={true}
                      onError={(e) => {
                        e.currentTarget.src = "/placeholder-movie.jpg"
                      }}
                    />
                  ) : (
                    <div className="w-full h-full bg-muted rounded-lg border-2 border-dashed flex flex-col items-center justify-center">
                      <Film className="w-8 h-8 text-muted-foreground mb-2" />
                      <p className="text-xs text-muted-foreground text-center">
                        Vista previa del póster
                      </p>
                    </div>
                  )}
                </div>

                {/* URL Input */}
                <div className="space-y-2">
                  <Label htmlFor="imageUrl" className="text-sm text-center block">URL del Póster</Label>
                  <Input
                    id="imageUrl"
                    placeholder="https://ejemplo.com/póster.jpg"
                    {...register("imageUrl")}
                    onChange={(e) => setValue("imageUrl", e.target.value)}
                  />
                  {errors.imageUrl && (
                    <p className="text-sm text-red-500 text-center">{errors.imageUrl.message}</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Form Fields Section */}
      <div className="flex-1">
        <Card className="h-full">
          <CardContent className="p-6 h-full flex flex-col">
            {/* Mode Switch */}
            <div className="flex items-center space-x-2 mb-6">
              <Label htmlFor="mode-switch">Modo Manual</Label>
              <Switch
                id="mode-switch"
                checked={mode === "automatic"}
                onCheckedChange={(checked) => setMode(checked ? "automatic" : "manual")}
              />
              <Label htmlFor="mode-switch">Modo Automático</Label>
            </div>

            {mode === "automatic" && (
              <div className="space-y-4 mb-6">
                <div className="flex gap-2">
                  <Input
                    placeholder="Buscar película en IMDB..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                    className="flex-1"
                  />
                  <Button
                    type="button"
                    onClick={handleSearch}
                    disabled={isSearching}
                    size="default"
                    className="px-3"
                  >
                    <Search className="w-4 h-4" />
                  </Button>
                </div>

                {searchResults.length > 0 && (
                  <div className="max-h-96 overflow-y-auto space-y-2">
                    <div className="text-sm font-medium text-muted-foreground mb-2">Resultados de búsqueda:</div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-3">
                      {searchResults.map((movie, index) => (
                        <Card
                          key={index}
                          className="p-3 cursor-pointer 2xl:p-4"
                          onClick={() => selectMovie(movie)}
                        >
                          <div className="flex gap-3">
                            <div className="flex-shrink-0">
                              {movie["#IMG_POSTER"] ? (
                                <Image
                                  src={movie["#IMG_POSTER"]}
                                  alt={movie["#TITLE"]}
                                  width={168}
                                  height={208}
                                  className="w-24 h-28 sm:w-32 sm:h-40 2xl:w-42 2xl:h-52 object-cover rounded-md border"
                                  unoptimized={true}
                                  onError={(e) => {
                                    e.currentTarget.src = "/placeholder-movie.jpg"
                                  }}
                                />
                              ) : (
                                <div className="w-24 h-28 sm:w-32 sm:h-40 2xl:w-42 2xl:h-52 bg-background rounded-md border flex items-center justify-center">
                                  <Film className="w-4 h-4 sm:w-6 sm:h-6 2xl:w-8 2xl:h-8 text-muted-foreground" />
                                </div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold text-sm 2xl:text-base line-clamp-2">{movie["#TITLE"]}</h4>
                              <p className="text-xs 2xl:text-sm text-muted-foreground mt-1">Año: {movie["#YEAR"]}</p>
                              {movie["#ACTORS"] && (
                                <p className="text-xs 2xl:text-sm text-muted-foreground line-clamp-1 mt-1">
                                  {movie["#ACTORS"]}
                                </p>
                              )}
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                {selectedMovie && (
                  <Card className="p-4">
                    <div className="flex items-center gap-4">
                      {selectedMovie["#IMG_POSTER"] ? (
                        <Image
                          src={selectedMovie["#IMG_POSTER"]}
                          alt={selectedMovie["#TITLE"]}
                          width={128}
                          height={160}
                          className="w-32 h-40 object-cover rounded-md border"
                          unoptimized={true}
                          onError={(e) => {
                            e.currentTarget.src = "/placeholder-movie.jpg"
                          }}
                        />
                      ) : (
                        <div className="w-32 h-40 bg-muted rounded-md border flex items-center justify-center">
                          <Film className="w-8 h-8 text-muted-foreground" />
                        </div>
                      )}
                      <div className="flex-1">
                        <h4 className="font-semibold">{selectedMovie["#TITLE"]}</h4>
                        <p className="text-sm text-muted-foreground">
                          Año: {(() => {
                            const yearMatch = selectedMovie["#AKA"].match(/\(([^)]+)\)/)
                            return yearMatch ? yearMatch[1] : selectedMovie["#YEAR"].toString()
                          })()}
                        </p>
                        {selectedMovie["#ACTORS"] && (
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            Actores: {selectedMovie["#ACTORS"]}
                          </p>
                        )}
                        <div className="text-xs text-muted-foreground mt-2">
                          ✅ Película seleccionada - URLs de streaming generadas
                        </div>
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={removeSelectedMovie}
                        className="text-destructive hover:text-destructive border-destructive/20"
                      >
                        <X className="w-4 h-4 mr-1" />
                        Quitar
                      </Button>
                    </div>
                  </Card>
                )}
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Group Selection */}
              <div className="space-y-2">
                <Label htmlFor="groupId">Grupo *</Label>
                <Controller
                  name="groupId"
                  control={control}
                  render={({ field }) => (
                    <Select
                      value={field.value || ""}
                      onValueChange={field.onChange}
                      disabled={!!preselectedGroupId}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona un grupo" />
                      </SelectTrigger>
                      <SelectContent>
                        {groups.map((group) => (
                          <SelectItem key={group.id} value={group.id}>
                            {group.name}
                          </SelectItem>
                        ))}
                        {groups.length === 0 && (
                          <div className="px-2 py-1.5 text-sm text-muted-foreground">
                            No hay grupos disponibles
                          </div>
                        )}
                      </SelectContent>
                    </Select>
                  )}
                />
                {errors.groupId && (
                  <p className="text-sm text-red-500">{errors.groupId.message}</p>
                )}
              </div>

              {/* Movie Title - Only in Manual Mode */}
              {mode === "manual" && (
                <div className="space-y-2">
                  <Label htmlFor="title">Título de la Película *</Label>
                  <Input
                    id="title"
                    placeholder="Ej: El Padrino"
                    {...register("title")}
                    onChange={(e) => {
                      setTitleLength(e.target.value.length)
                      register("title").onChange(e)
                    }}
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{titleLength}/70 caracteres</span>
                  </div>
                  {errors.title && (
                    <p className="text-sm text-red-500">{errors.title.message}</p>
                  )}
                </div>
              )}

              {/* Movie Description */}
              <div className="space-y-2">
                <Label htmlFor="description">Descripción</Label>
                <Textarea
                  id="description"
                  placeholder="Breve descripción de la película..."
                  rows={4}
                  {...register("description")}
                  onChange={(e) => {
                    setDescriptionLength(e.target.value.length)
                    register("description").onChange(e)
                  }}
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{descriptionLength}/1000 caracteres</span>
                </div>
                {errors.description && (
                  <p className="text-sm text-red-500">{errors.description.message}</p>
                )}
              </div>

              {/* Movie Year - Only in Manual Mode */}
              {mode === "manual" && (
                <div className="space-y-2">
                  <Label htmlFor="year">Año de Estreno</Label>
                  <Input
                    id="year"
                    type="number"
                    placeholder="2024"
                    min="1888"
                    max={new Date().getFullYear()}
                    {...register("year")}
                  />
                  {errors.year && (
                    <p className="text-sm text-red-500">{errors.year.message}</p>
                  )}
                </div>
              )}

              {/* Links */}
              <div className="space-y-2 flex flex-col">
                <Label>Enlaces (opcional)</Label>
                {links.map((link, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      placeholder="https://ejemplo.com/pelicula"
                      value={link}
                      onChange={(e) => updateLink(index, e.target.value)}
                    />
                    <Button type="button" variant="outline" size="sm" onClick={() => removeLink(index)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
                <Button type="button" variant="outline" onClick={addLink}>
                  Agregar Enlace
                </Button>
              </div>

              {/* Submit Button */}
              <div className="flex gap-4 pt-4">
                <Button type="submit" disabled={isLoading} className="flex-1">
                  {isLoading ? "Publicando..." : "Publicar Película"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                >
                  Cancelar
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}