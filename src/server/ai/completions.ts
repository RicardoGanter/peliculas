import { GoogleGenerativeAI } from "@google/generative-ai"
import OpenAI from "openai"

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_IA_API_KEY!)

// OpenRouter client for fallback
const openRouter = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPEN_ROUTER_AI_KEY,
  defaultHeaders: {
    "HTTP-Referer": process.env.SITE_URL || "http://localhost:3000",
    "X-Title": "Pelisconlosk",
  },
})

// COMPLETIONS - Funciones para llamadas a IA con fallback
export async function createAICompletion({
  systemMessage,
  userPrompt,
  maxTokens = 1000,
  temperature = 0.8,
  model = "gemini-2.0-flash-lite"
}: {
  systemMessage: string
  userPrompt: string
  maxTokens?: number
  temperature?: number
  model?: string
}) {
  // Try Google Generative AI first
  try {
    console.log("🤖 Attempting Google Generative AI...")
    const genModel = genAI.getGenerativeModel({
      model,
      generationConfig: {
        maxOutputTokens: maxTokens,
        temperature,
      }
    })

    const prompt = `${systemMessage}\n\n${userPrompt}`
    const result = await genModel.generateContent(prompt)

    return result.response.text()
  } catch (error) {
    console.error("❌ Google Generative AI failed:", error)

    // Fallback to OpenRouter
    try {
      console.log("🔄 Falling back to OpenRouter AI...")
      const completion = await openRouter.chat.completions.create({
        model: "tngtech/deepseek-r1t2-chimera:free",
        messages: [
          {
            role: "system",
            content: systemMessage
          },
          { role: "user", content: userPrompt }
        ],
        max_tokens: maxTokens,
        temperature,
      })

      let response = completion.choices[0]?.message?.content || ""
      // Limpiar respuesta de DeepSeek (remover tokens de pensamiento)
      response = response.replace(/<think>[\s\S]*?<\/think>/g, "").trim()

      return response
    } catch (fallbackError) {
      console.error("❌ OpenRouter fallback also failed:", fallbackError)
      throw new Error("AI service is currently unavailable")
    }
  }
}

// IA Rápida para selección de películas (temperatura baja)
export async function selectMoviesWithFastAI({
  userPrompt,
  maxTokens = 1200,
  temperature = 0.5
}: {
  userPrompt: string
  maxTokens?: number
  temperature?: number
}) {
  return createAICompletion({
    systemMessage: "Eres un experto en cine. Responde ÚNICAMENTE con un array JSON válido de títulos de películas en inglés.",
    userPrompt,
    maxTokens,
    temperature,
    model: "gemini-2.0-flash-lite"
  })
}

// IA Robusta para descripciones (temperatura media-alta)
export async function generateDescriptionWithRobustAI({
  systemMessage,
  userPrompt,
  maxTokens = 600,
  temperature = 0.6,
  model = "gemini-2.0-flash-lite"
}: {
  systemMessage: string
  userPrompt: string
  maxTokens?: number
  temperature?: number
  model?: string
}) {
  return createAICompletion({
    systemMessage,
    userPrompt,
    maxTokens,
    temperature,
    model
  })
}