// lib/auth.ts

// import { getServerSession } from 'next-auth'
// import { authOptions } from './auth-options'

// export async function currentUser() {
//   const session = await getServerSession(authOptions)
//   return session?.user || null
// }


// lib/auth.ts (nuevo archivo)
import { NextAuthOptions, getServerSession } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import { PrismaClient } from "@/generated/prisma"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }
        try {
          const user = await prisma.user.findUnique({
            where: { email: credentials.email.toLowerCase() }
          })

          if (!user) return null

          const validPassword = await bcrypt.compare(credentials.password, user.password)
          if (!validPassword) return null

          return {
            id: user.id.toString(),
            email: user.email,
            name: user.name,
          }
        } catch (error) {
          console.error("💥 Database error:", error)
          return null
        }
      }
    })
  ],
  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.id = user.id
      return token
    },
    async session({ session, token }) {
    if (token?.id) {
      session.user.id = token.id as string
      // Consultar si tiene grupo
      const existingGroup = await prisma.group.findFirst({
        where: { creatorId: token.id as string },
        select: { id: true }
      })
      session.user.hasGroup = !!existingGroup
    }
    return session
    }
  }
}

export const getServerAuthSession = () => getServerSession(authOptions)