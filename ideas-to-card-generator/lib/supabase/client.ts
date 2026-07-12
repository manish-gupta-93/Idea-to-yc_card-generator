import { createClient } from "@supabase/supabase-js"
import type { Database } from "@/types/database.types"

const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ""
const supabaseUrl = rawUrl.startsWith("http") ? rawUrl : "https://placeholder.supabase.co"
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder_key"

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey)