import { MovieCard } from "@/components/card-pelis/card-pelis"

const page = () => {
    return (
        <div className=" mt-4 grid grid-cols-4 space-y-5 items-center justify-center">
        {/* <h1 className="text-4xl font-bold mb-4">Dashboard</h1>
        <p className="text-lg">Welcome to your dashboard!</p> */}
        <MovieCard/> 
        </div>
    )
}

export default page