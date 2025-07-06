"use client"

import { Button } from "@/components/ui/button"
import { 
    Home, 
    Film, 
    Plus, 
    User, 
    Settings, 
    LogOut, 
    UserLock
} from "lucide-react"
import Link from "next/link"
import { Popover, PopoverContent, PopoverTrigger } from "@radix-ui/react-popover"
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar"
 
import { signOut } from 'next-auth/react'
import { useUser } from "@/app/user-context"
import { use } from "react"
export const Sidebar = () => {
  const { user } = useUser()
    return (
        <div className="sticky z-50 top-0 w-full bg-background">
            {/* Header */}
            <div className="flex items-center justify-between p-2 border-b border-secondary">
                <Link href={"/"} className="flex items-center space-x-3 text-foreground">
                    <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                        <Film className="h-5 w-5 text-background" />
                    </div>
                    <p className="font-bold text-xl">MoviePlatform</p>
                </Link>  
                    <Button className="text-foreground" variant="ghost"asChild>
                        <Link href="/dashboard">
                            <Home className="mr-3 h-5 w-5" /> Inicio 
                        </Link>
                    </Button>

                    <Button className="text-foreground" variant="ghost" asChild>
                      <Link href="/dashboard/grupos">
                        <User className="mr-3 h-5 w-5" />
                        <span className="text-base">Grupos</span>
                      </Link>
                    </Button>
                    
                    <Button className="text-foreground" variant="ghost" asChild>
                      <Link href="/dashboard/mis-grupos">
                        <UserLock className="mr-3 h-5 w-5" />
                        <span className="text-base">Tus grupos</span>
                      </Link>
                    </Button>  

                    <Button className="text-foreground" variant="ghost" asChild>
                        <Link href="/dashboard/peliculas">
                            <Film className="mr-3 h-5 w-5" />
                            <span className="text-base">Películas</span>
                        </Link>
                    </Button>
                    
                    <Button className="text-foreground" variant="ghost" asChild>
                        <Link href="/dashboard/agregar">
                            <Plus className="mr-3 h-5 w-5" />
                            <span className="text-base">Agregar Película</span>
                        </Link>
                    </Button> 
                {/* User Popover */}
               <Popover>
              <PopoverTrigger asChild> 
                  <Avatar className="bg-secondary p-2 rounded-full transition-all duration-300 hover:scale-105 cursor-pointer">
                    <AvatarImage src="/placeholder-avatar.jpg" alt="Usuario" />
                    <AvatarFallback className="text-primary hover:bg-primary/90 transition-all duration-300">
                      <User  />
                    </AvatarFallback>
                  </Avatar>  
              </PopoverTrigger>
              
              <PopoverContent 
                className="w-64 bg-popover border shadow-lg rounded-lg overflow-hidden" 
                align="end"
                sideOffset={8}
              >
                <div className="relative space-y-1 p-1">
                  {/* Header del Usuario */}
                  <div className="px-4 py-3 border-b bg-muted/50 rounded-t-lg">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        {/* <AvatarImage src="/placeholder-avatar.jpg" alt="Usuario Demo" /> */}
                        <AvatarFallback className="bg-primary p-2 rounded-full text-primary-foreground text-lg font-bold">
                        {/* user?.email[0]*/}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-foreground truncate">{user?.name || "Sin nombre"}</p>
                        <p className="text-xs text-muted-foreground truncate"> { user?.email || "demo@example.com"}</p>
                        <div className="flex items-center gap-1 mt-1">
                          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                          <span className="text-xs text-emerald-500 font-medium">En línea</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Menu Items */}
                  <div className="px-2 py-2 space-y-1">
                    <Button 
                      variant="ghost" 
                      className="w-full justify-start h-10 px-3 hover:bg-accent hover:text-accent-foreground group transition-all duration-200 hover:scale-[1.02]" 
                      asChild
                    >
                      <Link href="/dashboard/perfil">
                        <div className="flex items-center w-full">
                          <div className="p-1.5 rounded-md bg-secondary group-hover:bg-secondary/80 transition-colors mr-3">
                            <User className="h-4 w-4 text-muted-foreground" />
                          </div>
                          <span className="font-medium text-foreground">Perfil</span>
                        </div>
                      </Link>
                    </Button>

                    {/* <Button 
                      variant="ghost" 
                      className="w-full justify-start h-10 px-3 hover:bg-accent hover:text-accent-foreground group transition-all duration-200 hover:scale-[1.02]" 
                      asChild
                    >
                      <Link href="/dashboard/configuracion">
                        <div className="flex items-center w-full">
                          <div className="p-1.5 rounded-md bg-secondary group-hover:bg-secondary/80 transition-colors mr-3">
                            <Settings className="h-4 w-4 text-muted-foreground" />
                          </div>
                          <span className="font-medium text-foreground">Configuración</span>
                        </div>
                      </Link>
                    </Button> */}

                    {/* Separador */}
                    <div className="h-px bg-border/50 my-2" />

                    <Button 
                      onClick={() => signOut()} 
                      variant="ghost" 
                      className="w-full justify-start h-10 px-3 hover:bg-destructive/10 hover:text-destructive group transition-all duration-200 hover:scale-[1.02]"
                    >
                      <div className="flex items-center w-full">
                        <div className="p-1.5 rounded-md bg-destructive/10 group-hover:bg-destructive/20 transition-colors mr-3">
                          <LogOut className="h-4 w-4 text-destructive" />
                        </div>
                        <span className="font-medium text-foreground">Cerrar Sesión</span>
                      </div>
                    </Button>
                  </div>

                  {/* Footer opcional */}
                  <div className="px-4 py-2 border-t bg-muted/30 rounded-b-lg">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>v1.0.0</span>
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                        <span>Estado: Activo</span>
                      </div>
                    </div>
                  </div>
                </div>
              </PopoverContent>
              </Popover>
            </div>
        </div>
    )
}