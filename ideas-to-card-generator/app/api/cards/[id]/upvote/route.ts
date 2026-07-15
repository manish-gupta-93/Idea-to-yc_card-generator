import { NextResponse } from "next/server"
import { supabase } from "@/lib/supabase/client"
import { checkRateLimit } from "@/lib/rate-limit"

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const rateLimitResult = await checkRateLimit(req, 10, "1 m")
    if (!rateLimitResult.success && rateLimitResult.error) {
      return rateLimitResult.error
    }

    const { id } = await params
    
    // Safely increment via RPC to avoid race conditions.
    const { error: rpcError } = await supabase.rpc('increment_upvote', { card_id: id })

    if (rpcError) {
      return NextResponse.json({ error: "Failed to upvote or card not found" }, { status: 400 })
    }

    // Fetch the updated card to return the new upvote count
    const { data, error } = await supabase
      .from("startup_cards")
      .select("*")
      .eq("id", id)
      .single()

    if (error) throw error

    return NextResponse.json(data)
  } catch (error) {
    console.error("Error upvoting card:", error)
    return NextResponse.json({ error: "Failed to upvote" }, { status: 500 })
  }
}