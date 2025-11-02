"use client"

import { MoreVertical, Crown, UserMinus, Ban } from "lucide-react"

import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"

interface MemberActionsDropdownProps {
  memberId: string
  memberName: string
  isBanned: boolean
  onAssignLeader: (memberId: string) => void
  onKick: (memberId: string, action: "kick") => void
  onBan: (memberId: string, action: "ban") => void
}

export const MemberActionsDropdown = ({
  memberId,
  isBanned,
  onAssignLeader,
  onKick,
  onBan
}: MemberActionsDropdownProps) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="p-2">
          <MoreVertical className="w-4 h-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem
          onClick={() => onAssignLeader(memberId)}
          disabled={isBanned}
          className="cursor-pointer"
        >
          <Crown className="w-4 h-4 mr-2" />
          Dar líder
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => onKick(memberId, "kick")}
          className="cursor-pointer text-orange-600"
        >
          <UserMinus className="w-4 h-4 mr-2" />
          Expulsar
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => onBan(memberId, "ban")}
          className="cursor-pointer text-red-600"
        >
          <Ban className="w-4 h-4 mr-2" />
          Banear
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}