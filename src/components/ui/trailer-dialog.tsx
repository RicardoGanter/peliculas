"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Play } from "lucide-react"

interface TrailerDialogProps {
  trailerUrl: string
  movieTitle: string
  children?: React.ReactNode
}

export function TrailerDialog({ trailerUrl, movieTitle, children }: TrailerDialogProps) {
  const [isOpen, setIsOpen] = useState(false)

  // Convert IMDB URL to embed URL if needed
  const getEmbedUrl = (url: string) => {
    if (url.includes("imdb.com")) {
      // Extract video ID from IMDB URL
      const videoIdMatch = url.match(/\/video\/(vi\d+)/)
      if (videoIdMatch) {
        return `https://www.imdb.com/video/embed/${videoIdMatch[1]}`
      }
    }
    return url
  }

  const embedUrl = getEmbedUrl(trailerUrl)

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children || (
          <Button
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
          >
            <Play className="h-4 w-4" />
            Ver Trailer
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-4xl w-full">
        <DialogHeader>
          <DialogTitle>Trailer - {movieTitle}</DialogTitle>
        </DialogHeader>
        <div className="aspect-video w-full">
          <iframe
            src={embedUrl}
            className="w-full h-full rounded-lg"
            allowFullScreen
            allow="autoplay; encrypted-media"
            title={`Trailer de ${movieTitle}`}
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}