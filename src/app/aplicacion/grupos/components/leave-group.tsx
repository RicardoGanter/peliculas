import { DialogTitle } from "@radix-ui/react-dialog"
import { LogOut } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogTrigger } from "@/components/ui/dialog"
import { leaveGroupAction } from "@/server/groups/group/leave-group"

interface MembershipStatus {
  [key: string]: boolean
}

interface Group {
  id: string
}

export const LeaveGroup = ({
  setMembershipStatus,
  group
}: {
  setMembershipStatus: React.Dispatch<React.SetStateAction<MembershipStatus>>
  group: Group
}) => {
    
  const handleLeaveGroup = async (groupId: string) => {
    try {
      const result = await leaveGroupAction({ groupId })

      if (result?.data) {
        toast.success(result.data.message)
        setMembershipStatus((prev: MembershipStatus) => ({ ...prev, [groupId]: false }))
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Error al abandonar grupo")
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="destructive"
          size="sm"
          className="w-full"
        >
          <LogOut className="h-4 w-4 mr-2" />
          Abandonar
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle className="text-primary"> Estas seguro que quieres abandonar el grupo ? </DialogTitle> 
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancelar</Button>
          </DialogClose>
          <Button
            variant={"destructive"}
             
            onClick={() => handleLeaveGroup(group.id)}
          >
            abandonar
          </Button>
        </DialogFooter>
         
      </DialogContent>
    </Dialog>
  )
}