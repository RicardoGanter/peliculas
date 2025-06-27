// app/api/movies/route.js

// let movies = [
//   {
//     id: "1",
//     title: "Avatar",
//     description: "Un marine parapléjico es enviado a la luna Pandora",
//     genre: "Sci-Fi",
//     year: 2009,
//     rating: 7.8,
//     director: "James Cameron",
//     poster: "/placeholder-poster.jpg"
//   },
//   {
//     id: "2", 
//     title: "Avengers: Endgame",
//     description: "Los héroes restantes se unen para deshacer las acciones de Thanos",
//     genre: "Action",
//     year: 2019,
//     rating: 8.4,
//     director: "Russo Brothers",
//     poster: "/placeholder-poster.jpg"
//   }
// ]

// // GET - Obtener todas las películas
// export async function GET() {
//   try {
//     return Response.json({
//       success: true,
//       data: movies,
//       total: movies.length
//     })
//   } catch (error) {
//     return Response.json(
//       { success: false, error: "Error al obtener películas" },
//       { status: 500 }
//     )
//   }
// }

// // POST - Crear nueva película
// export async function POST(request) {
//   try {
//     const body = await request.json()
    
//     // Validación básica
//     if (!body.title || !body.description) {
//       return Response.json(
//         { success: false, error: "Título y descripción son requeridos" },
//         { status: 400 }
//       )
//     }

//     // Crear nueva película
//     const newMovie = {
//       id: Date.now().toString(),
//       title: body.title,
//       description: body.description,
//       genre: body.genre || "Sin categoría",
//       year: body.year || new Date().getFullYear(),
//       rating: body.rating || 0,
//       director: body.director || "Desconocido",
//       poster: body.poster || "/placeholder-poster.jpg"
//     }

//     movies.push(newMovie)

//     return Response.json({
//       success: true,
//       data: newMovie,
//       message: "Película creada exitosamente"
//     }, { status: 201 })

//   } catch (error) {
//     return Response.json(
//       { success: false, error: "Error al crear película" },
//       { status: 500 }
//     )
//   }
// }

// Ejemplo de uso en componente:
/*
// En tu componente React
const [movies, setMovies] = useState([])

// Obtener películas
const fetchMovies = async () => {
  const response = await fetch('/api/movies')
  const result = await response.json()
  if (result.success) {
    setMovies(result.data)
  }
}

// Crear película
const createMovie = async (movieData) => {
  const response = await fetch('/api/movies', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(movieData)
  })
  const result = await response.json()
  if (result.success) {
    setMovies([...movies, result.data])
  }
}

// Mapear como tus grupos
{movies.map((movie) => (
  <MovieCard key={movie.id} movie={movie} />
))}
*/