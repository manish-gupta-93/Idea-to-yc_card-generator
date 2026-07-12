import type { StartupCardData } from "@/components/features/startup-card"

export interface SavedSession {
  id: string
  originalIdea: string
  cardData: StartupCardData
  timestamp: number
}

const STORAGE_KEY = "startup_card_sessions"

export function getSessions(): SavedSession[] {
  if (typeof window === "undefined") return []
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return []
    const parsed = JSON.parse(stored) as SavedSession[]
    return parsed.sort((a, b) => b.timestamp - a.timestamp)
  } catch (error) {
    console.error("Failed to load sessions from localStorage:", error)
    return []
  }
}

export function saveSession(originalIdea: string, cardData: StartupCardData): SavedSession[] {
  if (typeof window === "undefined") return []
  try {
    const sessions = getSessions()
    
    // Check if a session with the exact same original idea already exists
    const existingIndex = sessions.findIndex(
      (s) => s.originalIdea.trim().toLowerCase() === originalIdea.trim().toLowerCase()
    )

    if (existingIndex !== -1) {
      // Update the existing session
      sessions[existingIndex] = {
        ...sessions[existingIndex],
        cardData,
        timestamp: Date.now(),
      }
    } else {
      // Add a new session
      const newSession: SavedSession = {
        id: Math.random().toString(36).substring(2, 11),
        originalIdea,
        cardData,
        timestamp: Date.now(),
      }
      sessions.push(newSession)
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions))
    return sessions.sort((a, b) => b.timestamp - a.timestamp)
  } catch (error) {
    console.error("Failed to save session to localStorage:", error)
    return getSessions()
  }
}

export function deleteSession(id: string): SavedSession[] {
  if (typeof window === "undefined") return []
  try {
    const sessions = getSessions()
    const filtered = sessions.filter((s) => s.id !== id)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
    return filtered.sort((a, b) => b.timestamp - a.timestamp)
  } catch (error) {
    console.error("Failed to delete session from localStorage:", error)
    return getSessions()
  }
}

export function clearSessions(): void {
  if (typeof window === "undefined") return
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch (error) {
    console.error("Failed to clear sessions from localStorage:", error)
  }
}