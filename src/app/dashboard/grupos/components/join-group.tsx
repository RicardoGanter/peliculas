"use client"
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Shield, ArrowRight } from 'lucide-react';

export const JoinGroupButton = ({ group, currentUserId, setMembershipStatus }:{ group: any, currentUserId: any, setMembershipStatus:any } ) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [password, setPassword] = useState('');


  const onSuccess = (data: any) => {
    console.log('Usuario unido exitosamente:', data);
    setMembershipStatus((prev: any) => ({ ...prev, [data.groupId]: true }));
  }

  const onError = (message: any) => {
    console.error('Error al unirse:', message);
  }

  // Verificar si el usuario ya es miembro del grupo
  const isUserInGroup = () => {
  if (!group.members || !currentUserId) return false;
  return group.members.some((member: any) => member.userId === currentUserId);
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
        window.location.href = `/dashboard/grupos/${groupId}`;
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
      window.location.href = `/dashboard/grupos/${group.id}`;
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
        className="w-full"
        disabled={isLoading}
      >
        <span className="flex items-center gap-2">
          {isLoading ? (
            <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary-foreground border-t-transparent" />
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
              <div className="p-2 border-2 border-secondary rounded-lg">
                <p className="text-sm text-primary font-bold">Pista:</p>
                <p className="text-sm text-primary">{group.passwordHint}</p>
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