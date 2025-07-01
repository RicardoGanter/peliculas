import { getUserProfile } from '@/server/profile/get-user'
import { ProfileContent } from '@/components/profile'

export default async function ProfilePage() {
    const result = await getUserProfile( )
    console.log(result.serverError)
    if (!result.data) {
      return (
        <div className="min-h-screen  flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Error al cargar el perfil</h1>
            <p className="text-slate-400">{result.serverError || 'No se pudieron cargar los datos'}</p>
          </div>
        </div>
      )
    }

    return (
      <div className="min-h-screen">
        <ProfileContent user={result.data} />
      </div>
    )
}