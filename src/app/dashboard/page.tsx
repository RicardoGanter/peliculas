"use client"

import { GroupCard } from "@/components/card-group/indext"
import { MovieCard } from "@/components/card-pelis/card-pelis"
import { motion } from "framer-motion"

import { mockGroups } from "../data/mockup"
import { useState } from "react" 
import { useRouter } from "next/navigation"
import { CreateGroupDialog } from "@/components/card-group/dialog-gruop-create"
const page = () => { 
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [groups, setGroups] = useState(mockGroups)

  const filteredGroups = searchQuery
    ? groups.filter(
        (group) =>
          group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          group.description.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : groups

  const handleJoinGroup = (groupId: string, password?: string) => {
    console.log(`Joining group ${groupId}${password ? " with password" : ""}`)
    // En una aplicación real, aquí verificarías la contraseña y unirías al usuario al grupo
    router.push(`/groups/${groupId}`)
  }

  const handleCreateGroup = (groupData: any) => {
    setGroups([groupData, ...groups])
    console.log("Group created:", groupData)
  }
    return (
        <div className=" mt-4  space-y-5 items-center justify-center">
        {/* <h1 className="text-4xl font-bold mb-4">Dashboard</h1>
        <p className="text-lg">Welcome to your dashboard!</p> */} 
        {groups.length > 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {groups.map((group) => (
            <GroupCard key={group.id} group={group} onJoin={handleJoinGroup} />
          ))}
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center py-16"
        >
          <div className="text-6xl mb-4">👥</div>
          <h3 className="text-xl font-semibold text-white mb-2">No se encontraron grupos</h3>
          <p className="text-gray-400 mb-6">
            {searchQuery
              ? "No hay grupos que coincidan con tu búsqueda"
              : "Aún no hay grupos creados. ¡Crea el primero!"}
          </p>
           <CreateGroupDialog onCreateGroup={handleCreateGroup} /> 
        </motion.div>
      )}
        </div>
    )
}

export default page