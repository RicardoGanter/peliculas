import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogTrigger } from "@/components/ui/dialog"
import { DialogTitle } from "@radix-ui/react-dialog"
import { LogOut } from "lucide-react"

export const LeaveGroup = ({setMembershipStatus, group}: any) =>{
    
  const handleLeaveGroup = async (groupId: string) => {
    try {
      const response = await fetch('/api/groups/group/leave', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ groupId }),
      })
      const data = await response.json()

      if (data.success) {
        console.log('Usuario salió exitosamente:', data)
        setMembershipStatus((prev:any) => ({ ...prev, [groupId]: false }))
      } else {
        console.error('Error al salir:', data.message)
      }
    } catch (error) {
      console.error('Error al abandonar grupo:', error)
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="destructive"
          className="w-full"
          size="sm"
          >
          <LogOut className="h-4 w-4" />
          Abandonar
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle> Estas seguro que quieres abandonar el grupo ? </DialogTitle> 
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