import { getUserProfile } from "@/server/profile/get-user"
import { ProfileContent } from "@/app/aplicacion/perfil/components/index"

const page =  async ({ searchParams }: { searchParams: { linked?: string; linkingUserId?: string } }) => {
  const result = await getUserProfile()

  if (!result.data) {
    return (
      <div className="min-h-screen  flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Error al cargar el perfil</h1>
          <p className="text-slate-400">{result.serverError || "No se pudieron cargar los datos"}</p>
        </div>
      </div>
    )
  }

  // Si viene de una vinculación exitosa, mostrar mensaje
  const justLinked = searchParams.linked === "true"

  return (
    <div className="min-h-screen">
      <ProfileContent user={result.data} justLinked={justLinked} />
    </div>
  )
}

export default page