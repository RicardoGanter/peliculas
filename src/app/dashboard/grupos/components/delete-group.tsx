"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
  DialogHeader,
} from "@/components/ui/dialog"
import { useState } from "react"
import { toast } from "sonner"
import { deleteGroupAction } from "@/server/groups/group/delete-group"

interface PropsDeleteGroup {
  groupId: string
  groupName: string 
}

export const DeleteGroup = ({ groupId, groupName }: PropsDeleteGroup ) => {
  const [groupNameInput, setGroupNameInput] = useState("")
  const handleDelete = async () => {
    if (groupName !== groupNameInput) {
      toast("El nombre no coincide")
      return
    }
    await deleteGroupAction({ groupId: groupId, name: groupName })
    toast("Grupo eliminado")
  }
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="destructive" className="w-full">Eliminar grupo</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>¿Seguro que quieres eliminar el grupo ({groupName}) ?</DialogTitle>
          <p>Escribe el nombre del grupo para confirmar:</p>
          <Input
            onChange={(e) => setGroupNameInput(e.target.value)}
            placeholder="nombre del grupo"
          />
          <Button onClick={handleDelete}>Eliminar</Button>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}
