'use client'

import { useState } from 'react'
// import { useForm } from 'react-hook-form'
// import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { signIn } from 'next-auth/react'
// import { Mail, ArrowRight, Loader2 } from 'lucide-react'
// import { z } from 'zod'
import { toast } from 'sonner'
import { FcGoogle } from 'react-icons/fc'

import { Button } from '@/components/ui/button'
// import { Input } from '@/components/ui/input'
// import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'

// // Schema de validación
// const loginSchema = z.object({
//   email: z
//     .string()
//     .min(1, 'El email es requerido')
//     .email('Email inválido')
//     .max(254, 'Email demasiado largo'),
// })

// type LoginFormData = z.infer<typeof loginSchema>

// // Tipos para el estado
// type FormState = {
//   status: 'idle' | 'loading' | 'success' | 'error'
//   message: string
// }

// // Constantes
// const FORM_MESSAGES = {
//   SUCCESS: 'Te enviamos un enlace de acceso a tu correo',
//   ERROR_SIGNIN: 'Error al enviar el correo',
//   ERROR_SERVER: 'Error interno del servidor. Inténtalo nuevamente.',
//   ERROR_NETWORK: 'Error de conexión. Verifica tu internet.',
// } as const

export default function LoginForm() {
  // const [formState, setFormState] = useState<FormState>({
  //   status: 'idle',
  //   message: '',
  // })
  const router = useRouter()

  // const form = useForm<LoginFormData>({
  //   resolver: zodResolver(loginSchema),
  //   mode: 'onChange',
  //   defaultValues: {
  //     email: '',
  //   },
  // })

  // const onSubmit = async (data: LoginFormData) => {
  // setFormState({ status: 'loading', message: '' })

  // try {
  //   // Verificar si el usuario existe
  //   const response = await fetch('/api/auth/check-user', {
  //     method: 'POST',
  //     headers: { 'Content-Type': 'application/json' },
  //     body: JSON.stringify({ email: data.email.trim().toLowerCase() }),
  //   })
    
  //   const { exists } = await response.json()
    
  //   const result = await signIn('email', {
  //     email: data.email.trim().toLowerCase(),
  //     callbackUrl: '/dashboard',
  //   })

  //   if (result?.ok) {
  //     const message = exists 
  //       ? FORM_MESSAGES.SUCCESS 
  //       : 'Te enviamos un correo de confirmación de registro'
      
  //     setFormState({ status: 'success', message })
      
  //     toast.success(exists ? 'Enlace enviado' : 'Registro iniciado', {
  //       description: exists 
  //         ? 'Revisa tu correo para continuar el acceso'
  //         : 'Confirma tu correo para completar el registro',
  //       duration: 5000,
  //     })
      
  //     router.push(`/verify-request?email=${encodeURIComponent(data.email)}&type=${exists ? 'login' : 'register'}`)
  //   }
  // } catch (error) {
  //     console.error('Login error:', error)
      
  //     const errorMessage = error instanceof Error && error.message.includes('fetch')
  //       ? FORM_MESSAGES.ERROR_NETWORK
  //       : FORM_MESSAGES.ERROR_SERVER

  //     setFormState({
  //       status: 'error',
  //       message: errorMessage,
  //     })
      
  //     // Toast de error
  //     toast.error('Error inesperado', {
  //       description: errorMessage,
  //       duration: 5000,
  //     })
  //   }
  // }

  // const isLoading = formState.status === 'loading'
  // const isDisabled = isLoading || !form.formState.isValid

  return (
    // <Form {...form}>
    //   <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 w-full max-w-sm">
    <div className="space-y-6 w-full max-w-sm">
      <div className="text-center space-y-1">
        <h2 className="text-2xl font-bold text-secondary-foreground">Accede o Regístrate</h2>
        <p className="text-sm text-muted-foreground">
          {/* Te enviaremos un enlace seguro. Si no tienes cuenta, la crearemos automáticamente. */}
          Inicia sesión con Google.
        </p>
      </div>

      {/* <FormField
        control={form.control}
        name="email"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Email</FormLabel>
            <FormControl>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  {...field}
                  type="email"
                  placeholder="tu@email.com"
                  className="pl-10"
                  disabled={isLoading}
                  autoComplete="email"
                  autoFocus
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
            Enviando...
          </>
        ) : (
          <>
            Enviar enlace
            <ArrowRight className="ml-2 h-4 w-4" />
          </>
        )}
      </Button> */}
      <Button
        variant="outline"
        className="w-full flex gap-2 items-center justify-center"
        onClick={() => signIn('google', { callbackUrl: '/aplicacion' })}
      >
        <FcGoogle className="h-5 w-5" />
        Iniciar sesión con Google
      </Button>
    </div>
    //   </form>
    // </Form>
  )
}