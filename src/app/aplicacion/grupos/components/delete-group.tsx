"use client"

import { useState } from "react"
import { toast } from "sonner"
import { DialogClose } from "@radix-ui/react-dialog"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
  DialogHeader,
  DialogDescription,
} from "@/components/ui/dialog"
import { deleteGroupAction } from "@/server/groups/group/delete-group"


interface PropsDeleteGroup {
  groupId: string
  groupName: string 
}

export const DeleteGroup = ({ groupId, groupName }: PropsDeleteGroup ) => {
  const [groupNameInput, setGroupNameInput] = useState("")
  const [open, setOpen] = useState(false)
  const handleDelete = async () => {
    if (groupName !== groupNameInput) {
      toast.error( "El nombre no coincide")
      return
    }
    try {
      await deleteGroupAction({ groupId, name: groupName })
      toast.success("Grupo eliminado")
      setOpen(false)
    } catch (error) {
      console.error("Error al eliminar el grupo:", error)
      toast.error("Error al eliminar el grupo")
    }
  }
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="destructive" className="w-full">Eliminar grupo</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="w-[90%]">¿Seguro que quieres eliminar el grupo ({groupName}) ?</DialogTitle>
          <DialogDescription>Escribe el nombre del grupo para confirmar</DialogDescription>
          <Input
            onChange={(e) => setGroupNameInput(e.target.value)}
            placeholder="nombre del grupo"
          />
          <div className="w-full flex flex-col gap-4 mt-2">
            { }
            <Button onClick={handleDelete}>Eliminar</Button>
            <DialogClose asChild>
              <Button variant="outline" >Cancelar</Button>
            </DialogClose>
          </div>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}
