"use client"
import { ExternalLink } from "lucide-react"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface WatchLink {
  url: string
  platform: string
}

interface MovieData {
  description?: string;
  watchLinks?: WatchLink[]
}

export const renderWatchButton = ({ movieData }: { movieData: MovieData }) => {
  if (!movieData.watchLinks || !Array.isArray(movieData.watchLinks) || movieData.watchLinks.length === 0) {
    return null
  }

  return (
    <div className="w-full">
      <Select onValueChange={(url) => window.open(url, "_blank")}>
        <SelectTrigger className="w-full bg-primary font-medium flex items-center justify-center gap-2">
          <ExternalLink className="w-4 h-4 text-primary-foreground" />
          <SelectValue placeholder="Ver Película" />
        </SelectTrigger>
        <SelectContent>
          {movieData.watchLinks.map((link: WatchLink, i: number) => (
            <SelectItem key={i} value={link.url}>
              {link.platform}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}