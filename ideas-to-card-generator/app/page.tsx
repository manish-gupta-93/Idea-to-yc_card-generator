"use client"

import { useState, useEffect } from "react"
import { HeroSection } from "@/components/features/hero-section"
import { StartupCard, type StartupCardData } from "@/components/features/startup-card"
import { RoastSection } from "@/components/features/roast-section"
import { GalleryFeed } from "@/components/features/gallery-feed"
import { HistoryFeed } from "@/components/features/history-feed"
import { getSessions, saveSession, deleteSession, type SavedSession } from "@/lib/storage"

export default function Home() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [cardData, setCardData] = useState<StartupCardData | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [originalIdea, setOriginalIdea] = useState("")
  const [sessions, setSessions] = useState<SavedSession[]>([])

  useEffect(() => {
    // Load sessions in a microtask to avoid synchronous setState warning
    Promise.resolve().then(() => {
      setSessions(getSessions())
    })
  }, [])

  const handleGenerate = async (idea: string) => {
    setIsGenerating(true)
    setError(null)
    setCardData(null)
    setOriginalIdea(idea)
    
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ idea }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to generate card")
      }

      const data = await response.json()
      setCardData(data)
      const updated = saveSession(idea, data)
      setSessions(updated)
    } catch (err) {
      console.error("Error generating card:", err)
      setError(err instanceof Error ? err.message : "Something went wrong")
    } finally {
      setIsGenerating(false)
    }
  }

  const handleCardUpdate = (updatedData: StartupCardData) => {
    setCardData(updatedData)
    const updated = saveSession(originalIdea, updatedData)
    setSessions(updated)
  }

  const handleLoadSession = (session: SavedSession) => {
    setCardData(session.cardData)
    setOriginalIdea(session.originalIdea)
    
    // Smooth scroll to the generated card section
    setTimeout(() => {
      const element = document.getElementById("startup-card-export")
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" })
      }
    }, 100)
  }

  const handleDeleteSession = (id: string) => {
    const updated = deleteSession(id)
    setSessions(updated)
    
    // If the currently active card is the one being deleted, clear it
    const deletedSession = sessions.find((s) => s.id === id)
    if (deletedSession && deletedSession.originalIdea === originalIdea) {
      setCardData(null)
      setOriginalIdea("")
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection onGenerate={handleGenerate} isGenerating={isGenerating} />
      
      <div className="container mx-auto px-4 pb-24">
        {error && (
          <div className="text-center text-destructive mb-8">
            <p>{error}</p>
          </div>
        )}
        
        {cardData && (
          <div className="mt-8">
            <StartupCard 
              key={`${originalIdea}-${cardData.name}`}
              initialData={cardData} 
              originalIdea={originalIdea} 
              onUpdate={handleCardUpdate}
            />
            <RoastSection idea={originalIdea} />
          </div>
        )}

        <HistoryFeed 
          sessions={sessions}
          onLoadSession={handleLoadSession}
          onDeleteSession={handleDeleteSession}
        />
      </div>

      <div className="bg-muted/10 pb-24">
        <div className="container mx-auto px-4">
          <GalleryFeed />
        </div>
      </div>
    </div>
  )
}