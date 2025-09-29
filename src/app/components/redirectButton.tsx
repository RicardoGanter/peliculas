'use client'

import { Button } from '@/components/ui/button'
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover'

import { useUser } from '../user-context'
import LoginForm from '../(auth)/login/components/login-form'

export const RedirectButton = () => {
  const { user } = useUser()
  const session = user?.id

  return (
    <>
      {session ? (
        <Button size="lg" onClick={() => window.location.href = '/dashboard'}>
          Ir al Dashboard
        </Button>
      ) : (
        <Popover>
          <PopoverTrigger asChild>
            <Button size="lg" variant="default">
              ¡Únete Ahora!
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[350px]">
            <LoginForm />
          </PopoverContent>
        </Popover>
      )}
    </>
  )
}