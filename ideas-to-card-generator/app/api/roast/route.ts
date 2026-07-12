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
      limiter: Ratelimit.slidingWindow(5, "1 m"), // 5 requests per minute
      analytics: true,
    })
  : null

const roastSchema = z.object({
  reaction: z.string().describe("A humorous, sarcastic, or brutally honest reaction to the startup idea."),
})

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
    const { idea, type } = body

    if (!idea || typeof idea !== "string" || idea.trim().length === 0) {
      return NextResponse.json(
        { error: "Please provide a valid startup idea." },
        { status: 400 }
      )
    }

    let prompt = ""
    let system = ""

    switch (type) {
      case "roast":
        system = "You are a cynical, brutally honest internet troll who loves roasting tech startups."
        prompt = `Roast this startup idea: "${idea}". Make it funny, sarcastic, and point out the obvious flaws or why it's a terrible idea.`
        break
      case "investor":
        system = "You are a stereotypical Silicon Valley VC who only cares about AI, crypto, and ridiculous valuations."
        prompt = `Give an investor's reaction to this startup idea: "${idea}". Use typical VC jargon (TAM, moat, synergy, 10x, pivot). Be overly enthusiastic about terrible ideas or completely dismissive of good ones.`
        break
      case "yc":
        system = "You are a Y Combinator partner conducting a high-pressure interview."
        prompt = `Would YC fund this startup idea: "${idea}"? Give a short, blunt answer explaining why or why not, focusing on growth, market size, and technical founders.`
        break
      default:
        return NextResponse.json(
          { error: "Invalid reaction type." },
          { status: 400 }
        )
    }

    const { object } = await generateObject({
      model: openai("gpt-4o-mini"),
      schema: roastSchema,
      system: system,
      prompt: prompt,
    })

    return NextResponse.json(object)
  } catch (error) {
    console.error("Error generating roast:", error)
    return NextResponse.json(
      { error: "Failed to generate reaction. Please try again." },
      { status: 500 }
    )
  }
}