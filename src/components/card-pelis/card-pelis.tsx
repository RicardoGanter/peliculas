"use client"

import { useState } from "react"
import { Star, Film, ChevronUp } from "lucide-react"
import { ThumbsUp, ThumbsDown  } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { movieData } from "@/app/data/mockup"
import { renderWatchButton } from "./dropdown-pelis"
import { Comments } from "./comment-pelis"
import { Descripción } from "./description-pelis"
import { UserPelis } from "./user-pelis"

 
 export const MovieCard = () => {
  const [isExpanded, setIsExpanded] = useState(false)
  const toggle = () => setIsExpanded(!isExpanded)

  return (
    <div className="relative max-w-80 mx-auto"><Card className="overflow-hidden  pt-0 gap-3 h-[480px]">

        {/* HEADER */}
        <div
          className={`relative w-full overflow-hidden rounded-t-lg 
            transition-[height] duration-600 ease-in-out
            ${isExpanded ? "h-20" : "h-90"}`}
        >
          {movieData.image ? (
            <img
              src={movieData.image}
              alt={movieData.title}
              className="w-full h-full object-cover opacity-80 blur-[1px]"
            />
          ) : (
            <div className="w-full h-full bg-secondary flex items-center justify-center">
              <Film className="w-16 h-16 text-primary" />
            </div>
          )}
          <div className="absolute top-2 right-3 flex items-center gap-1 bg-black/70 backdrop-blur-sm px-3 py-1.5 rounded-lg pointer-events-none">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-white font-medium text-sm">
              {movieData.rating}
            </span>
          </div>
          {/* TÍTULO + PUBLISHER + LIKE/DISLIKE */}
          <div className="absolute bottom-0 left-0 right-0">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />
            <div className="relative z-10 p-4 flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-white leading-tight">
                  {movieData.title}
                </h3>
                <div className="flex items-center gap-3 text-sm text-gray-200 mt-1">
                  <span>{movieData.publisher}</span>
                  <button className="p-1 hover:bg-white/20 rounded">
                    <ThumbsUp className="w-5 h-5 text-white" />
                  </button>
                  <button className="p-1 hover:bg-white/20 rounded">
                    <ThumbsDown className="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CHEVRON siempre abajo */}
        <div
          className="absolute left-1/2 bottom-0 transform -translate-x-1/2 z-20 cursor-pointer transition-transform duration-400"
          onClick={toggle}
        >
          <ChevronUp
            className={`w-6 h-6 text-primary transition-transform ${
              isExpanded ? "rotate-180" : "rotate-0"
            }`}
          />
        </div>

        {/* CONTENIDO */}
        <CardContent className="flex-1 flex flex-col "> 
          <UserPelis movieData={movieData} /> 
          <div
            className={`flex-1 overflow-hidden transition-all duration-500 ease-in-out
              ${isExpanded ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}
          >
            <div className="pt-2 pb-4 space-y-4">
              <Descripción movieData={movieData} />
              <Comments movieData={movieData} />
              {renderWatchButton({ movieData })}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}