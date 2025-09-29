'use client'

import React, { useState } from 'react'
import { MessageSquare, Image as ImageIcon, UsersIcon } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

import { PersonalizationPosts } from './personalization-posts'
import { PersonalizationComments } from './personalization-comments'
import { PersonalizationGroups } from './personalization-groups'

const PersonalizationOption = ({
  name,
  description,
  icon,
  isActive,
  onClick
}: {
  name: string
  description: string
  icon: React.ReactNode
  isActive: boolean
  onClick: () => void
}) => (
  <motion.div
    className={`bg-card text-card-foreground flex flex-col gap-6 rounded-xl py-6 shadow-sm cursor-pointer border-2 transition-all duration-300 hover:bg-primary/60 ${
      isActive
        ? 'border-primary bg-primary/30 shadow-lg'
        : 'border-border hover:border-primary/50'
    }`}
    whileHover={{ scale: 1.02 }}
    onClick={onClick}
  >
    <div className="flex items-center space-x-4 px-6">
      <div className={`p-3 rounded-full ${isActive ? 'bg-primary text-primary-foreground' : 'bg-primary/60 text-primary-foreground'}`}>
        {icon}
      </div>
      <div className="text-left">
        <h4 className="font-semibold text-lg text-[var(--color-foreground)]">{name}</h4>
        <p className="text-sm text-[var(--color-muted-foreground)]">{description}</p>
      </div>
    </div>
  </motion.div>
)

export const Personalization = () => {
  const [activeTab, setActiveTab] = useState('post')

  return (
    <div className="py-32 md:py-40 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary">
            Personalización Dinámica
          </h2>
          <p className="text-xl text-[var(--color-muted-foreground)] max-w-3xl mx-auto">
            Tu contenido evoluciona visualmente según su recepción y valoración
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - Options */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold mb-6 text-center text-[var(--color-foreground)]">Opciones de Personalización</h3>
              <PersonalizationOption
                name="Posts"
                description="Estilo visual según puntuación"
                icon={<ImageIcon size={24} />}
                isActive={activeTab === 'post'}
                onClick={() => setActiveTab('post')}
              />
              <PersonalizationOption
                name="Comentarios"
                description="Estilo según valoración (% likes)"
                icon={<MessageSquare size={24} />}
                isActive={activeTab === 'comments'}
                onClick={() => setActiveTab('comments')}
              />
              <PersonalizationOption
                name="Grupos"
                description="Personaliza avatar y banner"
                icon={<UsersIcon size={24} />}
                isActive={activeTab === 'groups'}
                onClick={() => setActiveTab('groups')}
              />
            </div>
          </div>

          {/* Right Side - Preview */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ x: 300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 300, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              {activeTab === 'post' ? (
                <PersonalizationPosts />
              ) : activeTab === 'comments' ? (
                <PersonalizationComments />
              ) : (
                <PersonalizationGroups />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
