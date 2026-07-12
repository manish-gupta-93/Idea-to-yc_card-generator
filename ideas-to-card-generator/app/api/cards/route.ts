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
    
    const { data, error } = await supabase
      .from("startup_cards")
      .insert([
        {
          ...body,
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