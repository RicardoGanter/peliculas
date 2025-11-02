<<<<<<< Updated upstream
'use client'

import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { PanelLeftIcon } from 'lucide-react'

import { useIsMobile } from '@/hooks/use-mobile'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
=======
"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { ChevronLeft, ChevronRight, PanelLeftIcon } from "lucide-react"

import { useIsMobile } from "@/hooks/use-mobile"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
>>>>>>> Stashed changes
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
<<<<<<< Updated upstream
} from '@/components/ui/sheet'
import { Skeleton } from '@/components/ui/skeleton'
=======
} from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"
>>>>>>> Stashed changes
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
<<<<<<< Updated upstream
} from '@/components/ui/tooltip'

const SIDEBAR_COOKIE_NAME = 'sidebar_state'
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7
const SIDEBAR_WIDTH = '16rem'
const SIDEBAR_WIDTH_MOBILE = '18rem'
const SIDEBAR_WIDTH_ICON = '3rem'
const SIDEBAR_KEYBOARD_SHORTCUT = 'b'

type SidebarContextProps = {
  state: 'expanded' | 'collapsed'
=======
} from "@/components/ui/tooltip"

const SIDEBAR_COOKIE_NAME = "sidebar_state"
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7
const SIDEBAR_WIDTH = "16rem"
const SIDEBAR_WIDTH_MOBILE = "18rem"
const SIDEBAR_WIDTH_ICON = "3rem"
const SIDEBAR_KEYBOARD_SHORTCUT = "b"

type SidebarContextProps = {
  state: "expanded" | "collapsed"
>>>>>>> Stashed changes
  open: boolean
  setOpen: (open: boolean) => void
  openMobile: boolean
  setOpenMobile: (open: boolean) => void
  isMobile: boolean
  toggleSidebar: () => void
}

const SidebarContext = React.createContext<SidebarContextProps | null>(null)

function useSidebar() {
  const context = React.useContext(SidebarContext)
  if (!context) {
<<<<<<< Updated upstream
    throw new Error('useSidebar must be used within a SidebarProvider.')
=======
    throw new Error("useSidebar must be used within a SidebarProvider.")
>>>>>>> Stashed changes
  }

  return context
}

function SidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange: setOpenProp,
  className,
  style,
  children,
  ...props
<<<<<<< Updated upstream
}: React.ComponentProps<'div'> & {
=======
}: React.ComponentProps<"div"> & {
>>>>>>> Stashed changes
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const isMobile = useIsMobile()
  const [openMobile, setOpenMobile] = React.useState(false)

<<<<<<< Updated upstream
  // This is the internal state of the sidebar.
  // We use openProp and setOpenProp for control from outside the component.
=======
>>>>>>> Stashed changes
  const [_open, _setOpen] = React.useState(defaultOpen)
  const open = openProp ?? _open
  const setOpen = React.useCallback(
    (value: boolean | ((value: boolean) => boolean)) => {
<<<<<<< Updated upstream
      const openState = typeof value === 'function' ? value(open) : value
=======
      const openState = typeof value === "function" ? value(open) : value
>>>>>>> Stashed changes
      if (setOpenProp) {
        setOpenProp(openState)
      } else {
        _setOpen(openState)
      }

<<<<<<< Updated upstream
      // This sets the cookie to keep the sidebar state.
=======
>>>>>>> Stashed changes
      document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`
    },
    [setOpenProp, open]
  )

<<<<<<< Updated upstream
  // Helper to toggle the sidebar.
=======
>>>>>>> Stashed changes
  const toggleSidebar = React.useCallback(() => {
    return isMobile ? setOpenMobile((open) => !open) : setOpen((open) => !open)
  }, [isMobile, setOpen, setOpenMobile])

<<<<<<< Updated upstream
  // Adds a keyboard shortcut to toggle the sidebar.
=======
>>>>>>> Stashed changes
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === SIDEBAR_KEYBOARD_SHORTCUT &&
        (event.metaKey || event.ctrlKey)
      ) {
        event.preventDefault()
        toggleSidebar()
      }
    }

<<<<<<< Updated upstream
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [toggleSidebar])

  // We add a state so that we can do data-state="expanded" or "collapsed".
  // This makes it easier to style the sidebar with Tailwind classes.
  const state = open ? 'expanded' : 'collapsed'
=======
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [toggleSidebar])

  const state = open ? "expanded" : "collapsed"
>>>>>>> Stashed changes

  const contextValue = React.useMemo<SidebarContextProps>(
    () => ({
      state,
      open,
      setOpen,
      isMobile,
      openMobile,
      setOpenMobile,
      toggleSidebar,
    }),
    [state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar]
  )

  return (
    <SidebarContext.Provider value={contextValue}>
      <TooltipProvider delayDuration={0}>
        <div
          data-slot="sidebar-wrapper"
          style={
            {
<<<<<<< Updated upstream
              '--sidebar-width': SIDEBAR_WIDTH,
              '--sidebar-width-icon': SIDEBAR_WIDTH_ICON,
=======
              "--sidebar-width": SIDEBAR_WIDTH,
              "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
>>>>>>> Stashed changes
              ...style,
            } as React.CSSProperties
          }
          className={cn(
<<<<<<< Updated upstream
            'group/sidebar-wrapper has-data-[variant=inset]:bg-sidebar flex min-h-svh w-full',
=======
            "group/sidebar-wrapper has-data-[variant=inset]:bg-sidebar flex min-h-svh w-full",
>>>>>>> Stashed changes
            className
          )}
          {...props}
        >
          {children}
        </div>
      </TooltipProvider>
    </SidebarContext.Provider>
  )
}

function Sidebar({
<<<<<<< Updated upstream
  side = 'left',
  variant = 'sidebar',
  collapsible = 'offcanvas',
  className,
  children,
  ...props
}: React.ComponentProps<'div'> & {
  side?: 'left' | 'right'
  variant?: 'sidebar' | 'floating' | 'inset'
  collapsible?: 'offcanvas' | 'icon' | 'none'
}) {
  const { isMobile, state, openMobile, setOpenMobile } = useSidebar()

  if (collapsible === 'none') {
=======
  side = "left",
  variant = "sidebar",
  collapsible = "offcanvas",
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  side?: "left" | "right"
  variant?: "sidebar" | "floating" | "inset"
  collapsible?: "offcanvas" | "icon" | "none"
}) {
  const { isMobile, state, openMobile, setOpenMobile } = useSidebar()

  if (collapsible === "none") {
>>>>>>> Stashed changes
    return (
      <div
        data-slot="sidebar"
        className={cn(
<<<<<<< Updated upstream
          'bg-sidebar text-sidebar-foreground flex h-full w-(--sidebar-width) flex-col',
=======
          "backdrop-blur-2xl text-card-foreground flex h-full w-full flex-col border border-primary/20",
>>>>>>> Stashed changes
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }

  if (isMobile) {
    return (
      <Sheet open={openMobile} onOpenChange={setOpenMobile} {...props}>
        <SheetContent
          data-sidebar="sidebar"
          data-slot="sidebar"
          data-mobile="true"
<<<<<<< Updated upstream
          className="bg-sidebar text-sidebar-foreground w-(--sidebar-width) p-0 [&>button]:hidden"
          style={
            {
              '--sidebar-width': SIDEBAR_WIDTH_MOBILE,
=======
          className="bg-background text-card-foreground w-(--sidebar-width) p-0 [&>button]:hidden border border-primary/20"
          style={
            {
              "--sidebar-width": SIDEBAR_WIDTH_MOBILE,
>>>>>>> Stashed changes
            } as React.CSSProperties
          }
          side={side}
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Sidebar</SheetTitle>
            <SheetDescription>Displays the mobile sidebar.</SheetDescription>
          </SheetHeader>
          <div className="flex h-full w-full flex-col">{children}</div>
        </SheetContent>
      </Sheet>
    )
  }

  return (
    <div
<<<<<<< Updated upstream
      className="group peer text-sidebar-foreground hidden md:block"
      data-state={state}
      data-collapsible={state === 'collapsed' ? collapsible : ''}
=======
      className="group peer text-card-foreground hidden md:block"
      data-state={state}
      data-collapsible={state === "collapsed" ? collapsible : ""}
>>>>>>> Stashed changes
      data-variant={variant}
      data-side={side}
      data-slot="sidebar"
    >
<<<<<<< Updated upstream
      {/* This is what handles the sidebar gap on desktop */}
      <div
        data-slot="sidebar-gap"
        className={cn(
          'relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear',
          'group-data-[collapsible=offcanvas]:w-0',
          'group-data-[side=right]:rotate-180',
          variant === 'floating' || variant === 'inset'
            ? 'group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]'
            : 'group-data-[collapsible=icon]:w-(--sidebar-width-icon)'
=======
      <div
        data-slot="sidebar-gap"
        className={cn(
          "relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear",
          "group-data-[collapsible=offcanvas]:w-0",
          "group-data-[side=right]:rotate-180",
          variant === "floating" || variant === "inset"
            ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]"
            : "group-data-[collapsible=icon]:w-(--sidebar-width-icon)"
>>>>>>> Stashed changes
        )}
      />
      <div
        data-slot="sidebar-container"
        className={cn(
<<<<<<< Updated upstream
          'fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-linear md:flex',
          side === 'left'
            ? 'left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]'
            : 'right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]',
          // Adjust the padding for floating and inset variants.
          variant === 'floating' || variant === 'inset'
            ? 'p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]'
            : 'group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-r group-data-[side=right]:border-l',
=======
          "fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-linear md:flex",
          side === "left"
            ? "left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]"
            : "right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]",
          variant === "floating" || variant === "inset"
            ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]"
            : "group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-r group-data-[side=right]:border-l",
>>>>>>> Stashed changes
          className
        )}
        {...props}
      >
        <div
          data-sidebar="sidebar"
          data-slot="sidebar-inner"
<<<<<<< Updated upstream
          className="bg-sidebar group-data-[variant=floating]:border-sidebar-border flex h-full w-full flex-col group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:shadow-sm"
=======
          className="bg-background text-card-foreground flex h-full w-full flex-col border border-primary/20 overflow-hidden"
>>>>>>> Stashed changes
        >
          {children}
        </div>
      </div>
    </div>
  )
}

function SidebarTrigger({
  className,
  onClick,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { toggleSidebar } = useSidebar()

  return (
    <Button
      data-sidebar="trigger"
      data-slot="sidebar-trigger"
      variant="ghost"
      size="icon"
<<<<<<< Updated upstream
      className={cn('size-7', className)}
=======
      className={cn("size-7 hover:bg-primary/10 rounded-lg", className)}
>>>>>>> Stashed changes
      onClick={(event) => {
        onClick?.(event)
        toggleSidebar()
      }}
      {...props}
    >
<<<<<<< Updated upstream
      <PanelLeftIcon />
=======
      <ChevronLeft className="h-4 w-4 group-data-[state=collapsed]:rotate-180 transition-transform duration-200" />
>>>>>>> Stashed changes
      <span className="sr-only">Toggle Sidebar</span>
    </Button>
  )
}

<<<<<<< Updated upstream
function SidebarRail({ className, ...props }: React.ComponentProps<'button'>) {
=======
function SidebarRail({ className, ...props }: React.ComponentProps<"button">) {
>>>>>>> Stashed changes
  const { toggleSidebar } = useSidebar()

  return (
    <button
      data-sidebar="rail"
      data-slot="sidebar-rail"
      aria-label="Toggle Sidebar"
      tabIndex={-1}
      onClick={toggleSidebar}
      title="Toggle Sidebar"
      className={cn(
<<<<<<< Updated upstream
        'hover:after:bg-sidebar-border absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-all ease-linear group-data-[side=left]:-right-4 group-data-[side=right]:left-0 after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] sm:flex',
        'in-data-[side=left]:cursor-w-resize in-data-[side=right]:cursor-e-resize',
        '[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize',
        'hover:group-data-[collapsible=offcanvas]:bg-sidebar group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full',
        '[[data-side=left][data-collapsible=offcanvas]_&]:-right-2',
        '[[data-side=right][data-collapsible=offcanvas]_&]:-left-2',
=======
        "hover:after:bg-primary/30 absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-all ease-linear group-data-[side=left]:-right-4 group-data-[side=right]:left-0 after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] sm:flex",
        "in-data-[side=left]:cursor-w-resize in-data-[side=right]:cursor-e-resize",
        "[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize",
        "hover:group-data-[collapsible=offcanvas]:bg-primary/5 group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full",
        "[[data-side=left][data-collapsible=offcanvas]_&]:-right-2",
        "[[data-side=right][data-collapsible=offcanvas]_&]:-left-2",
>>>>>>> Stashed changes
        className
      )}
      {...props}
    />
  )
}

<<<<<<< Updated upstream
function SidebarInset({ className, ...props }: React.ComponentProps<'main'>) {
=======
function SidebarInset({ className, ...props }: React.ComponentProps<"main">) {
>>>>>>> Stashed changes
  return (
    <main
      data-slot="sidebar-inset"
      className={cn(
<<<<<<< Updated upstream
        'bg-background relative flex w-full flex-1 flex-col',
        'md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2',
=======
        "bg-background relative flex w-full flex-1 flex-col",
        "md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2",
>>>>>>> Stashed changes
        className
      )}
      {...props}
    />
  )
}

function SidebarInput({
  className,
  ...props
}: React.ComponentProps<typeof Input>) {
  return (
    <Input
      data-slot="sidebar-input"
      data-sidebar="input"
<<<<<<< Updated upstream
      className={cn('bg-background h-8 w-full shadow-none', className)}
=======
      className={cn("bg-background/50 backdrop-blur h-9 w-full rounded-lg border border-primary/20 text-sm", className)}
>>>>>>> Stashed changes
      {...props}
    />
  )
}

<<<<<<< Updated upstream
function SidebarHeader({ className, ...props }: React.ComponentProps<'div'>) {
=======
function SidebarHeader({ className, ...props }: React.ComponentProps<"div">) {
>>>>>>> Stashed changes
  return (
    <div
      data-slot="sidebar-header"
      data-sidebar="header"
<<<<<<< Updated upstream
      className={cn('flex flex-col gap-2 p-2', className)}
=======
      className={cn("flex flex-col gap-2 px-4 py-3", className)}
>>>>>>> Stashed changes
      {...props}
    />
  )
}

<<<<<<< Updated upstream
function SidebarFooter({ className, ...props }: React.ComponentProps<'div'>) {
=======
function SidebarFooter({ className, ...props }: React.ComponentProps<"div">) {
>>>>>>> Stashed changes
  return (
    <div
      data-slot="sidebar-footer"
      data-sidebar="footer"
<<<<<<< Updated upstream
      className={cn('flex flex-col gap-2 p-2', className)}
=======
      className={cn("flex flex-col gap-2 px-4 py-3 border-t border-primary/10", className)}
>>>>>>> Stashed changes
      {...props}
    />
  )
}

function SidebarSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="sidebar-separator"
      data-sidebar="separator"
<<<<<<< Updated upstream
      className={cn('bg-sidebar-border mx-2 w-auto', className)}
=======
      className={cn("bg-primary/15 mx-2 w-auto", className)}
>>>>>>> Stashed changes
      {...props}
    />
  )
}

<<<<<<< Updated upstream
function SidebarContent({ className, ...props }: React.ComponentProps<'div'>) {
=======
function SidebarContent({ className, ...props }: React.ComponentProps<"div">) {
>>>>>>> Stashed changes
  return (
    <div
      data-slot="sidebar-content"
      data-sidebar="content"
      className={cn(
<<<<<<< Updated upstream
        'flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden',
=======
        "flex min-h-0 flex-1 flex-col gap-1 overflow-auto group-data-[collapsible=icon]:overflow-hidden px-2",
>>>>>>> Stashed changes
        className
      )}
      {...props}
    />
  )
}

<<<<<<< Updated upstream
function SidebarGroup({ className, ...props }: React.ComponentProps<'div'>) {
=======
function SidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
>>>>>>> Stashed changes
  return (
    <div
      data-slot="sidebar-group"
      data-sidebar="group"
<<<<<<< Updated upstream
      className={cn('relative flex w-full min-w-0 flex-col p-2', className)}
=======
      className={cn("relative flex w-full min-w-0 flex-col gap-1", className)}
>>>>>>> Stashed changes
      {...props}
    />
  )
}

function SidebarGroupLabel({
  className,
  asChild = false,
  ...props
<<<<<<< Updated upstream
}: React.ComponentProps<'div'> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : 'div'
=======
}: React.ComponentProps<"div"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "div"
>>>>>>> Stashed changes

  return (
    <Comp
      data-slot="sidebar-group-label"
      data-sidebar="group-label"
      className={cn(
<<<<<<< Updated upstream
        'text-sidebar-foreground/70 ring-sidebar-ring flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium outline-hidden transition-[margin,opacity] duration-200 ease-linear focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0',
        'group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0',
=======
        "text-foreground/50 flex h-7 shrink-0 items-center rounded-md px-3 text-xs font-semibold uppercase tracking-wide outline-hidden transition-[margin,opacity] duration-200 ease-linear focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
        "group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0",
>>>>>>> Stashed changes
        className
      )}
      {...props}
    />
  )
}

function SidebarGroupAction({
  className,
  asChild = false,
  ...props
<<<<<<< Updated upstream
}: React.ComponentProps<'button'> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : 'button'
=======
}: React.ComponentProps<"button"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button"
>>>>>>> Stashed changes

  return (
    <Comp
      data-slot="sidebar-group-action"
      data-sidebar="group-action"
      className={cn(
<<<<<<< Updated upstream
        'text-sidebar-foreground ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground absolute top-3.5 right-3 flex aspect-square w-5 items-center justify-center rounded-md p-0 outline-hidden transition-transform focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0',
        // Increases the hit area of the button on mobile.
        'after:absolute after:-inset-2 md:after:hidden',
        'group-data-[collapsible=icon]:hidden',
=======
        "text-foreground hover:bg-primary/15 hover:text-primary absolute top-3.5 right-3 flex aspect-square w-5 items-center justify-center rounded-md p-0 outline-hidden transition-all focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
        "after:absolute after:-inset-2 md:after:hidden",
        "group-data-[collapsible=icon]:hidden",
>>>>>>> Stashed changes
        className
      )}
      {...props}
    />
  )
}

function SidebarGroupContent({
  className,
  ...props
<<<<<<< Updated upstream
}: React.ComponentProps<'div'>) {
=======
}: React.ComponentProps<"div">) {
>>>>>>> Stashed changes
  return (
    <div
      data-slot="sidebar-group-content"
      data-sidebar="group-content"
<<<<<<< Updated upstream
      className={cn('w-full text-sm', className)}
=======
      className={cn("w-full text-sm", className)}
>>>>>>> Stashed changes
      {...props}
    />
  )
}

<<<<<<< Updated upstream
function SidebarMenu({ className, ...props }: React.ComponentProps<'ul'>) {
=======
function SidebarMenu({ className, ...props }: React.ComponentProps<"ul">) {
>>>>>>> Stashed changes
  return (
    <ul
      data-slot="sidebar-menu"
      data-sidebar="menu"
<<<<<<< Updated upstream
      className={cn('flex w-full min-w-0 flex-col gap-1', className)}
=======
      className={cn("flex w-full min-w-0 flex-col gap-1", className)}
>>>>>>> Stashed changes
      {...props}
    />
  )
}

<<<<<<< Updated upstream
function SidebarMenuItem({ className, ...props }: React.ComponentProps<'li'>) {
=======
function SidebarMenuItem({ className, ...props }: React.ComponentProps<"li">) {
>>>>>>> Stashed changes
  return (
    <li
      data-slot="sidebar-menu-item"
      data-sidebar="menu-item"
<<<<<<< Updated upstream
      className={cn('group/menu-item relative', className)}
=======
      className={cn("group/menu-item relative", className)}
>>>>>>> Stashed changes
      {...props}
    />
  )
}

const sidebarMenuButtonVariants = cva(
<<<<<<< Updated upstream
  'peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-hidden ring-sidebar-ring transition-[width,height,padding] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 group-has-data-[sidebar=menu-action]/menu-item:pr-8 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
        outline:
          'bg-background shadow-[0_0_0_1px_hsl(var(--sidebar-border))] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-[0_0_0_1px_hsl(var(--sidebar-accent))]',
      },
      size: {
        default: 'h-8 text-sm',
        sm: 'h-7 text-xs',
        lg: 'h-12 text-sm group-data-[collapsible=icon]:p-0!',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
=======
  "peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-lg p-2.5 text-left text-sm outline-hidden transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 group-has-data-[sidebar=menu-action]/menu-item:pr-8 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 group-data-[collapsible=icon]:size-9! group-data-[collapsible=icon]:p-2!",
  {
    variants: {
      variant: {
        default: "text-foreground/70 hover:text-primary hover:bg-gradient-to-r hover:from-primary/10 hover:to-purple-600/5 border border-transparent hover:border-primary/30 data-[active=true]:bg-gradient-to-r data-[active=true]:from-primary/20 data-[active=true]:to-purple-600/10 data-[active=true]:text-primary data-[active=true]:border data-[active=true]:border-primary/40",
        outline:
          "bg-background/50 border border-primary/20 hover:bg-gradient-to-r hover:from-primary/10 hover:to-purple-600/5",
      },
      size: {
        default: "h-9 text-sm",
        sm: "h-8 text-xs px-2",
        lg: "h-10 text-sm group-data-[collapsible=icon]:p-0!",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
>>>>>>> Stashed changes
    },
  }
)

function SidebarMenuButton({
  asChild = false,
  isActive = false,
<<<<<<< Updated upstream
  variant = 'default',
  size = 'default',
  tooltip,
  className,
  ...props
}: React.ComponentProps<'button'> & {
=======
  variant = "default",
  size = "default",
  tooltip,
  className,
  ...props
}: React.ComponentProps<"button"> & {
>>>>>>> Stashed changes
  asChild?: boolean
  isActive?: boolean
  tooltip?: string | React.ComponentProps<typeof TooltipContent>
} & VariantProps<typeof sidebarMenuButtonVariants>) {
<<<<<<< Updated upstream
  const Comp = asChild ? Slot : 'button'
=======
  const Comp = asChild ? Slot : "button"
>>>>>>> Stashed changes
  const { isMobile, state } = useSidebar()

  const button = (
    <Comp
      data-slot="sidebar-menu-button"
      data-sidebar="menu-button"
      data-size={size}
      data-active={isActive}
      className={cn(sidebarMenuButtonVariants({ variant, size }), className)}
      {...props}
    />
  )

  if (!tooltip) {
    return button
  }

<<<<<<< Updated upstream
  if (typeof tooltip === 'string') {
=======
  if (typeof tooltip === "string") {
>>>>>>> Stashed changes
    tooltip = {
      children: tooltip,
    }
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent
        side="right"
        align="center"
<<<<<<< Updated upstream
        hidden={state !== 'collapsed' || isMobile}
=======
        hidden={state !== "collapsed" || isMobile}
>>>>>>> Stashed changes
        {...tooltip}
      />
    </Tooltip>
  )
}

function SidebarMenuAction({
  className,
  asChild = false,
  showOnHover = false,
  ...props
<<<<<<< Updated upstream
}: React.ComponentProps<'button'> & {
  asChild?: boolean
  showOnHover?: boolean
}) {
  const Comp = asChild ? Slot : 'button'
=======
}: React.ComponentProps<"button"> & {
  asChild?: boolean
  showOnHover?: boolean
}) {
  const Comp = asChild ? Slot : "button"
>>>>>>> Stashed changes

  return (
    <Comp
      data-slot="sidebar-menu-action"
      data-sidebar="menu-action"
      className={cn(
<<<<<<< Updated upstream
        'text-sidebar-foreground ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground peer-hover/menu-button:text-sidebar-accent-foreground absolute top-1.5 right-1 flex aspect-square w-5 items-center justify-center rounded-md p-0 outline-hidden transition-transform focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0',
        // Increases the hit area of the button on mobile.
        'after:absolute after:-inset-2 md:after:hidden',
        'peer-data-[size=sm]/menu-button:top-1',
        'peer-data-[size=default]/menu-button:top-1.5',
        'peer-data-[size=lg]/menu-button:top-2.5',
        'group-data-[collapsible=icon]:hidden',
        showOnHover &&
          'peer-data-[active=true]/menu-button:text-sidebar-accent-foreground group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 data-[state=open]:opacity-100 md:opacity-0',
=======
        "text-foreground hover:bg-primary/15 hover:text-primary peer-hover/menu-button:text-primary absolute top-1.5 right-1 flex aspect-square w-5 items-center justify-center rounded-md p-0 outline-hidden transition-all focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
        "after:absolute after:-inset-2 md:after:hidden",
        "peer-data-[size=sm]/menu-button:top-1",
        "peer-data-[size=default]/menu-button:top-1.5",
        "peer-data-[size=lg]/menu-button:top-2.5",
        "group-data-[collapsible=icon]:hidden",
        showOnHover &&
          "peer-data-[active=true]/menu-button:text-primary group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 data-[state=open]:opacity-100 md:opacity-0",
>>>>>>> Stashed changes
        className
      )}
      {...props}
    />
  )
}

function SidebarMenuBadge({
  className,
  ...props
<<<<<<< Updated upstream
}: React.ComponentProps<'div'>) {
=======
}: React.ComponentProps<"div">) {
>>>>>>> Stashed changes
  return (
    <div
      data-slot="sidebar-menu-badge"
      data-sidebar="menu-badge"
      className={cn(
<<<<<<< Updated upstream
        'text-sidebar-foreground pointer-events-none absolute right-1 flex h-5 min-w-5 items-center justify-center rounded-md px-1 text-xs font-medium tabular-nums select-none',
        'peer-hover/menu-button:text-sidebar-accent-foreground peer-data-[active=true]/menu-button:text-sidebar-accent-foreground',
        'peer-data-[size=sm]/menu-button:top-1',
        'peer-data-[size=default]/menu-button:top-1.5',
        'peer-data-[size=lg]/menu-button:top-2.5',
        'group-data-[collapsible=icon]:hidden',
=======
        "text-foreground pointer-events-none absolute right-1 flex h-5 min-w-5 items-center justify-center rounded-md px-1 text-xs font-medium tabular-nums select-none bg-primary/20 border border-primary/40",
        "peer-hover/menu-button:text-primary peer-data-[active=true]/menu-button:text-primary peer-data-[active=true]/menu-button:bg-primary/30",
        "peer-data-[size=sm]/menu-button:top-1",
        "peer-data-[size=default]/menu-button:top-1.5",
        "peer-data-[size=lg]/menu-button:top-2.5",
        "group-data-[collapsible=icon]:hidden",
>>>>>>> Stashed changes
        className
      )}
      {...props}
    />
  )
}

function SidebarMenuSkeleton({
  className,
  showIcon = false,
  ...props
<<<<<<< Updated upstream
}: React.ComponentProps<'div'> & {
  showIcon?: boolean
}) {
  // Random width between 50 to 90%.
=======
}: React.ComponentProps<"div"> & {
  showIcon?: boolean
}) {
>>>>>>> Stashed changes
  const width = React.useMemo(() => {
    return `${Math.floor(Math.random() * 40) + 50}%`
  }, [])

  return (
    <div
      data-slot="sidebar-menu-skeleton"
      data-sidebar="menu-skeleton"
<<<<<<< Updated upstream
      className={cn('flex h-8 items-center gap-2 rounded-md px-2', className)}
=======
      className={cn("flex h-8 items-center gap-2 rounded-lg px-2.5", className)}
>>>>>>> Stashed changes
      {...props}
    >
      {showIcon && (
        <Skeleton
          className="size-4 rounded-md"
          data-sidebar="menu-skeleton-icon"
        />
      )}
      <Skeleton
        className="h-4 max-w-(--skeleton-width) flex-1"
        data-sidebar="menu-skeleton-text"
        style={
          {
<<<<<<< Updated upstream
            '--skeleton-width': width,
=======
            "--skeleton-width": width,
>>>>>>> Stashed changes
          } as React.CSSProperties
        }
      />
    </div>
  )
}

<<<<<<< Updated upstream
function SidebarMenuSub({ className, ...props }: React.ComponentProps<'ul'>) {
=======
function SidebarMenuSub({ className, ...props }: React.ComponentProps<"ul">) {
>>>>>>> Stashed changes
  return (
    <ul
      data-slot="sidebar-menu-sub"
      data-sidebar="menu-sub"
      className={cn(
<<<<<<< Updated upstream
        'border-sidebar-border mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l px-2.5 py-0.5',
        'group-data-[collapsible=icon]:hidden',
=======
        "border-primary/20 mx-2 flex min-w-0 translate-x-px flex-col gap-1 border-l px-2.5 py-0.5 ml-3",
        "group-data-[collapsible=icon]:hidden",
>>>>>>> Stashed changes
        className
      )}
      {...props}
    />
  )
}

function SidebarMenuSubItem({
  className,
  ...props
<<<<<<< Updated upstream
}: React.ComponentProps<'li'>) {
=======
}: React.ComponentProps<"li">) {
>>>>>>> Stashed changes
  return (
    <li
      data-slot="sidebar-menu-sub-item"
      data-sidebar="menu-sub-item"
<<<<<<< Updated upstream
      className={cn('group/menu-sub-item relative', className)}
=======
      className={cn("group/menu-sub-item relative", className)}
>>>>>>> Stashed changes
      {...props}
    />
  )
}

function SidebarMenuSubButton({
  asChild = false,
<<<<<<< Updated upstream
  size = 'md',
  isActive = false,
  className,
  ...props
}: React.ComponentProps<'a'> & {
  asChild?: boolean
  size?: 'sm' | 'md'
  isActive?: boolean
}) {
  const Comp = asChild ? Slot : 'a'
=======
  size = "md",
  isActive = false,
  className,
  ...props
}: React.ComponentProps<"a"> & {
  asChild?: boolean
  size?: "sm" | "md"
  isActive?: boolean
}) {
  const Comp = asChild ? Slot : "a"
>>>>>>> Stashed changes

  return (
    <Comp
      data-slot="sidebar-menu-sub-button"
      data-sidebar="menu-sub-button"
      data-size={size}
      data-active={isActive}
      className={cn(
<<<<<<< Updated upstream
        'text-sidebar-foreground ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground active:bg-sidebar-accent active:text-sidebar-accent-foreground [&>svg]:text-sidebar-accent-foreground flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 outline-hidden focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0',
        'data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground',
        size === 'sm' && 'text-xs',
        size === 'md' && 'text-sm',
        'group-data-[collapsible=icon]:hidden',
=======
        "text-foreground/70 flex h-8 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-lg px-2.5 outline-hidden focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 transition-all duration-300",
        "hover:text-primary hover:bg-gradient-to-r hover:from-primary/10 hover:to-purple-600/5 hover:border-l-2 hover:border-primary/30 hover:pl-2",
        "data-[active=true]:text-primary data-[active=true]:bg-primary/15 data-[active=true]:border-l-2 data-[active=true]:border-primary",
        size === "sm" && "text-xs",
        size === "md" && "text-sm",
        "group-data-[collapsible=icon]:hidden",
>>>>>>> Stashed changes
        className
      )}
      {...props}
    />
  )
}

export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
<<<<<<< Updated upstream
}
=======
}
>>>>>>> Stashed changes
