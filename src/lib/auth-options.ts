import { NextAuthOptions } from 'next-auth'
import { PrismaAdapter } from '@next-auth/prisma-adapter'
import GoogleProvider from 'next-auth/providers/google'

import { prisma } from '@/lib/prisma'

interface UserData {
  name?: string
  email?: string
  image?: string
  emailVerified?: Date
}

// esto funciona pero hay que algun dia mejorarlo, por ahora no xd
function CustomPrismaAdapter() {
  const originalAdapter = PrismaAdapter(prisma)

  return {
    ...originalAdapter,
    createUser: async (data: UserData) => {
      // Si no hay name, usar el email como nombre temporal
      if (!data.name) {
        data.name = data.email?.split('@')[0] || 'Usuario'
      }
      return originalAdapter.createUser(data)
    },
  }
}

export const authOptions: NextAuthOptions = {
  adapter: CustomPrismaAdapter(),
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  session: { strategy: 'jwt', maxAge: 7 * 24 * 60 * 60 }, // 7 días, usar jwt para reducir DB calls
  pages: { signIn: '/' },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.hasGroup = (user as { hasGroup?: boolean }).hasGroup
      }
      return token
    },
    async signIn({ user, account, profile, email, credentials }) {
      // Manejar cambios en el perfil OAuth (como cambio de imagen)
      if (account?.provider === 'google' && user.email) {
        try {
          // Buscar si ya existe un usuario con este email
          const existingUser = await prisma.user.findUnique({
            where: { email: user.email },
            include: { accounts: true }
          })

          if (existingUser) {
            // Actualizar el name si viene de Google y no está establecido
            if (user.name && !existingUser.name) {
              await prisma.user.update({
                where: { id: existingUser.id },
                data: { name: user.name }
              })
            }

            // Verificar si ya tiene una cuenta Google
            const existingAccount = existingUser.accounts.find(
              (acc) => acc.provider === 'google'
            )

            if (existingAccount) {
              // Actualizar el providerAccountId si cambió (ej: cambio de imagen)
              if (existingAccount.providerAccountId !== account.providerAccountId) {
                await prisma.account.update({
                  where: { id: existingAccount.id },
                  data: { providerAccountId: account.providerAccountId }
                })
              }
            } else {
              // Crear la cuenta Google faltante
              await prisma.account.create({
                data: {
                  userId: existingUser.id,
                  type: account.type,
                  provider: account.provider,
                  providerAccountId: account.providerAccountId,
                  access_token: account.access_token,
                  expires_at: account.expires_at,
                  token_type: account.token_type,
                  scope: account.scope,
                  id_token: account.id_token,
                  session_state: account.session_state
                }
              })
            }
          }
        } catch (error) {
          console.error('Error updating OAuth account:', error)
          // No bloquear el login por errores de actualización
        }
      }

      return true
    },
    async session({ session, token }) {
      // Con estrategia jwt, usar token
      if (session.user && token.sub) {
        session.user.id = token.sub
        session.user.hasGroup = token.hasGroup as boolean
      }
      return session
    },
  },
}