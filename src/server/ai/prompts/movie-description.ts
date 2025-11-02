// PROMPT PARA DESCRIPCIONES PERSONALIZADAS DE PELÍCULAS
// Este prompt se enfoca únicamente en generar descripciones narrativas personalizadas

export const MOVIE_DESCRIPTION_PROMPT = `Genera descripciones personalizadas para estas películas.

PELÍCULAS A DESCRIBIR:
{movieTitles}

INSTRUCCIONES:
- Para cada descripción: EMPIEZA con el GÉNERO seguido de dos puntos, luego narra de qué se trata la película
- Usa géneros como: Terror, Comedia, Drama, Acción, Suspenso, Romance, etc.
- NO hables de calidad, NO agregues opiniones
- TODAS las descripciones DEBEN estar en ESPAÑOL
- Limita cada descripción a máximo 120 caracteres
- Responde SOLO con JSON válido

Ejemplo: "Terror: Una familia enfrenta fuerzas sobrenaturales en un bosque aislado..."

Responde SOLO con JSON válido:
[
  {"title": "Título (Año)", "description": "Género: Descripción narrativa personalizada"}
]`