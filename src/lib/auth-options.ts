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
      if (!data.name) {data.name = ''} // fuerza valor para name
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
  session: { strategy: 'jwt', maxAge: 30 * 24 * 60 * 60 }, // 30 días
  pages: { signIn: '/login' },
  callbacks: {
    async signIn({ user, account, profile, email, credentials }) {
      // Permitir el registro automático
      return true
    },
    async session({ session, token }) {
      if (session.user && token.sub) {session.user.id = token.sub}
      return session
    },
  },
}