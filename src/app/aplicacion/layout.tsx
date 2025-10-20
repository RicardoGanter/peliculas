import React from 'react'
import { redirect } from 'next/navigation'

import { AppSidebar } from './components/sidebar'
import { auth } from '@/lib/auth'
import { UserProviderClient } from './user-provider-client'
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar'
import { SidebarProvider as CustomSidebarProvider } from './sidebar-context'
import SessionProviderWrapper from '@/components/providers/session-provider'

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
    <SessionProviderWrapper>
      <UserProviderClient user={userData}>
        <CustomSidebarProvider>
          <SidebarProvider>
            <AppSidebar />
            <SidebarInset className='bg-transparent relative'>
              {/* Background accent */}
              <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-radial from-secondary/20 to-transparent rounded-full blur-2xl pointer-events-none" />
              <div className="relative z-10">
                {children}
              </div>
            </SidebarInset>
          </SidebarProvider>
        </CustomSidebarProvider>
      </UserProviderClient>
    </SessionProviderWrapper>
  )
}