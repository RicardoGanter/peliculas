import { Star } from "lucide-react"
import { useState } from "react"

type Props = { initial?: number }

export const UserPelis = ({ initial = 0 }: Props) => {
  const [rating, setRating] = useState(initial)
  const [hover, setHover] = useState(0)

  return (
    <div className="flex bg-secondary items-center gap-1 rounded-lg py-2 px-4">
      <span className="text-sm text-primary">Tu calificación:</span>
      {[1,2,3,4,5].map((n) => (
        <Star
          key={n}
          size={20}
          className={`
            transition-transform duration-150
            cursor-pointer
            ${n <= (hover||rating) 
              ? "fill-primary text-primary scale-120" 
              : "text-primary "}`}
          onClick={() => setRating(n)}
          onMouseEnter={() => setHover(n)}
          onMouseLeave={() => setHover(0)}
        />
      ))}
    </div>
  )
}
