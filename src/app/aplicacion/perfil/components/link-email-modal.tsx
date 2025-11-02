"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { linkEmailAction } from "@/server/user/link-email"
import { toast } from "sonner"
import { Mail } from "lucide-react"

interface User {
  id: string
  name: string | null
  email: string | null
  image: string | null
  createdAt: Date
  role: string
  password?: string | null
}

interface LinkEmailModalProps {
  user: User
}

export function LinkEmailModal({ user }: LinkEmailModalProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)
  const [canResendAt, setCanResendAt] = useState<number>(0)

  const emailSchema = z.object({
    email: z
      .string()
      .min(1, "El email es requerido")
      .email("Email inválido")
      .max(254, "Email demasiado largo"),
  })

  const emailForm = useForm<{ email: string }>({
    resolver: zodResolver(emailSchema),
    defaultValues: { email: "" },
  })

  const handleLinkEmail = async (data: { email: string }) => {
    setIsUpdating(true)
    emailForm.clearErrors("email")

    try {
      const result = await linkEmailAction({ email: data.email })
      console.log("📥 Resultado del Server Action:", result)

      if (result?.data?.status === "success") {
        toast.success(result.data.message)
        setIsOpen(false) // ✅ solo se cierra en éxito
        emailForm.reset()
        setCanResendAt(result.data.canResendAt || 0)
        return
      }

      // ❌ Error controlado por status
      switch (result?.data?.status) {
      case "email_exists":
        emailForm.setError("email", { message: "Este correo ya está vinculado a otra cuenta." })
        break
      case "unauthorized":
        emailForm.setError("email", { message: "No estás autorizado para realizar esta acción." })
        break
      case "not_found":
        emailForm.setError("email", { message: "Usuario no encontrado." })
        break
      case "server_error":
      default:
        emailForm.setError("email", { message: "Error al vincular el email. Intenta nuevamente." })
        break
      }
    } catch (error) {
      console.error("💥 Error inesperado:", error)
      emailForm.setError("email", { message: "Error de conexión con el servidor." })
    } finally {
      setIsUpdating(false)
    }
  }

  if (user.email && !user.email.includes("@unknown.unknown")) {
    return null
  }

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        setIsOpen(open)
        if (open) {
          emailForm.reset()
          setCanResendAt(0)
        }
      }}
    >
      <DialogTrigger asChild>
        <Button variant="outline" className="flex items-center gap-2">
          <Mail className="w-4 h-4" />
          Vincular Email
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Vincular Email</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Ingresa tu email para recibir un enlace de verificación. Una vez verificado, podrás iniciar sesión con ambos métodos.
          </p>

          <Form {...emailForm}>
            <FormField
              control={emailForm.control}
              name="email"
              render={({ field, fieldState }) => (
                <FormItem>
                  <FormLabel>Correo electrónico</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="ejemplo@dominio.com" />
                  </FormControl>
                  <FormMessage>{fieldState.error?.message}</FormMessage>
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-3 mt-4">
              <Button variant="outline" onClick={() => setIsOpen(false)} disabled={isUpdating}>
                Cancelar
              </Button>
              <Button
                onClick={emailForm.handleSubmit(handleLinkEmail)}
                disabled={isUpdating || Date.now() < canResendAt}
              >
                {isUpdating
                  ? "Enviando..."
                  : Date.now() < canResendAt
                    ? `Reenviar en ${Math.ceil((canResendAt - Date.now()) / 1000)}s`
                    : "Enviar Email de Verificación"}
              </Button>
            </div>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  )
}
