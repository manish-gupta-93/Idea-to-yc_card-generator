import { NextResponse } from "next/server"
import { supabase } from "@/lib/supabase/client"
import { z } from "zod"

const cardInsertSchema = z.object({
  original_idea: z.string().max(500),
  name: z.string().max(100),
  tagline: z.string().max(200),
  problem: z.string().max(1000),
  solution: z.string().max(1000),
  target_audience: z.string().max(200),
  category: z.string().max(100),
  tam_joke: z.string().max(300),
  competitor_count: z.number().int().min(0).max(1000000000),
  founder_vibe_score: z.number().int().min(0).max(100),
  launch_status: z.string().max(200),
  one_liner: z.string().max(500),
  theme: z.enum(["light", "dark"]).optional().default("light"),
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
    const body = await req.json()
    
    let parsedData;
    try {
      parsedData = cardInsertSchema.parse(body)
    } catch (validationError) {
      return NextResponse.json({ error: "Invalid card data" }, { status: 400 })
    }
    
    const { data, error } = await supabase
      .from("startup_cards")
      .insert([
        {
          ...parsedData,
          is_public: true,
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
