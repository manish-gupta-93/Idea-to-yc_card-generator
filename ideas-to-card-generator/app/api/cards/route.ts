import { NextResponse } from "next/server"
import { supabase } from "@/lib/supabase/client"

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
    
    // Explicitly pick allowed fields to prevent mass assignment
    const { 
      name, 
      tagline, 
      problem, 
      solution, 
      target_audience, 
      category, 
      tam_joke, 
      competitor_count, 
      founder_vibe_score, 
      launch_status, 
      one_liner,
      original_idea 
    } = body

    const { data, error } = await supabase
      .from("startup_cards")
      .insert([
        {
          name,
          tagline,
          problem,
          solution,
          target_audience,
          category,
          tam_joke,
          competitor_count,
          founder_vibe_score,
          launch_status,
          one_liner,
          original_idea,
          is_public: true,
          upvotes: 0, // Ensure upvotes start at 0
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