import React from "react"
import { redirect } from "next/navigation"
import { Menu } from "lucide-react"

import { AppSidebar } from "./components/sidebar"
import { auth } from "@/lib/auth"
import { UserProviderClient } from "./user-provider-client"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { SidebarProvider as CustomSidebarProvider } from "./sidebar-context"
import SessionProviderWrapper from "@/components/providers/session-provider"
import { MobileSidebarTrigger } from "./mobile-sidebar-trigger"

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  if (!session) {
    redirect("/login")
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
          <SidebarProvider defaultOpen={false}>
            <AppSidebar />
            <SidebarInset className="bg-transparent relative overflow-hidden">
              {/* Mobile Header con trigger */}
              {/* <div className="md:hidden sticky top-0 z-20 flex items-center gap-3 border-b border-primary/20 bg-background px-4 py-3">
                <MobileSidebarTrigger />
                <h1 className="text-lg font-semibold">Mi App</h1>
              </div> */}

              {/* Background accent */}
              <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-radial from-secondary/20 to-transparent rounded-full blur-2xl pointer-events-none -z-10" />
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