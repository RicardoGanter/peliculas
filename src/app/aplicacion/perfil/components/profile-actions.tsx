"use client"

import { EditProfileModal } from "./edit-profile-modal"
import { LinkEmailModal } from "./link-email-modal"

interface User {
  id: string
  name: string | null
  email: string | null
  image: string | null
  createdAt: Date
  role: string
  password?: string | null
}

interface ProfileActionsProps {
  user: User
}

export function ProfileActions({ user }: ProfileActionsProps) {
  return (
    <div className="flex gap-2">
      <EditProfileModal user={user} />
      <LinkEmailModal user={user} />
    </div>
  )
}