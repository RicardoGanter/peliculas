import { Users, Sparkles, Play, Search, MessageSquare, LucideIcon } from 'lucide-react'

export interface CarouselItem {
  icon: LucideIcon
  title: string
  description: string
}

export const carouselData: CarouselItem[] = [
  {
    icon: Users,
    title: 'Grupos Comunitarios',
    description: 'Únete a comunidades apasionadas por el cine. Comparte recomendaciones, debate películas favoritas y conecta con personas que aman lo mismo que tú.'
  },
  {
    icon: Sparkles,
    title: 'Recomendaciones IA',
    description: 'Descubre películas perfectas para ti con nuestra IA inteligente. Personaliza tus preferencias y recibe sugerencias únicas adaptadas a tus gustos.'
  },
  {
    icon: Play,
    title: 'Sesiones Compartidas',
    description: 'Vive experiencias cinematográficas con amigos. Ve películas juntos en tiempo real, comparte reacciones y crea recuerdos inolvidables.'
  },
  {
    icon: Search,
    title: 'Descubrimiento Social',
    description: 'Explora contenido a través de las recomendaciones de tu comunidad. Ve qué están viendo tus amigos y descubre joyas ocultas.'
  },
  {
    icon: MessageSquare,
    title: 'Debates y Opiniones',
    description: 'Expresa tu opinión sobre películas, series y más. Tu voz enriquece conversaciones y ayuda a otros a encontrar su próxima película favorita.'
  }
]