import { NextAuthOptions } from "next-auth"
import { PrismaAdapter } from "@next-auth/prisma-adapter"
import GoogleProvider from "next-auth/providers/google"
import CredentialsProvider from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"
import { prisma } from "@/lib/prisma"

interface UserData {
  name?: string
  email?: string
  image?: string
  emailVerified?: Date
}

function CustomPrismaAdapter() {
  const originalAdapter = PrismaAdapter(prisma)

  return {
    ...originalAdapter,
    createUser: async (data: UserData) => {
      if (!data.name) {data.name = data.email?.split("@")[0] || "Usuario"}
      return originalAdapter.createUser(data)
    },
  }
}

export const authOptions: NextAuthOptions = {
  adapter: CustomPrismaAdapter(),
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        name: { label: "Nombre", type: "text" },
        password: { label: "Contraseña", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.name || !credentials?.password) {return null}

        const user = await prisma.user.findFirst({
          where: { name: credentials.name, password: { not: null } },
          include: { groupMembers: true }
        })
        if (!user || !user.password) {return null}

        const isValid = await bcrypt.compare(credentials.password, user.password)
        if (!isValid) {return null}

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image,
          hasGroup: user.groupMembers.length > 0
        }
      }
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  session: { strategy: "jwt", maxAge: 7 * 24 * 60 * 60 },
  pages: { signIn: "/login", error: "/login" },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {token.hasGroup = (user as { hasGroup?: boolean }).hasGroup}
      return token
    },

    async signIn({ user, account }) {
      if (account?.provider !== "google" || !user.email) {return true}

      try {
        const existingUser = await prisma.user.findUnique({
          where: { email: user.email },
          include: { accounts: true }
        })

        if (existingUser) {
          const hasGoogleAccount = existingUser.accounts.some((acc) => acc.provider === "google")
          if (!hasGoogleAccount) {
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
              }
            })
          }
          return true
        }

        // --- Vinculación con usuario temporal ---
        const { cookies } = await import("next/headers")
        const cookieStore = await cookies()
        const linkUserId = cookieStore.get("linkUserId")?.value

        if (linkUserId) {
          const userToLink = await prisma.user.findUnique({ where: { id: linkUserId } })

          if (userToLink && userToLink.email?.includes("@unknown.unknown")) {
            const emailExists = await prisma.user.findFirst({
              where: { email: user.email, id: { not: linkUserId } }
            })
            if (emailExists) {
              cookieStore.delete("linkUserId")
              return false
            }

            await prisma.user.update({
              where: { id: linkUserId },
              data: {
                email: user.email,
                emailVerified: new Date(),
                image: user.image,
                name: user.name || userToLink.name,
              }
            })

            await prisma.account.create({
              data: {
                userId: linkUserId,
                type: account.type,
                provider: account.provider,
                providerAccountId: account.providerAccountId,
                access_token: account.access_token,
                expires_at: account.expires_at,
                token_type: account.token_type,
                scope: account.scope,
                id_token: account.id_token,
              }
            })

            // marcar vinculación completada
            cookieStore.set("emailLinked", "true", {
              httpOnly: false,
              maxAge: 30,
              path: "/",
              sameSite: "lax"
            })

            return true
          } else {
            cookieStore.delete("linkUserId")
            return false
          }
        }

        return true
      } catch (error) {
        console.error("Error en signIn callback:", error)
        return false
      }
    },

    async session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub
        session.user.hasGroup = token.hasGroup as boolean
      }
      return session
    },

    async redirect({ url, baseUrl }) {
      const { cookies } = await import("next/headers")
      const cookieStore = await cookies()
      const emailLinked = cookieStore.get("emailLinked")?.value

      if (emailLinked === "true") {
        cookieStore.delete("linkUserId")
        return `${baseUrl}/aplicacion/perfil`
      }

      if (url.startsWith(baseUrl)) {return url}
      if (url.startsWith("/")) {return `${baseUrl}${url}`}
      return `${baseUrl}/aplicacion`
    },
  },
}
