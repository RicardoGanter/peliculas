import { Film } from 'lucide-react'

export const Logo = () => {
  return (
    <div className="flex items-center space-x-3 text-foreground">
      <div className="w-10 h-10 bg-primary/40 rounded flex items-center justify-center">
        <Film className="h-6 w-6 text-primary" />
      </div>
      <p className="font-bold text-xl">PelisApp</p>
    </div>
  )
}