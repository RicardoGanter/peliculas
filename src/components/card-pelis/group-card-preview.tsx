import { User, Users, Film } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { GroupType } from "@/generated/prisma"
import { GROUP_COLORS, GroupColorKey, getTextColor } from "@/lib/group-colors"

interface GroupCardPreviewProps {
  name: string
  description?: string
  groupType: GroupType
  backgroundColor: GroupColorKey
  creatorName?: string
  memberCount?: number
  movieCount?: number
  isPreview?: boolean
}

export const GroupCardPreview = ({
  name,
  description,
  groupType,
  backgroundColor,
  creatorName = "Tú",
  memberCount = 1,
  movieCount = 0,
  isPreview = false
}: GroupCardPreviewProps) => {
  const bgColor = GROUP_COLORS[backgroundColor]?.hex || GROUP_COLORS.BLUE.hex
  const textColor = getTextColor(backgroundColor)

  return (
    <div className="group relative" key={`${name}-${description}-${groupType}-${backgroundColor}`}>
      <Card className="pt-0 group relative overflow-hidden hover:shadow-xl transition-all duration-300">
        {/* Header con gradient dinámico */}
        <CardHeader
          className="relative p-4 border-b-0"
          style={{
            background: `linear-gradient(135deg, ${bgColor}, ${bgColor}dd)`
          }}
        >
          <div className="relative z-10 flex justify-between items-start">
            <div className="flex-1">
              <h3 className={`text-2xl tracking-tight line-clamp-2 ${textColor}`} style={{ WebkitTextStrokeColor: "hsl(var(--primary-foreground))", WebkitTextStrokeWidth: "1px" }}>
                {name || "Grupo sin título"}
              </h3>
              <p className={`text-xs mt-2 leading-relaxed font-light ${textColor}`} style={{ WebkitTextStrokeColor: "hsl(var(--primary-foreground))", WebkitTextStrokeWidth: "1px" }}>
                {description || "Sin descripción disponible"}
              </p>
            </div>
          </div>
        </CardHeader>

        {/* Contenido */}
        <CardContent className="space-y-4">
          {/* Autor */}
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
              style={{
                backgroundColor: `${bgColor}20`,
                color: bgColor
              }}
            >
              <User className="w-4 h-4" />
            </div>
            <span className="text-sm text-muted-foreground">
              Por <span className="font-medium text-foreground">{creatorName}</span>
            </span>
          </div>

          {/* Stats compactos */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 flex-shrink-0" style={{ color: bgColor }} />
              <p className="text-sm font-bold text-foreground leading-none">{memberCount}</p>
              <p className="text-xs text-muted-foreground">Miembros</p>
            </div>

            <div className="flex items-center gap-2">
              <Film className="w-4 h-4 flex-shrink-0" style={{ color: bgColor }} />
              <p className="text-sm font-bold text-foreground leading-none">{movieCount}</p>
              <p className="text-xs text-muted-foreground">Películas</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Efecto sutil de elevación */}
      <div className="absolute inset-0 rounded-lg bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </div>
  )
}