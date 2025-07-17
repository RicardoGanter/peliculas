import { NextAuthOptions } from 'next-auth'
import EmailProvider from 'next-auth/providers/email'
import { PrismaAdapter } from '@next-auth/prisma-adapter'
import { prisma } from '@/lib/prisma'
import { resend } from '@/lib/resend'
import { EmailTemplate } from '@/components/email/login-verification'
import GoogleProvider from 'next-auth/providers/google'
// esto funciona pero hay que algun dia mejorarlo, por ahora no xd 
function CustomPrismaAdapter() {
  const originalAdapter = PrismaAdapter(prisma)

  return {
    ...originalAdapter,
    createUser: async (data: any) => {
      if (!data.name) data.name = '' // fuerza valor para name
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
    EmailProvider({
      from: 'Acme <onboarding@resend.dev>',
      async sendVerificationRequest({ identifier: email, url, provider }) {
        const { host } = new URL(url)
        
        // Verificar si el usuario existe
        const existingUser = await prisma.user.findUnique({
          where: { email }
        })
        
        const isNewUser = !existingUser
        
        await resend.emails.send({
          from: provider.from,
          to: email,
          subject: isNewUser ? `Confirma tu registro en ${host}` : `Inicia sesión en ${host}`,
          react: EmailTemplate({ url, host, isNewUser }),
        })
      },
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
      if (session.user && token.sub) session.user.id = token.sub
      return session
    },
  },
}