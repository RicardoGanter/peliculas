import * as React from 'react'
import { cn } from '@/lib/utils'

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'border-input placeholder:text-muted-foreground text-foreground focus-visible:border-primary focus-visible:ring-primary/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive bg-background/50 backdrop-blur-md hover:bg-background/70 flex field-sizing-content min-h-20 w-full rounded-lg border border-primary/30 px-3 py-2.5 text-base shadow-sm transition-all outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none md:text-sm',
        className
      )}
      {...props}
    />
  )
}

export { Textarea }