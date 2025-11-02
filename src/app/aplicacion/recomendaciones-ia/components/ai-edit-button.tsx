"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Settings, Sparkles } from "lucide-react"
import { toast } from "sonner"
import { saveAIPreferences, getAIUserPreferences } from "@/server/ai/ai-preferences-actions"

interface AIEditButtonProps {
  userId: string
}

const PERSONALITIES = [
  {
    id: "CINEPHILE" as const,
    name: "Cinéfilo Apasionado",
    description: "Te cuento todo sobre la película: dirección, cinematografía, simbolismo... ¡Soy un experto!",
    icon: "🎬"
  },
  {
    id: "FUNNY" as const,
    name: "Divertido y Ligero",
    description: "¡Hago recomendaciones con humor! Si te gusta reírte mientras ves películas, soy tu IA.",
    icon: "😂"
  },
  {
    id: "CONCISE" as const,
    name: "Directo al Grano",
    description: "Soy breve y preciso. Te digo lo esencial sin rodeos.",
    icon: "🎯"
  },
  {
    id: "THRILLING" as const,
    name: "Emocionante y lleno de suspenso",
    description: "¡Te mantengo en vilo! Mis recomendaciones están llenas de emoción y misterio.",
    icon: "🎭"
  }
]

const GENRES = [
  "Acción", "Comedia", "Crimen", "Drama", "Terror", "Misterio", "Romance", "Suspenso", "Ciencia Ficción"
]

export const AIEditButton = ({ userId }: AIEditButtonProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedPersonality, setSelectedPersonality] = useState("")
  const [selectedGenres, setSelectedGenres] = useState<string[]>([])
  const [customPrompt, setCustomPrompt] = useState("")
  const [useCustomPrompt, setUseCustomPrompt] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingPrefs, setIsLoadingPrefs] = useState(false)

  // Load current preferences when dialog opens
  useEffect(() => {
    if (isOpen) {
      loadCurrentPreferences()
    }
  }, [isOpen, userId])

  const loadCurrentPreferences = async () => {
    setIsLoadingPrefs(true)
    try {
      const preferences = await getAIUserPreferences(userId)
      if (preferences) {
        setSelectedPersonality(preferences.personality)
        setSelectedGenres(preferences.favoriteGenres || [])
        setCustomPrompt(preferences.customPrompt || "")
        setUseCustomPrompt(!!preferences.customPrompt)
      }
    } catch (error) {
      console.error("Error loading preferences:", error)
    } finally {
      setIsLoadingPrefs(false)
    }
  }

  const handleSave = async () => {
    if (selectedGenres.length === 0) {
      toast.error("Selecciona al menos un género")
      return
    }

    if (useCustomPrompt && (!customPrompt || customPrompt.trim().length === 0)) {
      toast.error("Ingresa un prompt personalizado")
      return
    }

    if (customPrompt && customPrompt.length > 250) {
      toast.error("El prompt no puede exceder 250 caracteres")
      return
    }

    setIsLoading(true)
    try {
      await saveAIPreferences({
        userId,
        personality: useCustomPrompt ? "CINEPHILE" : (selectedPersonality as "CINEPHILE" | "FUNNY" | "CONCISE" | "THRILLING"),
        favoriteGenres: selectedGenres,
        customPrompt: useCustomPrompt && customPrompt ? customPrompt : undefined,
        currentStep: "completed"
      })

      toast.success("Preferencias de IA actualizadas")
      setIsOpen(false)
      // Optionally refresh the page to show updated recommendations
      window.location.reload()
    } catch (error) {
      console.error("Error updating AI preferences:", error)
      toast.error("Error actualizando preferencias")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Settings className="w-4 h-4 mr-2" />
          Editar IA
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            Configurar IA de Recomendaciones
          </DialogTitle>
        </DialogHeader>

        {isLoadingPrefs ? (
          <div className="flex items-center justify-center py-8">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
              <p className="text-sm text-muted-foreground">Cargando preferencias...</p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* MODO PERSONALIZADO */}
            <div className="flex items-center justify-between p-4 border rounded-lg bg-muted/50">
              <div>
                <Label className="text-base font-semibold">Modo Personalizado</Label>
                <p className="text-sm text-muted-foreground">
                  Crea tu propia personalidad para la IA en lugar de usar las predefinidas
                </p>
              </div>
              <Switch
                checked={useCustomPrompt}
                onCheckedChange={(checked) => {
                  setUseCustomPrompt(checked)
                  if (!checked) {
                    setCustomPrompt("")
                  }
                }}
              />
            </div>
  
            {/* PERSONALIDAD */}
            {useCustomPrompt ? (
              /* PROMPT PERSONALIZADO */
              <div>
                <Label htmlFor="customPrompt" className="text-base font-semibold mb-3 block">
                  Personalidad Personalizada
                  <span className="text-sm font-normal text-muted-foreground ml-2">
                    ({customPrompt.length}/250 caracteres)
                  </span>
                </Label>
                <Textarea
                  id="customPrompt"
                  placeholder="Describe cómo quieres que se exprese la IA. Por ejemplo: "Háblame como un crítico de cine experimentado, usa lenguaje técnico pero accesible, y sé sarcástico con las películas malas"..."
                  value={customPrompt}
                  onChange={(e) => {
                    if (e.target.value.length <= 250) {
                      setCustomPrompt(e.target.value)
                    }
                  }}
                  onPaste={(e) => {
                    // Allow paste but still enforce character limit
                    const pastedText = e.clipboardData.getData("text")
                    const newValue = customPrompt + pastedText
                    if (newValue.length > 250) {
                      e.preventDefault()
                      const truncated = newValue.substring(0, 250)
                      setCustomPrompt(truncated)
                      toast.error("Texto truncado a 250 caracteres")
                    }
                  }}
                  className="min-h-[100px] resize-none"
                  required={useCustomPrompt}
                />
                <p className="text-xs text-muted-foreground mt-2">
                  Define exactamente cómo quieres que la IA se comunique y exprese sus opiniones.
                </p>
              </div>
            ) : (
              /* PERSONALIDAD PREDEFINIDA */
              <div>
                <Label className="text-base font-semibold mb-3 block">Personalidad de la IA</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {PERSONALITIES.map((personality) => (
                    <div
                      key={personality.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-all hover:shadow-md ${
                        selectedPersonality === personality.id ? "ring-2 ring-primary border-primary" : ""
                      }`}
                      onClick={() => setSelectedPersonality(personality.id)}
                    >
                      <div className="text-center">
                        <div className="text-2xl mb-2">{personality.icon}</div>
                        <h4 className="font-semibold text-sm mb-1">{personality.name}</h4>
                        <p className="text-xs text-muted-foreground">{personality.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
  
            {/* GÉNEROS */}
            <div>
              <Label className="text-base font-semibold mb-3 block">Géneros Favoritos</Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {GENRES.map((genre) => (
                  <Button
                    key={genre}
                    variant={selectedGenres.includes(genre) ? "default" : "outline"}
                    size="sm"
                    onClick={() => {
                      setSelectedGenres((prev) =>
                        prev.includes(genre)
                          ? prev.filter((g) => g !== genre)
                          : [...prev, genre]
                      )
                    }}
                    className="h-auto py-2 text-xs"
                  >
                    {genre}
                  </Button>
                ))}
              </div>
            </div>

            {/* BOTONES */}
            <div className="flex justify-end gap-3 pt-4">
              <Button variant="outline" onClick={() => setIsOpen(false)}>
              Cancelar
              </Button>
              <Button
                onClick={handleSave}
                disabled={isLoading || selectedGenres.length === 0}
              >
                {isLoading ? "Guardando..." : "Guardar Cambios"}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}