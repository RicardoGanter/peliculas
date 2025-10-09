'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { useUser } from '../user-context'
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { signIn } from 'next-auth/react'
import { FcGoogle } from 'react-icons/fc'
import LoginForm from '../(auth)/login/components/login-form'

export const RedirectButton = () => {
  const { user } = useUser()
  const session = user?.id
  return (
    <>
      { session ? (
        <Link href="/aplicacion" passHref>
          <Button>
            Ir a la app
          </Button>
        </Link>
      ) : (
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              ¡Únete Ahora!
            </Button>
          </DialogTrigger>
          <DialogContent className="w-[350px] max-w-[500px]">
            <DialogTitle>
              Accede o Regístrate
            </DialogTitle> 
            <p className="text-sm text-muted-foreground">
              Inicia sesión con Google.
            </p>
            <Button
              variant="outline"
              className="w-full flex gap-2 items-center justify-center"
              onClick={() => signIn('google', { callbackUrl: '/aplicacion' })}
            > 
              <FcGoogle className="h-5 w-5" />
              Iniciar sesión con Google
            </Button>
          </DialogContent>
        </Dialog>
      )}
    </>
  )
}