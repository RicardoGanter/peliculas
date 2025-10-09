import { redirect } from 'next/navigation'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth-options'

const layout = async({
  children,
}: {
  children: React.ReactNode
}) =>  {
  const session = await getServerSession(authOptions)
  if (session) {
    return redirect('/applicacion')
  }
  return (
    <div className="h-screen my-auto flex flex-col items-center justify-center">
      {children}
    </div>
  )
}

export default layout