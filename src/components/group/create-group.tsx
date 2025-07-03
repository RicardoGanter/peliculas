"use client"

import { useRouter } from "next/navigation"
import { useTransition, useState, useEffect } from "react"
import { z } from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog"
import { HexColorPicker } from "react-colorful"
import { Switch } from "@/components/ui/switch"
import { FaLock, FaEye, FaEyeSlash, FaInfoCircle } from "react-icons/fa" 
import { TagName } from "@/generated/prisma"
import { useUser } from "@/app/user-context"

// Schema sincronizado con backend
const formSchema = z.object({
  name: z.string().min(3, "Nombre debe tener al menos 3 caracteres"),
  title: z.string().min(2, "Título debe tener al menos 2 caracteres"),
  description: z.string().min(5, "Descripción debe tener al menos 5 caracteres"),
  password: z.string().min(4, "Contraseña debe tener al menos 4 caracteres"),
  confirmPassword: z.string().min(4, "Confirmar contraseña es requerido"),
  passwordHint: z.string().optional(),
  backgroundColor: z.string().optional(),
  backgroundImage: z.string().optional(),
  useImageBackground: z.boolean(),
  tags: z.array(z.nativeEnum(TagName)).min(1, "Debe seleccionar al menos un tag"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Las contraseñas no coinciden",
  path: ["confirmPassword"],
})
type FormType = z.infer<typeof formSchema>


// Tipo para enviar al backend (sin confirmPassword)
type BackendPayload = Omit<FormType, 'confirmPassword' | 'useImageBackground'>

export function CreateGroupDialog() {
  
  const { user } = useUser()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [isPending, startTransition] = useTransition()
  const [hasGroup, setHasGroup] = useState( user?.hasGroup || false)
  console.log(hasGroup)
  const tagsList = Object.values(TagName) 

  const [toast, setToast] = useState<{ 
    type: "success" | "error"
    message: string 
  } | null>(null)

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
    reset,
  } = useForm<FormType>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      title: "",
      description: "",
      password: "",
      confirmPassword: "",
      backgroundColor: "#1e293b",
      backgroundImage: "",
      useImageBackground: false,
      passwordHint: "",
      tags: [],
    },
  })

  const useImage = watch("useImageBackground")
  const bgColor = watch("backgroundColor")
  const bgImage = watch("backgroundImage")
  const selectedTags = watch("tags") || []

  const onSubmit = async (formData: FormType) => {
    // Preparar payload para backend (sin confirmPassword y useImageBackground)
    const { confirmPassword, useImageBackground, ...payload }: FormType = formData
    
    startTransition(async () => {
      try {
        const res = await fetch("/api/groups/group", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        })
        const result = await res.json()
        
        if (result.success) {
          setToast({
            type: "success",
            message: result.message || "¡Grupo creado exitosamente!"
          })
          
          reset()
          
          setTimeout(() => {
            setOpen(false)
            if (result.data?.id) {
              router.push(`/dashboard/grupos/${result.data.id}`)
            }
            router.refresh()
          }, 1500)
        } else {
          setToast({
            type: "error",
            message: result.message || "No se pudo crear el grupo. Por favor, intente nuevamente."
          })
        }
      } catch (error) {
        console.error("Error al crear el grupo:", error)
        setToast({
          type: "error",
          message: error instanceof Error ? error.message : "Ocurrió un error inesperado al crear el grupo"
        })
      }
    })
  }

  // Auto-cerrar toast
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000)
      return () => clearTimeout(timer)
    }
  }, [toast])

  const toggleTag = (tag: TagName) => {
    if (selectedTags.includes(tag)) {
      setValue(
        "tags",
        selectedTags.filter((t) => t !== tag),
        { shouldValidate: true }
      )
    } else {
      setValue("tags", [...selectedTags, tag], { shouldValidate: true })
    }
  }

  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
          <Button 
            disabled={hasGroup}
            className={hasGroup ? "opacity-50" : ""}
            title={hasGroup ? "Ya tienes un grupo creado" : ""}
          >
            Crear Grupo
          </Button>
        </DialogTrigger>
        <DialogContent className="w-[400px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Crear Nuevo Grupo</DialogTitle>
            <DialogDescription>
              Completa los datos para crear un grupo con fondo personalizado.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 relative">
            {/* Loading overlay */}
            {isPending && (
              <div className="absolute inset-0 bg-white/80 flex items-center justify-center rounded-lg z-10">
                <div className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                  <span>Creando grupo...</span>
                </div>
              </div>
            )}

            {/* Nombre */}
            <div>
              <label className="block mb-1 font-medium">Nombre del grupo</label>
              <Input placeholder="Nombre" {...register("name")} />
              {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
            </div>

            {/* Título */}
            <div>
              <label className="block mb-1 font-medium">Título del grupo</label>
              <Input placeholder="Título" {...register("title")} />
              {errors.title && <p className="text-sm text-red-500">{errors.title.message}</p>}
            </div>

            {/* Descripción */}
            <div>
              <label className="block mb-1 font-medium">Descripción</label>
              <Textarea
                placeholder="Descripción del grupo"
                {...register("description")}
                rows={3}
              />
              {errors.description && (
                <p className="text-sm text-red-500">{errors.description.message}</p>
              )}
            </div>

            {/* Tags */}
            <div>
              <label className="block mb-1 font-medium">Tags</label>
              <div className="flex flex-wrap gap-2">
                {tagsList.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag as TagName)}
                    className={`px-3 py-1 rounded-full border ${
                      selectedTags.includes(tag)
                        ? "bg-blue-600 text-white"
                        : "bg-gray-200 text-gray-800"
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
              {errors.tags && <p className="text-sm text-red-500">{errors.tags.message}</p>}
            </div>

            {/* Contraseña */}
            <div className="relative">
              <label className="block mb-1 font-medium flex items-center gap-1">
                <FaLock className="w-4 h-4 fill-current" /> Contraseña
              </label>
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Contraseña"
                {...register("password")}
              />
              <button
                type="button"
                className="absolute right-2 top-[38px] text-gray-500 hover:text-gray-700"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
                aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
              >
                {showPassword ? <FaEyeSlash className="w-5 h-5" /> : <FaEye className="w-5 h-5" />}
              </button>
              {errors.password && (
                <p className="text-sm text-red-500">{errors.password.message}</p>
              )}
            </div>

            {/* Repetir Contraseña */}
            <div className="relative">
              <label className="block mb-1 font-medium flex items-center gap-1">
                <FaLock className="w-4 h-4 fill-current" /> Repetir Contraseña
              </label>
              <Input
                type={showConfirm ? "text" : "password"}
                placeholder="Repetir Contraseña"
                {...register("confirmPassword")}
              />
              <button
                type="button"
                className="absolute right-2 top-[38px] text-gray-500 hover:text-gray-700"
                onClick={() => setShowConfirm(!showConfirm)}
                tabIndex={-1}
                aria-label={showConfirm ? "Ocultar contraseña" : "Mostrar contraseña"}
              >
                {showConfirm ? <FaEyeSlash className="w-5 h-5" /> : <FaEye className="w-5 h-5" />}
              </button>
              {errors.confirmPassword && (
                <p className="text-sm text-red-500">{errors.confirmPassword.message}</p>
              )}
            </div>

            {/* Pista */}
            <div className="relative">
              <label className="block mb-1 font-medium flex items-center gap-1">
                <FaInfoCircle className="w-4 h-4 fill-current" /> Pista de la Contraseña (opcional)
              </label>
              <Input placeholder="Pista para la contraseña" {...register("passwordHint")} />
            </div>

            {/* Switch fondo imagen/color */}
            <div className="flex items-center gap-2">
              <Switch
                checked={useImage}
                onCheckedChange={(checked) => setValue("useImageBackground", checked)}
              />
              <label className="select-none">Usar imagen de fondo</label>
            </div>

            {/* Selector de fondo */}
            {!useImage ? (
              <div>
                <label className="block mb-1 font-medium">Color de fondo</label>
                <HexColorPicker
                  color={bgColor || "#1e293b"}
                  onChange={(color) => setValue("backgroundColor", color)}
                />
                <Input
                  className="mt-2"
                  value={bgColor}
                  onChange={(e) => setValue("backgroundColor", e.target.value)}
                />
              </div>
            ) : (
              <div>
                <label className="block mb-1 font-medium">URL imagen de fondo</label>
                <Input placeholder="https://" {...register("backgroundImage")} />
                {bgImage && (
                  <img
                    src={bgImage}
                    alt="Preview imagen fondo"
                    className="mt-2 max-h-40 w-full object-contain rounded"
                    onError={(e) => {
                      ;(e.target as HTMLImageElement).src = ""
                    }}
                  />
                )}
              </div>
            )}

            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline" type="button" disabled={isPending}>
                  Cancelar
                </Button>
              </DialogClose>
              <Button type="submit" disabled={isPending}>
                {isPending ? "Creando..." : "Crear"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Toast básico */}
      {toast && (
        <div
          className={`fixed bottom-4 left-1/2 transform -translate-x-1/2 px-4 py-2 rounded shadow-lg z-50 ${
            toast.type === "success" ? "bg-green-600 text-white" : "bg-red-600 text-white"
          }`}
        >
          {toast.message}
        </div>
      )}
    </>
  )
}