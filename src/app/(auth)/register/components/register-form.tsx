// "use client"

// import { useState } from 'react'
// import { useForm } from 'react-hook-form'
// import { zodResolver } from '@hookform/resolvers/zod'
// import Link from 'next/link'
// import { useRouter } from 'next/navigation'
// import { Eye, EyeOff, Mail, Lock, Sparkles, ArrowRight, User, Link as LinkIcon, X } from 'lucide-react'
// import { toast } from 'sonner'
// import { createUserAction } from '@/server/user/create-user'
// import { Button } from '@/components/ui/button'
// import { Input } from '@/components/ui/input'
// import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
// import { registerSchemaForm, TypeRegisterSchemaForm } from '@/server/schema/schema-register'

// export default function RegisterForm() {
//   const [showPassword, setShowPassword] = useState(false)
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false)
//   const [isLoading, setIsLoading] = useState(false)
//   const [imagePreview, setImagePreview] = useState<string | null>(null)
//   const [imageError, setImageError] = useState(false)
//   const [imageLoading, setImageLoading] = useState(false)
//   const router = useRouter()

//   const form = useForm<TypeRegisterSchemaForm>({
//     resolver: zodResolver(registerSchemaForm),
//     mode: 'onChange',
//     defaultValues: {
//       name: '',
//       email: '',
//       password: '',
//       confirmPassword: '',
//       image: '',
//     },
//   })

//    const handleImageUrlChange = (url: string) => {
//   if (!url) {
//     setImagePreview(null)
//     setImageError(false)
//     form.setValue('image', '')
//     return
//   }

//   try {
//     new URL(url)
//   } catch {
//     setImageError(true)
//     setImagePreview(null)
//     toast.error('URL de imagen inválida')
//     return
//   }

//   const img = new Image()
//   setImageLoading(true)
//   setImageError(false)
//   form.setValue('image', url)

//   const timeout = setTimeout(() => {
//     img.src = '' // ⚠️ detener carga
//     setImagePreview(null)
//     setImageLoading(false)
//     setImageError(true)
//     toast.error('La imagen tardó demasiado en cargar')
//   }, 10000)

//   img.onload = () => {
//     clearTimeout(timeout)
//     setImagePreview(url)
//     setImageLoading(false)
//     setImageError(false)
//   }

//   img.onerror = () => {
//     clearTimeout(timeout)
//     setImagePreview(null)
//     setImageLoading(false)
//     setImageError(true)
//     toast.error('No se pudo cargar la imagen. Verifica la URL.')
//   }
//   img.crossOrigin = 'anonymous'
//   img.src = url
// }

//   const removeImage = () => {
//     form.setValue('image', '')
//     setImagePreview(null)
//     setImageError(false)
//     setImageLoading(false)
//   }

//   const onSubmit = async (data: TypeRegisterSchemaForm) => {
//     // Validar que si hay URL de imagen, esta se haya cargado correctamente
//     if (data.image && !imagePreview) {
//       toast.error('La imagen no se ha cargado correctamente')
//       return
//     }

//     setIsLoading(true)
    
//     try {
//       const result = await createUserAction({
//         name: data.name,
//         email: data.email,
//         password: data.password,
//         image: data.image || undefined
//       })
      
//       if (result.data?.error) {
//         toast.error(result.data.error)
//       } else {
//         toast.success('Registro exitoso. ¡Ahora puedes iniciar sesión!')
//         router.push('/dashboard')
//       }
//     } catch (error) {
//       toast.error('Error inesperado. Intenta nuevamente.')
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   return (
//     <div className="max-w-md">
//       <div className="backdrop-blur-lg bg-secondary/10 rounded-3xl p-8 shadow-2xl border border-secondary/20 relative overflow-hidden">
//         <div className="absolute inset-0 -z-10">
//           <div className="absolute inset-0 bg-gradient-to-r from-transparent via-secondary/5 to-transparent transform -skew-x-12"></div>
//         </div>
        
//         <div className="text-center mb-8">
//           <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-2xl mb-4 mx-auto">
//             <Sparkles className="w-8 h-8 text-background" />
//           </div>
//           <h1 className="text-3xl font-bold mb-2">Crea tu cuenta</h1>
//           <p className="text-muted-foreground">Regístrate para comenzar tu experiencia cinematográfica</p>
//         </div>

//         <Form {...form}>
//           <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            
//             {/* URL de imagen de perfil */}
//             <FormField
//               control={form.control}
//               name="image"
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>Imagen de perfil (opcional)</FormLabel>
//                   <FormControl>
//                     <div className="space-y-4">
//                       <div className="relative">
//                         <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//                           <LinkIcon className="w-5 h-5 text-muted-foreground" />
//                         </div>
//                         <Input
//                           {...field}
//                           type="url"
//                           placeholder="https://ejemplo.com/imagen.jpg"
//                           onChange={(e) => {
//                             field.onChange(e)
//                             handleImageUrlChange(e.target.value)
//                           }}
//                           className="pl-12 py-4 rounded-xl bg-background border border-secondary/30 focus:border-primary"
//                         />
//                       </div>
                      
//                       {/* Preview de imagen */}
//                       <div className="flex justify-center">
//                         {imageLoading ? (
//                           <div className="w-24 h-24 rounded-full bg-secondary/20 border-2 border-secondary/30 flex items-center justify-center">
//                             <div className="w-6 h-6 border-2 border-muted-foreground/30 border-t-muted-foreground rounded-full animate-spin" />
//                           </div>
//                         ) : imagePreview ? (
//                           <div className="relative">
//                             <img
//                               src={imagePreview}
//                               alt="Preview"
//                               className="w-24 h-24 rounded-full object-cover border-2 border-secondary/30"
//                             />
//                             <Button
//                               type="button"
//                               variant="destructive"
//                               size="sm"
//                               className="absolute -top-2 -right-2 w-6 h-6 rounded-full p-0"
//                               onClick={removeImage}
//                             >
//                               <X className="w-4 h-4" />
//                             </Button>
//                           </div>
//                         ) : field.value ? (
//                           <div className="w-24 h-24 rounded-full bg-destructive/20 border-2 border-destructive/30 flex items-center justify-center">
//                             <X className="w-8 h-8 text-destructive" />
//                           </div>
//                         ) : (
//                           <div className="w-24 h-24 rounded-full bg-secondary/20 border-2 border-dashed border-secondary/40 flex items-center justify-center">
//                             <User className="w-8 h-8 text-muted-foreground" />
//                           </div>
//                         )}
//                       </div>
                      
//                       {imageError && (
//                         <p className="text-sm text-destructive text-center">
//                           No se pudo cargar la imagen desde esta URL
//                         </p>
//                       )}
//                     </div>
//                   </FormControl>
//                   <FormMessage />
//                 </FormItem>
//               )}
//             />

//             {/* Nombre */}
//             <FormField
//               control={form.control}
//               name="name"
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>Nombre completo</FormLabel>
//                   <FormControl>
//                     <div className="relative">
//                       <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//                         <User className="w-5 h-5 text-muted-foreground" />
//                       </div>
//                       <Input
//                         {...field}
//                         type="text"
//                         placeholder="Tu nombre completo"
//                         autoComplete="name"
//                         className="pl-12 py-4 rounded-xl bg-background border border-secondary/30 focus:border-primary"
//                       />
//                     </div>
//                   </FormControl>
//                   <FormMessage />
//                 </FormItem>
//               )}
//             />

//             {/* Email */}
//             <FormField
//               control={form.control}
//               name="email"
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>Correo electrónico</FormLabel>
//                   <FormControl>
//                     <div className="relative">
//                       <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//                         <Mail className="w-5 h-5 text-muted-foreground" />
//                       </div>
//                       <Input
//                         {...field}
//                         type="email"
//                         placeholder="correo@ejemplo.com"
//                         autoComplete="email"
//                         className="pl-12 py-4 rounded-xl bg-background border border-secondary/30 focus:border-primary"
//                       />
//                     </div>
//                   </FormControl>
//                   <FormMessage />
//                 </FormItem>
//               )}
//             />

//             {/* Contraseña */}
//             <FormField
//               control={form.control}
//               name="password"
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>Contraseña</FormLabel>
//                   <FormControl>
//                     <div className="relative">
//                       <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//                         <Lock className="w-5 h-5 text-muted-foreground" />
//                       </div>
//                       <Input
//                         {...field}
//                         type={showPassword ? 'text' : 'password'}
//                         placeholder="Mínimo 6 caracteres"
//                         autoComplete="new-password"
//                         className="pl-12 pr-12 py-4 rounded-xl bg-background border border-secondary/30 focus:border-primary"
//                       />
//                       <Button
//                         type="button"
//                         variant="ghost"
//                         size="sm"
//                         className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
//                         onClick={() => setShowPassword((prev) => !prev)}
//                         tabIndex={-1}
//                       >
//                         {showPassword ? (
//                           <EyeOff className="w-5 h-5 text-muted-foreground" />
//                         ) : (
//                           <Eye className="w-5 h-5 text-muted-foreground" />
//                         )}
//                       </Button>
//                     </div>
//                   </FormControl>
//                   <FormMessage />
//                 </FormItem>
//               )}
//             />

//             {/* Confirmar contraseña */}
//             <FormField
//               control={form.control}
//               name="confirmPassword"
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>Confirmar contraseña</FormLabel>
//                   <FormControl>
//                     <div className="relative">
//                       <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//                         <Lock className="w-5 h-5 text-muted-foreground" />
//                       </div>
//                       <Input
//                         {...field}
//                         type={showConfirmPassword ? 'text' : 'password'}
//                         placeholder="Repite tu contraseña"
//                         autoComplete="new-password"
//                         className="pl-12 pr-12 py-4 rounded-xl bg-background border border-secondary/30 focus:border-primary"
//                       />
//                       <Button
//                         type="button"
//                         variant="ghost"
//                         size="sm"
//                         className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
//                         onClick={() => setShowConfirmPassword((prev) => !prev)}
//                         tabIndex={-1}
//                       >
//                         {showConfirmPassword ? (
//                           <EyeOff className="w-5 h-5 text-muted-foreground" />
//                         ) : (
//                           <Eye className="w-5 h-5 text-muted-foreground" />
//                         )}
//                       </Button>
//                     </div>
//                   </FormControl>
//                   <FormMessage />
//                 </FormItem>
//               )}
//             />

//             <Button
//               type="submit"
//               disabled={!form.formState.isValid || isLoading || (Boolean(form.watch('image')) && !imagePreview)}
//               className={`w-full py-4 rounded-2xl font-medium transition-all duration-300 ${
//                 form.formState.isValid && (!form.watch('image') || imagePreview)
//                   ? 'bg-gradient-to-r from-primary to-accent text-foreground shadow-lg shadow-primary/25 hover:shadow-primary/40'
//                   : 'bg-muted text-muted-foreground cursor-not-allowed'
//               }`}
//             >
//               {isLoading ? (
//                 <div className="w-5 h-5 border-2 border-foreground/30 border-t-foreground rounded-full animate-spin" />
//               ) : (
//                 <div className="flex items-center justify-center space-x-2">
//                   <span>Registrarse</span>
//                   <ArrowRight className="w-5 h-5" />
//                 </div>
//               )}
//             </Button>
//           </form>
//         </Form>

//         <div className="text-center mt-8">
//           <p className="text-muted-foreground">
//             ¿Ya tienes cuenta?{' '}
//             <Link
//               href="/login"
//               className="text-primary hover:text-primary/80 font-medium transition-colors duration-200"
//             >
//               Inicia sesión aquí
//             </Link>
//           </p>
//         </div>
//       </div>
//     </div>
//   )
// }