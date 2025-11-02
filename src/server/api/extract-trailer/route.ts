import { NextRequest, NextResponse } from "next/server"
import { extractTrailerFromIMDB } from "../../trailer-scraper"
import { TrailerExtractionService } from "../../trailer-extraction-service"

export async function POST(request: NextRequest) {
  try {
    const { imdbId } = await request.json()

    if (!imdbId || typeof imdbId !== "string") {
      return NextResponse.json(
        { error: "IMDB ID is required and must be a string" },
        { status: 400 }
      )
    }

    // Validate IMDB ID format (tt followed by 7-8 digits)
    if (!/^tt\d{7,8}$/.test(imdbId)) {
      return NextResponse.json(
        { error: "Invalid IMDB ID format. Expected: tt1234567" },
        { status: 400 }
      )
    }

    console.log(`🎬 API: Extracting trailer for ${imdbId}`)

    const result = await extractTrailerFromIMDB(imdbId)

    if (result.success) {
      return NextResponse.json({
        success: true,
        trailerUrl: result.trailerUrl,
        imdbId
      })
    } else {
      return NextResponse.json({
        success: false,
        error: result.error,
        imdbId
      }, { status: 404 })
    }

  } catch (error) {
    console.error("❌ API Error extracting trailer:", error)
    return NextResponse.json(
      {
        error: "Internal server error",
        details: error instanceof Error ? error.message : "Unknown error"
      },
      { status: 500 }
    )
  }
}

// GET endpoint for health check and batch processing
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const action = searchParams.get("action")

  if (action === "process-missing") {
    try {
      console.log("🎬 Processing missing trailers...")
      const result = await TrailerExtractionService.extractMissingTrailers(5)
      return NextResponse.json({
        success: true,
        processed: result.success + result.failed,
        successful: result.success,
        failed: result.failed
      })
    } catch (error) {
      console.error("❌ Error processing missing trailers:", error)
      return NextResponse.json(
        { error: "Failed to process missing trailers" },
        { status: 500 }
      )
    }
  }

  return NextResponse.json({
    status: "ok",
    message: "Trailer extraction API is running",
    endpoints: {
      "POST /api/extract-trailer": "Extract trailer for specific IMDB ID",
      "GET /api/extract-trailer?action=process-missing": "Process movies missing trailers"
    }
  })
}