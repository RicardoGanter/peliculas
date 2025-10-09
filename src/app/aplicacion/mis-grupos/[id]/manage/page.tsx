import { redirect } from 'next/navigation'

import { auth } from '@/lib/auth'
import { getGroupDetailsAction } from '@/server/groups/get-group-details'

import { ManageGroupClient } from './components/manage-group-client'

interface PageProps {
  params: Promise<{ [key: string]: string }>
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

const page = async ({ params, searchParams }: PageProps) => {
  const { id } = await params
  const searchParamsResolved = await searchParams
  const search = typeof searchParamsResolved.search === 'string' ? searchParamsResolved.search : ''

  // Get authenticated user
  const session = await auth()
  if (!session?.user?.id) {
    redirect('/login')
  }

  // Fetch data on server side (SSR)
  const groupData = await getGroupDetailsAction({
    groupId: id,
    search: search
  })

  if (!groupData.data) {
    redirect('/aplicacion/mis-grupos')
  }

  return (
    <ManageGroupClient
      group={groupData.data}
      sessionUserId={session.user.id}
      searchTerm={search}
    />
  )
}

export default page