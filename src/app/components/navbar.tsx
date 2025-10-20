'use client'

import { Link as ScrollLink } from 'react-scroll'
import { RedirectButton } from './redirectButton'
import { Logo } from '@/components/ui/logo'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Menu } from 'lucide-react'

export const Navbar = () => {
  const navItems = ['Inicio', 'Características', 'Roadmap', 'Dudas']
  return (
    <>
      <div className="fixed top-0 left-0 w-screen h-2 md:h-20 pointer-events-none z-40 backdrop-blur-xl" />
      <header className="z-50 sticky top-1 md:top-6 left-0 mx-1 lg:mx-20 bg-background/70 rounded-full backdrop-blur-xl shadow-lg border border-primary">
        <div className="ml-6 lg:ml-15 mr-2">
          <div className="flex items-center justify-between py-2 mx-0">
            <Logo />
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-4 lg:space-x-8">
              {navItems.map((item) => (
                <ScrollLink
                  key={item}
                  to={item.toLowerCase()}
                  smooth={true}
                  duration={500}
                  offset={-80}
                  className="text-foreground hover:text-primary text-xl font-light cursor-pointer transition-colors duration-200"
                >
                  {item}
                </ScrollLink>
              ))}
            </nav>
            <RedirectButton />
            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="md:hidden mr-9">
                  <Menu />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 overflow-y-auto p-4">
                <SheetHeader>
                  <SheetTitle className="sr-only">Menú de navegación</SheetTitle>
                </SheetHeader>
                <div className="flex flex-col h-full">
                  <div className="mb-6">
                    <Logo />
                  </div>
                  <div className="space-y-4 flex-1">
                    {navItems.map((item) => (
                      <ScrollLink
                        key={item}
                        to={item.toLowerCase()}
                        smooth={true}
                        duration={500}
                        offset={-80}
                        className="block text-primary-foreground font-medium py-2 cursor-pointer"
                      >
                        {item}
                      </ScrollLink>
                    ))}
                  </div>
                  <RedirectButton className="block w-full" />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  )
}