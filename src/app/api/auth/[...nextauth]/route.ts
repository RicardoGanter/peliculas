// pages/api/auth/[...nextauth].js
import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import { PrismaClient } from "@/generated/prisma"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        console.log("🔍 Authorize called with:", credentials?.email) // DEBUG
        
        if (!credentials?.email || !credentials?.password) {
          console.log("❌ Missing credentials")
          return null
        }

        try {
          const user = await prisma.user.findUnique({
            where: { email: credentials.email.toLowerCase() }
          })
          
          console.log("👤 User found:", !!user) // DEBUG
          
          if (!user) return null
          
          const validPassword = await bcrypt.compare(credentials.password, user.password)
          console.log("🔑 Password valid:", validPassword) // DEBUG
          
          if (!validPassword) return null
          
          console.log("✅ Login successful for:", user.email) // DEBUG
          return {
            id: user.id.toString(),
            email: user.email,
            name: user.name
          }
        } catch (error) {
          console.error("💥 Database error:", error)
          return null
        }
      }
    })
  ],
  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET, // IMPORTANTE
  debug: true, // Activa logs detallados
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.id = user.id
      return token
    }
  }
})

export { handler as GET, handler as POST }
