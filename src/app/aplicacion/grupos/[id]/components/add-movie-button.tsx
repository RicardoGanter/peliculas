"use client"

import { Plus } from "lucide-react"

import { Button } from "@/components/ui/button"

interface AddMovieButtonProps {
  onAddMovie: () => void
}

export const AddMovieButton = ({ onAddMovie }: AddMovieButtonProps) => {
  return (
    <Button
      onClick={onAddMovie}
      className="fixed top-4 right-4 z-50 shadow-lg"
      size="lg"
    >
      <Plus className="w-5 h-5 mr-2" />
      Agregar Película
    </Button>
  )
}