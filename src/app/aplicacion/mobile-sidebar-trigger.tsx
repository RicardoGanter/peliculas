"use client"

import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useSidebar } from "@/components/ui/sidebar"

export function MobileSidebarTrigger() {
  const { setOpenMobile } = useSidebar()

  return (
    <Button 
      variant="ghost" 
      size="icon"
      onClick={() => setOpenMobile(true)}
      className="h-9 w-9 hover:bg-primary/10"
    >
      <Menu className="h-5 w-5" />
      <span className="sr-only">Abrir menú</span>
    </Button>
  )
}