"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { signIn } from "next-auth/react"
import { User, Lock, Loader2 } from "lucide-react"
import { z } from "zod"
import { toast } from "sonner"
import { FcGoogle } from "react-icons/fc"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"

// Schema de validación
const loginSchema = z.object({
  name: z
    .string()
    .min(1, "El nombre de usuario es requerido")
    .min(3, "El nombre debe tener al menos 3 caracteres"),
  password: z
    .string()
    .min(1, "La contraseña es requerida"),
})

type LoginFormData = z.infer<typeof loginSchema>

// Tipos para el estado
type FormState = {
  status: "idle" | "loading" | "success" | "error"
  message: string
}

// Constantes
const FORM_MESSAGES = {
  SUCCESS: "Inicio de sesión exitoso",
  ERROR_CREDENTIALS: "Nombre de usuario o contraseña incorrectos",
  ERROR_SERVER: "Error interno del servidor. Inténtalo nuevamente.",
  ERROR_NETWORK: "Error de conexión. Verifica tu internet.",
} as const

export default function LoginForm() {
  const [formState, setFormState] = useState<FormState>({
    status: "idle",
    message: "",
  })
  const router = useRouter()

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      password: "",
    },
  })

  const onSubmit = async (data: LoginFormData) => {
    setFormState({ status: "loading", message: "" })

    try {
      const result = await signIn("credentials", {
        name: data.name.trim(),
        password: data.password,
        redirect: false,
        callbackUrl: "/aplicacion",
      })

      if (result?.ok) {
        setFormState({ status: "success", message: FORM_MESSAGES.SUCCESS })

        toast.success("Inicio de sesión exitoso", {
          description: "Redirigiendo a la aplicación...",
          duration: 3000,
        })

        router.push("/aplicacion")
      } else {
        const errorMessage = result?.error === "CredentialsSignin"
          ? FORM_MESSAGES.ERROR_CREDENTIALS
          : FORM_MESSAGES.ERROR_SERVER

        setFormState({
          status: "error",
          message: errorMessage,
        })

        toast.error("Error en el inicio de sesión", {
          description: errorMessage,
          duration: 5000,
        })
      }
    } catch (error) {
      console.error("Login error:", error)

      const errorMessage = error instanceof Error && error.message.includes("fetch")
        ? FORM_MESSAGES.ERROR_NETWORK
        : FORM_MESSAGES.ERROR_SERVER

      setFormState({
        status: "error",
        message: errorMessage,
      })

      toast.error("Error inesperado", {
        description: errorMessage,
        duration: 5000,
      })
    }
  }

  const isLoading = formState.status === "loading"
  const isDisabled = isLoading || !form.formState.isValid

  return (
    <div className="space-y-6 w-full max-w-sm">
      <div className="text-center space-y-1">
        <h2 className="text-2xl font-bold text-secondary-foreground">Accede o Regístrate</h2>
        <p className="text-sm text-muted-foreground">
          Elige cómo quieres acceder a tu cuenta
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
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
                      autoComplete="current-password"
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
                Iniciando sesión...
              </>
            ) : (
              "Iniciar sesión"
            )}
          </Button>
        </form>
      </Form>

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
        Iniciar sesión con Google
      </Button>

      <div className="text-center">
        <p className="text-sm text-muted-foreground">
          ¿No tienes cuenta?{" "}
          <Link href="/register" className="text-primary hover:underline">
            Regístrate aquí
          </Link>
        </p>
      </div>
    </div>
  )
}