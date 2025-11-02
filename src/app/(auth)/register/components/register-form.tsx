"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { signIn } from "next-auth/react"
import { toast } from "sonner"
import { Loader2, User, Lock } from "lucide-react"
import { z } from "zod"
import { FcGoogle } from "react-icons/fc"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { createUserAction } from "@/server/user/create-user"

// Schema de validación
const registerSchema = z.object({
  name: z
    .string()
    .min(1, "El nombre es requerido")
    .min(3, "El nombre debe tener al menos 3 caracteres")
    .max(50, "El nombre no puede tener más de 50 caracteres"),
  password: z
    .string()
    .min(1, "La contraseña es requerida")
    .min(6, "La contraseña debe tener al menos 6 caracteres"),
  confirmPassword: z
    .string()
    .min(1, "Confirma tu contraseña"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Las contraseñas no coinciden",
  path: ["confirmPassword"],
})

type RegisterFormData = z.infer<typeof registerSchema>

// Tipos para el estado
type FormState = {
  status: "idle" | "loading" | "success" | "error"
  message: string
}

// Constantes
const FORM_MESSAGES = {
  SUCCESS: "Usuario registrado exitosamente",
  ERROR_USER_EXISTS: "El nombre de usuario ya existe",
  ERROR_SERVER: "Error interno del servidor. Inténtalo nuevamente.",
  ERROR_NETWORK: "Error de conexión. Verifica tu internet.",
} as const

export default function RegisterForm() {
  const [formState, setFormState] = useState<FormState>({
    status: "idle",
    message: "",
  })
  const router = useRouter()

  const form = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      password: "",
      confirmPassword: "",
    },
  })

  const onSubmit = async (data: RegisterFormData) => {
    setFormState({ status: "loading", message: "" })

    try {
      // Crear email temporal para usuarios locales
      const tempEmail = `${data.name.trim()}@unknown.unknown`

      const result = await createUserAction({
        name: data.name.trim(),
        email: tempEmail,
        password: data.password,
      })

      if (result.data) {
        setFormState({ status: "success", message: FORM_MESSAGES.SUCCESS })

        toast.success("Registro exitoso", {
          description: "Iniciando sesión automáticamente...",
          duration: 3000,
        })

        // Iniciar sesión automáticamente después del registro
        const signInResult = await signIn("credentials", {
          name: data.name.trim(),
          password: data.password,
          redirect: false,
          callbackUrl: "/aplicacion",
        })

        if (signInResult?.ok) {
          router.push("/aplicacion")
        } else {
          // Si falla el auto-login, redirigir al login
          router.push("/login")
        }
      } else {
        const errorMessage = result?.error?.serverError === "USER_EXISTS"
          ? FORM_MESSAGES.ERROR_USER_EXISTS
          : FORM_MESSAGES.ERROR_SERVER

        setFormState({
          status: "error",
          message: errorMessage,
        })

        toast.error("Error en el registro", {
          description: errorMessage,
          duration: 5000,
        })
      }
    } catch (error) {
      console.error("Register error:", error)

      setFormState({
        status: "error",
        message: FORM_MESSAGES.ERROR_SERVER,
      })

      toast.error("Error inesperado", {
        description: FORM_MESSAGES.ERROR_SERVER,
        duration: 5000,
      })
    }
  }

  const isLoading = formState.status === "loading"
  const isDisabled = isLoading || !form.formState.isValid

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 w-full max-w-sm">
        <div className="text-center space-y-1">
          <h2 className="text-2xl font-bold text-secondary-foreground">Crear Cuenta</h2>
          <p className="text-sm text-muted-foreground">
            Regístrate para acceder a la aplicación
          </p>
        </div>

        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nombre de usuario</FormLabel>
              <FormControl>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    {...field}
                    type="text"
                    placeholder="Tu nombre de usuario"
                    className="pl-10"
                    disabled={isLoading}
                    autoComplete="username"
                    autoFocus
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Contraseña</FormLabel>
              <FormControl>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    {...field}
                    type="password"
                    placeholder="Tu contraseña"
                    className="pl-10"
                    disabled={isLoading}
                    autoComplete="new-password"
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Confirmar Contraseña</FormLabel>
              <FormControl>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    {...field}
                    type="password"
                    placeholder="Confirma tu contraseña"
                    className="pl-10"
                    disabled={isLoading}
                    autoComplete="new-password"
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={isDisabled}
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Registrando...
            </>
          ) : (
            "Crear cuenta"
          )}
        </Button>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">
              O continúa con
            </span>
          </div>
        </div>

        <Button
          variant="outline"
          className="w-full flex gap-2 items-center justify-center"
          onClick={() => signIn("google", { callbackUrl: "/aplicacion" })}
        >
          <FcGoogle className="h-5 w-5" />
          Registrarse con Google
        </Button>

        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            ¿Ya tienes cuenta?{" "}
            <Link href="/login" className="text-primary hover:underline">
              Inicia sesión
            </Link>
          </p>
        </div>
      </form>
    </Form>
  )
}