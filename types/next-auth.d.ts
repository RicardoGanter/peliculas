import { DefaultSession } from "next-auth"

declare module "next-auth" {
interface Session {
    user: {
      id: string
      hasGroup: boolean
    } & DefaultSession["user"]
  }
}