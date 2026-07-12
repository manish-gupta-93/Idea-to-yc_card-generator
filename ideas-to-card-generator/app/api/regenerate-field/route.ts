import { generateObject } from "ai"
import { openai } from "@ai-sdk/openai"
import { z } from "zod"
import { Ratelimit } from "@upstash/ratelimit"
import { Redis } from "@upstash/redis"
import { NextResponse } from "next/server"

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
      limiter: Ratelimit.slidingWindow(10, "1 m"), // 10 requests per minute for regen
      analytics: true,
    })
  : null

const fieldSchemas: Record<string, z.ZodTypeAny> = {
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
}

export async function POST(req: Request) {
  try {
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
    const { idea, field } = body

    if (!idea || typeof idea !== "string" || idea.trim().length === 0) {
      return NextResponse.json(
        { error: "Please provide a valid startup idea." },
        { status: 400 }
      )
    }

    if (!field || typeof field !== "string" || !fieldSchemas[field]) {
      return NextResponse.json(
        { error: "Invalid field specified for regeneration." },
        { status: 400 }
      )
    }

    // Dynamic schema based on the requested field
    const schema = z.object({
      value: fieldSchemas[field],
    })

    const { object } = await generateObject({
      model: openai("gpt-4o-mini"),
      schema: schema,
      system: "You are a sarcastic, highly experienced Silicon Valley venture capitalist and product visionary.",
      prompt: `A founder pitched this startup idea: "${idea}"\n\nGenerate a new, alternative value for the field "${field}". Make it punchy, authentic to startup culture, and slightly humorous where appropriate. Return only the requested field value.`,
    })

    return NextResponse.json(object)
  } catch (error) {
    console.error(`Error regenerating field:`, error)
    return NextResponse.json(
      { error: "Failed to regenerate field. Please try again." },
      { status: 500 }
    )
  }
}