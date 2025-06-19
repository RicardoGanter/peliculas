

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@radix-ui/react-select"
import { Switch } from "@radix-ui/react-switch"
import { HexColorPicker } from "react-colorful"
import { Upload, Lock, Unlock, ImageIcon, Palette } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface CreateGroupDialogProps {
  onCreateGroup: (groupData: any) => void
}

export function CreateGroupDialog({ onCreateGroup }: CreateGroupDialogProps) {
  const [groupData, setGroupData] = useState({
    name: "",
    description: "",
    isPrivate: false,
    password: "",
    passwordHint: "",
    backgroundColor: "#1e293b",
    backgroundImage: "",
  })

  const [activeTab, setActiveTab] = useState("color")

  const handleChange = (field: string, value: any) => {
    setGroupData({
      ...groupData,
      [field]: value,
    })
  }

  const handleSubmit = () => {
    onCreateGroup({
      ...groupData,
      id: `group-${Date.now()}`,
      memberCount: 1,
      createdBy: {
        name: "Usuario Demo",
        avatar: "/placeholder.svg?height=32&width=32",
      },
    })
  }

  const isFormValid =
    groupData.name.trim() && groupData.description.trim() && (!groupData.isPrivate || groupData.password.trim())

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-purple-600 hover:bg-purple-700">
          <Upload className="w-4 h-4 mr-2" />
          Crear Grupo
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-gray-800 border-gray-700 max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-white">Crear Nuevo Grupo</DialogTitle>
          <DialogDescription className="text-gray-400">
            Crea un grupo para compartir películas con amigos o comunidades específicas.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 py-4">
          <div className="grid gap-3">
            <Label htmlFor="name" className="text-white">
              Nombre del Grupo
            </Label>
            <Input
              id="name"
              placeholder="Ej: Cinéfilos Nocturnos"
              value={groupData.name}
              onChange={(e) => handleChange("name", e.target.value)}
              className="bg-gray-700 border-gray-600 text-white"
            />
          </div>

          <div className="grid gap-3">
            <Label htmlFor="description" className="text-white">
              Descripción
            </Label>
            <Textarea
              id="description"
              placeholder="Describe el propósito del grupo..."
              value={groupData.description}
              onChange={(e) => handleChange("description", e.target.value)}
              className="bg-gray-700 border-gray-600 text-white min-h-[100px]"
            />
          </div>

          <div className="grid gap-3">
            <Label className="text-white">Personalización</Label>
            <Tabs defaultValue="color" value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="bg-gray-700 border-gray-600">
                <TabsTrigger value="color" className="data-[state=active]:bg-gray-600">
                  <Palette className="w-4 h-4 mr-2" />
                  Color
                </TabsTrigger>
                <TabsTrigger value="image" className="data-[state=active]:bg-gray-600">
                  <ImageIcon className="w-4 h-4 mr-2" />
                  Imagen
                </TabsTrigger>
              </TabsList>
              <TabsContent value="color" className="mt-4">
                <div className="flex flex-col items-center gap-4">
                  <HexColorPicker
                    color={groupData.backgroundColor}
                    onChange={(color) => handleChange("backgroundColor", color)}
                  />
                  <div className="flex items-center gap-2">
                    <div
                      className="w-8 h-8 rounded-full border border-gray-600"
                      style={{ backgroundColor: groupData.backgroundColor }}
                    />
                    <Input
                      value={groupData.backgroundColor}
                      onChange={(e) => handleChange("backgroundColor", e.target.value)}
                      className="bg-gray-700 border-gray-600 text-white w-32"
                    />
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="image" className="mt-4">
                <div className="space-y-4">
                  <Input
                    placeholder="URL de la imagen de fondo"
                    value={groupData.backgroundImage}
                    onChange={(e) => handleChange("backgroundImage", e.target.value)}
                    className="bg-gray-700 border-gray-600 text-white"
                  />
                  {groupData.backgroundImage && (
                    <div className="relative h-32 rounded-md overflow-hidden">
                      <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${groupData.backgroundImage})` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    </div>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="private" className="text-white">
                Grupo Privado
              </Label>
              <p className="text-sm text-gray-400">Requiere contraseña para unirse</p>
            </div>
            <div className="flex items-center gap-2">
              {groupData.isPrivate ? (
                <Lock className="w-4 h-4 text-red-400" />
              ) : (
                <Unlock className="w-4 h-4 text-green-400" />
              )}
              <Switch
                id="private"
                checked={groupData.isPrivate}
                onCheckedChange={(checked) => handleChange("isPrivate", checked)}
              />
            </div>
          </div>

          {groupData.isPrivate && (
            <>
              <div className="grid gap-3">
                <Label htmlFor="password" className="text-white">
                  Contraseña
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Contraseña para unirse al grupo"
                  value={groupData.password}
                  onChange={(e) => handleChange("password", e.target.value)}
                  className="bg-gray-700 border-gray-600 text-white"
                />
              </div>

              <div className="grid gap-3">
                <Label htmlFor="passwordHint" className="text-white">
                  Pista para la contraseña (opcional)
                </Label>
                <Input
                  id="passwordHint"
                  placeholder="Ej: El nombre de la película que vimos juntos"
                  value={groupData.passwordHint}
                  onChange={(e) => handleChange("passwordHint", e.target.value)}
                  className="bg-gray-700 border-gray-600 text-white"
                />
                <p className="text-xs text-gray-400">
                  Esta pista será visible para cualquiera que intente unirse al grupo.
                </p>
              </div>
            </>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" className="border-gray-600 text-gray-300">
            Cancelar
          </Button>
          <Button onClick={handleSubmit} disabled={!isFormValid} className="bg-purple-600 hover:bg-purple-700">
            Crear Grupo
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
