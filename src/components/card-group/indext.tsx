

"use client"

import { useState } from "react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Lock, Users, Info, Eye, EyeOff } from "lucide-react"
import { motion } from "framer-motion"
import { DialogHeader, DialogFooter } from "../ui/dialog"
import {  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  DialogClose, } from "@radix-ui/react-dialog"

interface GroupCardProps {
  group: {
    id: string
    name: string
    description: string
    memberCount: number
    isPrivate: boolean
    backgroundImage?: string
    backgroundColor?: string
    createdBy: {
      name: string
      avatar?: string
    }
    passwordHint?: string
  }
  onJoin: (groupId: string, password?: string) => void
}

export function GroupCard({ group, onJoin }: GroupCardProps) {
  const [password, setPassword] = useState("")
  const [showPasswordHint, setShowPasswordHint] = useState(false)
  const [passwordError, setPasswordError] = useState(false)

  const handleJoin = () => {
    if (group.isPrivate && !password) {
      setPasswordError(true)
      return
    }

    onJoin(group.id, group.isPrivate ? password : undefined)
  }

  const backgroundStyle = {
    backgroundImage: group.backgroundImage ? `url(${group.backgroundImage})` : undefined,
    backgroundColor: group.backgroundColor || "#1f2937",
    backgroundSize: "cover",
    backgroundPosition: "center",
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.02 }}
      className="h-full"
    >
      <Card className="overflow-hidden h-full flex flex-col border-gray-700 shadow-lg hover:shadow-xl transition-all">
        <div className="h-32 relative" style={backgroundStyle}>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-white drop-shadow-md">{group.name}</h3>
              {group.isPrivate ? (
                <Badge variant="outline" className="bg-black/50 border-red-500 text-red-300">
                  <Lock className="w-3 h-3 mr-1" />
                  Privado
                </Badge>
              ) : (
                <Badge variant="outline" className="bg-black/50 border-green-500 text-green-300">
                  <Users className="w-3 h-3 mr-1" />
                  Público
                </Badge>
              )}
            </div>
          </div>
        </div>

        <CardContent className="flex-grow pt-4">
          <div className="flex items-center gap-3 mb-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={group.createdBy.avatar || "/placeholder.svg"} alt={group.createdBy.name} />
              <AvatarFallback>{group.createdBy.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm text-gray-400">Creado por</p>
              <p className="text-sm font-medium text-white">{group.createdBy.name}</p>
            </div>
          </div>

          <p className="text-gray-300 text-sm mb-4">{group.description}</p>

          <div className="flex items-center text-sm text-gray-400">
            <Users className="w-4 h-4 mr-1" />
            <span>{group.memberCount} miembros</span>
          </div>
        </CardContent>

        <CardFooter className="pt-0">
          {group.isPrivate ? (
            <Dialog>
              <DialogTrigger asChild>
                <Button className="w-full bg-purple-600 hover:bg-purple-700">Unirse al Grupo</Button>
              </DialogTrigger>
              <DialogContent className="bg-gray-800 border-gray-700">
                <DialogHeader>
                  <DialogTitle className="text-white">Unirse a {group.name}</DialogTitle>
                  <DialogDescription className="text-gray-400">
                    Este es un grupo privado. Ingresa la contraseña para unirte.
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Input
                      type="password"
                      placeholder="Contraseña del grupo"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value)
                        setPasswordError(false)
                      }}
                      className={`bg-gray-700 border-gray-600 text-white ${passwordError ? "border-red-500" : ""}`}
                    />
                    {passwordError && <p className="text-sm text-red-500">La contraseña es requerida</p>}
                  </div>

                  {group.passwordHint && (
                    <div className="bg-gray-700/50 p-3 rounded-lg border border-gray-600">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2 text-gray-300">
                          <Info className="w-4 h-4 text-blue-400" />
                          <span className="font-medium">Pista</span>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setShowPasswordHint(!showPasswordHint)}
                          className="h-8 w-8 p-0"
                        >
                          {showPasswordHint ? (
                            <EyeOff className="w-4 h-4 text-gray-400" />
                          ) : (
                            <Eye className="w-4 h-4 text-gray-400" />
                          )}
                        </Button>
                      </div>
                      {showPasswordHint && <p className="text-sm text-gray-300">{group.passwordHint}</p>}
                    </div>
                  )}
                </div>

                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="outline" className="border-gray-600 text-gray-300">
                      Cancelar
                    </Button>
                  </DialogClose>
                  <Button onClick={handleJoin} className="bg-purple-600 hover:bg-purple-700">
                    Unirse
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          ) : (
            <Button onClick={handleJoin} className="w-full bg-purple-600 hover:bg-purple-700">
              Unirse al Grupo
            </Button>
          )}
        </CardFooter>
      </Card>
    </motion.div>
  )
}
