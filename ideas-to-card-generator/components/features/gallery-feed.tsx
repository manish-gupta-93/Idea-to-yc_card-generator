"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Heart, TrendingUp, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { StartupCardData } from "./startup-card"

interface GalleryCard extends StartupCardData {
  id: string
  upvotes: number
  created_at: string
}

export function GalleryFeed() {
  const [cards, setCards] = useState<GalleryCard[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [sort, setSort] = useState<"latest" | "trending">("latest")

  useEffect(() => {
    const fetchCards = async () => {
      setIsLoading(true)
      try {
        const response = await fetch(`/api/cards?sort=${sort}`)
        if (response.ok) {
          const data = await response.json()
          setCards(data || [])
        }
      } catch (error) {
        console.error("Failed to fetch gallery:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchCards()
  }, [sort])

  const handleUpvote = async (id: string) => {
    setCards(cards.map(c => c.id === id ? { ...c, upvotes: c.upvotes + 1 } : c))
    
    try {
      await fetch(`/api/cards/${id}/upvote`, { method: "POST" })
    } catch (error) {
      console.error("Failed to upvote:", error)
      setCards(cards.map(c => c.id === id ? { ...c, upvotes: c.upvotes - 1 } : c))
    }
  }

  return (
    <div className="w-full max-w-7xl mx-auto mt-32 mb-20 px-4">
      <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
        <div className="space-y-2 text-left">
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-gradient">Community Gallery</h2>
          <p className="text-muted-foreground font-medium">The best AI-generated startup ideas from the community.</p>
        </div>
        <div className="flex bg-foreground/5 p-1 rounded-xl backdrop-blur-sm border border-foreground/5">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setSort("latest")}
            className={`gap-2 rounded-lg px-4 transition-all duration-300 ${sort === "latest" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground"}`}
          >
            <Clock className="h-4 w-4" /> Latest
          </Button>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setSort("trending")}
            className={`gap-2 rounded-lg px-4 transition-all duration-300 ${sort === "trending" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground"}`}
          >
            <TrendingUp className="h-4 w-4" /> Trending
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-75 rounded-3xl bg-foreground/5 animate-pulse-slow border border-foreground/5"></div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="h-full"
            >
              <Card className="h-full flex flex-col overflow-hidden border border-white/10 bg-card/40 backdrop-blur-md shadow-xl hover:shadow-2xl hover:border-primary/30 transition-all duration-500 group rounded-3xl">
                <CardHeader className="flex-1 p-8">
                  <div className="flex justify-between items-start mb-6 gap-2">
                    <Badge variant="secondary" className="text-[9px] font-black uppercase tracking-widest bg-primary/10 text-primary border-primary/10">{card.category}</Badge>
                    <Badge variant="outline" className="text-[9px] font-black uppercase tracking-widest text-foreground/40 border-foreground/10">{card.launch_status}</Badge>
                  </div>
                  <CardTitle className="text-2xl font-black leading-tight line-clamp-2 group-hover:text-primary transition-colors duration-300">{card.name}</CardTitle>
                  <CardDescription className="text-base font-bold text-foreground/60 line-clamp-2 mt-2 leading-snug">{card.tagline}</CardDescription>
                  
                  <div className="mt-6 space-y-3 text-sm font-medium text-foreground/50">
                    <p className="line-clamp-2 leading-relaxed"><span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest block mb-1">The Problem</span> {card.problem}</p>
                    <p className="line-clamp-2 leading-relaxed"><span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest block mb-1">The Solution</span> {card.solution}</p>
                  </div>
                </CardHeader>
                <CardFooter className="bg-foreground/2 p-6 flex justify-between items-center mt-auto border-t border-foreground/5">
                  <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-muted-foreground">
                    Vibe <span className="text-primary text-sm">{card.founder_vibe_score}%</span>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => handleUpvote(card.id)}
                    className="gap-2 rounded-xl px-4 py-5 hover:text-rose-500 hover:bg-rose-500/10 transition-all duration-300 font-bold"
                  >
                    <Heart className={`h-5 w-5 transition-transform duration-300 group-active:scale-125 ${card.upvotes > 0 ? "fill-rose-500 text-rose-500" : ""}`} />
                    <span className="text-sm">{card.upvotes}</span>
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
          
          {cards.length === 0 && (
            <div className="col-span-full text-center py-24 bg-foreground/2 rounded-3xl border border-dashed border-foreground/10">
              <p className="text-lg font-bold text-muted-foreground">No startup cards yet.</p>
              <p className="text-sm text-muted-foreground/60 mt-1">Be the visionary that starts the trend.</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}