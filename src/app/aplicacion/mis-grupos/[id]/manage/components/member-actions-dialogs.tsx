"use client"

import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"

import { BanDialog } from "./ban-dialog"

type BanDuration = "1h" | "24h" | "7d" | "30d" | "permanent"

interface MemberActionsDialogsProps {
  kickDialogOpen: boolean
  assignLeaderDialogOpen: boolean
  banDialogOpen: boolean
  selectedMemberForAction: { id: string; name: string; action: "kick" | "assign" } | null
  selectedMemberForBan: { id: string; name: string } | null
  isKicking: boolean
  isAssigningLeader: boolean
  isBanning: boolean
  onKickDialogChange: (open: boolean) => void
  onAssignLeaderDialogChange: (open: boolean) => void
  onBanDialogChange: (open: boolean) => void
  onKickConfirm: () => void
  onAssignLeaderConfirm: () => void
  onBanConfirm: (duration: BanDuration, deleteContent: boolean) => void
}

export const MemberActionsDialogs = ({
  kickDialogOpen,
  assignLeaderDialogOpen,
  banDialogOpen,
  selectedMemberForAction,
  selectedMemberForBan,
  isKicking,
  isAssigningLeader,
  isBanning,
  onKickDialogChange,
  onAssignLeaderDialogChange,
  onBanDialogChange,
  onKickConfirm,
  onAssignLeaderConfirm,
  onBanConfirm
}: MemberActionsDialogsProps) => {
  return (
    <>
      <Dialog
        open={kickDialogOpen}
        onOpenChange={(open) => {
          onKickDialogChange(open)
          if (!open) {
            // Reset state when dialog closes
          }
        }}
      >
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Expulsar Miembro</DialogTitle>
            <DialogDescription>
              ¿Estás seguro de que quieres expulsar a <strong>{selectedMemberForAction?.name}</strong> del grupo?
              Podrá volver a unirse usando la contraseña del grupo.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => onKickDialogChange(false)} disabled={isKicking}>
              Cancelar
            </Button>
            <Button onClick={onKickConfirm} className="bg-orange-600 hover:bg-orange-700" disabled={isKicking}>
              {isKicking ? (
                <div className="flex items-center gap-2">
                  <Skeleton className="h-4 w-16" />
                </div>
              ) : (
                "Expulsar"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={assignLeaderDialogOpen}
        onOpenChange={(open) => {
          onAssignLeaderDialogChange(open)
          if (!open) {
            // Reset state when dialog closes
          }
        }}
      >
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Asignar Nuevo Líder</DialogTitle>
            <DialogDescription>
              ¿Estás seguro de que quieres asignar a <strong>{selectedMemberForAction?.name}</strong> como el nuevo líder del grupo?
              Perderás tus privilegios de líder.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => onAssignLeaderDialogChange(false)} disabled={isAssigningLeader}>
              Cancelar
            </Button>
            <Button onClick={onAssignLeaderConfirm} className="bg-blue-600 hover:bg-blue-700" disabled={isAssigningLeader}>
              {isAssigningLeader ? (
                <div className="flex items-center gap-2">
                  <Skeleton className="h-4 w-20" />
                </div>
              ) : (
                "Asignar Líder"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <BanDialog
        isOpen={banDialogOpen}
        onClose={() => onBanDialogChange(false)}
        onConfirm={onBanConfirm}
        memberName={selectedMemberForBan?.name || ""}
        isLoading={isBanning}
      />
    </>
  )
}