'use client'

import { useState } from 'react'
import {
  Home,
  Film,
  Plus,
  User,
  Settings,
  LogOut,
  UserLock,
  Menu,
  X,
  Users
} from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Popover, PopoverContent, PopoverTrigger } from '@radix-ui/react-popover'
import { Avatar, AvatarFallback, AvatarImage } from '@radix-ui/react-avatar'
import { signOut } from 'next-auth/react'

import { Button } from '@/components/ui/button'
import { Logo } from '@/components/ui/logo'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { useUser } from '@/app/user-context'
export const Sidebar = () => {
  const { user } = useUser()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  if (!user) {return null}
  return (
    <div className="sticky z-50 top-0 w-full bg-background">
      {/* Header */}
      <div className="flex items-center justify-between p-2 border-b border-secondary">
        <motion.div whileHover={{ scale: 1.05 }}>
          <Link href={'/aplicacion'}>
            <Logo />
          </Link>
        </motion.div>
        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-2">
          <Link href="/aplicacion" className="flex items-center px-3 py-2 rounded-md transition-colors group relative">
            <span className="text-base text-foreground group-hover:text-primary">
              Inicio
            </span>
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-200" />
          </Link>

          <div className="relative group">
            <Link href="/aplicacion/grupos" className="flex items-center px-3 py-2 rounded-md transition-colors group relative">
              <span className="text-base text-foreground group-hover:text-primary">
                Grupos
              </span>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-200" />
            </Link>

            <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 w-48 bg-popover border shadow-lg rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <div className="p-1">
                <Link
                  href="/aplicacion/mis-grupos"
                  className="flex items-center px-3 py-2 text-sm text-foreground hover:bg-accent hover:text-accent-foreground rounded-sm transition-colors"
                >
                  <User className="mr-2 h-4 w-4" />
                  Mis grupos
                </Link>
              </div>
            </div>
          </div>

          <Link href="/aplicacion/grupos/agregar-pelicula" className="flex items-center px-3 py-2 rounded-md transition-colors group relative">
            <span className="text-base text-foreground group-hover:text-primary">
              Agregar Película
            </span>
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-200" />
          </Link>
        </div>

        {/* Desktop User Popover */}
        <div className="hidden lg:block">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full bg-secondary text-primary-foreground" aria-label="Menú de usuario">
                <User className="h-5 w-5" />
              </Button>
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
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-foreground truncate">{user?.name || 'Sin nombre'}</p>
                      <p className="text-xs text-muted-foreground truncate"> { user?.email || 'demo@example.com'}</p>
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
                    <Link href="/aplicacion/perfil">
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
                        <Link href="/aplicacion/configuracion">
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

        {/* Mobile Menu Button */}
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden text-foreground"
              aria-label="Abrir menú móvil"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-80 overflow-y-auto">
            <SheetHeader>
              <SheetTitle className="sr-only">Menú de navegación</SheetTitle>
            </SheetHeader>
            <div className="flex flex-col h-full">
              {/* Logo */}
              <div className="mb-6">
                <Logo />
              </div>

              {/* Navigation */}
              <div className="space-y-2 flex-1">
                <Button className="w-full justify-start text-foreground hover:bg-transparent" variant="ghost" asChild>
                  <Link href="/aplicacion">
                    Inicio
                  </Link>
                </Button>

                <Button className="w-full justify-start text-foreground hover:bg-transparent" variant="ghost" asChild>
                  <Link href="/aplicacion/grupos">
                    Grupos
                  </Link>
                </Button>

                <Button className="w-full justify-start text-foreground hover:bg-transparent ml-4" variant="ghost" asChild>
                  <Link href="/aplicacion/mis-grupos">
                    <User className="mr-2 h-4 w-4" />
                    Mis grupos
                  </Link>
                </Button>

                <Button className="w-full justify-start text-foreground hover:bg-transparent" variant="ghost" asChild>
                  <Link href="/aplicacion/grupos/agregar-pelicula">
                    Agregar Película
                  </Link>
                </Button>
              </div>

              {/* User Profile Section */}
              <div className="border-t border-secondary pt-4 mt-4">
                <div className="flex items-center gap-3 mb-4">
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className="text-primary">
                      <User />
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">{user?.name || 'Sin nombre'}</p>
                    <p className="text-xs text-muted-foreground truncate">{user?.email || 'demo@example.com'}</p>
                  </div>
                </div>

                <Button className="w-full justify-start text-foreground hover:bg-transparent" variant="ghost" asChild>
                  <Link href="/aplicacion/perfil">
                    <User className="mr-3 h-5 w-5" />
                    Perfil
                  </Link>
                </Button>

                <Button
                  onClick={() => signOut()}
                  className="w-full justify-start text-destructive hover:bg-transparent"
                  variant="ghost"
                >
                  <LogOut className="mr-3 h-5 w-5" />
                  Cerrar Sesión
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  )
}