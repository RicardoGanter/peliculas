import { getMoviesAction } from "@/server/pelis/get-pelis"

const page = async ({params}: any)=>{
  const { id } = await params
  // const prueba = await getMoviesAction(id)
  return(
    <div>
      {id}
    </div>
  )
}

export default page