 
"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { 
    Home, 
    Film, 
    Plus, 
    User, 
    Settings, 
    LogOut 
} from "lucide-react"
import Link from "next/link"
import { Popover, PopoverContent, PopoverTrigger } from "@radix-ui/react-popover"
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar"
 
import { signOut } from 'next-auth/react'
export const Sidebar = () => {
    return (
        <div className="sticky z-50 top-0 w-full bg-background">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-secondary">
                <Link href={"/"} className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                        <Film className="h-5 w-5 text-background" />
                    </div>
                    <span className="font-bold text-xl">MoviePlatform</span>
                </Link>  
                    <Button variant="ghost"asChild>
                        <Link href="/dashboard">
                            <Home className="mr-3 h-5 w-5" />
                            <span className="text-base">Inicio</span>
                        </Link>
                    </Button>
                    
                    <Button variant="ghost" asChild>
                        <Link href="/dashboard/peliculas">
                            <Film className="mr-3 h-5 w-5" />
                            <span className="text-base">Películas</span>
                        </Link>
                    </Button>
                    
                    <Button variant="ghost" asChild>
                        <Link href="/dashboard/agregar">
                            <Plus className="mr-3 h-5 w-5" />
                            <span className="text-base">Agregar Película</span>
                        </Link>
                    </Button> 
                {/* User Popover */}
                <Popover>
                    <PopoverTrigger asChild>
                        <Button variant="ghost" className="p-2 hover:bg-secondary rounded-full">
                            <Avatar className="h-8 w-8">
                                <AvatarFallback>
                                    <User className="h-5 w-5 text-primary" />
                                </AvatarFallback>
                            </Avatar>
                        </Button>  
                    </PopoverTrigger>
                    <PopoverContent className="w-56 bg-secondary border-secondary" align="end">
                        <div className="space-y-1">
                            <div className="px-2 py-2 border-b border-secondary">
                                <p className="text-sm font-medium">Usuario Demo</p>
                                <p className="text-xs text-secondary-foreground">demo@example.com</p>
                            </div>
                            
                            <Button variant="ghost" className="w-full justify-start hover:bg-secondary" asChild>
                                <Link href="/dashboard/perfil">
                                    <User className="mr-2 h-4 w-4" />
                                    Perfil
                                </Link>
                            </Button>
                            
                            <Button variant="ghost" className="w-full justify-start text-white hover:bg-secondary" asChild>
                                <Link href="/dashboard/configuracion">
                                    <Settings className="mr-2 h-4 w-4" />
                                    Configuración
                                </Link>
                            </Button>
                            <Button onClick={()=>signOut()} variant="ghost" className="w-full justify-start text-white hover:bg-secondary">
                                <LogOut className="mr-2 h-4 w-4" />
                                Cerrar Sesión
                            </Button> 
                        </div>
                    </PopoverContent>
                </Popover>
            </div>
        </div>
    )
}