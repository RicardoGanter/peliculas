'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { signIn } from 'next-auth/react'

import { Eye, EyeOff, Mail, Lock, Sparkles, ArrowRight } from 'lucide-react'
import { loginSchema } from '@/schema/schema-login'
import { LoginFormData } from '@/schema/schema-login'

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    watch,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: 'onChange',
  })

  const watchEmail = watch('email')
  const watchPassword = watch('password')

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    setError('');
    try {
      const result = await signIn('credentials', {
        redirect: false,
        // NextAuth credentials provider usually expects 'username' or 'email' and 'password'
        email: data.email,
        password: data.password,
      });
      if (result?.error) {
        setError('Credenciales inválidas');
      } else if (result?.ok) {
        router.push('/dashboard');
      }
    } catch (error) {
      setError('Error interno del servidor');
      console.error('Login error:', error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="w-full h-full m-auto max-w-md relative z-10"
    >
      {/* Glassmorphism Card */}
      <div className="backdrop-blur-lg bg-secondary/10 rounded-3xl p-8 shadow-2xl border border-secondary/20 relative overflow-hidden">
        
        {/* Shimmer Effect */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-secondary/5 to-transparent transform -skew-x-12 animate-shimmer"></div>
        </div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-center mb-8"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-2xl mb-4 mx-auto"
          >
            <Sparkles className="w-8 h-8 text-background" />
          </motion.div>
          
          <h1 className="text-3xl font-bold mb-2">
            Bienvenido de vuelta
          </h1>
          <p className="text-muted-foreground">
            Continúa tu experiencia cinematográfica
          </p>
        </motion.div>

        {/* Error Message */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-destructive/10 border border-destructive/20 rounded-xl p-4 mb-6"
            >
              <p className="text-destructive text-sm text-center">{error}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          
          {/* Email Field */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Mail className={`w-5 h-5 transition-colors duration-200 ${
                  watchEmail ? 'text-primary' : 'text-muted-foreground'
                }`} />
              </div>
              <input
                {...register('email')}
                type="email"
                placeholder="tu@email.com"
                className={`w-full pl-12 pr-4 py-4 bg-secondary/5 border rounded-2xl text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 transition-all duration-300 ${
                  errors.email
                    ? 'border-destructive focus:ring-destructive/50'
                    : watchEmail
                    ? 'border-primary focus:ring-background/50 bg-secondary/10'
                    : 'border-secondary/20 focus:ring-background/50 hover:border-secondary/30'
                }`}
              />
            </div>
            <AnimatePresence>
              {errors.email && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="text-destructive text-sm mt-2 ml-1"
                >
                  {errors.email.message}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Password Field */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Lock className={`w-5 h-5 transition-colors duration-200 ${
                  watchPassword ? 'text-primary' : 'text-muted-foreground'
                }`} />
              </div>
              <input
                {...register('password')}
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                className={`w-full pl-12 pr-12 py-4 bg-secondary/5 border rounded-2xl text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 transition-all duration-300 ${
                  errors.password
                    ? 'border-destructive focus:ring-destructive/50'
                    : watchPassword
                    ? 'border-primary focus:ring-primary/50 bg-secondary/10'
                    : 'border-secondary/20 focus:ring-primary/50 hover:border-secondary/30'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            <AnimatePresence>
              {errors.password && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="text-destructive text-sm mt-2 ml-1"
                >
                  {errors.password.message}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Remember Me & Forgot Password */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex items-center justify-between"
          >
            <label className="flex items-center space-x-3 cursor-pointer group">
              <div className="relative">
                <input
                  {...register('rememberMe')}
                  type="checkbox"
                  className="sr-only"
                />
                <div className="w-5 h-5 bg-secondary/10 border border-secondary/30 rounded group-hover:border-primary transition-colors duration-200"></div>
                <motion.div
                  initial={false}
                  animate={{ scale: watch('rememberMe') ? 1 : 0 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="w-3 h-3 bg-gradient-to-r from-primary to-accent rounded"></div>
                </motion.div>
              </div>
              <span className="text-muted-foreground text-sm">Recordarme</span>
            </label>
            
            <Link
              href="/forgot-password"
              className="text-sm text-primary hover:text-primary/80 transition-colors duration-200"
            >
              ¿Olvidaste tu contraseña?
            </Link>
          </motion.div>

          {/* Submit Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <motion.button
              type="submit"
              disabled={!isValid || isLoading}
              whileHover={{ scale: isValid ? 1.02 : 1 }}
              whileTap={{ scale: isValid ? 0.98 : 1 }}
              className={`w-full py-4 rounded-2xl font-medium transition-all duration-300 flex items-center justify-center space-x-2 ${
                isValid
                  ? 'bg-gradient-to-r from-primary to-accent text-foreground shadow-lg shadow-primary/25 hover:shadow-primary/40'
                  : 'bg-muted text-muted-foreground cursor-not-allowed'
              }`}
            >
              {isLoading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-5 h-5 border-2 border-foreground/30 border-t-foreground rounded-full"
                />
              ) : (
                <>
                  <span>Iniciar Sesión</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </motion.button>
          </motion.div>
        </form>

        {/* Sign Up Link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="text-center mt-8"
        >
          <p className="text-muted-foreground">
            ¿No tienes cuenta?{' '}
            <Link
              href="/register"
              className="text-primary hover:text-primary/80 font-medium transition-colors duration-200"
            >
              Regístrate aquí
            </Link>
          </p>
        </motion.div>
      </div>
    </motion.div>
  )
}