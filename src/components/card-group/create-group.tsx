"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { z } from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog" 
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Upload, Lock, ImageIcon, Palette, AlertCircle } from "lucide-react"
import { HexColorPicker } from "react-colorful"

const groupSchema = z.object({
  name: z.string().min(3, "El nombre debe tener al menos 3 caracteres"),
  description: z.string().min(1, "La descripción es obligatoria"),
  password: z.string().min(1, "La contraseña es obligatoria"),
  passwordHint: z.string().optional(),
  backgroundColor: z.string().optional(),
  backgroundImage: z.string().optional(),
})

type GroupForm = z.infer<typeof groupSchema>

export function CreateGroupDialog() {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("color")
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isValid },
    reset,
  } = useForm<GroupForm>({
    resolver: zodResolver(groupSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      description: "",
      password: "",
      passwordHint: "",
      backgroundColor: "#1e293b",
      backgroundImage: "",
    },
  })

  const backgroundColor = watch("backgroundColor")
  const backgroundImage = watch("backgroundImage")

  const onSubmit = async (data: GroupForm) => {
    setError(null)
    setIsLoading(true)
    try {
      const response = await   
      if (!response.ok) throw new Error(resData.error || "Error al crear el grupo")
      setOpen(false)
      reset()
      router.refresh()
      router.push(`/groups/${resData.id}`)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Upload className="w-4 h-4 mr-2" />
          Crear Grupo
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Crear Nuevo Grupo</DialogTitle>
          <DialogDescription>
            Crea un grupo privado para compartir películas con amigos o comunidades específicas.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6 py-4">
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="grid gap-3">
            <label htmlFor="name" className="font-medium">
              Nombre del grupo
            </label>
            <Input
              id="name"
              placeholder="Ej: Cinéfilos Nocturnos"
              {...register("name")}
            />
            {errors.name && (
              <p className="text-xs text-red-500">{errors.name.message}</p>
            )}
          </div>

          <div className="grid gap-3">
            <label htmlFor="description" className="font-medium">
              Descripción
            </label>
            <Textarea
              id="description"
              placeholder="Describe el propósito del grupo..."
              {...register("description")}
              className="min-h-[100px]"
            />
            {errors.description && (
              <p className="text-xs text-red-500">{errors.description.message}</p>
            )}
          </div>

          <div className="grid gap-3">
            <label htmlFor="password" className="font-medium">
              Contraseña del grupo
            </label>
            <Input
              id="password"
              type="password"
              placeholder="Contraseña para unirse al grupo"
              {...register("password")}
            />
            {errors.password && (
              <p className="text-xs text-red-500">{errors.password.message}</p>
            )}
          </div>

          <div className="grid gap-3">
            <label htmlFor="passwordHint" className="font-medium">
              Pista de la contraseña (opcional)
            </label>
            <Input
              id="passwordHint"
              placeholder="Ej: El nombre de la película que vimos juntos"
              {...register("passwordHint")}
            />
            <p className="text-xs text-muted-foreground">
              Esta pista será visible para cualquiera que intente unirse al grupo.
            </p>
          </div>

          <div className="grid gap-3">
            <label className="font-medium">
              Fondo del grupo
            </label>
            <Tabs defaultValue="color" value={activeTab} onValueChange={setActiveTab}>
              <TabsList>
                <TabsTrigger value="color">
                  <Palette className="w-4 h-4 mr-2" />
                  Color
                </TabsTrigger>
                <TabsTrigger value="image">
                  <ImageIcon className="w-4 h-4 mr-2" />
                  Imagen
                </TabsTrigger>
              </TabsList>
              <TabsContent value="color" className="mt-4">
                <div className="flex flex-col items-center gap-4">
                  <HexColorPicker
                    color={backgroundColor}
                    onChange={(color) => setValue("backgroundColor", color, { shouldValidate: true })}
                  />
                  <div className="flex items-center gap-2">
                    <div
                      className="w-8 h-8 rounded-full border"
                      style={{ backgroundColor: backgroundColor }}
                    />
                    <Input
                      value={backgroundColor}
                      onChange={(e) => setValue("backgroundColor", e.target.value, { shouldValidate: true })}
                      className="w-32"
                    />
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="image" className="mt-4">
                <div className="space-y-4">
                  <Input
                    placeholder="URL de la imagen de fondo"
                    value={backgroundImage}
                    onChange={(e) => setValue("backgroundImage", e.target.value, { shouldValidate: true })}
                  />
                  {backgroundImage && (
                    <div className="relative h-32 rounded-md overflow-hidden">
                      <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${backgroundImage})` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    </div>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          <Alert>
            <Lock className="h-4 w-4" />
            <AlertDescription>
              Todos los grupos son privados y requieren contraseña para unirse.
            </AlertDescription>
          </Alert>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline" type="button">
                Cancelar
              </Button>
            </DialogClose>
            <Button
              type="submit"
              disabled={!isValid || isLoading}
            >
              {isLoading ? (
                <>
                  <span className="animate-spin mr-2">⏳</span> Creando...
                </>
              ) : (
                "Crear Grupo"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
