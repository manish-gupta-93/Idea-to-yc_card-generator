export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      startup_cards: {
        Row: {
          id: string
          user_id: string | null
          original_idea: string
          name: string
          tagline: string
          problem: string
          solution: string
          target_audience: string
          category: string
          tam_joke: string
          competitor_count: number
          founder_vibe_score: number
          launch_status: string
          one_liner: string
          theme: string
          is_public: boolean
          upvotes: number
          created_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          original_idea: string
          name: string
          tagline: string
          problem: string
          solution: string
          target_audience: string
          category: string
          tam_joke: string
          competitor_count: number
          founder_vibe_score: number
          launch_status: string
          one_liner: string
          theme?: string
          is_public?: boolean
          upvotes?: number
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string | null
          original_idea?: string
          name?: string
          tagline?: string
          problem?: string
          solution?: string
          target_audience?: string
          category?: string
          tam_joke?: string
          competitor_count?: number
          founder_vibe_score?: number
          launch_status?: string
          one_liner?: string
          theme?: string
          is_public?: boolean
          upvotes?: number
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "startup_cards_user_id_fkey"
            columns: ["user_id"]
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      increment_upvote: {
        Args: {
          card_id: string
        }
        Returns: undefined
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}