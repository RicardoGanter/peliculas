"use client"

import { createContext, useContext } from 'react'

const UserContext = createContext<{
  user: { id: string, name: string, hasGroup: boolean, email: string, image: string } | null
}>({ user: null })

export const UserProvider = ({ children, user }: any) => (
  <UserContext.Provider value={{ user }}>
    {children}
  </UserContext.Provider>
)

export const useUser = () => useContext(UserContext)