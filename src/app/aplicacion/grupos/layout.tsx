import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth-options"

const layout = async ({ children }: { children: React.ReactNode }) => {
  const session = await getServerSession(authOptions)
  if(!session) {return null}
  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto">
        {children}
      </div>
    </div>
  )
}

export default layout