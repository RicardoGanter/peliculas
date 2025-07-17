'use client'

import { useUser } from "../user-context"
import { Button } from "@/components/ui/button"
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"
import LoginForm from "../(auth)/login/components/login-form"

export const RedirectButton = () => {
  const { user } = useUser()
  const session = user?.id

  return (
    <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-12">
      {session ? (
        <Button size="lg" onClick={() => window.location.href = '/dashboard'}>
          Ir al Dashboard
        </Button>
      ) : (
        <Popover>
          <PopoverTrigger asChild>
            <Button size="lg" variant="default">
              Accede o Regístrate
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[350px]">
            <LoginForm />
          </PopoverContent>
        </Popover>
      )}
    </div>
  )
}