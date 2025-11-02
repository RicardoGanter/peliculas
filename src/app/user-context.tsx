"use client"

import { createContext, useContext } from "react"

interface User {
  id?: string
  name?: string | null
  hasGroup?: boolean
  email?: string | null
  image?: string | null
}

interface UserProviderProps {
  children: React.ReactNode
  user: User | null
}

const UserContext = createContext<{ user: User | null }>({ user: null })

export const UserProvider = ({ children, user }: UserProviderProps) => (
  <UserContext.Provider value={{ user }}>
    {children}
  </UserContext.Provider>
)

export const useUser = () => useContext(UserContext)