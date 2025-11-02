"use client"

import { UserProvider } from "../user-context"

interface UserProviderClientProps {
  user: {
    id?: string
    name?: string | null
    hasGroup?: boolean
    email?: string | null
    image?: string | null
  } | null
  children: React.ReactNode
}

export function UserProviderClient({ user, children }: UserProviderClientProps) {
  return <UserProvider user={user}>{children}</UserProvider>
}