export const GROUP_COLORS = {
  BLUE: { hex: "#3b82f6", textColor: "text-white" },
  RED: { hex: "#ef4444", textColor: "text-white" },
  GREEN: { hex: "#10b981", textColor: "text-white" },
  PURPLE: { hex: "#8b5cf6", textColor: "text-white" },
  ORANGE: { hex: "#f97316", textColor: "text-white" },
  PINK: { hex: "#ec4899", textColor: "text-white" },
  YELLOW: { hex: "#eab308", textColor: "text-black" },
  GRAY: { hex: "#64748b", textColor: "text-white" }
} as const

export type GroupColorKey = keyof typeof GROUP_COLORS

export const getGroupColor = (colorKey: GroupColorKey) => GROUP_COLORS[colorKey]

export const getTextColor = (colorKey: GroupColorKey) => GROUP_COLORS[colorKey].textColor

export const getHexColor = (colorKey: GroupColorKey) => GROUP_COLORS[colorKey].hex