import nodemailer from "nodemailer"

export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD
  }
})

// Keep resend for other uses if needed
import { Resend } from "resend"
export const resend = new Resend(process.env.RESEND_API_KEY!)