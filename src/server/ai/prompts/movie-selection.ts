// PROMPT PARA SELECCIÓN DE PELÍCULAS
// Este prompt se enfoca únicamente en seleccionar películas basadas en preferencias del usuario

export const MOVIE_SELECTION_PROMPT = `Genera 20 recomendaciones de películas basadas en las preferencias del usuario.

PELÍCULAS YA VISTAS (NUNCA RECOMENDAR): {excludedTitles}

PELÍCULAS QUE LE ENCANTARON (prioridad máxima):
{likedMovies}

PELÍCULAS QUE NO LE GUSTARON (evitar):
{dislikedMovies}

PELÍCULAS QUE LE INTERESARÍAN (considerar):
{interestedMovies}

PELÍCULAS QUE NO LE INTERESAN (baja prioridad):
{notInterestedMovies}

GÉNEROS PREFERIDOS: {favoriteGenres}

INSTRUCCIONES:
- Recomienda ÚNICAMENTE PELÍCULAS (NO SERIES, NO LIBROS, NO JUEGOS, NO PROGRAMAS DE TV)
- Recomienda películas SIMILARES a las que LE ENCANTARON
- Evita películas similares a las que NO LE GUSTARON
- Películas reales que no haya visto
- Responde SOLO con JSON válido

Responde SOLO con JSON válido:
[
  {"title": "Título (Año)"}
]`