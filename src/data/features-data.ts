import { Group, MessageSquare, Film, LucideIcon } from "lucide-react"

export interface FeatureItem {
	icon: LucideIcon
	title: string
	description: string
}

export const featuresData: FeatureItem[] = [
  {
    icon: Group,
    title: "Grupos Privados",
    description: "Crea o únete a grupos exclusivos para compartir posts, comentar, puntuar y calificar películas con tus amigos."
  },
  {
    icon: MessageSquare,
    title: "Comentarios y Calificación",
    description: "Opina con libertad y valora cualquier contenido. Tu opinión tiene peso y te ayuda a subir de nivel."
  },
  {
    icon: Film,
    title: "No solo Películas",
    description: "Valora y debate sobre series, animes, mangas y todo lo que te apasione del mundo del entretenimiento."
  }
]