import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-bold tracking-wide transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*=\'size-\'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none cursor-pointer relative overflow-hidden',
  {
    variants: {
      variant: {
        default: 
          'bg-gradient-to-br from-primary/80 via-primary to-purple-600/80 text-primary-foreground shadow-[0_0_30px_rgba(168,85,247,0.3),inset_0_1px_0_rgba(255,255,255,0.1)] border border-primary/40 backdrop-blur-md hover:shadow-[0_0_40px_rgba(168,85,247,0.5),inset_0_1px_0_rgba(255,255,255,0.2)] hover:border-primary/60 active:shadow-[0_0_20px_rgba(168,85,247,0.3),inset_0_2px_8px_rgba(0,0,0,0.3)]',
        destructive: 
          'border-1 border-destructive bg-transparent backdrop-blur-sm text-destructive hover:bg-gradient-to-r hover:from-destructive/10 hover:via-destructive/20 hover:to-destructive/10 hover:shadow-[inset_0_0_20px_rgba(239,68,68,0.2)] active:bg-destructive/5 active:shadow-[inset_0_2px_8px_rgba(239,68,68,0.3)]',
        outline: 
          'border-1 border-primary bg-transparent backdrop-blur-sm text-primary hover:bg-gradient-to-r hover:from-primary/10 hover:via-primary/20 hover:to-primary/10 hover:shadow-[inset_0_0_20px_rgba(168,85,247,0.2)] active:bg-primary/5 active:shadow-[inset_0_2px_8px_rgba(168,85,247,0.3)]',
        secondary: 
          'bg-gradient-to-br from-zinc-700 via-zinc-600 to-zinc-700 text-white backdrop-blur-md border border-zinc-500/30 shadow-[0_4px_20px_rgba(0,0,0,0.4)] hover:shadow-[0_6px_30px_rgba(168,85,247,0.2)] hover:border-primary/40 before:absolute before:inset-0 before:bg-gradient-to-t before:from-primary/10 before:to-transparent before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300 active:shadow-[inset_0_2px_8px_rgba(0,0,0,0.5)]',
        ghost: 
          'hover:bg-gradient-to-r hover:from-primary/10 hover:via-primary/20 hover:to-primary/10 text-primary hover:shadow-[inset_0_0_20px_rgba(168,85,247,0.2)] backdrop-blur-sm active:bg-primary/5 active:shadow-[inset_0_2px_8px_rgba(168,85,247,0.25)]',
        link: 
          'text-primary underline-offset-4 hover:underline bg-gradient-to-r from-primary via-purple-400 to-primary bg-clip-text hover:text-transparent relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 hover:after:w-full after:bg-gradient-to-r after:from-primary after:to-purple-400 after:transition-all after:duration-300 active:opacity-70',
      },
      size: {
        default: 'h-11 px-6 py-2.5 has-[>svg]:px-5',
        sm: 'h-9 rounded-lg gap-1.5 px-4 text-xs has-[>svg]:px-3.5',
        lg: 'h-14 rounded-2xl px-8 text-base has-[>svg]:px-6',
        icon: 'size-11',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : 'button'
  return (
    <Comp
      data-slot={asChild ? undefined : 'button'}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }