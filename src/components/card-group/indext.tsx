"use client"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Lock, Users, User, Calendar, Crown, LogOut } from 'lucide-react';
import { JoinGroupButton } from './join-group';
import { useState } from 'react';

export const GroupCards = ({ 
  groupsData, 
  currentUserId 
}: { 
  groupsData: any;
  currentUserId?: string;
}) => {

  const [membershipStatus, setMembershipStatus] = useState<{[key: string]: boolean}>({});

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

  const getTagColor = (index: any ) => {
    return tagColors[index % tagColors.length];
  };
 
  const formatDate = (dateString: any) => {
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

  // Verificar si el usuario es miembro del grupo
  const isUserMember = (group: any) => {
    if (membershipStatus[group.id] !== undefined) {
      return membershipStatus[group.id];
    }
    return group.members?.some((member: any) => member.userId === currentUserId) || false;
  };

  const handleJoinSuccess = (data: any) => {
    console.log('Usuario unido exitosamente:', data);
    setMembershipStatus(prev => ({ ...prev, [data.groupId]: true }));
  };

  const handleJoinError = (message: any) => {
    console.error('Error al unirse:', message);
  };

  const handleLeaveGroup = async (groupId: string) => {
  try {
    const response = await fetch('/api/groups/group/leave', {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ groupId }),
    });

    const data = await response.json();

    if (data.success) {
      console.log('Usuario salió exitosamente:', data);
      setMembershipStatus(prev => ({ ...prev, [groupId]: false }));
    } else {
      console.error('Error al salir:', data.message);
    }
  } catch (error) {
    console.error('Error al abandonar grupo:', error);
  }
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
        {groupsData.groups.map((group: any) => (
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
                  {group.groupTags.slice(0, 3).map((groupTag: any, index: any) => (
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

            <CardFooter className="pt-2 flex flex-wrap justify-center gap-2">
              {/* Botón de unirse - siempre presente */}
              <JoinGroupButton
                group={group}
                onSuccess={handleJoinSuccess}
                onError={handleJoinError}
                currentUserId={currentUserId}
                // disabled={isUserMember(group)}
              />
              
              {/* Botón de abandonar - solo si es miembro */}
              {isUserMember(group) && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleLeaveGroup(group.id)}

                  className="flex items-center gap-2 hover:bg-red-50 hover:border-red-300 hover:text-red-600"
                >
                  <LogOut className="h-4 w-4" />
                  Abandonar
                </Button>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>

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