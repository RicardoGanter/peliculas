"use client"

import * as React from "react"
import { Film, Plus, User, LogOut, Users } from "lucide-react"
import Link from "next/link"
import { signOut } from "next-auth/react"
import { usePathname } from "next/navigation"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { useUser } from "@/app/user-context"
import DualThemeSelector from "@/components/ui/toggle-theme"
import { Logo } from "@/components/ui/logo"

const NAVIGATION_LINKS = [
  // { href: "/aplicacion", label: "Inicio", icon: Home },
  {
    href: "/aplicacion/grupos",
    label: "Grupos",
    icon: Users,
    submenu: [{ href: "/aplicacion/mis-grupos", label: "Mis grupos" }],
  },
  { href: "/aplicacion/grupos/agregar-pelicula", label: "Agregar Película", icon: Plus },
  { href: "/aplicacion/recomendaciones-ia", label: "Recomendaciones IA", icon: Film },
]

function AppSidebar() {
  const { user } = useUser()
  const pathname = usePathname()
  const { state } = useSidebar()

  if (!user) {
    return null
  }

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-primary/20 px-0">
        <div className="flex items-center justify-around group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-2">
          <div className="transition-all duration-300 opacity-100 group-data-[collapsible=icon]:opacity-0 group-data-[collapsible=icon]:w-0 group-data-[collapsible=icon]:overflow-hidden">
            <Logo />
          </div>
          <SidebarTrigger className="group-data-[collapsible=icon]:mr-0 group-data-[collapsible=icon]:mx-auto" />
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="group-data-[collapsible=icon]:items-center mt-2">
              {NAVIGATION_LINKS.map((link) => {
                const Icon = link.icon
                const isActive = pathname === link.href
                const hasSubmenu = link.submenu && link.submenu.length > 0

                return (
                  <SidebarMenuItem key={link.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      tooltip={link.label}
                      className={`transition-all duration-300 group-data-[collapsible=icon]:items-center ${
                        isActive
                          ? "bg-primary/15 text-primary  border-l-4 border-transparent hover:border-primary/30"
                          : "hover:bg-primary/5 text-foreground hover:text-primary"
                      }`}
                    >
                      <Link href={link.href} className="flex items-start justify-start gap-2 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:gap-0 transition-all duration-300">
                        {Icon && <Icon className="h-4 w-4 flex-shrink-0" />}
                        <span className="transition-all duration-300 opacity-100 group-data-[collapsible=icon]:opacity-0 group-data-[collapsible=icon]:w-0 group-data-[collapsible=icon]:overflow-hidden">
                          {link.label}
                        </span>
                      </Link>
                    </SidebarMenuButton>

                    {hasSubmenu && (
                      <SidebarMenuSub
                        className={`transition-all duration-300 overflow-hidden ${
                          state === "collapsed"
                            ? "max-h-0 opacity-0"
                            : "max-h-screen opacity-100"
                        }`}
                      >
                        {link.submenu.map((submenu) => (
                          <SidebarMenuSubItem key={submenu.href}>
                            <SidebarMenuSubButton
                              asChild
                              isActive={pathname === submenu.href}
                              className={`transition-all duration-300 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-3 ${
                                pathname === submenu.href
                                  ? "bg-primary/15 text-primary border-l-4 border-primary"
                                  : "hover:bg-primary/5 text-foreground hover:text-primary border-l-4 border-transparent hover:border-primary/30"
                              }`}
                            >
                              <Link href={submenu.href} className="flex items-center gap-2">
                                <User className="h-4 w-4 flex-shrink-0" />
                                <span className="transition-all duration-300 opacity-100 group-data-[collapsible=icon]:opacity-0 group-data-[collapsible=icon]:w-0 group-data-[collapsible=icon]:overflow-hidden">
                                  {submenu.label}
                                </span>
                              </Link>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    )}
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Theme Selector */}
      {/* Theme Selector */}
      <div className="flex justify-start px-4 py-2 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-2">
        <div className="w-full group-data-[collapsible=icon]:w-auto">
          <DualThemeSelector />
        </div>
      </div>

      <SidebarFooter className="border-t border-primary/20 m-0 p-1">
        <SidebarMenu className="group-data-[collapsible=icon]:items-center">
          <SidebarMenuItem className="group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:justify-center">
            <Popover>
              <PopoverTrigger asChild>
                <SidebarMenuButton
                  className="transition-all duration-300 hover:bg-primary/5 text-foreground hover:text-primary group-data-[collapsible=icon]:w-auto group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:gap-0"
                >
                  <User className="h-4 w-4 flex-shrink-0 text-primary" />
                  <div className="min-w-0 flex-1 text-left text-sm leading-tight transition-all duration-300 opacity-100 group-data-[collapsible=icon]:opacity-0 group-data-[collapsible=icon]:w-0 group-data-[collapsible=icon]:overflow-hidden">
                    <span className="truncate block font-semibold text-xs">{user?.name || "Sin nombre"}</span>
                  </div>
                </SidebarMenuButton>
              </PopoverTrigger>
              <PopoverContent className="w-56 border-primary/30 bg-background p-4" align="end" sideOffset={8}>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-semibold truncate">{user?.name || "Sin nombre"}</p>
                    <p className="text-xs text-muted-foreground truncate">
                      {user?.email?.includes("@unknown.unknown") ? "Email no vinculado" : user?.email}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <SidebarMenuButton
                      asChild
                      className="transition-all duration-300 hover:bg-primary/5 text-foreground hover:text-primary w-full justify-start"
                    >
                      <Link href="/aplicacion/perfil" className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        <span className="text-xs">Perfil</span>
                      </Link>
                    </SidebarMenuButton>
                    <SidebarMenuButton
                      onClick={() => signOut()}
                      className="transition-all duration-300 hover:bg-primary/5 text-destructive hover:text-destructive w-full justify-start"
                    >
                      <LogOut className="h-4 w-4" />
                      <span className="text-xs">Cerrar Sesión</span>
                    </SidebarMenuButton>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )
}

export { AppSidebar }