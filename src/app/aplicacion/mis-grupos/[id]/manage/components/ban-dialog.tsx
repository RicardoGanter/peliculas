"use client"

import { useState } from "react"
import { AlertTriangle } from "lucide-react"

import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"

type BanDuration = "1h" | "24h" | "7d" | "30d" | "permanent"

interface BanDialogProps {
   isOpen: boolean
   onClose: () => void
   onConfirm: (duration: BanDuration, deleteContent: boolean) => void
   memberName: string
   isLoading?: boolean
}

export const BanDialog = ({ isOpen, onClose, onConfirm, memberName, isLoading = false }: BanDialogProps) => {
  const [duration, setDuration] = useState<BanDuration>("permanent")
  const [deleteContent, setDeleteContent] = useState(false)

  const handleConfirm = () => {
    onConfirm(duration, deleteContent)
    onClose()
    // Reset state
    setDuration("permanent")
    setDeleteContent(false)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-500" />
            Banear Miembro
          </DialogTitle>
          <DialogDescription>
            ¿Estás seguro de que quieres banear a <strong>{memberName}</strong>?
            Esta acción puede tener consecuencias permanentes.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium">Duración del ban</label>
            <Select value={duration} onValueChange={(value) => setDuration(value as BanDuration)}>
              <SelectTrigger className="w-full mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1h">1 hora</SelectItem>
                <SelectItem value="24h">24 horas</SelectItem>
                <SelectItem value="7d">7 días</SelectItem>
                <SelectItem value="30d">30 días</SelectItem>
                <SelectItem value="permanent">Permanente</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="delete-content"
              checked={deleteContent}
              onCheckedChange={(checked) => setDeleteContent(checked as boolean)}
            />
            <label
              htmlFor="delete-content"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Eliminar todo el contenido del usuario
            </label>
          </div>

          {deleteContent && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-sm text-red-800">
                <strong>Advertencia:</strong> Esta acción eliminará permanentemente todos los comentarios,
                ratings y votos del usuario en este grupo. Esta acción no se puede deshacer.
              </p>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            Cancelar
          </Button>
          <Button variant="destructive" onClick={handleConfirm} disabled={isLoading}>
            {isLoading ? (
              <div className="flex items-center gap-2">
                <Skeleton className="h-4 w-16" />
              </div>
            ) : (
              "Banear Miembro"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}