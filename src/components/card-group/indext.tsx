

// "use client"

// import { useState } from "react"
// import { Card, CardContent, CardFooter } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
// import { Badge } from "@/components/ui/badge"
// import { Lock, Users, Info, Eye, EyeOff } from "lucide-react"
// import { motion } from "framer-motion"
// import { DialogHeader, DialogFooter } from "../ui/dialog"
// import {  Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogTitle,
//   DialogTrigger,
//   DialogClose, } from "@radix-ui/react-dialog"

// interface GroupCardProps {
//   group: {
//     id: string
//     name: string
//     description: string
//     memberCount: number
//     isPrivate: boolean
//     backgroundImage?: string
//     backgroundColor?: string
//     createdBy: {
//       name: string
//       avatar?: string
//     }
//     passwordHint?: string
//   }
//   onJoin: (groupId: string, password?: string) => void
// }

// export function GroupCard({ group, onJoin }: GroupCardProps) {
//   const [password, setPassword] = useState("")
//   const [showPasswordHint, setShowPasswordHint] = useState(false)
//   const [passwordError, setPasswordError] = useState(false)

//   const handleJoin = () => {
//     if (group.isPrivate && !password) {
//       setPasswordError(true)
//       return
//     }

//     onJoin(group.id, group.isPrivate ? password : undefined)
//   }

//   const backgroundStyle = {
//     backgroundImage: group.backgroundImage ? `url(${group.backgroundImage})` : undefined,
//     backgroundColor: group.backgroundColor || "#1f2937",
//     backgroundSize: "cover",
//     backgroundPosition: "center",
//   }

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.3 }}
//       whileHover={{ scale: 1.02 }}
//       className="h-full"
//     >
//       <Card className="overflow-hidden h-full flex flex-col border-gray-700 shadow-lg hover:shadow-xl transition-all">
//         <div className="h-32 relative" style={backgroundStyle}>
//           <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
//           <div className="absolute bottom-0 left-0 right-0 p-4">
//             <div className="flex items-center justify-between">
//               <h3 className="text-xl font-bold text-white drop-shadow-md">{group.name}</h3>
//               {group.isPrivate ? (
//                 <Badge variant="outline" className="bg-black/50 border-red-500 text-red-300">
//                   <Lock className="w-3 h-3 mr-1" />
//                   Privado
//                 </Badge>
//               ) : (
//                 <Badge variant="outline" className="bg-black/50 border-green-500 text-green-300">
//                   <Users className="w-3 h-3 mr-1" />
//                   Público
//                 </Badge>
//               )}
//             </div>
//           </div>
//         </div>

//         <CardContent className="flex-grow pt-4">
//           <div className="flex items-center gap-3 mb-3">
//             <Avatar className="h-8 w-8">
//               <AvatarImage src={group.createdBy.avatar || "/placeholder.svg"} alt={group.createdBy.name} />
//               <AvatarFallback>{group.createdBy.name.charAt(0)}</AvatarFallback>
//             </Avatar>
//             <div>
//               <p className="text-sm text-gray-400">Creado por</p>
//               <p className="text-sm font-medium text-white">{group.createdBy.name}</p>
//             </div>
//           </div>

//           <p className="text-gray-300 text-sm mb-4">{group.description}</p>

//           <div className="flex items-center text-sm text-gray-400">
//             <Users className="w-4 h-4 mr-1" />
//             <span>{group.memberCount} miembros</span>
//           </div>
//         </CardContent>

//         <CardFooter className="pt-0">
//           {group.isPrivate ? (
//             <Dialog>
//               <DialogTrigger asChild>
//                 <Button className="w-full bg-purple-600 hover:bg-purple-700">Unirse al Grupo</Button>
//               </DialogTrigger>
//               <DialogContent className="bg-gray-800 border-gray-700">
//                 <DialogHeader>
//                   <DialogTitle className="text-white">Unirse a {group.name}</DialogTitle>
//                   <DialogDescription className="text-gray-400">
//                     Este es un grupo privado. Ingresa la contraseña para unirte.
//                   </DialogDescription>
//                 </DialogHeader>

//                 <div className="space-y-4 py-4">
//                   <div className="space-y-2">
//                     <Input
//                       type="password"
//                       placeholder="Contraseña del grupo"
//                       value={password}
//                       onChange={(e) => {
//                         setPassword(e.target.value)
//                         setPasswordError(false)
//                       }}
//                       className={`bg-gray-700 border-gray-600 text-white ${passwordError ? "border-red-500" : ""}`}
//                     />
//                     {passwordError && <p className="text-sm text-red-500">La contraseña es requerida</p>}
//                   </div>

//                   {group.passwordHint && (
//                     <div className="bg-gray-700/50 p-3 rounded-lg border border-gray-600">
//                       <div className="flex items-center justify-between mb-2">
//                         <div className="flex items-center gap-2 text-gray-300">
//                           <Info className="w-4 h-4 text-blue-400" />
//                           <span className="font-medium">Pista</span>
//                         </div>
//                         <Button
//                           variant="ghost"
//                           size="sm"
//                           onClick={() => setShowPasswordHint(!showPasswordHint)}
//                           className="h-8 w-8 p-0"
//                         >
//                           {showPasswordHint ? (
//                             <EyeOff className="w-4 h-4 text-gray-400" />
//                           ) : (
//                             <Eye className="w-4 h-4 text-gray-400" />
//                           )}
//                         </Button>
//                       </div>
//                       {showPasswordHint && <p className="text-sm text-gray-300">{group.passwordHint}</p>}
//                     </div>
//                   )}
//                 </div>

//                 <DialogFooter>
//                   <DialogClose asChild>
//                     <Button variant="outline" className="border-gray-600 text-gray-300">
//                       Cancelar
//                     </Button>
//                   </DialogClose>
//                   <Button onClick={handleJoin} className="bg-purple-600 hover:bg-purple-700">
//                     Unirse
//                   </Button>
//                 </DialogFooter>
//               </DialogContent>
//             </Dialog>
//           ) : (
//             <Button onClick={handleJoin} className="w-full bg-purple-600 hover:bg-purple-700">
//               Unirse al Grupo
//             </Button>
//           )}
//         </CardFooter>
//       </Card>
//     </motion.div>
//   )
// }


"use client"

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Lock, Users, User, Calendar, Shield, Sparkles, AlertCircle } from 'lucide-react';
import { JoinGroupButton } from './join-group';

export const GroupCards = ({ groupsData }) => {
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [password, setPassword] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [error, setError] = useState('');

  // Colores mejorados para los tags
  const tagColors = [
    'bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 hover:from-blue-200 hover:to-blue-300',
    'bg-gradient-to-r from-green-100 to-green-200 text-green-800 hover:from-green-200 hover:to-green-300',
    'bg-gradient-to-r from-purple-100 to-purple-200 text-purple-800 hover:from-purple-200 hover:to-purple-300',
    'bg-gradient-to-r from-pink-100 to-pink-200 text-pink-800 hover:from-pink-200 hover:to-pink-300',
    'bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-800 hover:from-yellow-200 hover:to-yellow-300',
    'bg-gradient-to-r from-indigo-100 to-indigo-200 text-indigo-800 hover:from-indigo-200 hover:to-indigo-300',
    'bg-gradient-to-r from-red-100 to-red-200 text-red-800 hover:from-red-200 hover:to-red-300',
    'bg-gradient-to-r from-orange-100 to-orange-200 text-orange-800 hover:from-orange-200 hover:to-orange-300'
  ];

  const getTagColor = (index) => {
    return tagColors[index % tagColors.length];
  };

  const handleGroupAction = (group) => {
    if (group.isPrivate) {
      setSelectedGroup(group);
      setIsDialogOpen(true);
      setError('');
    }
  };

  const handleJoinPrivateGroup = async () => {
    if (!selectedGroup || !password.trim()) return;

    try {
      const response = await fetch('/api/groups/join', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          groupId: selectedGroup.id, 
          password: password.trim()
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setIsDialogOpen(false);
        setPassword('');
        setSelectedGroup(null);
        setError('');
        window.location.href = `/group/${selectedGroup.id}`;
      } else {
        setError(data.message || 'Contraseña incorrecta');
      }
    } catch (error) {
      setError('Error de conexión');
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Fecha no disponible';
    try {
      return new Date(dateString).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch (error) {
      return 'Fecha inválida';
    }
  };

  const handleJoinSuccess = (data) => {
    console.log('Usuario unido exitosamente:', data);
  };

  const handleJoinError = (message) => {
    console.error('Error al unirse:', message);
    // Aquí podrías mostrar un toast o notification
  };

  return (
    <div className="space-y-8">
      {/* Header con información de paginación */}
      <div className="flex justify-between items-center">
        
        <div className="text-sm text-gray-500 bg-gray-50 px-3 py-2 rounded-lg">
          <span className="font-medium">{groupsData.total}</span> grupos • 
          Página <span className="font-medium">{groupsData.page}</span> de <span className="font-medium">{groupsData.totalPages}</span>
        </div>
      </div>

      {/* Grid de cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {groupsData.groups.map((group) => (
          <Card 
            key={group.id} 
            className="group hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border-0 shadow-lg bg-gradient-to-br from-white to-gray-50"
            style={{ 
              borderTop: `4px solid ${group.backgroundColor || '#3b82f6'}`,
              background: `linear-gradient(135deg, white 0%, ${group.backgroundColor || '#3b82f6'}05 100%)`
            }}
          >
            <CardHeader className="pb-3 relative">
              {group.isPrivate && (
                <div className="absolute top-4 right-4">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-full">
                    <Lock className="h-4 w-4 text-white" />
                  </div>
                </div>
              )}
              
              <div className="flex-1">
                <CardTitle className="text-lg font-bold flex items-center gap-2 group-hover:text-blue-600 transition-colors">
                  {group.name || 'Grupo sin título'}
                  {group.creator?.isAdmin && (
                    <Crown className="h-4 w-4 text-yellow-500" />
                  )}
                </CardTitle>
                <CardDescription className="text-sm text-gray-600 mt-2 line-clamp-2">
                  {group.description || 'Sin descripción disponible'}
                </CardDescription>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Tags */}
              {group.groupTags && Array.isArray(group.groupTags) && group.groupTags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {group.groupTags.slice(0, 3).map((groupTag, index) => (
                    <Badge 
                      key={index} 
                      variant="secondary"
                      className={`text-xs font-medium px-3 py-1 ${getTagColor(index)} border-0 shadow-sm`}
                    >
                      {groupTag.tag?.name || 'Tag'}
                    </Badge>
                  ))}
                  {group.groupTags.length > 3 && (
                    <Badge variant="outline" className="text-xs bg-gray-100 hover:bg-gray-200">
                      +{group.groupTags.length - 3} más
                    </Badge>
                  )}
                </div>
              )}

              {/* Info del grupo */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <div className="p-2 bg-blue-100 rounded-full">
                    <User className="h-3 w-3 text-blue-600" />
                  </div>
                  <span>Por <span className="font-medium">{group.creator?.name || 'Usuario desconocido'}</span></span>
                </div>
                
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <div className="p-2 bg-green-100 rounded-full">
                    <Users className="h-3 w-3 text-green-600" />
                  </div>
                  <span><span className="font-medium">{group._count?.members || 0}</span> miembros</span>
                </div>

                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <div className="p-2 bg-purple-100 rounded-full">
                    <Calendar className="h-3 w-3 text-purple-600" />
                  </div>
                  <span>Creado {formatDate(group.createdAt)}</span>
                </div>
              </div>
            </CardContent>

            <CardFooter className="pt-2">
              <JoinGroupButton
                group={group}
                onSuccess={handleJoinSuccess}
                onError={handleJoinError}
                currentUserId={group.members}
              />
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Modal para contraseña de grupo privado */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-purple-600" />
              Unirse a grupo privado
            </DialogTitle>
            <DialogDescription>
              Este grupo requiere una contraseña para unirse.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            {selectedGroup?.passwordHint && (
              <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                <p className="text-sm font-medium text-blue-900 flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  Pista:
                </p>
                <p className="text-sm text-blue-700 mt-1">{selectedGroup.passwordHint}</p>
              </div>
            )}
            
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-700 flex items-center gap-2">
                  <AlertCircle className="h-4 w-4" />
                  {error}
                </p>
              </div>
            )}
            
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium">Contraseña del grupo</Label>
              <Input
                id="password"
                type="password"
                placeholder="Ingresa la contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleJoinPrivateGroup()}
                className="focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setIsDialogOpen(false);
                setPassword('');
                setSelectedGroup(null);
                setError('');
              }}
            >
              Cancelar
            </Button>
            <Button 
              onClick={handleJoinPrivateGroup} 
              disabled={!password.trim()}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              <Shield className="h-4 w-4 mr-2" />
              Unirse al grupo
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Paginación mejorada */}
      {groupsData.totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-8 p-4 bg-gray-50 rounded-xl">
          <Button 
            variant="outline" 
            disabled={groupsData.page === 1}
            onClick={() => console.log('Página anterior')}
            className="hover:bg-blue-50 hover:border-blue-300"
          >
            Anterior
          </Button>
          <div className="flex items-center px-4 py-2 bg-white rounded-lg shadow-sm">
            <span className="text-sm">
              Página <span className="font-bold">{groupsData.page}</span> de <span className="font-bold">{groupsData.totalPages}</span>
            </span>
          </div>
          <Button 
            variant="outline" 
            disabled={groupsData.page === groupsData.totalPages}
            onClick={() => console.log('Página siguiente')}
            className="hover:bg-blue-50 hover:border-blue-300"
          >
            Siguiente
          </Button>
        </div>
      )}
    </div>
  );
};


// Componente de tarjeta de grupo
// function GroupCard({ group }: { group: GroupWithCreator }) {
//   return (
//     <Card className="hover:shadow-lg transition-shadow duration-200">
//       <CardHeader className="pb-3">
//         <div className="flex items-start justify-between">
//           <div className="flex-1">
//             <CardTitle className="text-lg font-semibold flex items-center gap-2">
//               {group.name}
//               {group.isPrivate ? (
//                 <Lock className="h-4 w-4 text-gray-500" />
//               ) : (
//                 <Globe className="h-4 w-4 text-green-500" />
//               )}
//             </CardTitle>
//             <CardDescription className="text-sm text-gray-600">
//               Creado por {group.creator.name || group.creator.email}
//             </CardDescription>
//           </div>
//         </div>
        
//         <div className="flex flex-wrap gap-1 mt-2">
//           {group.tags.map((tag) => (
//             <Badge key={tag} variant="secondary" className="text-xs">
//               {tag}
//             </Badge>
//           ))}
//         </div>
//       </CardHeader>
      
//       <CardContent className="pt-0">
//         <div className="flex items-center justify-between text-sm text-gray-600">
//           <div className="flex items-center gap-4">
//             <div className="flex items-center gap-1">
//               <Users className="h-4 w-4" />
//               <span>{group._count.members} miembros</span>
//             </div>
//             <div className="flex items-center gap-1">
//               <Calendar className="h-4 w-4" />
//               <span>{group._count.movies} películas</span>
//             </div>
//           </div>
//           <div className="text-xs text-gray-500">
//             {new Date(group.createdAt).toLocaleDateString('es-ES')}
//           </div>
//         </div>
        
//         <Button className="w-full mt-3" variant="outline">
//           Ver Grupo
//         </Button>
//       </CardContent>
//     </Card>
//   )
// }