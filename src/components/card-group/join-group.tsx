"use client"
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Shield, ArrowRight } from 'lucide-react';

export const JoinGroupButton = ({ group, currentUserId, onSuccess, onError }:{ group: any, currentUserId: any, onSuccess: any, onError: any } ) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [password, setPassword] = useState('');

  // Verificar si el usuario ya es miembro del grupo
  const isUserInGroup = () => {
    if (!group.members || !currentUserId) return false;
    return group.members.some((member:any) => member.id === currentUserId || member.userId === currentUserId);
  };

  // Manejar unirse al grupo
  const handleJoinGroup = async (groupId:any, password: any = null) => {
    setIsLoading(true);
    
    try {
      const response = await fetch('/api/groups/group/join', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          groupId,
          password: password || undefined
        }),
      });

      const data = await response.json();

      if (response.ok) {
        onSuccess?.(data);
        // Cerrar modal si está abierto
        setIsDialogOpen(false);
        setPassword('');
        // Redirigir al grupo
        window.location.href = `/group/${groupId}`;
      } else {
        onError?.(data.message || 'Error al unirse al grupo');
      }
    } catch (error) {
      onError?.('Error de conexión');
    } finally {
      setIsLoading(false);
    }
  };

  // Manejar submit del password
  const handlePasswordSubmit = () => {
    if (!password.trim()) return;
    handleJoinGroup(group.id, password);
  };

  // Manejar click del botón principal
  const handleClick = () => {
    const isMember = isUserInGroup();
    
    if (isMember) {
      // Si ya es miembro, ir directamente al grupo
      window.location.href = `/group/${group.id}`;
      return;
    }

    if (group.isPrivate) {
      // Si es privado, abrir modal
      setIsDialogOpen(true);
    } else {
      // Si es público, unirse directamente
      handleJoinGroup(group.id);
    }
  };

  // Cerrar modal
  const closeDialog = () => {
    setIsDialogOpen(false);
    setPassword('');
  };

  // Textos del botón
  const getButtonText = () => {
    const isMember = isUserInGroup();
    if (isMember) return 'Entrar al grupo';
    return group.isPrivate ? 'Unirse (Privado)' : 'Unirse al grupo';
  };

  return (
    <>
      <Button
        onClick={handleClick}
        variant="default"
        className={`w-full group transition-all duration-200 ${
          group.isPrivate
            ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white'
            : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white'
        }`}
        disabled={isLoading}
      >
        <span className="flex items-center gap-2">
          {isLoading ? (
            <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
          ) : (
            <>
              {group.isPrivate && <Shield className="h-4 w-4" />}
              {getButtonText()}
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </span>
      </Button>

      {/* Dialog para grupos privados */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Unirse a grupo privado</DialogTitle>
            <DialogDescription>
              Este grupo requiere una contraseña para unirse.
            </DialogDescription>
          </DialogHeader>
         
          <div className="space-y-4">
            {group.passwordHint && (
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="text-sm font-medium text-blue-900">Pista:</p>
                <p className="text-sm text-blue-700">{group.passwordHint}</p>
              </div>
            )}
           
            <div className="space-y-2">
              <Label>Contraseña del grupo</Label>
              <Input
                id="password"
                type="password"
                placeholder="Ingresa la contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handlePasswordSubmit()}
              />
            </div>
          </div>
          
          <DialogFooter>
            <Button
              variant="outline"
              onClick={closeDialog}
            >
              Cancelar
            </Button>
            <Button 
              onClick={handlePasswordSubmit} 
              disabled={!password.trim() || isLoading}
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
              ) : (
                'Unirse al grupo'
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};