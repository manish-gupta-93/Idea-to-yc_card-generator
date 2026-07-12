import { NextResponse } from "next/server"
import { supabase } from "@/lib/supabase/client"

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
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