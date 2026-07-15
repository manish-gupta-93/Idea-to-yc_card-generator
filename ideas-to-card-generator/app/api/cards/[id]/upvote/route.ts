import { NextResponse } from "next/server"
import { supabase } from "@/lib/supabase/client"
import { Ratelimit } from "@upstash/ratelimit"
import { Redis } from "@upstash/redis"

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
      limiter: Ratelimit.slidingWindow(5, "1 m"), // 5 upvotes per minute per IP to prevent spam
      analytics: true,
    })
  : null

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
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

    const { id } = await params
    
    // Note: In a production app, we would use an RPC call to increment to avoid race conditions.
    const { data: card, error: fetchError } = await supabase
      .from("startup_cards")
      .select("upvotes")
      .eq("id", id)
      .single()

    if (fetchError || !card) {
      return NextResponse.json({ error: "Card not found" }, { status: 404 })
    }

    const { data, error } = await supabase
      .from("startup_cards")
      .update({ upvotes: card.upvotes + 1 })
      .eq("id", id)
      .select()
      .single()

    if (error) throw error

    return NextResponse.json(data)
  } catch (error) {
    console.error("Error upvoting card:", error)
    return NextResponse.json({ error: "Failed to upvote" }, { status: 500 })
  }
}