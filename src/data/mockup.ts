export const mockGroups = [
  {
    id: 'group-1',
    name: 'Cinéfilos Nocturnos',
    description: 'Grupo para compartir y discutir películas de culto y clásicos del cine.',
    memberCount: 128,
    isPrivate: false,
    backgroundColor: '#1e293b',
    createdBy: {
      name: 'CineMaster Pro',
      avatar: '/placeholder.svg?height=40&width=40',
    },
  },
  {
    id: 'group-2',
    name: 'Sci-Fi Lovers',
    description: 'Todo sobre películas de ciencia ficción, desde clásicos hasta los últimos estrenos.',
    memberCount: 87,
    isPrivate: true,
    backgroundColor: '#312e81',
    passwordHint: 'La nave espacial más famosa de Star Wars',
    createdBy: {
      name: 'SciFiExpert',
      avatar: '/placeholder.svg?height=40&width=40',
    },
  },
  {
    id: 'group-3',
    name: 'Cine de Terror',
    description: 'Para los amantes del género de terror, desde slashers hasta terror psicológico.',
    memberCount: 56,
    isPrivate: false,
    backgroundImage: '/placeholder.svg?height=200&width=400',
    createdBy: {
      name: 'HorrorFan',
      avatar: '/placeholder.svg?height=40&width=40',
    },
  },
  {
    id: 'group-4',
    name: 'Películas Indie',
    description: 'Descubre joyas ocultas del cine independiente y comparte tus hallazgos.',
    memberCount: 42,
    isPrivate: true,
    backgroundColor: '#4c1d95',
    passwordHint: 'Director de \'Lost in Translation\'',
    createdBy: {
      name: 'IndieFilmBuff',
      avatar: '/placeholder.svg?height=40&width=40',
    },
  },
  {
    id: 'group-5',
    name: 'Clásicos del Cine',
    description: 'Dedicado a las obras maestras del cine clásico y películas anteriores a 1970.',
    memberCount: 93,
    isPrivate: false,
    backgroundColor: '#064e3b',
    createdBy: {
      name: 'ClassicMovieFan',
      avatar: '/placeholder.svg?height=40&width=40',
    },
  },
  {
    id: 'group-6',
    name: 'Cine Latinoamericano',
    description: 'Espacio para compartir y discutir películas de América Latina.',
    memberCount: 64,
    isPrivate: false,
    backgroundColor: '#7c2d12',
    createdBy: {
      name: 'CineLatino',
      avatar: '/placeholder.svg?height=40&width=40',
    },
  },
]



export const movieData = {
  image:
        'https://www.sdpnoticias.com/resizer/v2/OGC4HRXT35BQ5JSWEF553Q7GSM.jpg?smart=true&auth=7ad5d305b896fb936910eaf9144c5134866cb7fbde138d6fd5d4c0bc128c1494&width=640&height=360',
  title: 'Dune: Part Two',
  rating: 4.5,
  publisher: 'CinemaLover92',
  description:
        'Una épica continuación de la saga de Paul Atreides en el planeta desértico Arrakis, donde debe enfrentar su destino como el Mesías de los Fremen. La película continúa explorando los temas de poder, religión y supervivencia en un mundo alienígena lleno de peligros y maravillas. Denis Villeneuve presenta una visión cinematográfica impresionante que combina acción, drama y ciencia ficción en una experiencia visual sin precedentes.',
  comments: [
    {
      id: 1,
      content:
      '¡Esta película me hizo llorar como un bebé! 😭 Morgan Freeman debería narrar mi vida entera, su voz es pura magia.',
      author: {
        name: 'María García',
        avatar: '/placeholder.svg?height=40&width=40',
      },
      createdAt: '2024-01-16T10:30:00Z',
      likes: 15,
      dislikes: 2,
      userVote: null,
      replies: [
        {
          id: 2,
          content: '¡Totalmente! Tim Robbins también estuvo increíble. Esa sonrisa al final... 🥺',
          author: {
            name: 'Carlos López',
            avatar: '/placeholder.svg?height=40&width=40',
          },
          createdAt: '2024-01-16T11:15:00Z',
          likes: 8,
          dislikes: 0,
          userVote: null,
        },
        {
          id: 3,
          content: 'Morgan Freeman podría leer la guía telefónica y yo pagaría por escucharlo 😂',
          author: {
            name: 'Ana Martínez',
            avatar: '/placeholder.svg?height=40&width=40',
          },
          createdAt: '2024-01-16T12:00:00Z',
          likes: 12,
          dislikes: 1,
          userVote: 'like',
        },
      ],
    },
    {
      id: 4,
      content:
      'Cada vez que veo esta película descubro algo nuevo. Es como una cebolla cinematográfica... tiene capas 🧅',
      author: {
        name: 'Pedro Gómez',
        avatar: '/placeholder.svg?height=40&width=40',
      },
      createdAt: '2024-01-15T20:45:00Z',
      likes: 23,
      dislikes: 1,
      userVote: 'like',
    },
    {
      id: 5,
      content: 'La escena del tejado... ¡ME DESTRUYÓ EMOCIONALMENTE! 💔 Pero de la mejor manera posible.',
      author: {
        name: 'Laura Torres',
        avatar: '/placeholder.svg?height=40&width=40',
      },
      createdAt: '2024-01-15T18:30:00Z',
      likes: 18,
      dislikes: 0,
      userVote: null,
    },
    {
      id: 6,
      content: '¿Alguien más quiere mudarse a Zihuatanejo después de ver esta película? Pregunto por un amigo... 🏖️',
      author: {
        name: 'Diego Flores',
        avatar: '/placeholder.svg?height=40&width=40',
      },
      createdAt: '2024-01-14T16:20:00Z',
      likes: 31,
      dislikes: 2,
      userVote: null,
      replies: [
        {
          id: 7,
          content: '¡YO! Ya tengo las maletas listas 🧳✈️',
          author: {
            name: 'Sofia Ruiz',
            avatar: '/placeholder.svg?height=40&width=40',
          },
          createdAt: '2024-01-14T17:45:00Z',
          likes: 5,
          dislikes: 0,
          userVote: null,
        },
      ],
    },
  ],
  watchLinks: [
    { platform: 'Netflix', url: '#' },
    { platform: 'Prime Video', url: '#' },
    { platform: 'HBO Max', url: '#' },
  ],
}