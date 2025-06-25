// // pages/api/auth/[...nextauth].ts
// import NextAuth, { type NextAuthOptions } from "next-auth"
// import CredentialsProvider from "next-auth/providers/credentials"
// import { PrismaClient } from "@/generated/prisma"
// import bcrypt from "bcryptjs"
// import { type JWT } from "next-auth/jwt"

// const prisma = new PrismaClient()

// export const authOptions: NextAuthOptions = {
//   providers: [
//     CredentialsProvider({
//       name: "credentials",
//       credentials: {
//         email: { label: "Email", type: "email" },
//         password: { label: "Password", type: "password" }
//       },
//       async authorize(credentials) {
//         if (!credentials?.email || !credentials?.password) {
//           return null
//         }
//         try {
//           const user = await prisma.user.findUnique({
//             where: { email: credentials.email.toLowerCase() }
//           })
//           if (!user) return null
//           const validPassword = await bcrypt.compare(credentials.password, user.password)
//           if (!validPassword) return null
//           return {
//             id: user.id.toString(),
//             email: user.email,
//             name: user.name,
//           }
//         } catch (error) {
//           console.error("💥 Database error:", error)
//           return null
//         }
//       }
//     })
//   ],
//   session: { strategy: "jwt" }, // ya es válido, gracias al tipo
//   secret: process.env.NEXTAUTH_SECRET,
//   callbacks: {
//     async jwt({ token, user }: { token: JWT; user?: any }) {
//       if (user) token.id = user.id
//       return token
//     }
//   }
// }

// const handler = NextAuth(authOptions)

// export { handler as GET, handler as POST }


import NextAuth from "next-auth"
import { authOptions } from "@/lib/auth"

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }