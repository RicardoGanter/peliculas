import { Star } from "lucide-react"
import { useState } from "react"

type Props = { initial?: number }

export const UserPelis = ({ initial = 0 }: Props) => {
  const [rating, setRating] = useState(initial)
  const [hover, setHover] = useState(0)

  return (
    <div className="flex items-center gap-1 rounded-lg shadow mb-2">
      <span className="text-sm text-primary">Tu calificación:</span>
      {[1,2,3,4,5].map((n) => (
        <Star
          key={n}
          size={20}
          className={`
            transition-transform duration-150
            cursor-pointer
            ${n <= (hover||rating) 
              ? "fill-yellow-400 text-yellow-400 scale-110" 
              : "text-gray-300 hover:text-yellow-400"}`}
          onClick={() => setRating(n)}
          onMouseEnter={() => setHover(n)}
          onMouseLeave={() => setHover(0)}
        />
      ))}
    </div>
  )
}
