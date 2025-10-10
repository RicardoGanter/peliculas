import React from 'react'
import { redirect } from 'next/navigation'

import { Sidebar } from '@/app/aplicacion/components/sidebar'
import { auth } from '@/lib/auth'
import { UserProviderClient } from './user-provider-client'

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  if (!session) {
    redirect('/login')
  }

  const userData = {
    id: session.user.id,
    name: session.user.name,
    hasGroup: session.user.hasGroup,
    email: session.user.email,
    image: session.user.image,
  }

  return (
    <UserProviderClient user={userData}>
      <div>
        <Sidebar/>
        {children}
      </div>
    </UserProviderClient>
  )
}