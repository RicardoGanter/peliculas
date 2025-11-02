"use server"

import { z } from "zod"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth-options"
import { prisma } from "@/lib/prisma"
import { actionClient } from "@/lib/safe-actions"
import { transporter } from "@/lib/resend"
import { render } from "@react-email/components"
import { VerifyEmail } from "../email/verifyEmail"

const linkEmailSchema = z.object({
  email: z
    .string()
    .min(1, "El email es requerido")
    .email("Email inválido")
    .max(254, "Email demasiado largo"),
})

export const linkEmailAction = actionClient
  .inputSchema(linkEmailSchema)
  .action(async ({ parsedInput: { email } }) => {
    try {
      const session = await getServerSession(authOptions)
      if (!session?.user?.id) {
        return { status: "unauthorized", message: "No autorizado" }
      }

      const user = await prisma.user.findUnique({
        where: { id: session.user.id },
        select: { id: true, name: true, email: true },
      })

      if (!user) {
        return { status: "not_found", message: "Usuario no encontrado" }
      }

      const existingUser = await prisma.user.findFirst({
        where: { email: email.trim().toLowerCase() },
      })

      if (existingUser) {
        return { status: "email_exists", message: "Este email ya está registrado por otro usuario" }
      }

      const token = crypto.randomUUID()

      await prisma.verificationToken.create({
        data: {
          identifier: email.trim().toLowerCase(),
          token,
          expires: new Date(Date.now() + 10 * 60 * 1000),
        },
      })

      const verifyUrl = `${process.env.NEXTAUTH_URL}/api/auth/verify-email?token=${token}&userId=${user.id}`

      // 👇 Renderiza el componente a HTML
      const html = await render(VerifyEmail({
        userName: user.name || "Usuario",
        verifyUrl: verifyUrl
      }))

      const mailOptions = {
        from: process.env.GMAIL_USER,
        to: email.trim().toLowerCase(),
        subject: "Verifica tu email - PelisApp",
        html,
      }

      await transporter.sendMail(mailOptions)

      return {
        status: "success",
        message: "Email de verificación enviado. Revisa tu bandeja de entrada.",
        canResendAt: Date.now() + 30000,
      }
    } catch (error) {
      return { status: "server_error", message: "Error interno del servidor" }
    }
  })