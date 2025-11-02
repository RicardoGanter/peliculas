import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"

const DashboardPage = async () => {
  const session = await auth()

  if (!session?.user?.id) {
    redirect("/login")
  }

  redirect("/aplicacion/grupos")
}

export default DashboardPage