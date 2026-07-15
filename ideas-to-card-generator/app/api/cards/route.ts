import { NextResponse } from "next/server"
import { supabase } from "@/lib/supabase/client"
import { z } from "zod"
import { Ratelimit } from "@upstash/ratelimit"
import { Redis } from "@upstash/redis"

// Setup Rate Limiting for the cards endpoint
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
      limiter: Ratelimit.slidingWindow(20, "1 m"), // 20 requests per minute
      analytics: true,
    })
  : null

// Zod schema to prevent injecting fields like 'upvotes', 'id', 'created_at'
const insertCardSchema = z.object({
  original_idea: z.string().min(1).max(1000),
  name: z.string().min(1).max(100),
  tagline: z.string().min(1).max(200),
  problem: z.string().min(1).max(500),
  solution: z.string().min(1).max(500),
  target_audience: z.string().min(1).max(200),
  category: z.string().min(1).max(100),
  tam_joke: z.string().min(1).max(200),
  competitor_count: z.number().nonnegative(),
  founder_vibe_score: z.number().min(0).max(100),
  launch_status: z.string().min(1).max(100),
  one_liner: z.string().min(1).max(300),
  theme: z.string().optional(),
})

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const sort = searchParams.get("sort") || "latest"
  const limit = parseInt(searchParams.get("limit") || "20")

  try {
    let query = supabase
      .from("startup_cards")
      .select("*")
      .eq("is_public", true)
      .limit(limit)

    if (sort === "trending") {
      query = query.order("upvotes", { ascending: false }).order("created_at", { ascending: false })
    } else {
      query = query.order("created_at", { ascending: false })
    }

    const { data, error } = await query

    if (error) throw error

    return NextResponse.json(data)
  } catch (error) {
    console.error("Error fetching cards:", error)
    return NextResponse.json({ error: "Failed to fetch cards" }, { status: 500 })
  }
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
    const parsedData = insertCardSchema.parse(body)
    
    const { data, error } = await supabase
      .from("startup_cards")
      .insert([
        {
          ...parsedData,
          is_public: true,
          upvotes: 0, // Ensure initial upvotes is ALWAYS 0
        }
      ])
      .select()
      .single()

    if (error) throw error

    return NextResponse.json(data)
  } catch (error) {
    console.error("Error saving card:", error)
    return NextResponse.json({ error: "Failed to save card" }, { status: 500 })
  }
}