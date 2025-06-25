import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const tags = await prisma.tag.findMany({
      select: { id: true, name: true }
    })
    return NextResponse.json({ success: true, tags })
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message || "Error al obtener tags" }, { status: 500 })
  }
}
