"use client"

import { useRouter } from "next/navigation";
import MovieForm from "./Formulario_add_movie"

const page = ()=>{
    const router = useRouter()
  // const prueba = await getMoviesAction(id)
  return(
    <div>
        
   
<MovieForm 
    groupId="68632fd62816be2192cfecaf" 
    onSuccess={() => {
    
    router.push('/groups/68632fd62816be2192cfecaf');

  }}
/>

    </div>
  )
}

export default page