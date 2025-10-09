// "use client"

// import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
// import { Button } from '@/components/ui/button'
// import { Badge } from '@/components/ui/badge'
// import { Lock, Users, User, Calendar, Crown } from 'lucide-react'
// import { JoinGroupButton } from './join-group'
// import { useState } from 'react'
// import { DeleteGroup } from '@/app/aplicacion/grupos/components/delete-group'
// import { LeaveGroup } from '@/app/aplicacion/grupos/components/leave-group'

// export const GroupCards = ({ 
//   groupsData, 
//   currentUserId 
// }: { 
//   groupsData: any
//   currentUserId?: string
// }) => {
//   const [membershipStatus, setMembershipStatus] = useState<{[key: string]: boolean}>({})

//   // Colores mejorados para los tags
//   const tagColors = [
//     'bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 hover:from-blue-200 hover:to-blue-300',
//     'bg-gradient-to-r from-green-100 to-green-200 text-green-800 hover:from-green-200 hover:to-green-300',
//     'bg-gradient-to-r from-purple-100 to-purple-200 text-purple-800 hover:from-purple-200 hover:to-purple-300',
//     'bg-gradient-to-r from-pink-100 to-pink-200 text-pink-800 hover:from-pink-200 hover:to-pink-300',
//     'bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-800 hover:from-yellow-200 hover:to-yellow-300',
//     'bg-gradient-to-r from-indigo-100 to-indigo-200 text-indigo-800 hover:from-indigo-200 hover:to-indigo-300',
//     'bg-gradient-to-r from-red-100 to-red-200 text-red-800 hover:from-red-200 hover:to-red-300',
//     'bg-gradient-to-r from-orange-100 to-orange-200 text-orange-800 hover:from-orange-200 hover:to-orange-300'
//   ];

//   const getTagColor = (index: any ) => {
//     return tagColors[index % tagColors.length]
//   };
 
//   const formatDate = (dateString: any) => {
//     if (!dateString) return 'Fecha no disponible'
//     try {
//       return new Date(dateString).toLocaleDateString('es-ES', {
//         year: 'numeric',
//         month: 'short',
//         day: 'numeric'
//       });
//     } catch (error) {
//       return 'Fecha inválida'
//     }
//   };

//   // Verificar si el usuario es miembro del grupo
//   const isUserMember = (group: any) => {
//     if (membershipStatus[group.id] !== undefined) {
//       return membershipStatus[group.id]
//     }
//     return group.members?.some((member: any) => member.userId === currentUserId) || false
//   }

//   return (
//     <div className="space-y-8">
//       {/* Header con información de paginación */}
//       <div className="flex justify-between items-center">
//         <div className="text-sm text-secondary bg-primary px-3 py-2 rounded-lg">
//           <span className="font-medium">{groupsData.total}</span> grupos • 
//           Página <span className="font-medium">{groupsData.page}</span> de <span className="font-medium">{groupsData.totalPages}</span>
//         </div>
//       </div>

//       {/* Grid de cards */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {groupsData.groups.map((group: any) => (
//           <Card 
//             key={group.id} 
//             className="hover:-translate-y-2 transition-all duration-300"
//             style={{ 
//               borderTop: `45px solid ${group.backgroundColor || '#3b82f6'}`,
//             }}
//           >
//             <CardHeader className="relative">
//               {group.isPrivate && (
//                 <div className="flex items-center justify-center bg-primary p-2 rounded-full absolute top-4 right-4">
//                   <Lock className="h-4 w-4" />
//                 </div>
//               )}
//               <div className="flex-1">
//                 <CardTitle className="text-lg">
//                   {group.name || 'Grupo sin título'}
//                   {/* {group.creator?.isAdmin && (
//                     <Crown className="h-4 w-4 text-yellow-500" />
//                   )} */}
//                 </CardTitle>
//                 <CardDescription>
//                   {group.description || 'Sin descripción disponible'}
//                 </CardDescription>
//               </div>
//             </CardHeader>

//             <CardContent className="space-y-4">
//               {/* Tags */}
//               {group.groupTags && Array.isArray(group.groupTags) && group.groupTags.length > 0 && (
//                 <div className="flex flex-wrap gap-2">
//                   {group.groupTags.slice(0, 3).map((groupTag: any, index: any) => (
//                     <Badge 
//                       key={index} 
//                       variant="secondary"
//                       className={`text-xs font-medium px-3 py-1 ${getTagColor(index)} border-0 shadow-sm`}
//                     >
//                       {groupTag.tag?.name || 'Tag'}
//                     </Badge>
//                   ))}
//                   {group.groupTags.length > 3 && (
//                     <Badge variant="outline" className="text-xs bg-primary hover:bg-primary/70">
//                       +{group.groupTags.length - 3} más
//                     </Badge>
//                   )}
//                 </div>
//               )}

//               {/* Info del grupo */}
//               <div className="space-y-3">
//                 <div className="flex items-center gap-3 text-sm">
//                   <div className="p-2 bg-blue-100 rounded-full">
//                     <User className="h-3 w-3 text-blue-600" />
//                   </div>
//                   <span>Por <span className="font-medium">{group.creator?.name || 'Usuario desconocido'}</span></span>
//                 </div>
                
//                 <div className="flex items-center gap-3 text-sm">
//                   <div className="p-2 bg-green-100 rounded-full">
//                     <Users className="h-3 w-3 text-green-600" />
//                   </div>
//                   <span><span className="font-medium">{group._count?.members || 0}</span> miembros</span>
//                 </div>

//                 <div className="flex items-center gap-3 text-sm">
//                   <div className="p-2 bg-purple-100 rounded-full">
//                     <Calendar className="h-3 w-3 text-purple-600" />
//                   </div>
//                   <p>Creado {formatDate(group.createdAt)}</p>
//                 </div>
//               </div>
//             </CardContent>

//             <CardFooter className="pt-2 flex flex-wrap justify-center gap-2">
//               <JoinGroupButton
//                 group={group} 
//                 currentUserId={currentUserId}
//                 setMembershipStatus={setMembershipStatus}
//               />
//               {isUserMember(group) && group.creator.id !== currentUserId && (
//                 <LeaveGroup setMembershipStatus={setMembershipStatus} group={group} />
//               )}
//               {group.creator.id === currentUserId && <DeleteGroup groupId={group.id} groupName={group.name}/>}
//             </CardFooter>
//           </Card>
//         ))}
//       </div>

//       {/* Paginación mejorada */}
//       {groupsData.totalPages > 1 && (
//         <div className="flex justify-center items-center gap-4 mt-8 p-4 bg-gray-50 rounded-xl">
//           <Button 
//             variant="outline" 
//             disabled={groupsData.page === 1}
//             onClick={() => console.log('Página anterior')}
//             className="hover:bg-blue-50 hover:border-blue-300"
//           >
//             Anterior
//           </Button>
//           <div className="flex items-center px-4 py-2 bg-white rounded-lg shadow-sm">
//             <span className="text-sm">
//               Página <span className="font-bold">{groupsData.page}</span> de <span className="font-bold">{groupsData.totalPages}</span>
//             </span>
//           </div>
//           <Button 
//             variant="outline" 
//             disabled={groupsData.page === groupsData.totalPages}
//             onClick={() => console.log('Página siguiente')}
//             className="hover:bg-blue-50 hover:border-blue-300"
//           >
//             Siguiente
//           </Button>
//         </div>
//       )}
//     </div>
//   )
// }