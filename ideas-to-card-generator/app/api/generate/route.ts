import { generateObject } from "ai"
import { openai } from "@ai-sdk/openai"
import { z } from "zod"
import { Ratelimit } from "@upstash/ratelimit"
import { Redis } from "@upstash/redis"
import { NextResponse } from "next/server"

// Initialize rate limiter if Redis credentials are provided
const redisUrl = process.env.KV_REST_API_URL || ""
const redisToken = process.env.KV_REST_API_TOKEN || ""
const redis = redisUrl.startsWith("http") && redisToken
  ? new Redis({
      url: redisUrl,
      token: redisToken,
    })
  : null

const ratelimit = redis
  ? new Ratelimit({
      redis: redis,
      limiter: Ratelimit.slidingWindow(5, "1 m"), // 5 requests per minute
      analytics: true,
    })
  : null

const startupCardSchema = z.object({
  name: z.string().describe("A catchy, modern startup name (1-3 words)"),
  tagline: z.string().describe("A punchy tagline explaining the value proposition (under 10 words)"),
  problem: z.string().describe("The core problem being solved, stated clearly and with a hint of humor or urgency"),
  solution: z.string().describe("How the startup solves the problem, concisely"),
  target_audience: z.string().describe("The specific, perhaps slightly niche or funny target demographic"),
  category: z.string().describe("The industry or category (e.g., 'B2B SaaS', 'Consumer Social', 'AI for Pets')"),
  tam_joke: z.string().describe("A humorous take on the Total Addressable Market (e.g., 'Every dog owner with anxiety ($4B)')"),
  competitor_count: z.number().describe("An exaggerated or realistic number of competitors"),
  founder_vibe_score: z.number().min(0).max(100).describe("A score from 0 to 100 indicating the 'founder vibe' or intensity"),
  launch_status: z.string().describe("The current status (e.g., 'Pre-seed', 'Pivoting', 'Building in stealth', 'Launching on PH tomorrow')"),
  one_liner: z.string().describe("A highly shareable, slightly meme-y one-liner summarizing the startup for Twitter/X"),
})

export async function POST(req: Request) {
  try {
    // Rate Limiting
    if (ratelimit) {
      const ip = req.headers.get("x-forwarded-for") ?? "127.0.0.1"
      const { success } = await ratelimit.limit(ip)
      if (!success) {
        return NextResponse.json(
          { error: "Too many requests. Please try again later." },
          { status: 429 }
        )
      }
    }

    const body = await req.json()
    const { idea } = body

    if (!idea || typeof idea !== "string" || idea.trim().length === 0) {
      return NextResponse.json(
        { error: "Please provide a valid startup idea." },
        { status: 400 }
      )
    }

    if (idea.length > 250) {
      return NextResponse.json(
        { error: "Idea is too long. Keep it under 250 characters." },
        { status: 400 }
      )
    }

    const { object } = await generateObject({
      model: openai("gpt-4o-mini"),
      schema: startupCardSchema,
      system: "You are a sarcastic, highly experienced Silicon Valley venture capitalist and product visionary.",
      prompt: `A founder has just pitched you the following startup idea: "${idea}"\n\nGenerate a complete, polished, and slightly humorous "Startup Card" profile for this idea. Make it feel authentic to the current tech ecosystem, using relevant jargon, trends (like AI, Web3, B2B SaaS), and startup culture references. The output should be highly shareable and entertaining.`,
    })

    return NextResponse.json(object)
  } catch (error) {
    console.error("Error generating startup card:", error)
    return NextResponse.json(
      { error: "Failed to generate startup card. Please try again." },
      { status: 500 }
    )
  }
}