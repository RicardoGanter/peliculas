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

interface PropsDeleteGroup {
  groupId: string
  groupName: string 
}

export const DeleteGroup = ({ groupId, groupName }: PropsDeleteGroup ) => {
  const [groupNameInput, setGroupNameInput] = useState("")
  const handleDelete = async () => {
    console.log(groupName, groupNameInput)
    if (groupName !== groupNameInput) {
      alert("El nombre no coincide")
      return
    }
    const response = await fetch("/api/groups/group/delete", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ groupId, name: groupName }),
    })
    const result = await response.json()
    if (result.success) {
      alert("Grupo eliminado")
    } else {
      alert(result.message)
    }
  }
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="destructive" className="w-full">Eliminar grupo</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>¿Seguro que quieres eliminar el grupo "{groupName}" ?</DialogTitle>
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
