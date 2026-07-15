import { Ratelimit } from "@upstash/ratelimit"
import { Redis } from "@upstash/redis"
import { NextResponse } from "next/server"

const redisUrl = process.env.KV_REST_API_URL || ""
const redisToken = process.env.KV_REST_API_TOKEN || ""
const isConfigured = redisUrl.startsWith("http") && redisToken !== ""

const redis = isConfigured
  ? new Redis({
      url: redisUrl,
      token: redisToken,
    })
  : null

export function getRatelimit(requests: number, window: `${number} s` | `${number} m` | `${number} h`) {
  if (!redis) return null;
  return new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(requests, window),
    analytics: true,
  })
}

export async function checkRateLimit(req: Request, requests: number, window: `${number} s` | `${number} m` | `${number} h`) {
  // If not configured, we fail closed in production to prevent abuse, but allow in dev.
  if (!redis) {
    if (process.env.NODE_ENV === "production") {
      return { success: false, error: NextResponse.json({ error: "Rate limiting is not configured." }, { status: 500 }) }
    }
    return { success: true }
  }

  const ratelimit = getRatelimit(requests, window);
  if (!ratelimit) return { success: true };

  // Use x-forwarded-for but provide fallback
  const ip = req.headers.get("x-forwarded-for") ?? "127.0.0.1"
  // Mitigate simple spoofing by taking first IP if comma-separated
  const realIp = ip.split(',')[0].trim()

  const { success } = await ratelimit.limit(realIp)
  if (!success) {
    return { success: false, error: NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 }) }
  }

  return { success: true }
}
